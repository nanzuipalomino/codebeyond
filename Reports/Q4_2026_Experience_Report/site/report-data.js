window.REPORT_DATA = {
  "meta": {
    "title": "CodeBeyond Experience Report",
    "subtitle": "Developer and Product Manager Experience · Q4 2026",
    "status": "Final results",
    "snapshot": "December 2, 2026",
    "collectionStart": "2026-11-17",
    "collectionEnd": "2026-12-02",
    "recordedResponses": 448,
    "completedResponses": 382,
    "substantiveResponses": 407,
    "invitedPopulation": 954,
    "eligiblePopulation": 946,
    "responseRate": 47.4,
    "developer": {
      "recorded": 349,
      "substantive": 319,
      "completed": 307,
      "invitedPopulation": 782,
      "eligiblePopulation": 778,
      "responseRate": 44.9,
      "itemRange": "n=260–319 depending on item and applicability"
    },
    "pm": {
      "recorded": 99,
      "substantive": 88,
      "completed": 75,
      "invitedPopulation": 172,
      "eligiblePopulation": 168,
      "responseRate": 58.9,
      "itemRange": "n=53–88 depending on item and applicability"
    }
  },
  "hero": {
    "eyebrow": "CODEBEYOND RESEARCH · FINAL Q4 2026",
    "headline": "AI is embedded. The next constraint is the quality of the work system around it.",
    "summary": "Developers and product managers report meaningful gains in capability, quality, and speed. The value is real. So are the costs of verification, rework, priority overload, and the tendency for saved time to be absorbed by more demand."
  },
  "headlineStats": [
    {
      "value": "97%",
      "label": "developers say AI helps them get work done",
      "persona": "Developer"
    },
    {
      "value": "94%",
      "label": "PMs say AI improved deliverable quality",
      "persona": "PM"
    },
    {
      "value": "55%",
      "label": "developers trust AI-generated code to be correct",
      "persona": "Developer"
    },
    {
      "value": "66%",
      "label": "PMs report ≥26% of ready AI work needed substantial rework",
      "persona": "PM"
    }
  ],
  "executiveFindings": [
    {
      "number": "01",
      "title": "AI is now part of the operating model, not an experiment.",
      "text": "82.7% of developers who produced code say at least 75% was AI-assisted. AI support is also present in most PM activities, reaching 93.4% of PMs who wrote requirements or user stories."
    },
    {
      "number": "02",
      "title": "Perceived value is high across both personas.",
      "text": "85.3% of developers and 76.5% of PMs agree that AI enables work they could not do before. This is the one exact shared item; the PM estimate remains less precise because of its smaller base."
    },
    {
      "number": "03",
      "title": "Value still depends on human verification.",
      "text": "Only 55.4% of developers trust AI-generated code to be correct. Among PMs who checked factual AI output, 71.4% found unsupported or invented claims at least sometimes."
    },
    {
      "number": "04",
      "title": "Saved time frequently becomes more work.",
      "text": "78.2% of PMs who could estimate the effect report net time savings. Among those savers, 39.3% say most of the time was absorbed by other requests or increased workload."
    },
    {
      "number": "05",
      "title": "The leading obstacles are organizational.",
      "text": "Too many concurrent priorities leads developer friction (59.2%); unclear strategy or too many priorities leads PM friction (56.0%). AI skill and tooling are not the primary bottlenecks."
    },
    {
      "number": "06",
      "title": "AI tools outperform the surrounding work experience.",
      "text": "Developer tool satisfaction is 97.1% versus 81.4% for day-to-day experience. PM AI-tool satisfaction is 87.2%, while non-AI-tool satisfaction is 46.8%."
    }
  ],
  "priorities": [
    {
      "number": "01",
      "title": "Reduce work in progress before adding more AI demand",
      "text": "Cap parallel priorities, clarify trade-offs, and protect focus. Track whether AI-created capacity is reinvested intentionally or simply filled with more incoming work."
    },
    {
      "number": "02",
      "title": "Make verification an explicit part of delivery",
      "text": "Use risk-tiered review, source requirements, automated checks, and clear acceptance criteria. Measure rework avoided, not AI output volume."
    },
    {
      "number": "03",
      "title": "Improve the non-AI product-management system",
      "text": "PMs are far less satisfied with planning, documentation, analytics, and collaboration systems than with AI assistance. Address workflow fragmentation and decision latency."
    },
    {
      "number": "04",
      "title": "Connect perceived gains to delivery evidence",
      "text": "Use the final survey baseline alongside delivery, quality, and rework measures. Track whether AI-created capacity is reinvested intentionally and whether verification effort declines."
    }
  ],
  "crossPersona": {
    "sharedItem": {
      "title": "AI enables work people could not do before",
      "developer": {
        "value": 85.3,
        "count": 272,
        "base": 319
      },
      "pm": {
        "value": 76.5,
        "count": 65,
        "base": 85
      },
      "difference": 8.8,
      "note": "Exact wording and response options. The PM estimate has a wider uncertainty interval because of the smaller base."
    },
    "metrics": [
      {
        "theme": "Capability",
        "developer": "85.3% agree AI enables new work",
        "pm": "76.5% agree AI enables new work",
        "comparability": "Exact shared item"
      },
      {
        "theme": "Perceived quality",
        "developer": "85.5% agree AI improved quality",
        "pm": "93.9% report better deliverable quality",
        "comparability": "Analogous, different scale"
      },
      {
        "theme": "Verification",
        "developer": "58.2% spend ≥50% of coding time reviewing AI code",
        "pm": "66.2% say ≥26% of ready AI work needed substantial rework",
        "comparability": "Different constructs"
      },
      {
        "theme": "Day-to-day satisfaction",
        "developer": "81.4% satisfied",
        "pm": "62.7% satisfied",
        "comparability": "Same scale, role-specific wording"
      }
    ]
  },
  "developer": {
    "recorded": 349,
    "completed": 307,
    "charts": [
      {
        "id": "dev-ai-activity",
        "group": "Adoption & work mix",
        "title": "AI use among engineers who performed each activity",
        "takeaway": "AI is near-universal in artifact-producing work and remains lowest in relational and live-system work.",
        "labels": [
          "Writing new code",
          "Reviewing code",
          "Debugging / defects",
          "Writing tests",
          "PRDs / specifications",
          "Design / architecture",
          "Documentation",
          "Production / on-call",
          "Mentoring / enabling"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              97.7,
              87.9,
              93.8,
              95.2,
              86.3,
              76.6,
              91.3,
              55.4,
              42.1
            ]
          }
        ],
        "counts": null,
        "base": "n varies by activity",
        "note": "Percent selecting “Did this, with AI help”; people who did not perform the activity are excluded.",
        "quote": ""
      },
      {
        "id": "dev-work-mix",
        "group": "Adoption & work mix",
        "title": "Mean share of engineering time",
        "takeaway": "New capability work remains the largest single category, but represents less than one-third of the average week.",
        "labels": [
          "New capabilities",
          "Run work",
          "Defects / tech debt",
          "Review / verification",
          "Meetings / administration"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              31.8,
              20.9,
              15.7,
              14.6,
              16.9
            ]
          }
        ],
        "counts": null,
        "base": 313,
        "note": "Mean self-reported percentage among responses summing to exactly 100. Six invalid totals are excluded.",
        "quote": ""
      },
      {
        "id": "dev-cognitive-load",
        "group": "Cognitive load",
        "title": "Focus and workload indicators",
        "takeaway": "Capacity is improving slightly, but concurrency remains high and protected focus remains scarce.",
        "labels": [
          "5+ concurrent items",
          "Switch 4+ times / day",
          "Deep focus 4+ days / week",
          "Enough capacity",
          "Context manageable"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              40.5,
              19.6,
              20.6,
              57.6,
              58.2
            ]
          }
        ],
        "counts": null,
        "base": "n=316",
        "note": "Percent of applicable respondents. Indicators have different directions; read the labels rather than treating this as a composite score.",
        "quote": ""
      },
      {
        "id": "dev-trust-gap",
        "group": "Understanding, maintainability & trust",
        "title": "Confidence, understanding, and trust",
        "takeaway": "Engineers understand and can support AI code far more readily than they trust it to be correct.",
        "labels": [
          "Understand codebase",
          "Understand AI code",
          "Change AI code safely",
          "Merged code is correct",
          "Trust AI code is correct",
          "Diagnose production issue"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              88.3,
              78.6,
              81.6,
              85.9,
              55.4,
              88.9
            ]
          }
        ],
        "counts": null,
        "base": "n=305–315",
        "note": "Top-two-box agreement. Not-applicable responses are excluded where offered.",
        "quote": ""
      },
      {
        "id": "dev-verification-cost",
        "group": "Understanding, maintainability & trust",
        "title": "Verification and rework burden",
        "takeaway": "Verification remains a core part of the job even as weekly rework has eased relative to Q3.",
        "labels": [
          "Review ≥50% of coding time",
          "Rework finished AI code weekly+",
          "Review AI code more carefully",
          "Clear team review expectations"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              58.2,
              53.6,
              58.9,
              74.3
            ]
          }
        ],
        "counts": null,
        "base": "n=296–302",
        "note": "Percent of applicable respondents; not-applicable responses are excluded.",
        "quote": ""
      },
      {
        "id": "dev-value-satisfaction",
        "group": "Value, satisfaction & collaboration",
        "title": "Perceived value and experience",
        "takeaway": "Perceived AI value is extremely high; the experience of the job trails the tools by 15 points.",
        "labels": [
          "AI helps me get work done",
          "AI improves output quality",
          "Deliver more than 6 months ago",
          "Day-to-day satisfied",
          "Tool / AI satisfied",
          "Cross-team info timely"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              96.8,
              85.5,
              91.6,
              81.4,
              97.1,
              60.3
            ]
          }
        ],
        "counts": null,
        "base": "n=309–311",
        "note": "Top-two-box agreement or satisfaction; not-applicable responses are excluded.",
        "quote": ""
      },
      {
        "id": "dev-friction",
        "group": "Improvement priorities",
        "title": "What gets in the way of engineers’ best work",
        "takeaway": "Workload and prioritization remain the dominant obstacles; AI skill is rarely selected.",
        "labels": [
          "Too many things at once",
          "Unclear / shifting priorities",
          "Too many interruptions",
          "Waiting on other teams",
          "Rework after finished",
          "Nothing significant",
          "Code not understood",
          "Slow / unreliable tooling"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              59.2,
              42.4,
              27.5,
              23.3,
              10.4,
              9.4,
              6.5,
              3.6
            ]
          }
        ],
        "counts": [
          183,
          131,
          85,
          72,
          32,
          29,
          20,
          11
        ],
        "base": 309,
        "note": "Raw select-up-to-two rates; percentages do not sum to 100. Only the eight highest selections are shown, and 15 respondents co-selected “Nothing significant” with another answer.",
        "quote": ""
      },
      {
        "id": "dev-trust-reasons",
        "group": "Q4 deep dive",
        "title": "Why engineers trust AI-generated code less",
        "takeaway": "Missing context and security risk—not inability to read the code—lead the trust deficit.",
        "labels": [
          "May miss context or requirements",
          "May introduce security / privacy risks",
          "May not follow architecture / standards",
          "Can be hard to understand / maintain",
          "Previously encountered defects",
          "AI agent does not adequately verify generated code",
          "Cannot easily tell whether it is correct"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              59.9,
              54.1,
              47.3,
              29.9,
              27.2,
              24.8,
              18.7
            ]
          }
        ],
        "counts": [
          176,
          159,
          139,
          88,
          80,
          73,
          55
        ],
        "base": 294,
        "note": "Applicable respondents only. Raw selection rates are shown because 54 respondents exceeded the configured three-choice cap.",
        "quote": ""
      },
      {
        "id": "dev-confidence-support",
        "group": "Q4 deep dive",
        "title": "What would increase confidence in AI-generated code",
        "takeaway": "Respondents prioritize automated evidence and codebase alignment over additional policy guidance.",
        "labels": [
          "More reliable automated tests / checks",
          "Evidence of security / quality checks",
          "Better codebase / standards alignment",
          "Better verification against business / functional requirements",
          "Better inspection / verification tools",
          "Better explanations",
          "More time or support for review",
          "Clearer team guidance"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              55.3,
              54.0,
              47.8,
              38.5,
              36.1,
              32.0,
              25.8,
              22.3
            ]
          }
        ],
        "counts": [
          161,
          157,
          139,
          112,
          105,
          93,
          75,
          65
        ],
        "base": 291,
        "note": "Applicable respondents only. Raw selection rates are shown because 76 respondents exceeded the configured three-choice cap.",
        "quote": ""
      },
      {
        "id": "dev-rework-reasons",
        "group": "Q4 deep dive",
        "title": "Why AI-generated code needs rework",
        "takeaway": "Missing requirements and security concerns explain more rework than readability alone.",
        "labels": [
          "Missing requirements / edge cases",
          "Security / privacy / compliance",
          "Incorrect behavior / failing tests",
          "Integration / compatibility",
          "Performance / reliability",
          "Poor readability / maintainability"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              67.4,
              51.8,
              28.7,
              28.7,
              19.5,
              16.3
            ]
          }
        ],
        "counts": [
          190,
          146,
          81,
          81,
          55,
          46
        ],
        "base": 282,
        "note": "Applicable respondents only. Raw selection rates are shown because 78 respondents exceeded the configured two-choice cap.",
        "quote": ""
      },
      {
        "id": "dev-security-readiness",
        "group": "Q4 deep dive",
        "title": "Security support is widely used; confidence before review is cautious",
        "takeaway": "Most respondents have used approved AI-assisted security capabilities, yet fewer than one in three are highly confident before human review or verification.",
        "labels": [
          "Used approved AI security capabilities",
          "Clear team review expectations",
          "Very / extremely confident before review"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              85.6,
              74.3,
              28.1
            ]
          }
        ],
        "counts": null,
        "base": "n=292–298",
        "note": "Not-applicable responses are excluded. “Before review” confidence still includes respondents who answered “Not sure” in the base.",
        "quote": ""
      },
      {
        "id": "dev-open-work-change",
        "group": "Qualitative findings",
        "title": "What developers say has changed about their work",
        "takeaway": "Faster delivery dominates the comments, while workload expansion and a shift toward review and architecture show where the gains are being absorbed.",
        "labels": [
          "Faster delivery / higher output",
          "Workload, concurrency or stress",
          "Expanded scope or learning",
          "Shift to review / architecture",
          "Reduced dependency on colleagues"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              56.5,
              26.7,
              25.2,
              22.1,
              7.6
            ]
          }
        ],
        "counts": [
          74,
          35,
          33,
          29,
          10
        ],
        "base": 131,
        "note": "Final, non-exclusive coding of substantive optional comments. Percentages can sum above 100 and cannot be generalized to all respondents.",
        "quote": "“I now spend less time creating things from scratch and more time reviewing, validating, and refining AI-generated outputs.”"
      },
      {
        "id": "dev-open-ai-friction",
        "group": "Qualitative findings",
        "title": "Where AI gets in the way",
        "takeaway": "Validation and missing context are the leading qualitative friction, followed by the volume of material that AI creates for people to review.",
        "labels": [
          "Validation / context / wrong output",
          "Excessive output / review volume",
          "Concurrency / workload expansion",
          "Reduced human thinking / interaction"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              38.2,
              20.3,
              15.4,
              7.3
            ]
          }
        ],
        "counts": [
          47,
          25,
          19,
          9
        ],
        "base": 123,
        "note": "Final, non-exclusive coding of substantive optional comments.",
        "quote": "“It doesn't give time back, the workload just ‘adapts’.”"
      },
      {
        "id": "dev-open-trust",
        "group": "Qualitative findings",
        "title": "What would make AI-generated code easier to trust",
        "takeaway": "Developers ask for verifiable evidence and codebase-specific guardrails more often than broad guidance alone.",
        "labels": [
          "Automated tests / verification evidence",
          "Standards, context or guardrails",
          "Security checks / tools",
          "Explanations / documentation",
          "More review time / accountability",
          "Consolidated tooling"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              51.2,
              52.3,
              37.2,
              25.6,
              18.6,
              9.3
            ]
          }
        ],
        "counts": [
          44,
          45,
          32,
          22,
          16,
          8
        ],
        "base": 86,
        "note": "Final, non-exclusive coding of substantive optional comments; one non-substantive response was excluded.",
        "quote": "“AI-generated code should come with automated test results that prove it works, including edge cases, before asking developers to review it.”"
      }
    ],
    "trendRows": [
      {
        "metric": "AI code share ≥75%",
        "q3": 73.7,
        "q4": 82.7,
        "change": 9.0
      },
      {
        "metric": "AI enables new work",
        "q3": 83.3,
        "q4": 85.3,
        "change": 2.0
      },
      {
        "metric": "5+ concurrent items",
        "q3": 38.8,
        "q4": 40.5,
        "change": 1.7
      },
      {
        "metric": "Deep focus 4+ days",
        "q3": 21.7,
        "q4": 20.6,
        "change": -1.1
      },
      {
        "metric": "Enough capacity",
        "q3": 54.7,
        "q4": 57.6,
        "change": 2.9
      },
      {
        "metric": "AI adds mental effort",
        "q3": 27.9,
        "q4": 33.2,
        "change": 5.3
      },
      {
        "metric": "Understand AI code",
        "q3": 81.9,
        "q4": 78.6,
        "change": -3.3
      },
      {
        "metric": "Codebase easy to change",
        "q3": 62.2,
        "q4": 66.2,
        "change": 4.0
      },
      {
        "metric": "Review ≥50% of coding time",
        "q3": 58.6,
        "q4": 58.2,
        "change": -0.4
      },
      {
        "metric": "Rework finished AI code weekly+",
        "q3": 59.8,
        "q4": 53.6,
        "change": -6.2
      },
      {
        "metric": "Trust AI-generated code",
        "q3": 42.6,
        "q4": 55.4,
        "change": 12.8
      },
      {
        "metric": "Review AI code more carefully",
        "q3": 65.9,
        "q4": 58.9,
        "change": -7.0
      },
      {
        "metric": "Day-to-day satisfaction",
        "q3": 77.2,
        "q4": 81.4,
        "change": 4.2
      },
      {
        "metric": "Tool / AI satisfaction",
        "q3": 95.4,
        "q4": 97.1,
        "change": 1.7
      },
      {
        "metric": "Cross-team information is timely",
        "q3": 45.8,
        "q4": 60.3,
        "change": 14.5
      },
      {
        "metric": "Ask colleagues less because of AI",
        "q3": 71.9,
        "q4": 81.6,
        "change": 9.7
      }
    ],
    "trendTakeaway": "Compared with Q3, AI penetration and trust rose, while weekly rework and extra scrutiny eased. This is a repeated cross-sectional comparison, not a panel study; shifts may reflect who responded as well as real change."
  },
  "pm": {
    "recorded": 99,
    "completed": 75,
    "charts": [
      {
        "id": "pm-ai-activity",
        "group": "Adoption & workflow fit",
        "title": "AI use among PMs who performed each activity",
        "takeaway": "AI is most embedded in requirements, market analysis, customer synthesis, and stakeholder communication; prioritization remains more human-led.",
        "labels": [
          "Defining problems / opportunities",
          "Synthesizing customer insights",
          "Requirements, PRDs or stories",
          "Prioritizing / trade-offs",
          "Planning experiments",
          "Stakeholder communication",
          "Market / competitor analysis",
          "Tracking delivery / outcomes"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              76.2,
              89.6,
              93.4,
              56.2,
              69.0,
              87.5,
              90.6,
              78.0
            ]
          }
        ],
        "counts": null,
        "base": "n varies by activity",
        "note": "Percent selecting “Did this, with AI help”; people who did not perform the activity are excluded. “Tried AI, then stopped” is not counted as current AI use.",
        "quote": ""
      },
      {
        "id": "pm-effectiveness",
        "group": "Perceived effectiveness & value",
        "title": "Where PMs say AI improved outcomes",
        "takeaway": "PMs report the strongest effect on deliverable quality and requirements; decision quality improves for three-quarters.",
        "labels": [
          "Requirements clarity / usefulness",
          "Decision quality",
          "Stakeholder understanding",
          "Overall deliverable quality",
          "Day-to-day PM experience"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              88.5,
              75.6,
              78.5,
              93.9,
              89.6
            ]
          }
        ],
        "counts": null,
        "base": "n=77–82",
        "note": "Percent answering somewhat or much better; not-applicable and not-sure responses are excluded.",
        "quote": ""
      },
      {
        "id": "pm-time-effect",
        "group": "Perceived effectiveness & value",
        "title": "Net time effect of AI",
        "takeaway": "Nearly four in five PMs who could estimate the effect report net weekly time savings.",
        "labels": [
          "Time added",
          "No net change",
          "Time saved"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              19.2,
              2.6,
              78.2
            ]
          }
        ],
        "counts": null,
        "base": 78,
        "note": "Seven “Not sure” responses are excluded. Across all 85 item respondents, 61 (71.8%) reported net time saved.",
        "quote": ""
      },
      {
        "id": "pm-saved-time",
        "group": "Perceived effectiveness & value",
        "title": "Where saved time went",
        "takeaway": "The largest destination for saved time is additional workload, rather than discovery or experimentation.",
        "labels": [
          "Absorbed by other requests / workload",
          "Strategy / prioritization",
          "More work of the same kind",
          "Alternatives / experiments",
          "Customer discovery",
          "Other"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              39.3,
              24.6,
              18.0,
              11.5,
              3.3,
              3.3
            ]
          }
        ],
        "counts": [
          24,
          15,
          11,
          7,
          2,
          2
        ],
        "base": 61,
        "note": "Filtered to the 61 respondents whose time estimate indicated net savings.",
        "quote": ""
      },
      {
        "id": "pm-trust",
        "group": "Trust, understanding & control",
        "title": "Reliability, evidence, and unsupported claims",
        "takeaway": "AI outputs are useful, but they are not self-validating: only 41% are often usable with light checking.",
        "labels": [
          "Reliable with light checking often+",
          "Sources / evidence included often+",
          "Unsupported claims at least sometimes",
          "Unsupported claims often+"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              41.0,
              52.1,
              71.4,
              24.3
            ]
          }
        ],
        "counts": null,
        "base": "n=70–83",
        "note": "Applicable respondents only. The unsupported-claims denominator excludes respondents who did not check, did not use AI for factual materials, or were unsure.",
        "quote": ""
      },
      {
        "id": "pm-effort-rework",
        "group": "Cognitive load, verification & rework",
        "title": "Mental effort and downstream correction",
        "takeaway": "AI’s effect on mental effort is polarized, while substantial rework is widespread.",
        "labels": [
          "AI added mental effort",
          "AI reduced mental effort",
          "≥26% required substantial rework",
          "≥26% needed unexpected follow-up"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              44.4,
              46.9,
              66.2,
              39.7
            ]
          }
        ],
        "counts": null,
        "base": "n=63–81",
        "note": "Applicable respondents only. Rework and follow-up percentages exclude not-sure and not-applicable responses.",
        "quote": ""
      },
      {
        "id": "pm-satisfaction",
        "group": "Satisfaction & work experience",
        "title": "Tools, agency, pressure, and overall experience",
        "takeaway": "PMs are positive about AI tools and their control, while non-AI systems and the broader day-to-day experience lag.",
        "labels": [
          "Non-AI tools satisfied",
          "AI tools satisfied",
          "A lot / complete control",
          "AI improved day-to-day experience",
          "Overall PM experience satisfied",
          "Pressure to use AI sometimes+"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              46.8,
              87.2,
              75.3,
              89.6,
              62.7,
              50.6
            ]
          }
        ],
        "counts": null,
        "base": "n=75–79",
        "note": "Top-two-box or stated effect. Not-applicable and not-sure responses are excluded where appropriate.",
        "quote": ""
      },
      {
        "id": "pm-friction",
        "group": "Supporting diagnostics",
        "title": "What gets in the way of PMs’ best work",
        "takeaway": "Priority overload, stakeholder alignment, and delivery capacity dominate; tools and rework are rarely selected.",
        "labels": [
          "Unclear strategy / too many priorities",
          "Stakeholders not aligned",
          "Engineering / delivery capacity",
          "Waiting on information / decisions",
          "Unclear customer problems / success criteria",
          "Nothing significant",
          "Unclear decision rights / slow escalation",
          "Rework after work was ready"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              56.0,
              37.3,
              36.0,
              17.3,
              10.7,
              9.3,
              8.0,
              2.7
            ]
          }
        ],
        "counts": [
          42,
          28,
          27,
          13,
          8,
          7,
          6,
          2
        ],
        "base": 75,
        "note": "Select up to two, so percentages do not sum to 100. Only the eight highest selections are shown.",
        "quote": ""
      },
      {
        "id": "pm-open-change",
        "group": "Qualitative findings",
        "title": "What PMs say would make day-to-day work easier",
        "takeaway": "Clearer strategy and alignment lead, followed by stronger AI enablement and a more integrated workspace.",
        "labels": [
          "Strategy, priorities, requirements, alignment",
          "AI enablement, quality, training, guardrails",
          "Integrated workspace, context or product data",
          "Capacity, stability or specialist support",
          "Meetings, administration or coordination"
        ],
        "series": [
          {
            "name": "Respondents",
            "values": [
              33.3,
              27.8,
              22.2,
              19.4,
              16.7
            ]
          }
        ],
        "counts": [
          12,
          10,
          8,
          7,
          6
        ],
        "base": 36,
        "note": "Manual, non-exclusive coding of 36 analyzable optional comments; non-substantive responses were excluded.",
        "quote": "“Clear North Star from the leadership and a clear roadmap to work against.”"
      }
    ],
    "training": {
      "value": 69.3,
      "count": 61,
      "base": 88
    },
    "pressureOften": {
      "value": 30.4,
      "count": 24,
      "base": 79
    }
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
      "Optional comments are manually coded into non-exclusive themes. Theme percentages use substantive commenters as the base and should not be generalized to all respondents."
    ],
    "limitations": [
      "PM estimates have smaller bases and wider uncertainty than developer estimates.",
      "Six developer work-mix responses did not sum to exactly 100 and are excluded from work-mix means.",
      "Several dashboard widgets were misconfigured. Coded multi-select items without a verified label map are withheld rather than guessed.",
      "Configured multi-select caps and exclusive choices were not consistently enforced in the fielded surveys. Selection rates are reported as raw responses and should not be combined into ranked scores.",
      "The raw exports include names, email addresses, IP addresses, coordinates, and response IDs. Their direct use or distribution would create a privacy risk.",
      "The fielded PM export differs from the proposed questionnaire and available QSF in wording, added questions, and answer codes; calculations rely on the fielded CSV plus only labels that can be verified.",
      "Self-reported effects show perceived impact and should not be read as causal evidence or substituted for Jira/GitHub outcomes."
    ]
  }
};
