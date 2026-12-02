#!/usr/bin/env python3
"""Build a de-identified Q4 experience report dataset from Qualtrics CSV exports.

The script deliberately reads only response values needed for aggregate reporting.
Names, email addresses, IP addresses, response IDs, and verbatim text are never
written to the output.
"""

from __future__ import annotations

import argparse
import csv
import io
import json
import zipfile
from collections import Counter
from pathlib import Path
from typing import Iterable


DEFAULT_PM = Path.home() / "Downloads/CodeBeyond+_+PM+Experience_Q4+2026_December+2,+2026_08.38.zip"
DEFAULT_DEV = Path.home() / "Downloads/CodeBeyond+_+Developer+Experience_Q4+2026_December+2,+2026_08.42.zip"
ROOT = Path(__file__).resolve().parents[1]


def load_qualtrics_zip(path: Path) -> tuple[list[dict[str, str]], dict[str, str]]:
    with zipfile.ZipFile(path) as archive:
        csv_names = [name for name in archive.namelist() if name.lower().endswith(".csv")]
        if len(csv_names) != 1:
            raise ValueError(f"Expected one CSV in {path}, found {len(csv_names)}")
        stream = io.TextIOWrapper(
            archive.open(csv_names[0]), encoding="utf-8-sig", newline=""
        )
        reader = csv.reader(stream)
        keys = next(reader)
        labels = next(reader)
        next(reader)  # Qualtrics import metadata
        rows = [dict(zip(keys, row)) for row in reader]
    return rows, dict(zip(keys, labels))


def nonblank(rows: list[dict[str, str]], key: str, exclude: Iterable[str] = ()) -> list[str]:
    excluded = set(exclude)
    return [
        row[key].strip()
        for row in rows
        if row.get(key, "").strip() and row[key].strip() not in excluded
    ]


def metric(
    rows: list[dict[str, str]],
    key: str,
    positive: Iterable[str],
    exclude: Iterable[str] = (),
) -> dict[str, float | int]:
    values = nonblank(rows, key, exclude)
    numerator = sum(value in set(positive) for value in values)
    return {
        "value": round(100 * numerator / len(values), 1),
        "count": numerator,
        "base": len(values),
    }


def distribution(
    rows: list[dict[str, str]],
    key: str,
    mapping: dict[str, str],
    exclude: Iterable[str] = (),
) -> dict[str, object]:
    values = nonblank(rows, key, exclude)
    counts = Counter(values)
    codes = [code for code in mapping if code not in set(exclude)]
    return {
        "labels": [mapping[code] for code in codes],
        "counts": [counts[code] for code in codes],
        "values": [round(100 * counts[code] / len(values), 1) for code in codes],
        "base": len(values),
    }


def multiselect(
    rows: list[dict[str, str]],
    key: str,
    mapping: dict[str, str],
    exclude: Iterable[str] = (),
) -> dict[str, object]:
    excluded = set(exclude)
    answers = [
        answer
        for answer in nonblank(rows, key)
        if not excluded.intersection(answer.split(","))
    ]
    counts = Counter(code for answer in answers for code in answer.split(","))
    ordered = sorted(mapping, key=lambda code: (-counts[code], int(code)))
    return {
        "labels": [mapping[code] for code in ordered],
        "counts": [counts[code] for code in ordered],
        "values": [round(100 * counts[code] / len(answers), 1) for code in ordered],
        "base": len(answers),
    }


def mean_values(rows: list[dict[str, str]], keys: list[str]) -> list[float]:
    output = []
    for key in keys:
        values = [float(value) for value in nonblank(rows, key)]
        output.append(round(sum(values) / len(values), 1))
    return output


def mean_values_with_exact_total(
    rows: list[dict[str, str]], keys: list[str], expected_total: float
) -> tuple[list[float], int]:
    valid: list[list[float]] = []
    for row in rows:
        try:
            values = [float(row[key]) for key in keys]
        except (KeyError, ValueError):
            continue
        if abs(sum(values) - expected_total) < 0.001:
            valid.append(values)
    return (
        [
            round(sum(values[index] for values in valid) / len(valid), 1)
            for index in range(len(keys))
        ],
        len(valid),
    )


def completed(rows: list[dict[str, str]]) -> int:
    return sum(row.get("Finished", "").lower() in {"true", "1"} for row in rows)


def date_range(rows: list[dict[str, str]]) -> tuple[str, str]:
    starts = [row["StartDate"][:10] for row in rows if row.get("StartDate")]
    ends = [row["EndDate"][:10] for row in rows if row.get("EndDate")]
    return min(starts), max(ends)


LIKERT = {
    "1": "Strongly disagree",
    "2": "Disagree",
    "3": "Neither",
    "4": "Agree",
    "5": "Strongly agree",
}
SATISFACTION = {
    "1": "Very dissatisfied",
    "2": "Dissatisfied",
    "3": "Neither",
    "4": "Satisfied",
    "5": "Very satisfied",
}
EFFECT = {
    "1": "Much worse",
    "2": "Somewhat worse",
    "3": "No effect",
    "4": "Somewhat better",
    "5": "Much better",
}
FREQUENCY = {
    "1": "Never",
    "2": "Rarely",
    "3": "Sometimes",
    "4": "Often",
    "5": "Always",
}
PERCENT_BANDS = {
    "1": "0%",
    "2": "1–25%",
    "3": "26–50%",
    "4": "51–75%",
    "5": "76–100%",
}


def make_chart(
    chart_id: str,
    group: str,
    title: str,
    takeaway: str,
    labels: list[str],
    values: list[float],
    base: int | str,
    note: str,
    *,
    counts: list[int] | None = None,
    series_name: str = "Respondents",
    compare: list[float] | None = None,
    compare_name: str = "",
    quote: str = "",
) -> dict[str, object]:
    series = [{"name": series_name, "values": values}]
    if compare is not None:
        series.append({"name": compare_name, "values": compare})
    return {
        "id": chart_id,
        "group": group,
        "title": title,
        "takeaway": takeaway,
        "labels": labels,
        "series": series,
        "counts": counts,
        "base": base,
        "note": note,
        "quote": quote,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--pm", type=Path, default=DEFAULT_PM)
    parser.add_argument("--developer", type=Path, default=DEFAULT_DEV)
    parser.add_argument("--snapshot-label", default="December 2, 2026")
    args = parser.parse_args()

    pm, _ = load_qualtrics_zip(args.pm)
    dev, _ = load_qualtrics_zip(args.developer)
    pm_dates = date_range(pm)
    dev_dates = date_range(dev)
    dev_substantive = len(nonblank(dev, "S1_1_1"))
    pm_substantive = len(nonblank(pm, "P1_1"))
    work_mix_keys = [f"S1_2_{index}" for index in range(1, 6)]
    dev_work_mix_values, dev_work_mix_base = mean_values_with_exact_total(
        dev, work_mix_keys, 100
    )

    pm_enabled = metric(pm, "P2_1", {"4", "5"})
    dev_enabled = metric(dev, "S1_4", {"4", "5"})

    pm_req = metric(pm, "P2_2", {"4", "5"}, {"6", "7"})
    pm_decisions = metric(pm, "P2_3", {"4", "5"}, {"6", "7"})
    pm_alignment = metric(pm, "P2_4", {"4", "5"}, {"6", "7"})
    pm_quality = metric(pm, "P2_5", {"4", "5"}, {"6", "7"})
    pm_saved = metric(pm, "P2_6", {"6", "7", "8", "9"}, {"10"})
    pm_light_check = metric(pm, "P3_1", {"4", "5"}, {"6", "7"})
    pm_sources = metric(pm, "P3_2", {"4", "5"}, {"6", "7"})
    pm_unsupported = metric(pm, "P3_3", {"3", "4", "5"}, {"6", "7", "8"})
    pm_unsupported_often = metric(pm, "P3_3", {"4", "5"}, {"6", "7", "8"})
    pm_effort_added = metric(pm, "P4_1", {"1", "2"}, {"6"})
    pm_effort_reduced = metric(pm, "P4_1", {"4", "5"}, {"6"})
    pm_rework = metric(pm, "P4_2", {"3", "4", "5"}, {"6", "7"})
    pm_follow_up = metric(pm, "P4_3", {"3", "4", "5"}, {"6", "7"})
    pm_non_ai_sat = metric(pm, "P5_1", {"4", "5"})
    pm_ai_sat = metric(pm, "P5_2", {"4", "5"}, {"6"})
    pm_pressure = metric(pm, "P5_3", {"3", "4", "5"}, {"6"})
    pm_pressure_often = metric(pm, "P5_3", {"4", "5"}, {"6"})
    pm_control = metric(pm, "P5_4", {"4", "5"}, {"6"})
    pm_experience = metric(pm, "P5_5", {"4", "5"}, {"6"})
    pm_day_sat = metric(pm, "SD_1", {"4", "5"})
    pm_training = metric(pm, "Q56", {"4", "5"})

    dev_code_share = metric(dev, "S1_3", {"4", "5"}, {"6"})
    dev_capacity = metric(dev, "S2_4", {"4", "5"})
    dev_effort_added = metric(dev, "S2_6", {"4", "5"})
    dev_effort_reduced = metric(dev, "S2_6", {"1", "2"})
    dev_understand = metric(dev, "S3_2", {"4", "5"}, {"6"})
    dev_change_safe = metric(dev, "S3_3", {"4", "5"}, {"6"})
    dev_maintainable = metric(dev, "S4_1", {"4", "5"})
    dev_review_share = metric(dev, "S4_2", {"3", "4", "5"}, {"6"})
    dev_rework = metric(dev, "S4_3", {"3", "4", "5"}, {"6"})
    dev_merge_confidence = metric(dev, "S5_1", {"4", "5"})
    dev_ai_trust = metric(dev, "S5_2", {"4", "5"}, {"6"})
    dev_prod_confidence = metric(dev, "S5_3", {"4", "5"}, {"6"})
    dev_review_more = metric(dev, "S5_4", {"4", "5"}, {"6"})
    dev_expectations = metric(dev, "Q53", {"4", "5"}, {"6"})
    dev_security_confidence = metric(dev, "Q55", {"4", "5"}, {"7"})
    dev_security_access = metric(dev, "Q56", {"1"}, {"6"})
    dev_day_sat = metric(dev, "S6_1", {"4", "5"})
    dev_tool_sat = metric(dev, "S6_2", {"4", "5"}, {"6"})
    dev_ai_helps = metric(dev, "S7_1", {"4", "5"}, {"6"})
    dev_quality = metric(dev, "S7_2", {"4", "5"}, {"6"})
    dev_more = metric(dev, "S7_3", {"4", "5"}, {"6"})
    dev_cross_team = metric(dev, "S8_1", {"4", "5"})
    dev_ask_less = metric(dev, "S8_2", {"4", "5"}, {"6"})

    pm_activity_names = [
        "Defining problems / opportunities",
        "Synthesizing customer insights",
        "Requirements, PRDs or stories",
        "Prioritizing / trade-offs",
        "Planning experiments",
        "Stakeholder communication",
        "Market / competitor analysis",
        "Tracking delivery / outcomes",
    ]
    pm_activity_values = []
    pm_activity_bases = []
    for index in range(1, 9):
        values = nonblank(pm, f"P1_2_{index}")
        did_activity = [value for value in values if value != "1"]
        pm_activity_values.append(
            round(100 * sum(value == "3" for value in did_activity) / len(did_activity), 1)
        )
        pm_activity_bases.append(len(did_activity))

    dev_activity_names = [
        "Writing new code",
        "Reviewing code",
        "Debugging / defects",
        "Writing tests",
        "PRDs / specifications",
        "Design / architecture",
        "Documentation",
        "Production / on-call",
        "Mentoring / enabling",
    ]
    dev_activity_values = []
    dev_activity_bases = []
    for index in range(1, 10):
        values = nonblank(dev, f"S1_1_{index}")
        did_activity = [value for value in values if value != "1"]
        dev_activity_values.append(
            round(100 * sum(value == "3" for value in did_activity) / len(did_activity), 1)
        )
        dev_activity_bases.append(len(did_activity))

    pm_savers = [row for row in pm if row.get("P2_6") in {"6", "7", "8", "9"}]
    pm_saved_allocation = multiselect(
        pm_savers,
        "P2_7",
        {
            "1": "Customer discovery",
            "2": "Strategy / prioritization",
            "3": "Alternatives / experiments",
            "4": "More work of the same kind",
            "5": "Absorbed by other requests / workload",
            "6": "Other",
        },
    )

    pm_friction = multiselect(
        pm,
        "SD_2",
        {
            "1": "Unclear strategy / too many priorities",
            "2": "Unclear customer problems / success criteria",
            "3": "Stakeholders not aligned",
            "4": "Waiting on information / decisions",
            "5": "Engineering / delivery capacity",
            "6": "Rework after work was ready",
            "7": "Unreliable tools / data",
            "8": "Unclear decision rights / slow escalation",
            "9": "Nothing significant",
            "10": "Other",
        },
    )
    dev_friction = multiselect(
        dev,
        "S9_1",
        {
            "1": "Too many interruptions",
            "2": "Too many things at once",
            "3": "Code not understood",
            "4": "Uncertain code correctness",
            "5": "Rework after finished",
            "6": "Unclear / shifting priorities",
            "7": "Slow / unreliable tooling",
            "8": "Waiting on other teams",
            "9": "AI skills gap",
            "10": "Nothing significant",
            "11": "Other",
        },
    )

    dev_trust_reasons = multiselect(
        dev,
        "S5_5",
        {
            "1": "Cannot easily tell whether it is correct",
            "2": "May miss context or requirements",
            "3": "May introduce security / privacy risks",
            "4": "May not follow architecture / standards",
            "5": "Can be hard to understand / maintain",
            "6": "Previously encountered defects",
            "8": "AI agent does not adequately verify generated code",
        },
        {"9"},
    )
    dev_confidence_support = multiselect(
        dev,
        "S5_6",
        {
            "1": "More reliable automated tests / checks",
            "2": "Clearer team guidance",
            "3": "Better explanations",
            "4": "Better codebase / standards alignment",
            "5": "Evidence of security / quality checks",
            "6": "More time or support for review",
            "7": "Better inspection / verification tools",
            "9": "Better verification against business / functional requirements",
        },
        {"10"},
    )
    dev_rework_reasons = multiselect(
        dev,
        "Q54",
        {
            "1": "Incorrect behavior / failing tests",
            "2": "Missing requirements / edge cases",
            "3": "Security / privacy / compliance",
            "4": "Poor readability / maintainability",
            "5": "Integration / compatibility",
            "6": "Performance / reliability",
        },
        {"7"},
    )

    q3 = {
        "AI code share ≥75%": 73.7,
        "AI enables new work": 83.3,
        "5+ concurrent items": 38.8,
        "Deep focus 4+ days": 21.7,
        "Enough capacity": 54.7,
        "AI adds mental effort": 27.9,
        "Understand AI code": 81.9,
        "Codebase easy to change": 62.2,
        "Review ≥50% of coding time": 58.6,
        "Rework finished AI code weekly+": 59.8,
        "Trust AI-generated code": 42.6,
        "Review AI code more carefully": 65.9,
        "Day-to-day satisfaction": 77.2,
        "Tool / AI satisfaction": 95.4,
        "Cross-team information is timely": 45.8,
        "Ask colleagues less because of AI": 71.9,
    }
    q4 = {
        "AI code share ≥75%": dev_code_share["value"],
        "AI enables new work": dev_enabled["value"],
        "5+ concurrent items": metric(dev, "S2_1", {"5"})["value"],
        "Deep focus 4+ days": metric(dev, "S2_3", {"4"})["value"],
        "Enough capacity": dev_capacity["value"],
        "AI adds mental effort": dev_effort_added["value"],
        "Understand AI code": dev_understand["value"],
        "Codebase easy to change": dev_maintainable["value"],
        "Review ≥50% of coding time": dev_review_share["value"],
        "Rework finished AI code weekly+": dev_rework["value"],
        "Trust AI-generated code": dev_ai_trust["value"],
        "Review AI code more carefully": dev_review_more["value"],
        "Day-to-day satisfaction": dev_day_sat["value"],
        "Tool / AI satisfaction": dev_tool_sat["value"],
        "Cross-team information is timely": dev_cross_team["value"],
        "Ask colleagues less because of AI": dev_ask_less["value"],
    }
    trend_rows = [
        {
            "metric": name,
            "q3": q3[name],
            "q4": q4[name],
            "change": round(float(q4[name]) - q3[name], 1),
        }
        for name in q3
    ]

    dev_charts = [
        make_chart(
            "dev-ai-activity",
            "Adoption & work mix",
            "AI use among engineers who performed each activity",
            "AI is near-universal in artifact-producing work and remains lowest in relational and live-system work.",
            dev_activity_names,
            dev_activity_values,
            "n varies by activity",
            "Percent selecting “Did this, with AI help”; people who did not perform the activity are excluded.",
        ),
        make_chart(
            "dev-work-mix",
            "Adoption & work mix",
            "Mean share of engineering time",
            "New capability work remains the largest single category, but represents less than one-third of the average week.",
            [
                "New capabilities",
                "Run work",
                "Defects / tech debt",
                "Review / verification",
                "Meetings / administration",
            ],
            dev_work_mix_values,
            dev_work_mix_base,
            "Mean self-reported percentage among responses summing to exactly 100. Six invalid totals are excluded.",
        ),
        make_chart(
            "dev-cognitive-load",
            "Cognitive load",
            "Focus and workload indicators",
            "Capacity is improving slightly, but concurrency remains high and protected focus remains scarce.",
            [
                "5+ concurrent items",
                "Switch 4+ times / day",
                "Deep focus 4+ days / week",
                "Enough capacity",
                "Context manageable",
            ],
            [
                metric(dev, "S2_1", {"5"})["value"],
                metric(dev, "S2_2", {"4", "5"})["value"],
                metric(dev, "S2_3", {"4"})["value"],
                dev_capacity["value"],
                metric(dev, "S2_5", {"4", "5"})["value"],
            ],
            "n=316",
            "Percent of applicable respondents. Indicators have different directions; read the labels rather than treating this as a composite score.",
        ),
        make_chart(
            "dev-trust-gap",
            "Understanding, maintainability & trust",
            "Confidence, understanding, and trust",
            "Engineers understand and can support AI code far more readily than they trust it to be correct.",
            [
                "Understand codebase",
                "Understand AI code",
                "Change AI code safely",
                "Merged code is correct",
                "Trust AI code is correct",
                "Diagnose production issue",
            ],
            [
                metric(dev, "S3_1", {"4", "5"})["value"],
                dev_understand["value"],
                dev_change_safe["value"],
                dev_merge_confidence["value"],
                dev_ai_trust["value"],
                dev_prod_confidence["value"],
            ],
            "n=305–315",
            "Top-two-box agreement. Not-applicable responses are excluded where offered.",
        ),
        make_chart(
            "dev-verification-cost",
            "Understanding, maintainability & trust",
            "Verification and rework burden",
            "Verification remains a core part of the job even as weekly rework has eased relative to Q3.",
            [
                "Review ≥50% of coding time",
                "Rework finished AI code weekly+",
                "Review AI code more carefully",
                "Clear team review expectations",
            ],
            [
                dev_review_share["value"],
                dev_rework["value"],
                dev_review_more["value"],
                dev_expectations["value"],
            ],
            "n=296–302",
            "Percent of applicable respondents; not-applicable responses are excluded.",
        ),
        make_chart(
            "dev-value-satisfaction",
            "Value, satisfaction & collaboration",
            "Perceived value and experience",
            "Perceived AI value is extremely high; the experience of the job trails the tools by 15 points.",
            [
                "AI helps me get work done",
                "AI improves output quality",
                "Deliver more than 6 months ago",
                "Day-to-day satisfied",
                "Tool / AI satisfied",
                "Cross-team info timely",
            ],
            [
                dev_ai_helps["value"],
                dev_quality["value"],
                dev_more["value"],
                dev_day_sat["value"],
                dev_tool_sat["value"],
                dev_cross_team["value"],
            ],
            "n=309–311",
            "Top-two-box agreement or satisfaction; not-applicable responses are excluded.",
        ),
        make_chart(
            "dev-friction",
            "Improvement priorities",
            "What gets in the way of engineers’ best work",
            "Workload and prioritization remain the dominant obstacles; AI skill is rarely selected.",
            dev_friction["labels"][:8],
            dev_friction["values"][:8],
            dev_friction["base"],
            "Raw select-up-to-two rates; percentages do not sum to 100. Only the eight highest selections are shown, and 15 respondents co-selected “Nothing significant” with another answer.",
            counts=dev_friction["counts"][:8],
        ),
        make_chart(
            "dev-trust-reasons",
            "Q4 deep dive",
            "Why engineers trust AI-generated code less",
            "Missing context and security risk—not inability to read the code—lead the trust deficit.",
            dev_trust_reasons["labels"],
            dev_trust_reasons["values"],
            dev_trust_reasons["base"],
            "Applicable respondents only. Raw selection rates are shown because 54 respondents exceeded the configured three-choice cap.",
            counts=dev_trust_reasons["counts"],
        ),
        make_chart(
            "dev-confidence-support",
            "Q4 deep dive",
            "What would increase confidence in AI-generated code",
            "Respondents prioritize automated evidence and codebase alignment over additional policy guidance.",
            dev_confidence_support["labels"],
            dev_confidence_support["values"],
            dev_confidence_support["base"],
            "Applicable respondents only. Raw selection rates are shown because 76 respondents exceeded the configured three-choice cap.",
            counts=dev_confidence_support["counts"],
        ),
        make_chart(
            "dev-rework-reasons",
            "Q4 deep dive",
            "Why AI-generated code needs rework",
            "Missing requirements and security concerns explain more rework than readability alone.",
            dev_rework_reasons["labels"],
            dev_rework_reasons["values"],
            dev_rework_reasons["base"],
            "Applicable respondents only. Raw selection rates are shown because 78 respondents exceeded the configured two-choice cap.",
            counts=dev_rework_reasons["counts"],
        ),
        make_chart(
            "dev-security-readiness",
            "Q4 deep dive",
            "Security support is widely used; confidence before review is cautious",
            "Most respondents have used approved AI-assisted security capabilities, yet fewer than one in three are highly confident before human review or verification.",
            [
                "Used approved AI security capabilities",
                "Clear team review expectations",
                "Very / extremely confident before review",
            ],
            [
                dev_security_access["value"],
                dev_expectations["value"],
                dev_security_confidence["value"],
            ],
            "n=292–298",
            "Not-applicable responses are excluded. “Before review” confidence still includes respondents who answered “Not sure” in the base.",
        ),
        make_chart(
            "dev-open-work-change",
            "Qualitative findings",
            "What developers say has changed about their work",
            "Faster delivery dominates the comments, while workload expansion and a shift toward review and architecture show where the gains are being absorbed.",
            [
                "Faster delivery / higher output",
                "Workload, concurrency or stress",
                "Expanded scope or learning",
                "Shift to review / architecture",
                "Reduced dependency on colleagues",
            ],
            [56.5, 26.7, 25.2, 22.1, 7.6],
            131,
            "Final, non-exclusive coding of substantive optional comments. Percentages can sum above 100 and cannot be generalized to all respondents.",
            counts=[74, 35, 33, 29, 10],
            quote="“I now spend less time creating things from scratch and more time reviewing, validating, and refining AI-generated outputs.”",
        ),
        make_chart(
            "dev-open-ai-friction",
            "Qualitative findings",
            "Where AI gets in the way",
            "Validation and missing context are the leading qualitative friction, followed by the volume of material that AI creates for people to review.",
            [
                "Validation / context / wrong output",
                "Excessive output / review volume",
                "Concurrency / workload expansion",
                "Reduced human thinking / interaction",
            ],
            [38.2, 20.3, 15.4, 7.3],
            123,
            "Final, non-exclusive coding of substantive optional comments.",
            counts=[47, 25, 19, 9],
            quote="“It doesn't give time back, the workload just ‘adapts’.”",
        ),
        make_chart(
            "dev-open-trust",
            "Qualitative findings",
            "What would make AI-generated code easier to trust",
            "Developers ask for verifiable evidence and codebase-specific guardrails more often than broad guidance alone.",
            [
                "Automated tests / verification evidence",
                "Standards, context or guardrails",
                "Security checks / tools",
                "Explanations / documentation",
                "More review time / accountability",
                "Consolidated tooling",
            ],
            [51.2, 52.3, 37.2, 25.6, 18.6, 9.3],
            86,
            "Final, non-exclusive coding of substantive optional comments; one non-substantive response was excluded.",
            counts=[44, 45, 32, 22, 16, 8],
            quote="“AI-generated code should come with automated test results that prove it works, including edge cases, before asking developers to review it.”",
        ),
    ]

    pm_charts = [
        make_chart(
            "pm-ai-activity",
            "Adoption & workflow fit",
            "AI use among PMs who performed each activity",
            "AI is most embedded in requirements, market analysis, customer synthesis, and stakeholder communication; prioritization remains more human-led.",
            pm_activity_names,
            pm_activity_values,
            "n varies by activity",
            "Percent selecting “Did this, with AI help”; people who did not perform the activity are excluded. “Tried AI, then stopped” is not counted as current AI use.",
        ),
        make_chart(
            "pm-effectiveness",
            "Perceived effectiveness & value",
            "Where PMs say AI improved outcomes",
            "PMs report the strongest effect on deliverable quality and requirements; decision quality improves for three-quarters.",
            [
                "Requirements clarity / usefulness",
                "Decision quality",
                "Stakeholder understanding",
                "Overall deliverable quality",
                "Day-to-day PM experience",
            ],
            [
                pm_req["value"],
                pm_decisions["value"],
                pm_alignment["value"],
                pm_quality["value"],
                pm_experience["value"],
            ],
            "n=77–82",
            "Percent answering somewhat or much better; not-applicable and not-sure responses are excluded.",
        ),
        make_chart(
            "pm-time-effect",
            "Perceived effectiveness & value",
            "Net time effect of AI",
            "Nearly four in five PMs who could estimate the effect report net weekly time savings.",
            ["Time added", "No net change", "Time saved"],
            [
                round(100 * 15 / 78, 1),
                round(100 * 2 / 78, 1),
                pm_saved["value"],
            ],
            78,
            "Seven “Not sure” responses are excluded. Across all 85 item respondents, 61 (71.8%) reported net time saved.",
        ),
        make_chart(
            "pm-saved-time",
            "Perceived effectiveness & value",
            "Where saved time went",
            "The largest destination for saved time is additional workload, rather than discovery or experimentation.",
            pm_saved_allocation["labels"],
            pm_saved_allocation["values"],
            pm_saved_allocation["base"],
            f"Filtered to the {pm_saved_allocation['base']} respondents whose time estimate indicated net savings.",
            counts=pm_saved_allocation["counts"],
        ),
        make_chart(
            "pm-trust",
            "Trust, understanding & control",
            "Reliability, evidence, and unsupported claims",
            f"AI outputs are useful, but they are not self-validating: only {pm_light_check['value']:.0f}% are often usable with light checking.",
            [
                "Reliable with light checking often+",
                "Sources / evidence included often+",
                "Unsupported claims at least sometimes",
                "Unsupported claims often+",
            ],
            [
                pm_light_check["value"],
                pm_sources["value"],
                pm_unsupported["value"],
                pm_unsupported_often["value"],
            ],
            "n=70–83",
            "Applicable respondents only. The unsupported-claims denominator excludes respondents who did not check, did not use AI for factual materials, or were unsure.",
        ),
        make_chart(
            "pm-effort-rework",
            "Cognitive load, verification & rework",
            "Mental effort and downstream correction",
            "AI’s effect on mental effort is polarized, while substantial rework is widespread.",
            [
                "AI added mental effort",
                "AI reduced mental effort",
                "≥26% required substantial rework",
                "≥26% needed unexpected follow-up",
            ],
            [
                pm_effort_added["value"],
                pm_effort_reduced["value"],
                pm_rework["value"],
                pm_follow_up["value"],
            ],
            "n=63–81",
            "Applicable respondents only. Rework and follow-up percentages exclude not-sure and not-applicable responses.",
        ),
        make_chart(
            "pm-satisfaction",
            "Satisfaction & work experience",
            "Tools, agency, pressure, and overall experience",
            "PMs are positive about AI tools and their control, while non-AI systems and the broader day-to-day experience lag.",
            [
                "Non-AI tools satisfied",
                "AI tools satisfied",
                "A lot / complete control",
                "AI improved day-to-day experience",
                "Overall PM experience satisfied",
                "Pressure to use AI sometimes+",
            ],
            [
                pm_non_ai_sat["value"],
                pm_ai_sat["value"],
                pm_control["value"],
                pm_experience["value"],
                pm_day_sat["value"],
                pm_pressure["value"],
            ],
            "n=75–79",
            "Top-two-box or stated effect. Not-applicable and not-sure responses are excluded where appropriate.",
        ),
        make_chart(
            "pm-friction",
            "Supporting diagnostics",
            "What gets in the way of PMs’ best work",
            "Priority overload, stakeholder alignment, and delivery capacity dominate; tools and rework are rarely selected.",
            pm_friction["labels"][:8],
            pm_friction["values"][:8],
            pm_friction["base"],
            "Select up to two, so percentages do not sum to 100. Only the eight highest selections are shown.",
            counts=pm_friction["counts"][:8],
        ),
        make_chart(
            "pm-open-change",
            "Qualitative findings",
            "What PMs say would make day-to-day work easier",
            "Clearer strategy and alignment lead, followed by stronger AI enablement and a more integrated workspace.",
            [
                "Strategy, priorities, requirements, alignment",
                "AI enablement, quality, training, guardrails",
                "Integrated workspace, context or product data",
                "Capacity, stability or specialist support",
                "Meetings, administration or coordination",
            ],
            [33.3, 27.8, 22.2, 19.4, 16.7],
            36,
            "Manual, non-exclusive coding of 36 analyzable optional comments; non-substantive responses were excluded.",
            counts=[12, 10, 8, 7, 6],
            quote="“Clear North Star from the leadership and a clear roadmap to work against.”",
        ),
    ]

    report = {
        "meta": {
            "title": "CodeBeyond Experience Report",
            "subtitle": "Developer and Product Manager Experience · Q4 2026",
            "status": "Final results",
            "snapshot": args.snapshot_label,
            "collectionStart": min(pm_dates[0], dev_dates[0]),
            "collectionEnd": max(pm_dates[1], dev_dates[1]),
            "recordedResponses": len(pm) + len(dev),
            "completedResponses": completed(pm) + completed(dev),
            "substantiveResponses": dev_substantive + pm_substantive,
            "invitedPopulation": 954,
            "eligiblePopulation": 946,
            "responseRate": round(100 * (len(pm) + len(dev)) / 946, 1),
            "developer": {
                "recorded": len(dev),
                "substantive": dev_substantive,
                "completed": completed(dev),
                "invitedPopulation": 782,
                "eligiblePopulation": 778,
                "responseRate": round(100 * len(dev) / 778, 1),
                "itemRange": "n=260–319 depending on item and applicability",
            },
            "pm": {
                "recorded": len(pm),
                "substantive": pm_substantive,
                "completed": completed(pm),
                "invitedPopulation": 172,
                "eligiblePopulation": 168,
                "responseRate": round(100 * len(pm) / 168, 1),
                "itemRange": "n=53–88 depending on item and applicability",
            },
        },
        "hero": {
            "eyebrow": "CODEBEYOND RESEARCH · FINAL Q4 2026",
            "headline": "AI is embedded. The next constraint is the quality of the work system around it.",
            "summary": "Developers and product managers report meaningful gains in capability, quality, and speed. The value is real. So are the costs of verification, rework, priority overload, and the tendency for saved time to be absorbed by more demand.",
        },
        "headlineStats": [
            {
                "value": f'{dev_ai_helps["value"]:.0f}%',
                "label": "developers say AI helps them get work done",
                "persona": "Developer",
            },
            {
                "value": f'{pm_quality["value"]:.0f}%',
                "label": "PMs say AI improved deliverable quality",
                "persona": "PM",
            },
            {
                "value": f'{dev_ai_trust["value"]:.0f}%',
                "label": "developers trust AI-generated code to be correct",
                "persona": "Developer",
            },
            {
                "value": f'{pm_rework["value"]:.0f}%',
                "label": "PMs report ≥26% of ready AI work needed substantial rework",
                "persona": "PM",
            },
        ],
        "executiveFindings": [
            {
                "number": "01",
                "title": "AI is now part of the operating model, not an experiment.",
                "text": f'{dev_code_share["value"]:.1f}% of developers who produced code say at least 75% was AI-assisted. AI support is also present in most PM activities, reaching {pm_activity_values[2]:.1f}% of PMs who wrote requirements or user stories.',
            },
            {
                "number": "02",
                "title": "Perceived value is high across both personas.",
                "text": f'{dev_enabled["value"]:.1f}% of developers and {pm_enabled["value"]:.1f}% of PMs agree that AI enables work they could not do before. This is the one exact shared item; the PM estimate remains less precise because of its smaller base.',
            },
            {
                "number": "03",
                "title": "Value still depends on human verification.",
                "text": f'Only {dev_ai_trust["value"]:.1f}% of developers trust AI-generated code to be correct. Among PMs who checked factual AI output, {pm_unsupported["value"]:.1f}% found unsupported or invented claims at least sometimes.',
            },
            {
                "number": "04",
                "title": "Saved time frequently becomes more work.",
                "text": f'{pm_saved["value"]:.1f}% of PMs who could estimate the effect report net time savings. Among those savers, {pm_saved_allocation["values"][0]:.1f}% say most of the time was absorbed by other requests or increased workload.',
            },
            {
                "number": "05",
                "title": "The leading obstacles are organizational.",
                "text": f'Too many concurrent priorities leads developer friction ({dev_friction["values"][0]:.1f}%); unclear strategy or too many priorities leads PM friction ({pm_friction["values"][0]:.1f}%). AI skill and tooling are not the primary bottlenecks.',
            },
            {
                "number": "06",
                "title": "AI tools outperform the surrounding work experience.",
                "text": f'Developer tool satisfaction is {dev_tool_sat["value"]:.1f}% versus {dev_day_sat["value"]:.1f}% for day-to-day experience. PM AI-tool satisfaction is {pm_ai_sat["value"]:.1f}%, while non-AI-tool satisfaction is {pm_non_ai_sat["value"]:.1f}%.',
            },
        ],
        "priorities": [
            {
                "number": "01",
                "title": "Reduce work in progress before adding more AI demand",
                "text": "Cap parallel priorities, clarify trade-offs, and protect focus. Track whether AI-created capacity is reinvested intentionally or simply filled with more incoming work.",
            },
            {
                "number": "02",
                "title": "Make verification an explicit part of delivery",
                "text": "Use risk-tiered review, source requirements, automated checks, and clear acceptance criteria. Measure rework avoided, not AI output volume.",
            },
            {
                "number": "03",
                "title": "Improve the non-AI product-management system",
                "text": "PMs are far less satisfied with planning, documentation, analytics, and collaboration systems than with AI assistance. Address workflow fragmentation and decision latency.",
            },
            {
                "number": "04",
                "title": "Connect perceived gains to delivery evidence",
                "text": "Use the final survey baseline alongside delivery, quality, and rework measures. Track whether AI-created capacity is reinvested intentionally and whether verification effort declines.",
            },
        ],
        "crossPersona": {
            "sharedItem": {
                "title": "AI enables work people could not do before",
                "developer": dev_enabled,
                "pm": pm_enabled,
                "difference": round(dev_enabled["value"] - pm_enabled["value"], 1),
                "note": "Exact wording and response options. The PM estimate has a wider uncertainty interval because of the smaller base.",
            },
            "metrics": [
                {
                    "theme": "Capability",
                    "developer": f'{dev_enabled["value"]:.1f}% agree AI enables new work',
                    "pm": f'{pm_enabled["value"]:.1f}% agree AI enables new work',
                    "comparability": "Exact shared item",
                },
                {
                    "theme": "Perceived quality",
                    "developer": f'{dev_quality["value"]:.1f}% agree AI improved quality',
                    "pm": f'{pm_quality["value"]:.1f}% report better deliverable quality',
                    "comparability": "Analogous, different scale",
                },
                {
                    "theme": "Verification",
                    "developer": f'{dev_review_share["value"]:.1f}% spend ≥50% of coding time reviewing AI code',
                    "pm": f'{pm_rework["value"]:.1f}% say ≥26% of ready AI work needed substantial rework',
                    "comparability": "Different constructs",
                },
                {
                    "theme": "Day-to-day satisfaction",
                    "developer": f'{dev_day_sat["value"]:.1f}% satisfied',
                    "pm": f'{pm_day_sat["value"]:.1f}% satisfied',
                    "comparability": "Same scale, role-specific wording",
                },
            ],
        },
        "developer": {
            "recorded": len(dev),
            "completed": completed(dev),
            "charts": dev_charts,
            "trendRows": trend_rows,
            "trendTakeaway": "Compared with Q3, AI penetration and trust rose, while weekly rework and extra scrutiny eased. This is a repeated cross-sectional comparison, not a panel study; shifts may reflect who responded as well as real change.",
        },
        "pm": {
            "recorded": len(pm),
            "completed": completed(pm),
            "charts": pm_charts,
            "training": pm_training,
            "pressureOften": pm_pressure_often,
        },
        "methodology": {
            "summary": "This final report uses Qualtrics CSV exports captured on December 2, 2026. All figures are recalculated from raw response rows. Response rates use eligible invited populations after excluding four survey organizers. The website and PDFs use the same de-identified aggregate dataset.",
            "rules": [
                "Every chart states its applicable base. Recorded-response totals are not used as denominators when respondents skipped an item.",
                "Response-rate denominators exclude four survey organizers from each distribution population: 778 eligible developers and 168 eligible PMs. The organizers did not submit responses, so survey-result numerators and item calculations are unchanged.",
                "Not-applicable and not-sure responses are excluded only when the metric explicitly describes applicable or directional respondents; exclusions are stated in chart notes.",
                "Top-two-box combines Agree + Strongly agree or Satisfied + Very satisfied. Improved combines Somewhat better + Much better.",
                "Multi-select percentages use the number answering the item as the base and therefore do not sum to 100.",
                "Q3–Q4 developer comparisons are limited to items with materially consistent wording and response scales. They compare two cross-sectional samples.",
                "The raw exports contain direct identifiers. This report writes no names, emails, IP addresses, coordinates, or response IDs to web/PDF assets; only selected anonymized comments are quoted.",
                "Optional comments are manually coded into non-exclusive themes. Theme percentages use substantive commenters as the base and should not be generalized to all respondents.",
            ],
            "limitations": [
                "PM estimates have smaller bases and wider uncertainty than developer estimates.",
                "Six developer work-mix responses did not sum to exactly 100 and are excluded from work-mix means.",
                "Several dashboard widgets were misconfigured. Coded multi-select items without a verified label map are withheld rather than guessed.",
                "Configured multi-select caps and exclusive choices were not consistently enforced in the fielded surveys. Selection rates are reported as raw responses and should not be combined into ranked scores.",
                "The raw exports include names, email addresses, IP addresses, coordinates, and response IDs. Their direct use or distribution would create a privacy risk.",
                "The fielded PM export differs from the proposed questionnaire and available QSF in wording, added questions, and answer codes; calculations rely on the fielded CSV plus only labels that can be verified.",
                "Self-reported effects show perceived impact and should not be read as causal evidence or substituted for Jira/GitHub outcomes.",
            ],
        },
    }

    output_dir = ROOT / "site"
    output_dir.mkdir(parents=True, exist_ok=True)
    json_text = json.dumps(report, indent=2, ensure_ascii=False)
    (output_dir / "report-data.json").write_text(json_text, encoding="utf-8")
    (output_dir / "report-data.js").write_text(
        "window.REPORT_DATA = " + json_text + ";\n", encoding="utf-8"
    )
    print(
        f"Wrote {output_dir / 'report-data.json'} and report-data.js "
        f"from {len(dev)} developer and {len(pm)} PM rows."
    )


if __name__ == "__main__":
    main()
