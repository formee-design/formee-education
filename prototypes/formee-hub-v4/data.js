/* Formee store data. Industries and tools follow the CEO's catalogue (by Zubair/formee-ai-site 2/content/catalogue.json),
   plus Pulse under Sales and Marketing. Names/short names, colours, scenes and one-line descriptions are our presentation layer.
   Pricing: shared tiers confirmed by the CEO as temporary launch pricing (2026-12-07), see PRICING.launchPricing. */
window.FD = (() => {
  // Prices: each tool can carry its own "prices" ({ basic|standard|premium: { monthly, annual_monthly } }).
  // Tools without it use the shared PRICING.tiers. Bundles are worked out from the tools' own prices (2026-11-26).
  const PULSE_URL = 'https://formee-design.github.io/formee-education/prototypes/ai-social-media/pulse-landing/index.html';
  const BUSINESSES = [
  {
    "id": "hr",
    "icon": "users",
    "artIcon": "circle-user-round",
    "banner": "assets/industries/hr-banner.jpg",
    "name": "HR",
    "headline": "AI tools for HR.",
    "tagline": "Hiring, staff records and an AI team.",
    "desc": "From hiring and leave to an AI team that runs your routine back-office work. Two tools today, with more on the way.",
    "comingSoon": true,
    "products": [
      {
        "slug": "hr-module",
        "app": "https://hr-dev.formee.com/signup",
        "rowScene": "hrJourney",
        "heroVisual": true,
        "prices": {
          "basic": {
            "monthly": 29,
            "annual_monthly": 23
          },
          "standard": {
            "monthly": 79,
            "annual_monthly": 63
          },
          "premium": {
            "monthly": 199,
            "annual_monthly": 159
          }
        },
        "name": "HR Module",
        "short": "HR Module",
        "scene": "hr",
        "summary": "Hiring, leave and staff records in one portal.",
        "desc": "One HR portal for the whole staff journey: recruitment with AI screening, leave and approvals, staff records and shifts, and HR documents.",
        "highlights": [
          [
            "Hire with AI screening",
            "Post jobs to your careers page, let AI screen applicants, then manage interviews, offers and a talent pool in one place.",
            "users"
          ],
          [
            "Leave and approvals",
            "Staff request leave online and managers approve it in a few clicks, with a clear record of every decision.",
            "calendar-clock"
          ],
          [
            "Staff records and HR documents",
            "Keep staff records, teams, shifts, policies and HR documents together, with reminders when a document is due for review.",
            "id-card"
          ]
        ],
        "page": {
          "journey": {
            "type": "flow",
            "title": "One flow, from headcount to training.",
            "steps": [
              [
                "Plan headcount",
                "Set departments, teams and positions, and how many people each still needs.",
                [
                  "Departments"
                ]
              ],
              [
                "Hire",
                "Post jobs, screen applicants with AI and send offers.",
                [
                  "Jobs",
                  "Talent pool"
                ]
              ],
              [
                "Bring them on board",
                "When a contract is accepted, the new hire moves into your staff records in one step.",
                [
                  "Move to Staff"
                ]
              ],
              [
                "Manage",
                "Approvals, shifts, attendance and HR documents in one place.",
                [
                  "Approvals",
                  "Work shifts",
                  "Documents"
                ]
              ],
              [
                "Develop",
                "Training events with sessions, attendees and required documents.",
                [
                  "Events"
                ]
              ]
            ]
          },
          "features": [
            {
              "title": "Hire with AI screening",
              "text": "Every application gets an AI match score and a short analysis of fit, strengths and risks, so your team reviews the strongest candidates first.",
              "points": [
                "A match score from 0 to 100 for each application",
                "Screening questions compared with your ideal answers",
                "A talent pool that brings good candidates back for other roles"
              ],
              "visual": "scene:hrAiScore"
            },
            {
              "title": "Staff, approvals and shifts",
              "text": "Keep current, incoming and past staff in one list, and handle everyday requests without spreadsheets.",
              "points": [
                "Approval types for leave, business trips, overtime and reimbursement",
                "Shift templates with fixed or flexible working hours",
                "Clock-in records with late and overtime flags"
              ],
              "visual": "scene:hrApprovals"
            },
            {
              "title": "Documents and communication",
              "text": "Issue HR documents from versioned templates and keep people informed with ready-made emails.",
              "points": [
                "AI writes an email from a few lines of requirements",
                "Templates fill in each person's details when you send",
                "Issue documents to one person or a whole department, with review reminders"
              ],
              "visual": "scene:hrAiEmail"
            },
            {
              "title": "Training and events",
              "text": "Plan workshops and training with AI suggestions for categories, sessions and learning outcomes.",
              "points": [
                "A three-step event setup",
                "Attendees and required documents tracked for each session",
                "A summary document for every event"
              ],
              "visual": "scene:hrAiSessions"
            }
          ],
          "ai": {
            "title": "AI where it saves time.",
            "items": [
              [
                "sparkle",
                "Match score on every application",
                "Applications are scored and summarised before anyone opens them."
              ],
              [
                "mail",
                "One brief, one email draft",
                "Describe what the email needs to say, and AI writes it."
              ],
              [
                "graduation-cap",
                "To a training event",
                "AI suggests categories, sessions and learning outcomes as you go."
              ],
              [
                "lightbulb",
                "An assistant while you review",
                "Ask questions about an applicant or a document as you read it."
              ]
            ]
          },
          "extra": {
            "title": "Built for education providers.",
            "text": "Features education providers need, beyond a general HR tool.",
            "items": [
              [
                "school",
                "Staff to student ratio",
                "Staff to student ratios worked out by campus and discipline for regulator reporting, with the share of casual staff checked.",
                "Photo: university campus",
                "assets/tools/hr-edu-campus.jpg"
              ],
              [
                "id-card",
                "Academic staff types",
                "Tag staff as academic teaching, academic non-teaching or general staff.",
                "Photo: lecturer with students",
                "assets/tools/hr-edu-lecturer.jpg"
              ],
              [
                "clipboard-check",
                "Reporting data",
                "Collect the staff details your reporting needs in the same record.",
                "Photo: staff member at a desk",
                "assets/tools/hr-edu-reporting.jpg"
              ]
            ]
          },
          "faq": [
            [
              "Does AI decide who gets hired?",
              "No. AI gives each application a match score and a short analysis. Your team reviews applicants and makes every decision."
            ],
            [
              "Who uses HR Module?",
              "HR staff, hiring managers and department managers. Access is set per group, module by module."
            ],
            [
              "Can we manage more than one organisation?",
              "Yes. One account can switch between several companies, each with its own departments, approval types and settings."
            ],
            [
              "How can I try HR Module?",
              "Add it to your cart to start a 14-day free trial, or request a demo and the Formee team will show you around."
            ]
          ]
        }
      },
      {
        "slug": "crew-os",
        "app": "https://crewos-dev.formee.com",
        "archived": [
          {"date": "2026-12-02", "reason": "Crew OS page upgrade (tool-page recipe): new orgchart journey, cr* visuals, feed AI section and a template table. Old page values kept here.", "page.journey": {"type": "flow", "title": "From one description to a working team.", "steps": [["Describe your business", "Tell Crew OS what you do and how you work, in your own words.", []], ["Design the team", "Crew OS proposes roles, responsibilities and an org chart for you to edit.", []], ["Train", "Agents learn your procedures and documents, then pass a role check.", []], ["Practice week", "Each agent works through test cases before it touches real work.", []], ["Go live step by step", "Agents start by suggesting, and take on more as they prove themselves.", []]]}, "page.features.visuals": ["scene:crewDesign", "scene:crewTrain", "scene:crewControl", "scene:crewSummary"], "page.ai": {"title": "Work your AI team takes on.", "items": [["headset", "Reception", "Answers enquiries and books tours and appointments."], ["calculator", "Accounts", "Matches payments and follows up overdue invoices."], ["users", "HR", "Fills relief shifts and keeps staff records up to date."], ["layers", "A CEO agent", "Hands work between agents and sends you a summary every day."]]}, "page.extra": {"title": "Ready for your industry.", "text": "Start from a template for your industry, then shape it to the way you work.", "items": [["baby", "Childcare", "Enrolments, room ratios and family messages, with anything about child safety sent to a person.", "Photo: childcare centre", "assets/industries/childcare.jpg"], ["heart-pulse", "Aged care", "Rosters, family updates and daily records, with care decisions kept with your staff.", "Photo: aged care", "assets/industries/health.jpg"], ["graduation-cap", "Colleges", "Enquiries, enrolments and timetables handled day to day, with lecturers kept in the loop.", "Photo: college", "assets/industries/education.jpg"]]}}
        ],
        "rowScene": "crewOrg",
        "heroVisual": true,
        "prices": {
          "basic": {
            "monthly": 29,
            "annual_monthly": 23
          },
          "standard": {
            "monthly": 79,
            "annual_monthly": 63
          },
          "premium": {
            "monthly": 199,
            "annual_monthly": 159
          }
        },
        "name": "Crew OS",
        "short": "Crew OS",
        "scene": "crewos",
        "summary": "An AI team for your daily back-office work.",
        "desc": "Describe your organisation in plain language, and Crew OS designs, trains and runs a team of AI agents, from a CEO agent to accounts, HR and reception, that handles routine work and brings only the exceptions to you.",
        "highlights": [
          [
            "A team from one description",
            "Crew OS turns a description of your business into an org chart of AI roles, each with responsibilities, tools and a reporting line.",
            "network"
          ],
          [
            "Trained on your own rules",
            "Agents learn from your procedures and documents, and must pass role checks and a practice week before they go live.",
            "book-open"
          ],
          [
            "You stay in control",
            "Agents take on work one step at a time. Exceptions, safety issues and payments above your limits always come to a person, and you can pause any agent.",
            "shield-check"
          ]
        ],
        "page": {
          "journey": {
            "type": "orgchart",
            "title": "One description, a whole team.",
            "text": "Tell Crew OS how your business runs. It proposes a team of AI roles for you to edit before anything goes live.",
            "prompt": "We run a childcare centre with three rooms, 40 families and a small office team.",
            "lead": [
              "CEO agent",
              "Hands out the work and reports to you"
            ],
            "roles": [
              [
                "headset",
                "Receptionist",
                "Live",
                "green"
              ],
              [
                "calculator",
                "Accountant",
                "Live",
                "green"
              ],
              [
                "users",
                "HR Manager",
                "Practice week",
                "blue"
              ],
              [
                "clipboard-check",
                "Compliance",
                "Training",
                "orange"
              ],
              [
                "baby",
                "Room leader",
                "Training",
                "orange"
              ]
            ],
            "note": "Roles from a library of 22 · Templates for 20 industries"
          },
          "features": [
            {
              "title": "Trained on your own rules",
              "text": "Agents learn from your procedures, documents and worked examples, then prove they are ready before they start.",
              "points": [
                "Role checks with a pass mark of 90 out of 100",
                "Weak areas retrained before go-live",
                "A practice week of test cases, never real customers"
              ],
              "visual": "scene:crTrain",
              "still": true
            },
            {
              "title": "You set how far each agent goes",
              "text": "Agents start by suggesting and earn more freedom one step at a time.",
              "points": [
                "Three levels: Suggest only, Act and report, Full auto",
                "Limits per agent, such as payments over $500",
                "Safety issues always go to a person"
              ],
              "visual": "scene:crLevels",
              "still": true
            },
            {
              "title": "Exceptions come to you",
              "text": "When an agent is unsure or a task is above its limit, it stops and waits for you.",
              "points": [
                "One queue for every open exception",
                "Approve or reject in a tap",
                "Pause one agent or the whole team at any time"
              ],
              "visual": "scene:crQueue",
              "still": true
            },
            {
              "title": "See what your team did",
              "text": "A daily summary for the owner, with each agent's work and every open exception in one place.",
              "points": [
                "Share of tasks done without a person",
                "Results for each agent",
                "A full log of every action"
              ],
              "visual": "scene:crDaily",
              "still": true
            }
          ],
          "ai": {
            "type": "feed",
            "title": "A day with your AI team.",
            "text": "Routine work runs on its own. Anything outside the rules comes to you.",
            "items": [
              [
                "08:02",
                "Receptionist",
                "Answered 14 enquiries and booked 3 tours.",
                "Done",
                "headset"
              ],
              [
                "09:30",
                "Accountant",
                "Matched 42 payments and sent 6 overdue reminders.",
                "Done",
                "calculator"
              ],
              [
                "11:15",
                "HR Manager",
                "Found a relief educator for the Possums room.",
                "Suggested",
                "users"
              ],
              [
                "14:40",
                "Accountant",
                "A refund of $620 is above your limit.",
                "Sent to you",
                "circle-alert"
              ],
              [
                "17:00",
                "CEO agent",
                "Sent your daily summary.",
                "Done",
                "layers"
              ]
            ]
          },
          "extra": {
            "type": "handoff",
            "title": "Ready for your industry.",
            "text": "Start from a template, then shape it to the way you work.",
            "cols": [
              "Template",
              "AI roles to start with",
              "Always comes to a person"
            ],
            "items": [
              [
                "Childcare",
                "Receptionist, Room leader, Accountant and Compliance for enrolments, room ratios and family messages.",
                "Anything about child safety."
              ],
              [
                "Aged care",
                "Rostering, Family updates and Accountant for rosters, family news and daily records.",
                "Every care decision."
              ],
              [
                "Colleges",
                "Admissions, Timetabling and Accountant for enquiries, enrolments and timetables.",
                "Anything a lecturer needs to decide."
              ]
            ]
          },
          "faq": [
            [
              "Does Crew OS act on its own?",
              "Only as far as you allow. Every agent starts by suggesting, and moves up a level only after it passes its checks. Risky work always comes to a person."
            ],
            [
              "What happens when an agent is unsure?",
              "It stops and sends the task to your exceptions queue, where you can approve, reject, reply or hand it to someone else."
            ],
            [
              "Which businesses is Crew OS for?",
              "Organisations with routine back-office work. There are templates for 20 industries, including childcare, aged care and retail."
            ],
            [
              "How can I try Crew OS?",
              "Add it to your cart to start a 14-day free trial, or request a demo to talk through a team for your business."
            ]
          ],
          "order": [
            "journey",
            "features",
            "ai",
            "extra",
            "pricing",
            "faq"
          ]
        }
      }
    ],
    "c1": "var(--color-scale-purple-300)",
    "c2": "var(--color-brand-violet)"
  },
  {
    "id": "education",
    "banner": "assets/industries/education-banner.jpg",
    "icon": "graduation-cap",
    "name": "Education",
    "headline": "AI tools for Education.",
    "tagline": "From young learners to higher education.",
    "desc": "From a kids learning app to the systems that run a higher education provider: five AI tools for learning, teaching and student administration.",
    "comingSoon": false,
    "products": [
      {
        "slug": "lms",
        "app": "https://lms-dev.formee.com",
        "rowScene": "edLms",
        "name": "Learning Management System",
        "short": "LMS",
        "scene": "lmHero",
        "summary": "Courses, marking and student support in one place.",
        "desc": "A learning management system for higher education that brings unit content, assessments, marking, student support and quality evidence together, with AI drafts for staff to review, working alongside the Student Management System.",
        "highlights": [
          [
            "AI drafting",
            "Content, marking and letters start as drafts that staff review.",
            "circle-check"
          ],
          [
            "Early support",
            "Log-in, attendance and results signals flag students who may need help.",
            "heart-pulse"
          ],
          [
            "Evidence ready",
            "Reports link to an evidence register for quality reviews.",
            "clipboard-check"
          ]
        ],
        "archived": [
          {
            "date": "2026-11-28",
            "reason": "Rebuilt from the CEO LMS, SMS and Kids builds (docs/all-products-summary.md).",
            "scene": "lms",
            "summary": "Learning management system.",
            "desc": "Deliver courses, track progress and keep every learner on the same page.",
            "highlights": [
              [
                "Learning management",
                "A learning management system built into the Formee education range."
              ],
              [
                "Works with Course Design and Grading",
                "Sits alongside Formee’s other education tools in one place."
              ]
            ]
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" titles (user 11/28)",
            "page.ai.title": "AI drafts, staff decide."
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" titles (user 11/28)",
            "page.principles.title": "Decisions only people make."
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" lines (user 11/28)",
            "highlights.0": [
              "Human-approved AI",
              "AI drafts content, marks and letters; staff approve before anything reaches students.",
              "circle-check"
            ]
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" lines (user 11/28)",
            "desc": "A learning management system for higher education that brings unit content, assessments, marking, student support and quality evidence together. AI helps staff draft and review, and people make every call that matters."
          },
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "page.faq.3.1": "AI requests can be limited to approved regions, and student details are masked first.",
            "page.features.3.points.2": "Support contacts shown when a student is struggling",
            "desc": "A learning management system for higher education that brings unit content, assessments, marking, student support and quality evidence together, with AI drafts for staff to review."
          },
          {
            "date": "2026-11-30",
            "reason": "LMS page reworked (user 11/30): semester timeline instead of numbered steps, new feature visuals, roles instead of photo cards, sign-off moved under AI.",
            "page.journey": {
              "type": "flow",
              "title": "One semester, start to finish.",
              "steps": [
                [
                  "Build the unit",
                  "Turn a unit outline into a 13-week draft that academics review and publish.",
                  [
                    "Unit editor",
                    "AI draft"
                  ]
                ],
                [
                  "Set assessments",
                  "Draft tasks, rubrics and marking guides, then approve them.",
                  [
                    "Assessment editor",
                    "Rubric"
                  ]
                ],
                [
                  "Submit and mark",
                  "Students submit with an AI-use declaration, and markers work from a clear queue.",
                  [
                    "Submissions",
                    "Marking queue"
                  ]
                ],
                [
                  "Support students",
                  "Signals point to students who may need a check-in.",
                  [
                    "Students",
                    "Interventions"
                  ]
                ],
                [
                  "Report and review",
                  "Reports and an evidence register for quality reviews.",
                  [
                    "Reports",
                    "Evidence register"
                  ]
                ]
              ]
            },
            "page.extra": {
              "title": "Built for higher education teams.",
              "text": "From the lecture theatre to the registrar’s office.",
              "items": [
                [
                  "users",
                  "Registrars and student services",
                  "Appeals, extensions and academic progress cases in clear queues.",
                  "Photo: student services desk"
                ],
                [
                  "clipboard-check",
                  "Quality and compliance teams",
                  "An evidence register and reports for quality reviews.",
                  "Photo: team reviewing documents"
                ],
                [
                  "globe",
                  "International student advisers",
                  "Attendance checks with notices that wait for a person to approve.",
                  "Photo: adviser with students",
                  "assets/industries/education.jpg"
                ]
              ]
            },
            "page.order": [
              "journey",
              "features",
              "principles",
              "ai",
              "extra",
              "pricing",
              "faq"
            ],
            "page.features.visuals": [
              "scene:lmDraft",
              "scene:lmMark",
              "scene:lmSupport",
              "scene:lmPortal"
            ]
          },
          {
            "date": "2026-11-30",
            "reason": "Sign-off principles and the roles list merged into one handoff table (user 11/30: icon lists did not land).",
            "page.principles": {
              "title": "Where staff sign off.",
              "text": "AI can draft, but these always need a member of staff.",
              "items": [
                [
                  "circle-check",
                  "Grades and results",
                  "Markers confirm every mark, and the unit coordinator releases results."
                ],
                [
                  "scale",
                  "Appeals and extensions",
                  "Each request is decided by a person, with the reason recorded."
                ],
                [
                  "mail",
                  "Letters and publishing",
                  "Formal letters and course content go out only after approval."
                ]
              ]
            },
            "page.extra": {
              "type": "roles",
              "title": "Built for higher education teams.",
              "text": "From the lecture theatre to the registrar’s office, each team sees the part that is theirs.",
              "items": [
                [
                  "presentation",
                  "Academics",
                  "Turn an outline into a unit draft, then review and publish it week by week."
                ],
                [
                  "pencil-ruler",
                  "Markers",
                  "Work from one queue, with a starting draft for each rubric criterion."
                ],
                [
                  "clipboard-list",
                  "Unit coordinators",
                  "Approve assessments, follow support signals and release results."
                ],
                [
                  "users",
                  "Registrars and student services",
                  "Appeals, extensions and academic progress cases in clear queues."
                ],
                [
                  "clipboard-check",
                  "Quality teams",
                  "An evidence register and reports, ready for quality reviews."
                ],
                [
                  "globe",
                  "International student advisers",
                  "Attendance checks with notices that wait for a person to approve."
                ]
              ]
            },
            "page.order": [
              "journey",
              "features",
              "ai",
              "principles",
              "extra",
              "pricing",
              "faq"
            ]
          }
        ],
        "heroVisual": true,
        "page": {
          "journey": {
            "type": "semester",
            "phone": "term",
            "title": "One semester, start to finish.",
            "text": "Each part of the LMS has its moment in the term, and student support runs the whole way through.",
            "cols": [
              "Prep",
              "1",
              "2",
              "3",
              "4",
              "5",
              "6",
              "7",
              "8",
              "9",
              "10",
              "11",
              "12",
              "13",
              "After"
            ],
            "teach": [
              1,
              13
            ],
            "steps": [
              {
                "t": "Build the unit",
                "d": "A unit outline becomes a 13-week draft that academics review and publish.",
                "who": "Academics",
                "bars": [
                  [
                    0,
                    0,
                    "Draft"
                  ]
                ]
              },
              {
                "t": "Set assessments",
                "d": "Tasks, rubrics and marking guides, drafted and then approved.",
                "who": "Unit coordinator",
                "bars": [
                  [
                    0,
                    1,
                    "Rubrics"
                  ]
                ]
              },
              {
                "t": "Submit and mark",
                "d": "Students submit with an AI-use declaration, and markers work from one queue.",
                "who": "Students and markers",
                "bars": [
                  [
                    4,
                    5,
                    "Task 1"
                  ],
                  [
                    8,
                    9,
                    "Task 2"
                  ],
                  [
                    13,
                    14,
                    "Final"
                  ]
                ]
              },
              {
                "t": "Support students",
                "d": "Daily signals point to students who may need a check-in.",
                "who": "Coordinators",
                "bars": [
                  [
                    1,
                    13,
                    "Daily signals"
                  ]
                ],
                "live": true
              },
              {
                "t": "Report and review",
                "d": "Results released, with reports and an evidence register for quality reviews.",
                "who": "Quality team",
                "bars": [
                  [
                    14,
                    14,
                    "Review"
                  ]
                ]
              }
            ]
          },
          "features": [
            {
              "title": "AI unit drafting",
              "text": "Turn a unit outline into a 13-week draft that academics review and publish.",
              "points": [
                "Weekly items and a unit guide",
                "A plain-language check with a suggested rewrite",
                "Review and approval before anything is published"
              ],
              "visual": "scene:lmOutline",
              "still": true
            },
            {
              "title": "Marking assist",
              "text": "An AI draft for each rubric criterion gives markers a starting point, never a final grade.",
              "points": [
                "Accept, edit or reject each criterion",
                "Uncertain drafts go to the top of the queue",
                "Results released by the unit coordinator"
              ],
              "visual": "scene:lmRubric",
              "still": true
            },
            {
              "title": "Student support signals",
              "text": "Daily signals from log-ins, attendance and results help coordinators reach out early.",
              "points": [
                "Clear reasons behind each flag",
                "Check-in messages drafted to edit and send",
                "Formal letters wait for an officer to approve"
              ],
              "visual": "scene:lmSignal",
              "still": true
            },
            {
              "title": "Student portal and study tutor",
              "text": "Students see units, deadlines and grades, plus a study tutor that answers only from published course material.",
              "points": [
                "Answers point to the unit and week",
                "Each assessment’s AI-use rules are respected",
                "Support contacts shown when a student is in distress"
              ],
              "visual": "scene:lmTutor",
              "still": true,
              "photo": "assets/industries/education.jpg"
            }
          ],
          "ai": {
            "title": "Drafts that save staff hours.",
            "items": [
              [
                "wand-sparkles",
                "Draft units and assessments",
                "Outlines become editable drafts for review."
              ],
              [
                "pencil-ruler",
                "Marking drafts",
                "Suggestions for each criterion, for markers to check."
              ],
              [
                "bot",
                "Study tutor",
                "Answers from published unit material, asking questions instead of handing over answers."
              ],
              [
                "shield-check",
                "Guardrails built in",
                "Personal details are masked before any AI request."
              ]
            ]
          },
          "extra": {
            "type": "handoff",
            "title": "Built for higher education teams.",
            "text": "AI prepares the first draft for each team. The sign-off stays with them.",
            "cols": [
              "Team",
              "AI drafts",
              "The team signs off"
            ],
            "items": [
              [
                "Academics",
                "A 13-week unit draft, a unit guide and practice quizzes from the outline.",
                "Each week before it is published to students."
              ],
              [
                "Markers",
                "A starting mark and comment for each rubric criterion.",
                "Every mark, by accepting, editing or rejecting the draft."
              ],
              [
                "Unit coordinators",
                "Assessment tasks, rubrics and marking guides.",
                "The final assessment, and when results are released."
              ],
              [
                "Student services",
                "Check-in messages and academic progress letters.",
                "Appeals, extensions and every formal letter, with the reason recorded."
              ],
              [
                "International student advisers",
                "Attendance notices when a student falls behind.",
                "Each notice before it is sent."
              ],
              [
                "Quality teams",
                "A first read of the evidence register for a quality review.",
                "When a review is complete."
              ]
            ]
          },
          "faq": [
            [
              "Does AI decide grades?",
              "No. AI drafts marks for markers to review, and the unit coordinator releases results."
            ],
            [
              "Does it work on its own?",
              "The LMS is built to run alongside the Student Management System, which holds enrolments, timetables and official results."
            ],
            [
              "What can the study tutor do?",
              "It answers from published course material, points to the unit and week, and follows each assessment’s AI-use rules."
            ],
            [
              "Where are AI requests processed?",
              "AI requests can be limited to approved Australian regions, and student details are masked first."
            ],
            [
              "Can we keep our current LMS links?",
              "Yes. Units can link out to other systems you already use."
            ]
          ],
          "order": [
            "journey",
            "features",
            "ai",
            "extra",
            "pricing",
            "faq"
          ],
          "builtWith": "Built with Southern Cross Institute of Higher Education (SCEI-HE), part of the Formee group."
        }
      },
      {
        "slug": "sms",
        "app": "https://sms-staff-dev.formee.com",
        "rowScene": "edSms",
        "name": "Student Management System",
        "short": "SMS",
        "scene": "smHero",
        "summary": "One student record from first enquiry to placement.",
        "desc": "Admissions, enrolment, classes, fees and placements for higher education providers, from one student record shared by a staff portal and a student portal.",
        "highlights": [
          [
            "Admissions pipeline",
            "Track enquiries and agents through to a signed offer.",
            "megaphone"
          ],
          [
            "Classes and attendance",
            "Build timetables and mark attendance by session.",
            "calendar-clock"
          ],
          [
            "Student finance",
            "Issue fee invoices and verify payments in one place.",
            "receipt"
          ]
        ],
        "archived": [
          {
            "date": "2026-11-28",
            "reason": "Replaced with copy based on the CEO product documents (docs/all-products-summary.md); restore by copying these fields back.",
            "summary": "Student management system.",
            "desc": "Enrolments, attendance and student records for running a school or college.",
            "highlights": [
              [
                "Student management",
                "A student management system for school and college administration."
              ],
              [
                "Part of the education range",
                "One of five Formee AI tools for education."
              ]
            ]
          },
          {
            "date": "2026-11-28",
            "reason": "Rebuilt from the CEO LMS, SMS and Kids builds (docs/all-products-summary.md).",
            "scene": "sms",
            "desc": "Admissions, enrolments, timetables, attendance, fees and student documents for higher education providers."
          },
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "desc": "Run admissions, enrolment, classes, fees and placements from one student record, with a staff portal and a student portal that share the same data."
          },
          {
            "date": "2026-11-30",
            "reason": "SMS page reworked like LMS (user 11/30): record staircase instead of numbered steps, new still feature visuals, automation log instead of icon bento, three views of one record instead of photo cards.",
            "page.journey": {
              "type": "flow",
              "title": "From first enquiry to placement.",
              "steps": [
                [
                  "Enquiry",
                  "Every enquiry becomes a lead, from agents or direct.",
                  [
                    "Student leads"
                  ]
                ],
                [
                  "Offer",
                  "Applicants review, sign and accept their offer online.",
                  [
                    "Offer letters"
                  ]
                ],
                [
                  "Enrolment",
                  "One student record, with courses and units.",
                  [
                    "Students",
                    "Courses and units"
                  ]
                ],
                [
                  "Classes",
                  "Timetables and attendance for every session.",
                  [
                    "Timetable",
                    "Academic calendars"
                  ]
                ],
                [
                  "Fees and placement",
                  "Invoices, letters and work placements.",
                  [
                    "Student finance",
                    "Placements"
                  ]
                ]
              ]
            },
            "page.ai": {
              "title": "Busywork that runs itself.",
              "items": [
                [
                  "calendar-clock",
                  "Sessions created for you",
                  "Classes turn into a full semester of sessions automatically."
                ],
                [
                  "shield-alert",
                  "Expiry alerts",
                  "Visa, passport and document expiry flagged before it is due."
                ],
                [
                  "list-checks",
                  "Profile readiness",
                  "See which student profiles are missing required details."
                ],
                [
                  "clock",
                  "Scheduled reports",
                  "Reports and reminders run on a schedule and land in the inbox."
                ]
              ]
            },
            "page.extra": {
              "title": "Built for everyone who touches a student record.",
              "text": "One record, three views.",
              "items": [
                [
                  "megaphone",
                  "Admissions teams",
                  "Work agent and direct leads from first contact to accepted offer.",
                  "Photo: admissions officer at a laptop"
                ],
                [
                  "school",
                  "Teaching staff",
                  "See your timetable and mark attendance for each class.",
                  "Photo: lecturer taking attendance",
                  "assets/industries/education.jpg"
                ],
                [
                  "graduation-cap",
                  "Students",
                  "Check classes, attendance, fees and requests in their own portal.",
                  "Photo: student on a phone on campus"
                ]
              ]
            },
            "page.order": [
              "journey",
              "features",
              "extra",
              "ai",
              "pricing",
              "faq"
            ],
            "page.features.visuals": [
              "scene:smLeads",
              "scene:smOffer",
              "scene:smTimetable",
              "scene:smFees"
            ]
          }
        ],
        "heroVisual": true,
        "page": {
          "journey": {
            "type": "record",
            "title": "One record, from first enquiry to placement.",
            "text": "Each stage adds to the same student record, so no team re-enters what the last one already has.",
            "base": "Arjun Patel",
            "steps": [
              {
                "t": "Enquiry",
                "who": "Admissions",
                "d": "An enquiry from an agent or the website becomes a lead.",
                "fields": [
                  [
                    "Lead source",
                    "Agent"
                  ],
                  [
                    "Contact details",
                    "Added"
                  ]
                ]
              },
              {
                "t": "Offer",
                "who": "Admissions",
                "d": "The applicant reviews, signs and accepts online.",
                "fields": [
                  [
                    "Offer",
                    "Signed 4 Mar"
                  ],
                  [
                    "Passport and visa",
                    "Checked"
                  ]
                ]
              },
              {
                "t": "Enrolment",
                "who": "Student services",
                "d": "Course, units and a fee plan are set on the record.",
                "fields": [
                  [
                    "Course",
                    "4 units"
                  ],
                  [
                    "Fee plan",
                    "2 instalments"
                  ]
                ]
              },
              {
                "t": "Classes",
                "who": "Teaching staff",
                "d": "Sessions run from the timetable and attendance is marked.",
                "fields": [
                  [
                    "Timetable",
                    "Thu 13:00 tutorial"
                  ],
                  [
                    "Attendance",
                    "92%"
                  ]
                ]
              },
              {
                "t": "Fees and placement",
                "who": "Finance and placements",
                "d": "Payments, letters and work placement hours.",
                "fields": [
                  [
                    "Payments",
                    "1 of 2 paid"
                  ],
                  [
                    "Placement",
                    "120 of 160 hours"
                  ]
                ]
              }
            ],
            "sub": "Student record · Bachelor of Information Technology"
          },
          "features": [
            {
              "title": "Admissions pipeline",
              "text": "Every enquiry becomes a lead you can assign, follow up and move through clear stages.",
              "points": [
                "Agent and direct enquiries in one list",
                "Documents requested by secure upload link",
                "Time spent in each stage at a glance",
                "Domestic and international students, with passport, visa and health cover documents in one record"
              ],
              "visual": "scene:smBoard",
              "still": true
            },
            {
              "title": "Offers signed online",
              "text": "Send offer letters as PDFs that applicants review, sign and accept from one link.",
              "points": [
                "Draft, send, extend or withdraw",
                "Typed or drawn signature",
                "Reminders before an offer expires"
              ],
              "visual": "scene:smLetter",
              "still": true
            },
            {
              "title": "Timetables and attendance",
              "text": "Set up calendars and classes once, and sessions are created for the whole semester.",
              "points": [
                "Room and teacher clash checks",
                "Attendance marked for each session",
                "Students below the attendance threshold flagged"
              ],
              "visual": "scene:smWeek",
              "still": true
            },
            {
              "title": "Fees, documents and placements",
              "text": "Issue invoices, track payments, issue letters from templates and manage work placements.",
              "points": [
                "Fee structures, payment plans and scholarships",
                "Document templates with expiry dates",
                "Placement hosts and logged hours",
                "Tax file and passport numbers stored encrypted, with every change kept in an audit log"
              ],
              "visual": "scene:smLedger",
              "still": true
            }
          ],
          "ai": {
            "type": "feed",
            "title": "Busywork that runs itself.",
            "text": "Set it up once. These run on their own, and staff see the result where they work.",
            "items": [
              [
                "Semester setup",
                "Sessions created for the whole semester",
                "Each class becomes a full set of sessions, with room and teacher clashes checked.",
                "Timetable",
                "calendar-clock"
              ],
              [
                "Every morning",
                "Expiry alerts",
                "A passport due to expire in 60 days is flagged to student services.",
                "Documents",
                "shield-check"
              ],
              [
                "On every record",
                "Profile readiness",
                "Records show Ready or Missing information, with the missing details listed.",
                "Students",
                "list-checks"
              ],
              [
                "3 days before",
                "Offer reminders",
                "Applicants are reminded before their offer expires.",
                "Offers",
                "mail"
              ],
              [
                "Every Monday",
                "Scheduled reports",
                "Attendance and expiry reports arrive on schedule.",
                "Reports",
                "clock"
              ]
            ]
          },
          "extra": {
            "title": "One record, three views.",
            "text": "Admissions, teaching staff and students each see the part of the same record they need.",
            "items": [
              [
                "network",
                "Admissions teams",
                "Work agent and direct leads from first contact to accepted offer.",
                "Photo: lecturer in a classroom",
                "assets/tools/sms-photo-2.jpg"
              ],
              [
                "users",
                "Teaching staff",
                "See your timetable and mark attendance for each class.",
                "Photo: admissions officer with an applicant",
                "assets/tools/sms-photo-1.jpg"
              ],
              [
                "graduation-cap",
                "Students",
                "Check classes, attendance, fees and requests in their own portal.",
                "Photo: student with a laptop on campus",
                "assets/tools/sms-photo-3.jpg"
              ]
            ]
          },
          "faq": [
            [
              "Is SMS a text messaging tool?",
              "No. Here SMS stands for Student Management System."
            ],
            [
              "Who is it built for?",
              "Higher education providers that manage domestic and international students, admissions and placements."
            ],
            [
              "Is there a student portal?",
              "Yes. Students can view their units, timetable, attendance, fees and documents, and raise requests."
            ],
            [
              "Does it work with the LMS?",
              "Yes. It is designed to share sign-in and student data with the Learning Management System."
            ],
            [
              "Does it handle government reporting?",
              "It holds the data fields reporting needs. Talk to the Formee team about direct submission for your provider."
            ]
          ],
          "order": [
            "journey",
            "features",
            "ai",
            "extra",
            "pricing",
            "faq"
          ],
          "builtWith": "Built with Southern Cross Institute of Higher Education (SCEI-HE), part of the Formee group."
        }
      },
      {
        "slug": "lumina-for-kids",
        "app": "https://lumina-dev.formee.com",
        "rowScene": "edLumina",
        "name": "Lumina for Kids",
        "short": "Lumina for Kids",
        "scene": "luHero",
        "summary": "AI learning companion for children.",
        "desc": "Lumina is an AI learning buddy for children. Little ones tap and listen, older kids read and ask questions, and every grown-up stays in the loop.",
        "highlights": [
          [
            "Grows with the child",
            "Big tiles and read-aloud for little ones, more tools as they get older.",
            "baby"
          ],
          [
            "Parents stay in control",
            "Consent, AI on or off, and full data export or delete.",
            "shield-check"
          ],
          [
            "Built for classrooms",
            "Class codes, picture sign-in, tasks and progress for teachers.",
            "school"
          ]
        ],
        "archived": [
          {
            "date": "2026-11-28",
            "reason": "Rebuilt from the CEO LMS, SMS and Kids builds (docs/all-products-summary.md).",
            "scene": "lumina",
            "desc": "An AI learning companion designed for children, private by design.",
            "highlights": [
              [
                "Made for young learners",
                "An AI learning companion designed for children."
              ],
              [
                "Private by design",
                "Privacy and compliance are built in from the start."
              ]
            ]
          },
          {
            "date": "2026-11-28",
            "reason": "Real product screen (user 11/28)",
            "page.features.1.visual": "scene:luAsk"
          },
          {
            "date": "2026-11-28",
            "reason": "Real product screen (user 11/28)",
            "page.features.2.visual": "scene:luLibrary"
          },
          {
            "date": "2026-11-28",
            "reason": "Real product screen (user 11/28)",
            "page.features.3.visual": "scene:luViews"
          },
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "page.features.1.visual": "shot:assets/shots/lumina-ask.png",
            "page.features.1.fit": true,
            "page.faq.5.1": "Families pay $129 a year for up to five children, or $59 for one child. Teachers start free, and schools are priced by the number of teachers.",
            "page.plans.items.2.checks.1": "School-wide reports",
            "page.plans.items.1.checks.2": "Pro adds reports and more classes",
            "page.plans.items.2.checks.2": "Help with set-up",
            "page.extra.items.1.4": "assets/industries/childcare.jpg"
          },
          {
            "date": "2026-11-30",
            "reason": "Lumina page reworked like LMS/SMS (user 11/30): two-lane journey, new still feature visuals (screenshots replaced), answer anatomy instead of icon bento, photo cards as grey placeholders.",
            "page.journey": {
              "type": "flow",
              "title": "Grown-ups set up, children explore.",
              "play": 1,
              "steps": [
                [
                  "Set up",
                  "A parent or school creates each child’s profile. Children never set a password.",
                  [
                    "Sign up",
                    "Child profiles"
                  ]
                ],
                [
                  "Consent and plan",
                  "Grown-ups choose what is on, including AI questions.",
                  [
                    "Consent",
                    "Plans"
                  ]
                ],
                [
                  "Learn",
                  "Children read, listen and ask questions in a mode that fits their age.",
                  [
                    "Read",
                    "Ask Lumi"
                  ]
                ],
                [
                  "Assign",
                  "Teachers set a book or a question for the class.",
                  [
                    "Class tasks"
                  ]
                ],
                [
                  "Review",
                  "Grown-ups see progress and the questions children asked.",
                  [
                    "Progress",
                    "Questions"
                  ]
                ]
              ]
            },
            "page.ai": {
              "title": "AI made for children.",
              "items": [
                [
                  "sparkles",
                  "Age-fit answers",
                  "Reply length and words match the child’s year."
                ],
                [
                  "shield-alert",
                  "Two safety checks",
                  "Questions and answers are screened before a child sees them."
                ],
                [
                  "lock",
                  "Privacy first",
                  "Names, emails and phone numbers are removed before any AI request."
                ],
                [
                  "book-open",
                  "Library-grounded",
                  "Answers can point to approved books in the library."
                ],
                [
                  "shield-alert",
                  "Help when it matters",
                  "Worrying messages show helpline details and alert a grown-up."
                ]
              ]
            },
            "page.extra": {
              "title": "Built for families and schools.",
              "text": "At home and in the classroom.",
              "items": [
                [
                  "house",
                  "Families",
                  "One plan for several children, with each child’s settings in one place.",
                  "Photo: parent and child with a tablet"
                ],
                [
                  "school",
                  "Schools",
                  "Classroom sign-in without emails or passwords for students.",
                  "Photo: primary classroom"
                ],
                [
                  "graduation-cap",
                  "Teachers",
                  "Assign a book or a question and see who finished it.",
                  "Photo: teacher with a tablet"
                ]
              ]
            },
            "page.order": [
              "statement",
              "features",
              "journey",
              "ai",
              "extra",
              "pricing",
              "faq"
            ],
            "page.features": [
              {
                "visual": "scene:luModes",
                "fit": null
              },
              {
                "visual": "scene:luAsk",
                "fit": null
              },
              {
                "visual": "shot:assets/shots/lumina-reader.png",
                "fit": true
              },
              {
                "visual": "shot:assets/shots/lumina-class-progress.png",
                "fit": true
              }
            ]
          }
        ],
        "heroVisual": true,
        "page": {
          "journey": {
            "type": "lanes",
            "title": "Grown-ups set up, children explore.",
            "phone": "kids",
            "play": 1,
            "text": "Parents and teachers do the setting up and checking. Children just read, listen and ask.",
            "lanes": [
              [
                "Grown-ups",
                "Parents and teachers",
                "users"
              ],
              [
                "Children",
                "Early years to Year 12",
                "baby"
              ]
            ],
            "steps": [
              {
                "t": "Set up",
                "d": "A parent or school creates each child’s profile. Children never set a password.",
                "m": "Each child’s profile",
                "lane": 0
              },
              {
                "t": "Choose what is on",
                "d": "Grown-ups give consent, including a separate opt-in for AI questions.",
                "m": "AI questions",
                "lane": 0
              },
              {
                "t": "Read and listen",
                "d": "Picture books read page by page, with Read to me.",
                "lane": 1
              },
              {
                "t": "Ask Lumi",
                "d": "Short, age-fit answers to their own questions.",
                "lane": 1
              },
              {
                "t": "Set a task",
                "d": "Teachers assign a book or a question to the class.",
                "m": "A book or a question",
                "lane": 0
              },
              {
                "t": "Review",
                "d": "Grown-ups see progress and the questions children asked.",
                "m": "Progress and questions",
                "lane": 0
              }
            ]
          },
          "features": [
            {
              "title": "A mode for every age",
              "text": "The screen changes with the child’s year, from picture tiles to a full keyboard.",
              "points": [
                "Larger tap targets for younger children",
                "Read-aloud on every page",
                "One app from early years to Year 12"
              ],
              "visual": "scene:luBands",
              "still": true
            },
            {
              "title": "Ask Lumi",
              "text": "Children ask questions and get short, age-fit answers from an AI that always says it is an AI.",
              "points": [
                "Personal details removed before any AI request",
                "Safety checks on questions and answers",
                "Parents can read and delete questions"
              ],
              "visual": "scene:luSafe",
              "still": true
            },
            {
              "title": "Library and reader",
              "text": "Open-licence picture books, read page by page, with Read to me.",
              "points": [
                "Books in the app language",
                "Credits shown for every book",
                "Stars for finishing a book"
              ],
              "visual": "scene:luBook",
              "still": true
            },
            {
              "title": "Teacher and parent views",
              "text": "Teachers set tasks and see class progress; parents manage consent and data.",
              "points": [
                "Class code and picture sign-in",
                "Tasks and a progress table",
                "Reports shared by private link"
              ],
              "visual": "scene:luClass",
              "still": true
            }
          ],
          "ai": {
            "type": "specimen",
            "title": "AI made for children.",
            "text": "One question from a Year 2 child, and what happens around it.",
            "icon": "sparkle",
            "who": "Mia · Year 2",
            "q": "Hi, I am <mark>[name removed]</mark>. Why do leaves change colour?",
            "a": "Good question! In autumn, trees stop making their green colour, so the yellow and orange that were hiding can show.",
            "book": "Read next: How a Seed Grows",
            "notes": [
              [
                "lock",
                "Privacy first",
                "Names, emails and phone numbers are removed before any AI request."
              ],
              [
                "shield-alert",
                "Two safety checks",
                "Questions and answers are screened before a child sees them."
              ],
              [
                "heart",
                "Help when it matters",
                "Worrying messages show helpline details and alert a grown-up."
              ],
              [
                "sparkle",
                "Age-fit answers",
                "Reply length and words match the child’s year."
              ],
              [
                "bot",
                "Always says it is an AI",
                "Lumi never pretends to be a person."
              ],
              [
                "book-open",
                "Library-grounded",
                "Answers can point to approved books in the library."
              ]
            ]
          },
          "extra": {
            "title": "Built for families and schools.",
            "text": "At home and in the classroom.",
            "items": [
              [
                "network",
                "Families",
                "One plan for several children, with each child’s settings in one place.",
                "Photo: parent and children with a tablet",
                "assets/tools/lumina-photo-1.jpg"
              ],
              [
                "users",
                "Schools",
                "Classroom sign-in without emails or passwords for students.",
                "Photo: school building",
                "assets/tools/lumina-photo-2.jpg"
              ],
              [
                "graduation-cap",
                "Teachers",
                "Assign a book or a question and see who finished it.",
                "Photo: teacher with a tablet",
                "assets/tools/lumina-photo-3.jpg"
              ]
            ]
          },
          "faq": [
            [
              "What ages is Lumina for?",
              "It is designed for early years through Year 12, with a simpler mode for the youngest children."
            ],
            [
              "Do children need their own account?",
              "No. A parent or school creates each child profile, and children never set a password."
            ],
            [
              "Can I turn the AI off?",
              "Yes. AI questions need a separate parent opt-in and can be switched off at any time."
            ],
            [
              "Which languages does it use?",
              "English, Simplified Chinese, Japanese and Korean."
            ],
            [
              "Can I delete my child’s data?",
              "Yes. Parents can export or delete a child’s data from the grown-ups area."
            ],
            [
              "How much does Lumina cost?",
              "Families pay $129 a year for up to five children, or $59 for one child. Teachers start free, and schools are priced by the number of teachers. Prices are suggested and may change."
            ]
          ],
          "order": [
            "statement",
            "journey",
            "features",
            "extra",
            "ai",
            "pricing",
            "faq"
          ],
          "statement": {
            "title": "Made for children. Run by grown-ups.",
            "items": [
              [
                "baby",
                "Early years to Year 12"
              ],
              [
                "shield-check",
                "Parent consent"
              ],
              [
                "lock",
                "No passwords for children"
              ],
              [
                "book-open",
                "Read to me"
              ]
            ]
          },
          "plans": {
            "buy": { "trialDays": 0, "source": "Lumina Pitch Deck p.15, Benchmark 6.3 (suggested, USD, billed yearly); no free trial in the Lumina documents", "items": [
              { "key": "family", "name": "Family", "year": 129 },
              { "key": "student", "name": "Student (one child)", "year": 59 },
              { "key": "teacher", "name": "Teacher (free)", "year": 0 },
              { "key": "teacher-pro", "name": "Teacher Pro", "year": 79 },
              { "key": "school-10", "name": "School (10 teachers)", "year": 2990 }
            ] },
            "sub": "Plans for families, teachers and schools, billed once a year.",
            "foot": "Prices in US dollars per year, before tax. Launch prices, reviewed after the first quarter.",
            "items": [
              {
                "name": "Teacher",
                "buy": "teacher",
                "lead": "For one teacher and their class.",
                "price": "Free",
                "note": "Teacher Pro is $79 a year.",
                "ctaLabel": "Start free",
                "checks": [
                  "Class code sign-in for students",
                  "Tasks and class progress",
                  "Pro adds more classes"
                ]
              },
              {
                "name": "Family",
                "buy": "family",
                "lead": "For parents with up to five children at home.",
                "price": "$129",
                "unit": "/year",
                "note": "Or $59 a year for one child.",
                "rec": true,
                "checks": [
                  "Up to five child profiles",
                  "Parent dashboard and controls",
                  "Read-aloud and library"
                ]
              },
              {
                "name": "School",
                "buy": "school-10",
                "lead": "For schools with several classes.",
                "price": "$2,990",
                "unit": "/year",
                "note": "For 10 teachers. Larger plans on request.",
                "cta": "contact",
                "checks": [
                  "About 30 students per teacher",
                  "Class progress for every teacher",
                  "Report sharing by private link"
                ]
              }
            ]
          }
        },
        "heroShot": "assets/shots/lumina-home.png"
      },
      {
        "slug": "course-design",
        "rowScene": "edCourse",
        "name": "Course Design",
        "short": "Course Design",
        "scene": "course",
        "summary": "AI-assisted course design.",
        "desc": "From business case to accreditation: AI drafts each phase of a new course, and staff approve it.",
        "highlights": [
          [
            "Four phases, gated by approval",
            "Business case, course, units, then teaching. Each phase opens only when the last one is approved.",
            "sparkle"
          ],
          [
            "Mapped to accreditation",
            "Outcomes and assessments are mapped against the standards your course must meet, with gaps flagged.",
            "blocks"
          ]
        ],
        "page": {
          "journey": {
            "type": "phases",
            "title": "Four phases, each opened by approval.",
            "steps": [
              {
                "t": "Business proposal",
                "icon": "briefcase",
                "d": "A case for the academic board.",
                "items": [
                  "Industry scan",
                  "Environmental scan",
                  "Consultation log",
                  "Business proposal"
                ],
                "gate": "Approved, so the Course Builder opens"
              },
              {
                "t": "Course Builder",
                "icon": "layers",
                "d": "Outcomes, mapping and benchmarks.",
                "items": [
                  "Course overview",
                  "Course learning outcomes",
                  "Graduate attributes",
                  "Unit configuration",
                  "Accreditation mapping",
                  "Benchmarking report"
                ],
                "gate": "Approved, so the Unit Builder opens"
              },
              {
                "t": "Unit Builder",
                "icon": "book-open",
                "d": "Every unit, week by week.",
                "items": [
                  "Unit overviews",
                  "Unit learning outcomes",
                  "Unit content",
                  "Weekly teaching schedule",
                  "Assessments"
                ],
                "gate": "Approved, so Teaching and delivery opens"
              },
              {
                "t": "Teaching and delivery",
                "icon": "presentation",
                "d": "Ready for the first class.",
                "items": [
                  "Assessment tasks and rubrics",
                  "Marker guide",
                  "Study guide",
                  "Lecture decks"
                ],
                "gate": "Accreditation package ready to submit"
              }
            ]
          },
          "features": [
            {
              "title": "Industry and market scans",
              "text": "Job ads and workforce reports show which skills employers want, and AI groups them into graduate attributes.",
              "points": [
                "Skills found in live job ads",
                "Comparable providers, fees and market gaps",
                "Attributes carried into the Course Builder"
              ],
              "visual": "scene:cdScan",
              "still": true
            },
            {
              "title": "A business proposal for the board",
              "text": "Scans and every stakeholder meeting come together in one proposal that reviewers can comment on.",
              "points": [
                "Meeting notes turned into consultation log entries",
                "Comments anchored to the exact sentence",
                "Rewrites at the right AQF level on request"
              ],
              "visual": "scene:cdProposal",
              "still": true
            },
            {
              "title": "Accreditation mapping",
              "text": "Map the course against every framework it must meet, unit by unit, and see the gaps before you submit.",
              "points": [
                "Standards from bodies such as TEQSA, OTC and AASW",
                "Upload your own accreditation template",
                "Evidence codes in each cell"
              ],
              "visual": "scene:cdMatrix",
              "still": true
            },
            {
              "title": "Benchmarking",
              "text": "Compare the course with three to five similar programs, with a short reason for each result.",
              "points": [
                "Credit points, outcomes, placement hours and fees",
                "The sector median on every measure",
                "Your points of difference called out"
              ],
              "visual": "scene:cdBench",
              "still": true
            }
          ],
          "ai": {
            "type": "ask",
            "title": "Ask Formee, inside every phase.",
            "label": "Ask Formee",
            "who": "Business proposal · Phase 1",
            "q": "Rewrite the selected passage at AQF Level 9 depth.",
            "a": "SCEI-HE proposes this Master of Occupational Therapy as a two-year, AQF Level 9 coursework qualification, accredited by the Occupational Therapy Council of Australia and New Zealand.",
            "sources": [
              "Course profile",
              "Industry scan",
              "OTC standards"
            ],
            "side": [
              [
                "file-text",
                "Course profile first",
                "Every draft reads the course name, AQF level, delivery mode and fees."
              ],
              [
                "users",
                "Notes into log entries",
                "Paste meeting notes and get consultation rows to check."
              ],
              [
                "scale",
                "Benchmarks with reasons",
                "Each comparison says how the course sits against the sector."
              ]
            ]
          },
          "extra": {
            "type": "handoff",
            "title": "Who signs off what.",
            "text": "AI drafts each section. The people responsible for the course approve it.",
            "cols": [
              "Team",
              "AI drafts",
              "The team signs off"
            ],
            "items": [
              [
                "Course director",
                "The business proposal and the course structure.",
                "Each phase before the next one opens."
              ],
              [
                "Academic staff",
                "Unit outcomes, weekly content, assessments and rubrics.",
                "Each unit before it moves to delivery."
              ],
              [
                "Academic board",
                "A proposal ready for review, with comments in place.",
                "The proposal, before the course is built."
              ],
              [
                "Quality and accreditation",
                "The mapping matrix and the benchmarking report.",
                "The evidence, before the package is submitted."
              ]
            ]
          },
          "faq": [
            [
              "Does AI design the course?",
              "No. AI drafts each section, and staff approve each phase before the next one opens."
            ],
            [
              "Which accreditation frameworks can we map to?",
              "Frameworks your course must meet, such as TEQSA and the AQF, and professional bodies such as OTC and AASW. You can also upload your own template."
            ],
            [
              "Where does the market data come from?",
              "Industry scans draw on job ads and workforce reports. The skills found feed the graduate attributes in Phase 2."
            ],
            [
              "What do we need to start?",
              "A course profile: name, AQF level, delivery mode, field of education and fees. Every AI draft reads it."
            ],
            [
              "Can we export the documents?",
              "Yes. Unit outlines export as Word documents, and Phase 4 produces study guides, marker guides and lecture decks."
            ]
          ],
          "order": [
            "journey",
            "features",
            "ai",
            "extra",
            "pricing",
            "faq"
          ]
        },
        "archived": [
          {
            "date": "2026-12-01",
            "reason": "Education row upgrade: copy from the Course Design build (FME_Course guide/Formee_Education_Course_Design_V3_17.html), new edCourse graphic (old one kept as edCourseV1).",
            "desc": "AI-assisted course design, with drafts that staff review and approve.",
            "highlights": [["AI-assisted course design", "AI support for planning and building courses."], ["Part of the education range", "Works alongside LMS and Grading in one place."]]
          },
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "desc": "AI-assisted course design for schools, colleges and course providers."
          }
        ]
      },
      {
        "slug": "grading",
        "rowScene": "edGrade",
        "name": "Marking & Grading Tool",
        "short": "Marking & Grading",
        "scene": "marking",
        "summary": "AI marking drafts, checked by teachers.",
        "desc": "AI drafts a mark and feedback for every rubric criterion. Markers make the call.",
        "brings": [
          ["AI-assisted grading", "AI support for the grading work educators do every week.", "wand-sparkles"],
          ["Part of the education range", "Sits alongside LMS and Course Design in one place.", "blocks"]
        ],
        "highlights": [
          [
            "Marked by criterion",
            "A draft score and comment for each rubric criterion, checked twice before a marker sees it.",
            "wand-sparkles"
          ],
          [
            "Markers stay in charge",
            "Accept, edit or reject each draft. Results go out only when the coordinator releases them.",
            "blocks"
          ]
        ],
        "archived": [
          {
            "date": "2026-12-01",
            "reason": "Education row upgrade: copy from the LMS marking build (docs/all-products-summary.md), new edGrade graphic (old one kept as edGradeV1).",
            "desc": "AI-assisted grading, with feedback teachers can review and edit.",
            "highlights": [["AI-assisted grading", "AI support for the grading work educators do every week."], ["Part of the education range", "Sits alongside LMS and Course Design in one place."]]
          },
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "summary": "AI-assisted grading."
          }
        ]
      }
    ],
    "c1": "var(--color-scale-blue-300)",
    "c2": "var(--color-brand-primary)",
    "archived": [
      {
        "date": "2026-11-28",
        "reason": "Rebuilt from the CEO LMS, SMS and Kids builds (docs/all-products-summary.md).",
        "tagline": "From school admin to young learners.",
        "desc": "From school admin to young learners: five AI tools for education, in one place."
      },
      {
        "date": "2026-11-30",
        "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
        "desc": "From a kids learning app to the systems that run a higher education provider: five AI tools for learning, teaching and student administration."
      }
    ]
  },
  {
    "id": "security",
    "banner": "assets/industries/security-banner.jpg",
    "icon": "shield-check",
    "name": "Security",
    "headline": "AI tools for Security.",
    "tagline": "Camera safety, robot guards and AI agent oversight.",
    "desc": "AI camera safety for service stations with BigBrother, robot guards watched by people with Aegis, oversight for the AI agents running your business with Watchdog, and work-zone safety robots with Iceman.",
    "comingSoon": false,
    "products": [
      {
        "slug": "bigbrother",
        "app": "https://bigbrother-dev.203-129-28-124.sslip.io",
        "rowScene": "bbSite",
        "heroVisual": true,
        "name": "BigBrother",
        "short": "BigBrother",
        "scene": "bsHero",
        "summary": "AI camera safety for service stations.",
        "desc": "An AI camera platform for multi-site service-station networks. Cameras and an on-site AI box watch the store and forecourt, rank each event by priority and send it to the store manager, the owner or a licensed monitoring centre, with evidence kept in Australia.",
        "highlights": [
          [
            "Staff duress alerts",
            "A silent code word or hold-up button reaches a monitoring centre.",
            "shield-alert"
          ],
          [
            "Forecourt watch",
            "Flags vehicles with no plates and watchlist matches at the pumps.",
            "cctv"
          ],
          [
            "Switch on what you need",
            "Every feature turns on or off per owner and per site.",
            "list-checks"
          ]
        ],
        "page": {
          "salesNote": "BigBrother is set up for each site with its cameras and on-site AI box, so the Formee team prices it with you.",
          "journey": {
            "type": "zones",
            "phone": "route",
            "title": "From camera to the right person.",
            "text": "Video is analysed in the store. Only events and short clips leave the site, and each one reaches the person who should act.",
            "links": [
              "Events and short clips only",
              "Sent by priority"
            ],
            "zones": [
              {
                "t": "In the store",
                "sub": "Cameras, on-site AI box and recorder",
                "icon": "store",
                "steps": [
                  [
                    "See and hear",
                    "Cameras and the on-site AI box analyse video in the store."
                  ],
                  [
                    "Detect",
                    "Only the features you switch on raise events."
                  ]
                ]
              },
              {
                "t": "Cloud in Australia",
                "sub": "Rules, incidents and evidence",
                "icon": "cloud",
                "steps": [
                  [
                    "Rank",
                    "Each event is scored from P1 to P4, and related events join one incident."
                  ],
                  [
                    "Keep",
                    "Snapshots and clips are saved, and locked under legal hold when needed."
                  ]
                ]
              },
              {
                "t": "People",
                "sub": "Store, owner and monitoring centre",
                "icon": "users",
                "steps": [
                  [
                    "Act",
                    "The right person is alerted, and alerts move up if nobody responds."
                  ],
                  [
                    "Review",
                    "Timelines, playback and summaries across every site."
                  ]
                ]
              }
            ]
          },
          "features": [
            {
              "title": "Alerts by priority",
              "text": "Four priority levels send each event to the right person, and move it up if nobody responds.",
              "points": [
                "A licensed monitoring centre verifies P1 events before police are called",
                "Automatic escalation when an alert is not acknowledged",
                "It never dials emergency services on its own"
              ],
              "visual": "scene:bsLadder",
              "still": true
            },
            {
              "title": "Incident timeline and evidence",
              "text": "Every incident gathers snapshots, clips, transcripts and notes in one place.",
              "points": [
                "Snapshots from before, during and after",
                "Frame-by-frame playback",
                "Legal hold, with every view logged"
              ],
              "visual": "scene:bsFilm",
              "still": true
            },
            {
              "title": "Switch features on per site",
              "text": "Owners choose which detections run at each site, and changes apply without a restart.",
              "points": [
                "On or off per owner or per site",
                "A warning when one feature depends on another",
                "Every change saved to the audit log"
              ],
              "visual": "scene:bsMatrix",
              "still": true
            },
            {
              "title": "Forecourt and vehicle watch",
              "text": "Plate reads, vehicles with no plates and a local watchlist with reasons and expiry dates.",
              "points": [
                "Alerts for covered or unreadable plates",
                "A watchlist where every entry expires",
                "Plate searches are logged"
              ],
              "visual": "scene:bsPlan",
              "still": true
            }
          ],
          "ai": {
            "type": "minis",
            "title": "Detection that runs on site.",
            "items": [
              [
                "Detection on site",
                "Video is analysed on the site box, so detection keeps running if the internet drops.",
                "bsMiniOffline"
              ],
              [
                "Code-word listening",
                "A secret staff phrase raises a silent alert, without the audio being kept.",
                "bsMiniVoice"
              ],
              [
                "Blind-spot map",
                "See what each camera covers, and get a warning when a key area goes unwatched.",
                "bsMiniCover"
              ],
              [
                "Daily summary",
                "Each morning, yesterday’s incidents across every site in one email.",
                "bsMiniDaily"
              ]
            ]
          },
          "extra": {
            "title": "Built for service-station networks.",
            "text": "One platform, from the forecourt to head office.",
            "items": [
              [
                "network",
                "Owners and directors",
                "One view of risk across the network, and the features each site runs.",
                "Photo: owner with a tablet by the forecourt window",
                "assets/tools/bigbrother-photo-1.jpg"
              ],
              [
                "users",
                "Store and area managers",
                "Alerts on the phone for the issues their sites need to act on.",
                "Photo: two managers checking an alert on a phone in the shop",
                "assets/tools/bigbrother-photo-2.jpg"
              ],
              [
                "graduation-cap",
                "Monitoring centres",
                "Verified P1 events with live context, ready for a call to police.",
                "Photo: monitoring centre operator with a headset at a desk",
                "assets/tools/bigbrother-photo-3.jpg"
              ]
            ]
          },
          "faq": [
            [
              "Does BigBrother use face recognition?",
              "No. Detections use movement and appearance, not identity."
            ],
            [
              "Will it call the police automatically?",
              "No. P1 alerts go to a licensed monitoring centre, where a person checks what is happening and makes the call."
            ],
            [
              "Where is footage kept?",
              "On the recorder at each site and in Microsoft Azure Australia regions. Only events and short clips go to the cloud, and clips are deleted after a set time unless they are on legal hold."
            ],
            [
              "Can it listen for a code word?",
              "Yes, where state surveillance laws allow it, and only after staff are told and signs are in place."
            ],
            [
              "How do we start?",
              "With a conversation with the Formee team, then a pilot at a few sites, where each detection is tuned before sites rely on it."
            ]
          ],
          "order": [
            "journey",
            "features",
            "principles",
            "ai",
            "extra",
            "pricing",
            "faq"
          ],
          "principles": {
            "type": "rules",
            "title": "Rules BigBrother always keeps.",
            "items": [
              [
                "shield-check",
                "No face recognition.",
                "Detections use movement and appearance, never identity."
              ],
              [
                "headset",
                "No automatic police calls.",
                "A licensed monitoring centre checks P1 events, and a person makes the call."
              ],
              [
                "lock",
                "Full footage stays in the store.",
                "Only events and short clips go to the cloud, and evidence is locked when needed."
              ]
            ]
          }
        },
        "archived": [
          {
            "date": "2026-11-28",
            "reason": "Replaced with copy based on the CEO product documents (docs/all-products-summary.md); restore by copying these fields back.",
            "summary": "AI video security and monitoring.",
            "desc": "BigBrother watches every camera for you, spots what matters and sends the right person a clip, so your team stops watching screens and starts responding.",
            "highlights": [
              [
                "Every camera in one view",
                "See all your sites and cameras live in one place, on any device.",
                "cctv"
              ],
              [
                "AI spots what matters",
                "Set zones and hours, and BigBrother flags people, vehicles or open doors where they should not be.",
                "radar"
              ],
              [
                "Alerts with the clip attached",
                "The right person gets an alert with a short clip, so they can act in seconds.",
                "shield-alert"
              ]
            ]
          },
          {
            "date": "2026-11-28",
            "reason": "Rebuilt from the CEO BigBrother Build (service stations); the earlier page was generic camera security.",
            "scene": "bbHero",
            "desc": "Turns existing CCTV into live safety sensors that alert the right person by priority, with one dashboard for every site.",
            "page": {
              "journey": {
                "type": "flow",
                "title": "From camera to the right person.",
                "steps": [
                  [
                    "Connect cameras",
                    "Add the cameras you already have, across every site.",
                    []
                  ],
                  [
                    "Set zones and rules",
                    "Choose areas, hours and what counts as unusual.",
                    []
                  ],
                  [
                    "AI watches every feed",
                    "BigBrother checks every camera around the clock.",
                    []
                  ],
                  [
                    "Alert with a clip",
                    "The right person gets a short clip of what happened.",
                    []
                  ],
                  [
                    "Review and report",
                    "Every alert is logged, with what was done about it.",
                    []
                  ]
                ]
              },
              "features": [
                {
                  "title": "Every camera in one view",
                  "text": "See every site and camera live in one place, and jump straight to the one that needs attention.",
                  "points": [
                    "Cameras from every site in one view",
                    "Works with the cameras you already have",
                    "Open on a laptop, tablet or phone"
                  ],
                  "visual": "scene:bbWall"
                },
                {
                  "title": "AI spots what matters",
                  "text": "Tell BigBrother what matters at each spot and when, and it flags only that, not every passing shadow.",
                  "points": [
                    "Rules by area and time of day",
                    "People, vehicles and doors left open",
                    "Fewer false alarms over time"
                  ],
                  "visual": "scene:bbDetect"
                },
                {
                  "title": "Alerts with the clip attached",
                  "text": "Each alert comes with a short clip and goes to the person on shift, then up the line if nobody responds.",
                  "points": [
                    "A short clip with every alert",
                    "Sent to the person on shift",
                    "Logged with who responded and when"
                  ],
                  "visual": "scene:bbAlert"
                },
                {
                  "title": "Privacy built in",
                  "text": "Decide what is recorded, how long it is kept and who can see it.",
                  "points": [
                    "Face blurring where you need it",
                    "Footage kept only as long as you choose",
                    "Access limited to the people you name"
                  ],
                  "visual": "scene:bbPrivacy"
                }
              ],
              "ai": {
                "title": "AI where it saves time.",
                "items": [
                  [
                    "radar",
                    "Rules that fit your site",
                    "Set areas and hours once, and AI ignores everyday movement."
                  ],
                  [
                    "clock",
                    "Alerts in seconds",
                    "Something happens, and the right person knows straight away."
                  ],
                  [
                    "list-checks",
                    "Fewer false alarms",
                    "Alerts you dismiss teach BigBrother what to ignore."
                  ],
                  [
                    "file-text",
                    "Shift reports written for you",
                    "A short summary of every alert and what was done."
                  ]
                ]
              },
              "extra": {
                "title": "Built for sites like yours.",
                "text": "From a single shop to campuses with many buildings.",
                "items": [
                  [
                    "building-2",
                    "Shops and warehouses",
                    "Loading docks, store rooms and car parks watched after hours.",
                    "Photo: warehouse",
                    "assets/industries/security.jpg"
                  ],
                  [
                    "school",
                    "Schools and campuses",
                    "Gates and grounds watched, with privacy settings for students and staff.",
                    "Photo: campus",
                    "assets/industries/education.jpg"
                  ],
                  [
                    "baby",
                    "Childcare centres",
                    "Entrances watched and visitors checked, with footage kept private.",
                    "Photo: childcare centre",
                    "assets/industries/childcare.jpg"
                  ]
                ]
              },
              "faq": [
                [
                  "Do I need new cameras?",
                  "No. BigBrother is designed to work with the cameras you already have. The Formee team checks your setup with you first."
                ],
                [
                  "Who sees the footage?",
                  "Only the people you choose. You also decide how long footage is kept and where faces are blurred."
                ],
                [
                  "What happens when nobody responds to an alert?",
                  "It goes to the next person on your list, and everything is logged."
                ],
                [
                  "How can I try BigBrother?",
                  "Start a 14-day free trial, or contact the Formee team with any questions."
                ]
              ]
            }
          },
          {
            "date": "2026-11-28",
            "reason": "Real product screen (user 11/28)",
            "page.features.0.visual": "scene:bsRoute"
          },
          {
            "date": "2026-11-28",
            "reason": "Real product screen (user 11/28)",
            "page.features.1.visual": "scene:bsIncident"
          },
          {
            "date": "2026-11-28",
            "reason": "Real product screen (user 11/28)",
            "page.features.2.visual": "scene:bsSwitch"
          },
          {
            "date": "2026-11-28",
            "reason": "Real product screen (user 11/28)",
            "page.features.3.visual": "scene:bsForecourt"
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" titles (user 11/28)",
            "page.ai.title": "AI on site, people in charge."
          },
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "heroShot": "assets/shots/bigbrother-overview.png",
            "page.features.0.visual": "shot:assets/shots/bigbrother-incidents.png",
            "page.features.1.visual": "shot:assets/shots/bigbrother-timeline.png",
            "page.features.2.visual": "shot:assets/shots/bigbrother-features.png",
            "page.features.3.visual": "shot:assets/shots/bigbrother-watchlist.png",
            "desc": "An AI camera platform for multi-site service-station networks. Cameras and an on-site AI box watch the store and forecourt, rank each event by priority and send it to the store manager, the owner or a licensed monitoring centre.",
            "page.faq.2.1": "On the recorder at each site. Only events and short clips go to the cloud, and clips are deleted after a set time unless they are on legal hold."
          },
          {
            "date": "2026-11-30",
            "reason": "BigBrother page reworked like LMS/SMS/Lumina (user 11/30): zones journey, new still feature visuals, mini-visual bento, typographic rules, photo placeholders.",
            "page.journey": {
              "type": "flow",
              "title": "From camera to the right person.",
              "steps": [
                [
                  "See and hear",
                  "Cameras and the on-site AI box analyse video in the store, so footage stays on site.",
                  [
                    "Live cameras",
                    "Health"
                  ]
                ],
                [
                  "Detect",
                  "Only the features you switch on raise events.",
                  [
                    "Features"
                  ]
                ],
                [
                  "Rank",
                  "Rules score each event from P1 to P4 and group related events into one incident.",
                  [
                    "Alerts and escalations"
                  ]
                ],
                [
                  "Act",
                  "The right person is alerted, and snapshots are saved under legal hold.",
                  [
                    "Incidents",
                    "Saved evidence"
                  ]
                ],
                [
                  "Review",
                  "Timelines, playback and summaries across every site.",
                  [
                    "Timeline",
                    "Analytics"
                  ]
                ]
              ]
            },
            "page.ai": {
              "title": "Detection that runs on site.",
              "items": [
                [
                  "bot",
                  "Detection on site",
                  "Video is analysed on the site box, so detection keeps running if the internet drops."
                ],
                [
                  "megaphone",
                  "Code-word listening",
                  "A secret staff phrase raises a silent alert, without the audio being kept."
                ],
                [
                  "radar",
                  "Blind-spot map",
                  "See what each camera covers, and get a warning when a key area goes unwatched."
                ],
                [
                  "file-text",
                  "Daily summary",
                  "Each morning, yesterday’s incidents across every site in one email."
                ]
              ]
            },
            "page.extra": {
              "title": "Built for service-station networks.",
              "text": "One platform, from the forecourt to head office.",
              "items": [
                [
                  "building-2",
                  "Owners and directors",
                  "One view of risk across the network, and the features each site runs.",
                  "Photo: owner at a dashboard"
                ],
                [
                  "users",
                  "Store and area managers",
                  "Alerts on the phone for the issues their sites need to act on.",
                  "Photo: night shift at the counter"
                ],
                [
                  "graduation-cap",
                  "Monitoring centres",
                  "Verified P1 events with live context, ready for a call to police.",
                  "Photo: monitoring centre"
                ]
              ]
            },
            "page.principles": {
              "title": "Rules BigBrother always keeps.",
              "items": [
                [
                  "shield-check",
                  "No face recognition",
                  "Detections use movement and appearance, never identity."
                ],
                [
                  "headset",
                  "People call the police",
                  "A licensed monitoring centre checks P1 events and makes the call."
                ],
                [
                  "lock",
                  "Footage stays on site",
                  "Only events and short clips leave the store, and evidence is locked when needed."
                ]
              ]
            },
            "page.order": [
              "journey",
              "features",
              "principles",
              "ai",
              "extra",
              "pricing",
              "faq"
            ],
            "page.features.visuals": [
              "scene:bsRoute",
              "scene:bsIncident",
              "scene:bsSwitch",
              "scene:bsForecourt"
            ]
          }
        ],
        "pricing": "contact"
      },
      {
        "slug": "security-watchdog",
        "app": "https://watchdog-dev.formee.com",
        "rowScene": "wdGateRow",
        "heroVisual": true,
        "name": "Watchdog",
        "short": "Watchdog",
        "scene": "wdHero",
        "summary": "Oversight for the AI agents running your business.",
        "desc": "Your AI agents are fast. Watchdog keeps them in check: it routes their model and tool calls through one checkpoint, holds anything that touches money, staff records or personal data, and alerts the right person to decide.",
        "highlights": [
          [
            "Hold before it happens",
            "Risky tool calls wait for a person to approve.",
            "shield-alert"
          ],
          [
            "One switch to stop",
            "Pause one agent or every agent from the dashboard.",
            "shield-x"
          ],
          [
            "Tamper-evident record",
            "Every event, alert and decision in a chained audit log.",
            "file-check"
          ]
        ],
        "page": {
          "journey": {
            "type": "modes",
            "title": "From set-up to a morning report.",
            "text": "Nothing is blocked on day one. Watchdog records first, and holds risky actions only once you switch a rule on.",
            "switchAt": 2,
            "switchLabel": "Switch on when ready",
            "demo": {
              "who": "Invoice bot",
              "rows": [
                ["Read invoices", 0],
                ["Pay over $5,000", 1],
                ["Change supplier details", 1]
              ]
            },
            "segments": [
              {
                "t": "Set up",
                "sub": "Once",
                "tone": "base",
                "steps": [
                  [
                    "Pick your software",
                    "Choose an industry template and tick the software and devices your agents use."
                  ],
                  [
                    "Set what agents may do",
                    "For each agent: what is allowed, what needs approval and what it must never do."
                  ]
                ]
              },
              {
                "t": "Shadow mode",
                "sub": "Records only",
                "tone": "shadow",
                "steps": [
                  [
                    "Watch quietly first",
                    "New rules only record, and learn what normal looks like."
                  ]
                ]
              },
              {
                "t": "Enforce mode",
                "sub": "Holds risky actions",
                "tone": "live",
                "steps": [
                  [
                    "Hold and alert",
                    "An agent outside its checklist is paused, and the right person is told."
                  ],
                  [
                    "Review every morning",
                    "A daily report, and a record that cannot be quietly edited."
                  ]
                ]
              }
            ]
          },
          "features": [
            {
              "title": "A checklist for every agent",
              "text": "Write down what each agent may do, what needs a person and what it must never do.",
              "points": [
                "Allowed, needs approval and never, per action",
                "Limits on spending and exports",
                "Every change versioned and logged"
              ],
              "visual": "scene:wdRules",
              "still": true
            },
            {
              "title": "Approvals and a kill switch",
              "text": "When an agent steps outside its checklist, it is paused and a person chooses what happens next.",
              "points": [
                "Approve once, resume or keep paused",
                "Kill revokes all of an agent’s access",
                "Pause every agent in one click"
              ],
              "visual": "scene:wdHold",
              "still": true
            },
            {
              "title": "Alerts that move up the chain",
              "text": "The right people hear about it by SMS, push, email or chat, and it escalates if no one answers.",
              "points": [
                "Four severity levels, from P1 to P4",
                "Escalation timers for each level",
                "Critical alerts ignore quiet hours"
              ],
              "visual": "scene:wdLadder",
              "still": true
            },
            {
              "title": "Daily report and audit log",
              "text": "A morning summary of what your agents did, with a record that shows if anything was changed.",
              "points": [
                "A report every morning",
                "A chained audit log you can verify",
                "Export to CSV for your auditors"
              ],
              "visual": "scene:wdChain",
              "still": true
            }
          ],
          "ai": {
            "type": "minis",
            "title": "Checks that run before agents act.",
            "items": [
              [
                "One checkpoint",
                "Every model call and tool call passes through one place before it goes ahead.",
                "wdMiniGate"
              ],
              [
                "Personal data masked",
                "Names, phone numbers and ID numbers are masked in alerts and evidence.",
                "wdMiniMask"
              ],
              [
                "Learns what is normal",
                "Shadow mode builds a baseline before anything is blocked.",
                "wdMiniBase"
              ],
              [
                "A second opinion",
                "An optional AI reviewer can flag unclear cases for a person, but never clear them.",
                "wdMiniReview"
              ]
            ]
          },
          "extra": {
            "title": "Built for the people who answer for AI.",
            "text": "Whoever owns the risk sees it first.",
            "items": [
              [
                "shield-check",
                "IT and security leads",
                "See every AI agent in one place, and stop any of them fast.",
                "Photo: IT lead at a dashboard",
                "assets/tools/watchdog-photo-1.jpg"
              ],
              [
                "coins",
                "Finance and HR owners",
                "Payments, bank details and payroll changes wait for your approval.",
                "Photo: phone with an approval request on a desk",
                "assets/tools/watchdog-photo-2.jpg"
              ],
              [
                "network",
                "IT service providers",
                "Set up oversight for each client from an industry template.",
                "Photo: service desk team",
                "assets/tools/watchdog-photo-3.jpg"
              ]
            ]
          },
          "faq": [
            [
              "What does Watchdog watch?",
              "AI agents that call models or tools through its checkpoint, plus activity reported by the systems you connect, such as accounting and HR software."
            ],
            [
              "Can it stop an action before it happens?",
              "Yes, for actions that pass through its checkpoint. For changes it only sees in another system’s log, it pauses the agent and alerts you straight after."
            ],
            [
              "Will it block things on day one?",
              "No. New rules start in shadow mode, which only records, until you switch them on."
            ],
            [
              "What happens if Watchdog itself goes down?",
              "High-risk agents are paused rather than left running unwatched."
            ],
            [
              "Does a person stay in charge?",
              "Yes. An optional AI reviewer can only flag cases for a person. Approving, resuming or killing an agent is always a human decision."
            ],
            [
              "Which systems does it connect to?",
              "Accounting software, HR systems, Microsoft 365 and endpoint tools connect directly. Other systems connect through the event API."
            ]
          ],
          "order": [
            "statement",
            "journey",
            "features",
            "ai",
            "extra",
            "pricing",
            "faq"
          ],
          "statement": {
            "title": "Risky agent actions, held and on the record.",
            "items": [
              [
                "shield-alert",
                "Hold before it happens"
              ],
              [
                "shield-x",
                "Kill switch"
              ],
              [
                "radar",
                "Shadow mode first"
              ],
              [
                "file-check",
                "Chained audit log"
              ]
            ]
          }
        },
        "archived": [
          {
            "date": "2026-11-28",
            "reason": "Replaced with copy based on the CEO product documents (docs/all-products-summary.md); restore by copying these fields back.",
            "summary": "AI watchdog for your security.",
            "desc": "Security Watchdog keeps an eye on your whole security setup: it checks cameras, doors and alarms are working, flags unusual activity and makes sure every alert reaches someone.",
            "highlights": [
              [
                "Your setup, always checked",
                "Cameras, doors, alarms and recorders checked around the clock, with a warning the moment something stops working.",
                "activity"
              ],
              [
                "Unusual activity flagged",
                "AI learns what normal looks like at each site and tells you when something is different.",
                "shield-alert"
              ],
              [
                "Nothing left unanswered",
                "Alerts move up your list until someone responds, and every incident is recorded.",
                "list-checks"
              ]
            ]
          },
          {
            "date": "2026-11-28",
            "reason": "Rebuilt from the CEO watchdog folder (AI agent oversight); the earlier page described camera and door monitoring.",
            "scene": "swHero",
            "desc": "Watches every AI agent you use, holds risky actions for a person to approve, and can pause or stop an agent at any time.",
            "page": {
              "journey": {
                "type": "flow",
                "title": "Keep watch over your whole setup.",
                "steps": [
                  [
                    "Connect your systems",
                    "Cameras, doors, alarms and recorders across every site.",
                    []
                  ],
                  [
                    "Check health",
                    "Every device is checked around the clock.",
                    []
                  ],
                  [
                    "Spot the unusual",
                    "AI learns what normal looks like and flags what is not.",
                    []
                  ],
                  [
                    "Escalate",
                    "Alerts move up your list until someone responds.",
                    []
                  ],
                  [
                    "Report",
                    "Weekly reports for the owner, with every incident.",
                    []
                  ]
                ]
              },
              "features": [
                {
                  "title": "Your security setup, always checked",
                  "text": "Security Watchdog checks every camera, door, alarm and recorder, and tells you as soon as something stops working.",
                  "points": [
                    "Health of every device on every site",
                    "A warning when a camera goes offline",
                    "Recording time checked, so footage is there when you need it"
                  ],
                  "visual": "scene:swHealth"
                },
                {
                  "title": "Unusual activity flagged",
                  "text": "It learns the normal pattern at each site and flags what stands out, like a door opening far more often than usual.",
                  "points": [
                    "A normal pattern for each site",
                    "Alerts when activity is out of the ordinary",
                    "Works alongside BigBrother's camera alerts"
                  ],
                  "visual": "scene:swPattern"
                },
                {
                  "title": "The right person, every time",
                  "text": "Set who hears about what, and when. If nobody responds, the alert moves to the next person.",
                  "points": [
                    "Escalation rules by site and time",
                    "Each step timed and logged",
                    "The owner told only when it matters"
                  ],
                  "visual": "scene:swEscalate"
                },
                {
                  "title": "Incident records and reports",
                  "text": "Every alert and what was done about it, kept in one record, with a weekly report for the owner.",
                  "points": [
                    "One record for every incident",
                    "Response times for each site",
                    "A weekly report by email"
                  ],
                  "visual": "scene:swReport"
                }
              ],
              "ai": {
                "title": "AI where it saves time.",
                "items": [
                  [
                    "activity",
                    "Learns what normal looks like",
                    "Each site gets its own pattern, so alerts are about real changes."
                  ],
                  [
                    "shield-check",
                    "Problems found before they matter",
                    "An offline camera is found today, not after an incident."
                  ],
                  [
                    "users",
                    "Alerts that find a person",
                    "Nobody has to watch a dashboard to know something is wrong."
                  ],
                  [
                    "file-text",
                    "Reports written for you",
                    "A weekly summary of incidents and response times."
                  ]
                ]
              },
              "extra": {
                "title": "Built for sites like yours.",
                "text": "For organisations with more than one site to look after.",
                "items": [
                  [
                    "building-2",
                    "Offices and warehouses",
                    "Doors, alarms and cameras checked across every building.",
                    "Photo: warehouse",
                    "assets/industries/security.jpg"
                  ],
                  [
                    "school",
                    "Schools and campuses",
                    "Every building on campus checked, with the right staff told.",
                    "Photo: campus",
                    "assets/industries/education.jpg"
                  ],
                  [
                    "heart-pulse",
                    "Aged care and health",
                    "Entrances and alarms checked day and night.",
                    "Photo: aged care",
                    "assets/industries/health.jpg"
                  ]
                ]
              },
              "faq": [
                [
                  "How is it different from BigBrother?",
                  "BigBrother watches camera footage. Security Watchdog watches your whole security setup: whether devices work, what is unusual and whether alerts are answered. They work well together."
                ],
                [
                  "Does it work with our existing systems?",
                  "It is designed to connect to the cameras, doors and alarms you already have. The Formee team checks your setup with you first."
                ],
                [
                  "Who gets told when something happens?",
                  "You decide, by site and time of day. If someone does not respond, the alert moves to the next person."
                ],
                [
                  "How can I try Security Watchdog?",
                  "Start a 14-day free trial, or contact the Formee team with any questions."
                ]
              ]
            }
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" titles (user 11/28)",
            "page.statement": {
              "title": "Your agents do the work. You keep the final say.",
              "items": [
                [
                  "shield-alert",
                  "Hold before it happens"
                ],
                [
                  "shield-x",
                  "Kill switch"
                ],
                [
                  "radar",
                  "Shadow mode first"
                ],
                [
                  "file-check",
                  "Chained audit log"
                ]
              ]
            }
          },
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "name": "Security Watchdog",
            "short": "Security Watchdog",
            "desc": "Your AI agents are fast. Security Watchdog keeps them in check: it routes their model and tool calls through one checkpoint, holds anything that touches money, staff records or personal data, and alerts the right person to decide.",
            "page.faq.0.0": "What does Security Watchdog watch?",
            "page.faq.3.0": "What happens if Security Watchdog itself goes down?",
            "page.statement.title": "Every agent action, checked and on the record."
          },
          {
            "date": "2026-11-30",
            "reason": "Watchdog page reworked like the other tool pages (user 11/30): shadow/enforce mode track, new still feature visuals, mini-visual AI cards.",
            "page.journey": {
              "type": "flow",
              "title": "From set-up to a morning report.",
              "steps": [
                [
                  "Pick your software",
                  "Choose an industry template and tick the software and devices your agents use.",
                  [
                    "Set up"
                  ]
                ],
                [
                  "Set what agents may do",
                  "For each agent, list what is allowed, what needs approval and what it must never do.",
                  [
                    "Agents",
                    "Severity rules"
                  ]
                ],
                [
                  "Watch quietly first",
                  "New rules start in shadow mode, which records activity and learns what normal looks like.",
                  [
                    "Watchdogs"
                  ]
                ],
                [
                  "Hold and alert",
                  "When an agent steps outside its checklist, it is paused and the right person is told.",
                  [
                    "Approvals",
                    "Alert people"
                  ]
                ],
                [
                  "Review every morning",
                  "A daily report sums up what your agents did, with a record that cannot be quietly edited.",
                  [
                    "Daily reports",
                    "Audit log"
                  ]
                ]
              ]
            },
            "page.ai": {
              "title": "Checks that run before agents act.",
              "items": [
                [
                  "bot",
                  "One checkpoint",
                  "Every model call and tool call passes through one place before it goes ahead."
                ],
                [
                  "lock",
                  "Personal data masked",
                  "Names, phone numbers and ID numbers are masked in alerts and evidence."
                ],
                [
                  "radar",
                  "Learns what is normal",
                  "Shadow mode builds a baseline before anything is blocked."
                ],
                [
                  "scale",
                  "A second opinion",
                  "An optional AI reviewer can flag unclear cases for a person, but never clear them."
                ]
              ]
            },
            "page.order": [
              "features",
              "statement",
              "journey",
              "ai",
              "extra",
              "pricing",
              "faq"
            ],
            "page.features.visuals": [
              "scene:wdChecklist",
              "scene:wdApprove",
              "scene:wdEscalate",
              "scene:wdReport"
            ]
          }
        ]
      },
      {
        "slug": "aegis",
        "app": "https://aegis-dev.formee.com",
        "rowScene": "agPatrol",
        "name": "Aegis",
        "short": "Aegis",
        "scene": "agHero",
        "heroVisual": true,
        "pricing": "contact",
        "summary": "Robot security guards, watched by people.",
        "desc": "Aegis puts a robot at your front desk and patrol robots around your site. A remote operations team watches over them, checks each alert and writes up what happened, so your own team responds only to real events.",
        "highlights": [
          [
            "Robot patrols",
            "Scheduled and random routes, with checkpoints and a patrol log.",
            "radar"
          ],
          [
            "24/7 operations team",
            "Trained operators check every alert before anyone acts.",
            "headset"
          ],
          [
            "Exam support",
            "Flags for the chief invigilator, who always decides.",
            "school"
          ]
        ],
        "page": {
          "salesNote": "Aegis is a monthly service that includes the robots, the software and the operations team. The Formee team surveys your site and prices it with you.",
          "journey": {
            "type": "flow",
            "title": "From site survey to a morning report.",
            "steps": [
              [
                "Survey and map",
                "The Formee team walks the site and maps routes, checkpoints, lifts and doors.",
                [
                  "Sites",
                  "Maps"
                ]
              ],
              [
                "Patrol on schedule",
                "Robots follow scheduled and random routes and check in at each point.",
                [
                  "Patrols",
                  "Checkpoints"
                ]
              ],
              [
                "Detect and check",
                "Alerts are checked again, then reviewed by an operator with live video.",
                [
                  "Alerts",
                  "Live view"
                ]
              ],
              [
                "Respond",
                "The operator talks down, sends a guard or escalates, depending on the event.",
                [
                  "Escalation",
                  "Guard app"
                ]
              ],
              [
                "Report",
                "Every incident gets a timeline, clips and a report the operator approves.",
                [
                  "Incidents",
                  "Patrol log"
                ]
              ]
            ]
          },
          "features": [
            {
              "title": "Robot patrols",
              "text": "Robots follow scheduled and random routes, pass through lifts and doors, and log every checkpoint.",
              "points": [
                "Scheduled and random routes",
                "Lift and door passage",
                "A patrol log you can export"
              ],
              "visual": "scene:agPatrol"
            },
            {
              "title": "Front desk and visitors",
              "text": "A robot at reception checks visitors in and lets their host know.",
              "points": [
                "QR code and badge check-in",
                "Visitors registered ahead of time",
                "Hosts told when guests arrive"
              ],
              "visual": "scene:agVisitor"
            },
            {
              "title": "One operations console",
              "text": "One screen for robots, alerts and live video, with a trained operator in charge.",
              "points": [
                "An alert queue by severity",
                "Live video and talk-down",
                "Every action logged"
              ],
              "visual": "scene:agConsole"
            },
            {
              "title": "Exam invigilation",
              "text": "Robots move through the exam hall and send flags with clips to the chief invigilator.",
              "points": [
                "Rounds that follow the seat plan",
                "Clips sent to staff",
                "A person always decides"
              ],
              "visual": "scene:agExam"
            }
          ],
          "ai": {
            "title": "What the AI picks up on patrol.",
            "items": [
              [
                "radar",
                "Detection on site",
                "Spots people in restricted areas, doors left open and signs of heat or smoke."
              ],
              [
                "circle-check",
                "A second check",
                "Alerts are checked again before they reach an operator."
              ],
              [
                "file-text",
                "Report drafts",
                "The incident timeline is drafted for an operator to approve."
              ],
              [
                "shield-check",
                "Privacy first",
                "Faces are blurred by default, and facial recognition is off."
              ]
            ]
          },
          "extra": {
            "title": "Built for busy sites.",
            "text": "Where people come and go, day and night.",
            "items": [
              [
                "school",
                "Campuses",
                "Cover libraries, lobbies and car parks after hours.",
                "Photo: patrol robot in a campus library",
                "assets/tools/aegis-photo-1.jpg"
              ],
              [
                "clipboard-check",
                "Exam centres",
                "Give invigilators an extra set of eyes in large halls.",
                "Photo: exam hall",
                "assets/tools/aegis-photo-2.jpg"
              ],
              [
                "building-2",
                "Offices and towers",
                "Welcome visitors and patrol floors after hours.",
                "Photo: robot greeting a visitor in an office lobby",
                "assets/tools/aegis-photo-3.jpg"
              ]
            ]
          },
          "faq": [
            [
              "Does the robot act on its own?",
              "No. It observes and reports. A trained operator checks each alert and decides what happens next."
            ],
            [
              "Does Aegis use facial recognition?",
              "It is off by default. Faces are blurred unless a site has a documented legal basis and turns it on."
            ],
            [
              "Will a robot accuse a student in an exam?",
              "No. It sends flags and clips to the chief invigilator, who makes every decision."
            ],
            [
              "Which robots does it work with?",
              "Aegis is built to run robots from several makers in one console. The models for your site are confirmed during the survey."
            ],
            [
              "Where is our data kept?",
              "Aegis is designed to keep each client’s data in its home country. Hosting is confirmed during set-up."
            ]
          ],
          "order": [
            "statement",
            "features",
            "journey",
            "extra",
            "ai",
            "pricing",
            "faq"
          ],
          "statement": {
            "title": "A guard service watched around the clock.",
            "text": "Every alert is checked by a trained operator before anyone acts.",
            "items": [
              [
                "radar",
                "Patrols"
              ],
              [
                "id-card",
                "Front desk"
              ],
              [
                "headset",
                "Operations team"
              ],
              [
                "school",
                "Exam support"
              ]
            ]
          }
        },
        "archived": [
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" titles (user 11/28)",
            "page.ai.title": "AI that spots, people who decide."
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" titles (user 11/28)",
            "page.statement": {
              "title": "Robots on patrol. People in charge.",
              "text": "Every alert is checked by a trained operator before anyone acts.",
              "items": [
                [
                  "radar",
                  "Patrols"
                ],
                [
                  "id-card",
                  "Front desk"
                ],
                [
                  "headset",
                  "Operations team"
                ],
                [
                  "school",
                  "Exam support"
                ]
              ]
            }
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" lines (user 11/28)",
            "highlights.1": [
              "People decide",
              "Operators check every alert before anyone acts.",
              "headset"
            ]
          }
        ]
      },
      {
        "slug": "iceman",
        "app": "https://iceman-dev.203-129-28-124.sslip.io",
        "name": "Iceman",
        "short": "Iceman",
        "rowScene": "icRow",
        "scene": "icRow",
        "pricing": "contact",
        "summary": "A work-zone robot that switches between road-work roles.",
        "desc": "One humanoid robot designed to hold the STOP/SLOW sign, set out cones, carry materials, clear ice and drive site vehicles, with every role switch checked first and a person able to stop it at any time.",
        "highlights": [
          [
            "Five roles, one robot",
            "Signalling, traffic cones, carrying, ice clearing and site driving.",
            "repeat"
          ],
          [
            "STOP by default",
            "Designed to turn the sign to STOP on any fault, and never to show SLOW at both ends.",
            "octagon-x"
          ],
          [
            "People in control",
            "Every role switch is checked, and supervisors can stop one robot or all of them.",
            "shield-check"
          ]
        ],
        "page": {
          "order": ["statement", "places", "features", "journey", "principles", "pricing", "faq"],
          "places": {
            "title": "Built for live road work.",
            "text": "The work zone, the crew and the traffic around them.",
            "items": [
              {
                "chip": "Work zone",
                "brief": "A road-work zone on a suburban road with traffic cones and barriers lining a closed lane, morning light, no robot shown",
                "src": "assets/crm/iceman-1.jpg"
              },
              {
                "chip": "The crew",
                "brief": "A road crew in hi-vis vests working on fresh asphalt, a roller behind them, nobody looking at the camera",
                "src": "assets/crm/iceman-2.jpg"
              },
              {
                "chip": "Traffic control",
                "brief": "A lane closure at dusk with flashing arrow board and cones, cars passing slowly in the open lane, no readable signs",
                "src": "assets/crm/iceman-3.jpg"
              }
            ]
          },
          "salesNote": "Iceman is planned for each site with its robots, approvals and traffic plan, so the Formee team plans and prices it with you.",
          "statement": {
            "title": "Five roles, one robot.",
            "text": "Road work needs people standing in traffic. Iceman is designed to take on these roles one at a time.",
            "items": [
              [
                "octagon-x",
                "STOP/SLOW signs"
              ],
              [
                "traffic-cone",
                "Cones and zone guard"
              ],
              [
                "package",
                "Carrying"
              ],
              [
                "snowflake",
                "Ice clearing"
              ],
              [
                "truck",
                "Site vehicles"
              ]
            ]
          },
          "features": [
            {
              "title": "STOP/SLOW signalling",
              "text": "Two robots run each end of a lane closure, with layered checks designed so both ends never show SLOW.",
              "points": [
                "Signed handover between the two ends",
                "Turns to STOP if the link drops",
                "Green time follows the queue, within set limits"
              ],
              "visual": "scene:icSignal",
              "still": true
            },
            {
              "title": "Cones and zone guard",
              "text": "Sets out a cone taper from the traffic plan, checks each cone and warns workers about vehicles entering the zone.",
              "points": [
                "Each cone position checked",
                "Alerts to workers' wearables and a horn",
                "Approved site plant does not raise alarms"
              ],
              "visual": "scene:icZone",
              "still": true
            },
            {
              "title": "Carrying and ice clearing",
              "text": "Moves materials around the site and clears ice from ramps and paths.",
              "points": [
                "Slows near people, stops if someone is close",
                "Refuses loads above the cart rating",
                "Spreading logged for every square metre"
              ],
              "visual": "scene:icWork",
              "still": true
            },
            {
              "title": "Site vehicles",
              "text": "Drives site vehicles inside a geofence, with a separate stop unit on the vehicle.",
              "points": [
                "Controlled stop at the fence",
                "Independent stop if the robot freezes",
                "Public roads locked without an approval"
              ],
              "visual": "scene:icDrive",
              "still": true
            }
          ],
          "journey": {
            "type": "gates",
            "title": "Checked before every role switch.",
            "text": "Before the robot changes role, the same checks run. If one fails, it stays as it is.",
            "askLabel": "Robot wants to",
            "cols": [
              [
                "wrench",
                "Tool attached"
              ],
              [
                "file-check",
                "Approvals"
              ],
              [
                "users",
                "Roster"
              ],
              [
                "snowflake",
                "Weather"
              ],
              [
                "id-card",
                "Role licence"
              ]
            ],
            "cases": [
              {
                "ask": "Switch to STOP/SLOW",
                "sub": "Lane 2, end A",
                "checks": [
                  [
                    "ok",
                    "Paddle fitted"
                  ],
                  [
                    "ok",
                    "Traffic plan approved"
                  ],
                  [
                    "ok",
                    "Supervisor on shift"
                  ],
                  [
                    "ok",
                    "Within limits"
                  ],
                  [
                    "ok",
                    "Role licensed"
                  ]
                ],
                "out": [
                  "ok",
                  "Role starts",
                  "Supervisor can stop it at any time"
                ]
              },
              {
                "ask": "Switch to carrying",
                "sub": "Store to Bay 3",
                "checks": [
                  [
                    "no",
                    "Cart not attached"
                  ],
                  [
                    "ok",
                    "Site plan approved"
                  ],
                  [
                    "ok",
                    "Supervisor on shift"
                  ],
                  [
                    "ok",
                    "Within limits"
                  ],
                  [
                    "ok",
                    "Role licensed"
                  ]
                ],
                "out": [
                  "no",
                  "Stays as it is",
                  "The site team is told which check failed"
                ]
              },
              {
                "ask": "Switch to ice clearing",
                "sub": "Ramp A, before the shift",
                "checks": [
                  [
                    "ok",
                    "Spreader fitted"
                  ],
                  [
                    "ok",
                    "Site plan approved"
                  ],
                  [
                    "ok",
                    "Supervisor on shift"
                  ],
                  [
                    "ok",
                    "Within limits"
                  ],
                  [
                    "ok",
                    "Role licensed"
                  ]
                ],
                "out": [
                  "ok",
                  "Role starts",
                  "Spreading logged per square metre"
                ]
              }
            ],
            "foot": "Every check and role switch is written to the site log."
          },
          "principles": {
            "type": "rules",
            "title": "How Iceman behaves on site.",
            "items": [
              [
                "octagon-x",
                "STOP by default.",
                "Designed to turn the sign to STOP and stop safely on any fault."
              ],
              [
                "power",
                "A person can stop it.",
                "Supervisors can stop one robot or the whole fleet from the console."
              ],
              [
                "lock",
                "No public roads without approval.",
                "Driving on public roads stays locked until an approval for that site is recorded."
              ]
            ]
          },
          "faq": [
            [
              "Does Iceman work on public roads?",
              "Not without approval. Driving on public roads stays locked until an approval for that site is recorded, and rules differ by country."
            ],
            [
              "What happens if something goes wrong?",
              "The robot is designed to turn its sign to STOP and stop safely on any fault, and supervisors can stop one robot or the whole fleet from the console."
            ],
            [
              "Which robot does it use?",
              "Iceman is built to work with humanoid robots from several makers. The robot is confirmed with each project."
            ],
            [
              "Where is data kept?",
              "Iceman is designed to run in-country, starting with Australia and Malaysia."
            ],
            [
              "How can I try Iceman?",
              "Contact the Formee team to talk about a pilot on your site."
            ]
          ]
        },
        "archived": [
          {"date": "2026-12-10", "reason": "Added a places photo section (photo placeholders) after the opening section (user 12/10, second round)", "page.order": ["statement", "features", "journey", "principles", "pricing", "faq"]},
          {
            "date": "2026-12-10",
            "reason": "Roles section removed at the user's request (it repeated who the page is for, right under the rules).",
            "extra": {"type": "roles", "title": "Built for work zones.", "text": "Where crews work next to traffic, materials and weather.", "items": [["construction", "Road-works contractors", "Fewer people standing next to live traffic."], ["building-2", "Construction sites", "Materials moved and paths cleared around the crew."], ["snowflake", "Winter sites", "Ice cleared from ramps and walkways before work starts."]]}
          },
          {
            "date": "2026-12-09",
            "reason": "Page refine 12/09: absolute \"never\" softened to \"designed to\" (all results so far are from simulation).",
            "highlights.1": [
              "STOP by default",
              "Any fault turns the sign to STOP, and two robots never show SLOW together.",
              "octagon-x"
            ]
          },
          {
            "date": "2026-12-09",
            "reason": "Page refine 12/09: feature stills redrawn centred in the stage (ic-f flex: icSignal, icZone, icWork, icDrive); v1 scenes kept in scenes.js. Feature 1 text softened to \"designed so\".",
            "page.features.visuals": [
              "scene:icPaddles",
              "scene:icCones",
              "scene:icCarry",
              "scene:icVehicle"
            ],
            "page.features.0.text": "Two robots run each end of a lane closure, with layered checks so both never show SLOW."
          },
          {
            "date": "2026-12-09",
            "reason": "Page refine 12/09: gates kept (role switch checks are the product core); Licence column read as a driving licence, now the role licence; a third case (carrying, tool not attached) added.",
            "page.journey.cols.4": [
              "id-card",
              "Licence"
            ],
            "page.journey.cases": [
              {
                "ask": "Switch to STOP/SLOW",
                "sub": "Lane 2, end A",
                "checks": [
                  [
                    "ok",
                    "Paddle fitted"
                  ],
                  [
                    "ok",
                    "Traffic plan approved"
                  ],
                  [
                    "ok",
                    "Supervisor on shift"
                  ],
                  [
                    "ok",
                    "Within limits"
                  ],
                  [
                    "ok",
                    "Not needed"
                  ]
                ],
                "out": [
                  "ok",
                  "Role starts",
                  "Supervisor can stop it at any time"
                ]
              },
              {
                "ask": "Switch to site driving",
                "sub": "Loader, north yard",
                "checks": [
                  [
                    "ok",
                    "Seat kit fitted"
                  ],
                  [
                    "ok",
                    "Site approval"
                  ],
                  [
                    "ok",
                    "Spotter on shift"
                  ],
                  [
                    "ok",
                    "Within limits"
                  ],
                  [
                    "no",
                    "No licence recorded"
                  ]
                ],
                "out": [
                  "no",
                  "Stays parked",
                  "The site team is told why"
                ]
              }
            ]
          },
          {
            "date": "2026-12-09",
            "reason": "Page refine 12/09: rules 4 to 3 (no orphan in the 3-column grid); \"Never SLOW at both ends\" is feature 1 and a highlight.",
            "page.principles.items.1": [
              "shield-check",
              "Never SLOW at both ends.",
              "Layered checks keep two robots from showing SLOW together."
            ]
          },
          {
            "date": "2026-12-09",
            "reason": "Page refine 12/09: extra photo cards to roles (no photos chosen; no robot photos).",
            "page.extra": {
              "title": "Built for work zones.",
              "text": "Where crews work next to traffic, materials and weather.",
              "items": [
                [
                  "construction",
                  "Road-works contractors",
                  "Fewer people standing next to live traffic.",
                  "Photo: road-works lane closure"
                ],
                [
                  "building-2",
                  "Construction sites",
                  "Materials moved and paths cleared around the crew.",
                  "Photo: construction site walkway"
                ],
                [
                  "snowflake",
                  "Winter sites",
                  "Ice cleared from ramps and walkways before work starts.",
                  "Photo: icy ramp at a site"
                ]
              ]
            }
          },
          {
            "date": "2026-12-09",
            "reason": "Page refine 12/09: rule text softened to \"designed to\" (simulation only so far).",
            "page.principles.items.0.2": "Any fault turns the sign to STOP and the robot stops safely."
          }
        ],
        "pricingSource": "No price in the Iceman folder: only six pricing models (D-009: per tonne, per incident, monthly subscription, robot-hour per role, per lane closure or shift, annual lease with uptime), rate tables marked placeholder (\"not for invoicing\", ADR 0027, migrations 0014). MYR test values and scenario file are not prices. Hardware and site service, so consult-type (Talk to Our Team), 12/09."
      }
    ],
    "c1": "var(--color-scale-red-300)",
    "c2": "var(--color-scale-rose-400)",
    "archived": [
      {
        "date": "2026-11-28",
        "reason": "Replaced with copy based on the CEO product documents (docs/all-products-summary.md); restore by copying these fields back.",
        "tagline": "AI video security and monitoring.",
        "desc": "BigBrother watches every camera for you, and Security Watchdog keeps an eye on your whole security setup. Two AI tools that work together."
      },
      {
        "date": "2026-11-28",
        "reason": "Industry copy updated after adding Aegis (docs/all-products-summary.md).",
        "tagline": "Camera safety and AI agent oversight.",
        "desc": "AI camera safety for service stations with BigBrother, and oversight for your AI agents with Security Watchdog."
      },
      {
        "date": "2026-11-30",
        "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
        "desc": "AI camera safety for service stations with BigBrother, robot guards watched by people with Aegis, and oversight for the AI agents running your business with Security Watchdog."
      }
    ]
  },
  {
    "id": "childcare",
    "banner": "assets/industries/childcare-banner.jpg",
    "icon": "baby",
    "name": "Childcare",
    "headline": "AI tools for Childcare.",
    "tagline": "A supervised support robot for childcare centres.",
    "desc": "A managed humanoid support service for Australian childcare centres: tidy-up, fetching and routine reminders, always with an educator present, so educators can stay with the children.",
    "comingSoon": false,
    "products": [
      {
        "slug": "childcare-humanoid-robotics",
        "rowScene": "ccRow",
        "name": "Childcare Humanoid Robotics",
        "short": "Humanoid Robotics",
        "scene": "ccHero",
        "summary": "A supervised support robot for non-teaching jobs in childcare centres.",
        "desc": "A managed humanoid support service for Australian childcare centres. It helps with tidy-up, fetching and routine reminders, always with an educator present, and it never counts as staff.",
        "highlights": [
          [
            "Educators stay in charge",
            "The robot never supervises children or counts toward ratios.",
            "users"
          ],
          [
            "Safety-first design",
            "Slow movement, a staff stop button and a separate safety controller.",
            "shield-check"
          ],
          [
            "Data stays local",
            "Processed on site, with backups only in Australia.",
            "lock"
          ]
        ],
        "archived": [
          {
            "date": "2026-12-01",
            "reason": "Tool page upgrade (like LMS 2026-11-30): signoff journey, day timeline AI section, still feature visuals cc3*, principles as rules. Old feature visuals were scene:ccTasks, ccSafety, ccPrompts, ccData.",
            "page.journey": {
              "type": "flow",
              "title": "From walk-through to review.",
              "steps": [
                [
                  "Walk-through",
                  "We visit your centre and agree a task list with your team.",
                  [
                    "Task list",
                    "Site review"
                  ]
                ],
                [
                  "Set up and safety check",
                  "The robot is safety-checked for your rooms, and privacy settings are agreed.",
                  [
                    "Safety checklist",
                    "Privacy set-up"
                  ]
                ],
                [
                  "Staff training",
                  "Every staff member learns how to stop the robot.",
                  [
                    "Stop button training"
                  ]
                ],
                [
                  "Supervised trial",
                  "The robot works alongside educators, with a daily report.",
                  [
                    "Daily report",
                    "Staff feedback"
                  ]
                ],
                [
                  "Review together",
                  "Staff and management decide what happens next.",
                  [
                    "Trial review"
                  ]
                ]
              ]
            },
            "page.ai": {
              "title": "AI that stays in your team's hands.",
              "items": [
                [
                  "bot",
                  "Task helper",
                  "Runs approved support routines on your timetable."
                ],
                [
                  "list-checks",
                  "Feedback loop",
                  "Staff mark actions right or wrong, and changes need two approvals."
                ],
                [
                  "file-text",
                  "Daily report",
                  "A short summary for the lead educator each day."
                ],
                [
                  "rotate-ccw",
                  "One-step rollback",
                  "Any update can be undone straight away."
                ]
              ]
            }
          },
          {
            "date": "2026-11-28",
            "reason": "Rebuilt from the CEO Property, BlueGen and Childcare builds (docs/all-products-summary.md).",
            "scene": "robotics",
            "summary": "AI humanoid robotics for childcare centres.",
            "desc": "Humanoid robot software that helps children learn and play, designed around childcare routines.",
            "highlights": [
              [
                "Humanoid robot software",
                "Software for humanoid robots, built for childcare settings."
              ],
              [
                "Built for childcare centres",
                "Designed around the way childcare centres work."
              ]
            ]
          },
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "page.order": [
              "statement",
              "features",
              "journey",
              "principles",
              "extra",
              "pricing",
              "faq"
            ]
          }
        ],
        "heroVisual": true,
        "pricing": "contact",
        "page": {
          "order": [
            "statement",
            "features",
            "ai",
            "journey",
            "principles",
            "extra",
            "pricing",
            "faq"
          ],
          "salesNote": "The support robot is a managed service: the Formee team sources, sets up and looks after it. We plan it with your centre after a walk-through.",
          "statement": {
            "title": "A helper for the jobs around the children.",
            "text": "So educators can stay with the children.",
            "items": [
              [
                "list-checks",
                "Approved task list"
              ],
              [
                "shield-check",
                "Staff stop button"
              ],
              [
                "users",
                "Never counts as staff"
              ],
              [
                "lock",
                "Data stays local"
              ]
            ]
          },
          "journey": {
            "type": "signoff",
            "title": "From walk-through to review.",
            "text": "Nothing starts until each step is checked and signed off.",
            "steps": [
              {
                "t": "Walk-through",
                "d": "We visit your centre and agree a task list with your team.",
                "checks": [
                  "Task list agreed",
                  "Site review"
                ],
                "who": "Formee team and centre director"
              },
              {
                "t": "Set up and safety check",
                "d": "The robot is safety-checked for your rooms, and privacy settings are agreed.",
                "checks": [
                  "Safety checklist",
                  "Privacy set-up"
                ],
                "who": "Formee team"
              },
              {
                "t": "Staff training",
                "d": "Every staff member learns how to stop the robot.",
                "checks": [
                  "Every staff member trained",
                  "Stop button practised"
                ],
                "who": "Lead educator"
              },
              {
                "t": "Supervised trial",
                "d": "The robot works alongside educators, with a daily report.",
                "checks": [
                  "Daily report",
                  "Staff feedback"
                ],
                "who": "Educators"
              },
              {
                "t": "Review together",
                "d": "Staff and management decide what happens next.",
                "checks": [
                  "Trial review"
                ],
                "who": "Staff and management"
              }
            ]
          },
          "features": [
            {
              "title": "Support jobs, not teaching",
              "text": "The robot works through a task list your team approves, from tidy-up to fetching supplies.",
              "points": [
                "A task list your team approves",
                "Staff can override it at any time",
                "It refuses direct care tasks"
              ],
              "visual": "scene:cc4Tasks",
            "still": true
            },
            {
              "title": "Safety you can see",
              "text": "A separate safety controller owns motor power, so any staff member can stop the robot at once.",
              "points": [
                "A slow speed limit",
                "A stop button for every staff member",
                "Restart only on site"
              ],
              "visual": "scene:cc3Safety",
            "still": true
            },
            {
              "title": "Learning prompts, educators in charge",
              "text": "The robot can read out practice prompts and show picture cards, while educators judge every answer.",
              "points": [
                "Guardian consent first",
                "No names or scores on screen",
                "Educators record how children went"
              ],
              "visual": "scene:cc3Prompts",
            "still": true
            },
            {
              "title": "Local data, Australian backup",
              "text": "Camera and audio are processed in the centre, and any backup stays in an Australian cloud region.",
              "points": [
                "Processed on site",
                "Access logs",
                "Data erased on request"
              ],
              "visual": "scene:cc3Data",
            "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "What the robot never does.",
            "items": [
              [
                "users",
                "Never counts as staff",
                "Only educators working with children count toward ratios, and this is written into the agreement."
              ],
              [
                "hand-heart",
                "Never gives direct care",
                "It does not supervise, settle, change, feed or give first aid."
              ],
              [
                "shield-check",
                "Never alone with children",
                "An educator is always present while it works."
              ]
            ]
          },
          "extra": {
            "title": "Built with your team.",
            "text": "Educators shape what the robot does.",
            "items": [
              [
                "building-2",
                "Centre owners",
                "Try a managed robot service without becoming a robotics expert.",
                "Photo: centre owner at the door",
                "assets/tools/childcare-robotics-photo-1.jpg"
              ],
              [
                "graduation-cap",
                "Educational leaders",
                "Shape the task list and keep teaching decisions with your team.",
                "Photo: weekly plan on a table",
                "assets/tools/childcare-robotics-photo-2.jpg"
              ],
              [
                "users",
                "Staff representatives",
                "Be part of the walk-through and the trial review.",
                "Photo: staff meeting",
                "assets/tools/childcare-robotics-photo-3.jpg"
              ]
            ]
          },
          "faq": [
            [
              "Does the robot count toward educator-to-child ratios?",
              "No. Only educators working directly with children count, and this is written into the agreement."
            ],
            [
              "Will it supervise or care for children?",
              "No. It does not supervise, settle, change, feed or give first aid, and it is never left alone with children."
            ],
            [
              "Which robot do you use?",
              "The robot is chosen and safety-checked for your rooms before any trial."
            ],
            [
              "What about safety standards?",
              "We only claim a safety standard after the installed system has been assessed."
            ],
            [
              "What happens to photos and video?",
              "Camera and audio are processed on site and not kept by default. A privacy impact assessment comes before any trial."
            ]
          ],
          "ai": {
            "type": "day",
            "phone": "sync",
            "title": "AI that stays in your team’s hands.",
            "text": "One day in the Wombat Room. The robot does the support jobs around the children, and parks during rest time.",
            "start": 7,
            "end": 18,
            "tracks": [
              {
                "name": "Children and educators",
                "sub": "Educators stay with the children",
                "icon": "users",
                "items": [
                  [
                    7,
                    9,
                    "Arrival and free play",
                    "",
                    "kids"
                  ],
                  [
                    9,
                    11.5,
                    "Group play",
                    "",
                    "kids"
                  ],
                  [
                    11.5,
                    12.5,
                    "Lunch",
                    "",
                    "kids"
                  ],
                  [
                    12.5,
                    14.5,
                    "Rest time",
                    "",
                    "kids"
                  ],
                  [
                    15,
                    17,
                    "Outdoor play",
                    "",
                    "kids"
                  ]
                ]
              },
              {
                "name": "Support robot",
                "sub": "Approved routines only",
                "icon": "bot",
                "items": [
                  [
                    9,
                    10,
                    "Pack away",
                    "",
                    "bot"
                  ],
                  [
                    10,
                    11,
                    "Fetch paint",
                    "",
                    "bot"
                  ],
                  [
                    11,
                    12,
                    "Set up lunch",
                    "",
                    "bot"
                  ],
                  [
                    12.5,
                    14.5,
                    "Parked for rest time",
                    "",
                    "park"
                  ],
                  [
                    15,
                    16,
                    "Tidy books",
                    "",
                    "bot"
                  ],
                  [
                    17,
                    18,
                    "Daily report",
                    "",
                    "report"
                  ]
                ]
              }
            ],
            "notes": [
              [
                "list-checks",
                "Staff mark right or wrong",
                "Changes to a routine need two approvals."
              ],
              [
                "file-text",
                "Daily report",
                "A short summary for the lead educator each day."
              ],
              [
                "rotate-ccw",
                "One-step rollback",
                "Any update can be undone straight away."
              ]
            ]
          }
        }
      }
    ],
    "c1": "var(--color-scale-yellow-300)",
    "c2": "var(--color-scale-orange-300)",
    "archived": [
      {
        "date": "2026-11-28",
        "reason": "Rebuilt from the CEO Property, BlueGen and Childcare builds (docs/all-products-summary.md).",
        "tagline": "Humanoid robot software for childcare centres.",
        "desc": "Childcare Humanoid Robotics brings AI humanoid robotics to childcare centres: humanoid robot software, built for the way childcare works."
      }
    ]
  },
  {
    "id": "health",
    "banner": "assets/industries/health-banner.jpg",
    "icon": "heart-pulse",
    "name": "Health",
    "headline": "AI tools for Health.",
    "tagline": "Rights-first AI for aged care, hospitals and dental.",
    "desc": "Rights-first AI for aged care homes, hospitals and dental clinics with AI Human Rights Stack, and an AI front desk for clinics with ClinicOS. Consent, privacy and human judgement come first.",
    "comingSoon": false,
    "products": [
      {
        "slug": "ai-human-rights-stack",
        "app": "https://aihr-dev.203-129-28-124.sslip.io/app/login",
        "rowScene": "hsRights",
        "name": "AI Human Rights Stack",
        "short": "Human Rights Stack",
        "scene": "hrsHero",
        "summary": "Rights-first AI for aged care, hospitals and dental.",
        "desc": "One platform that lets care teams use AI for alerts, care notes and translation, with consent, privacy, dignity and human judgement checked before every action.",
        "highlights": [
          [
            "Consent first",
            "Each person chooses what AI may do for them, one purpose at a time. No consent means no action.",
            "hand-heart"
          ],
          [
            "Private by design",
            "No cameras in bedrooms or bathrooms. Faces and bodies are blurred on site, and the system is designed so raw video stays in the building.",
            "lock"
          ],
          [
            "A stop button for everyone",
            "Staff confirm, change or reject every suggestion, and anyone can pause the AI.",
            "shield-check"
          ]
        ],
        "archived": [
          {
            "date": "2026-12-03",
            "reason": "Switched to contact pricing (user 12/03: on-site cameras and AI box, priced with each site). Before, it used the shared placeholder tiers (PRICING.tiers $29 / $79 / $199) with Monthly / Annual toggle. Restore by removing pricing: contact and page.salesNote.",
            "pricing": "shared tiers"
          },
          {
            "date": "2026-12-01",
            "reason": "Tool page upgrade (like LMS 2026-11-30): gates journey, new still feature visuals hr2*, minis AI section. Old feature visuals were scene:hrsAlert, hrsConsent, hrsReview, hrsDashboard.",
            "page.journey": {
              "type": "flow",
              "title": "How every AI action is checked.",
              "steps": [
                [
                  "Choose your setting",
                  "Start from a ready-made profile for aged care, a hospital or a dental clinic, then adjust it with a second approver.",
                  [
                    "Sector profiles"
                  ]
                ],
                [
                  "Record consent",
                  "Each person, or the person who decides for them, says yes or no to each AI use separately.",
                  [
                    "Consent register"
                  ]
                ],
                [
                  "AI checks the rules",
                  "Before anything runs, the system checks consent, the location, the model and the stop button.",
                  [
                    "Policy check"
                  ]
                ],
                [
                  "Staff decide",
                  "Suggestions wait in a review queue. Staff confirm, change or reject them with a reason.",
                  [
                    "Review queue",
                    "Stop"
                  ]
                ],
                [
                  "Everything recorded",
                  "Every AI action and every staff decision is written to a record that shows any change.",
                  [
                    "Audit trail",
                    "Rights dashboard"
                  ]
                ]
              ]
            },
            "page.ai": {
              "title": "AI that helps, inside the rules.",
              "items": [
                [
                  "file-text",
                  "Care-note drafts",
                  "AI drafts notes and summaries from staff observations, for staff to check and approve."
                ],
                [
                  "lightbulb",
                  "Why did the AI say this?",
                  "Every suggestion comes with a plain-language explanation."
                ],
                [
                  "globe",
                  "Speech and translation",
                  "On-site speech, translation and large text help people understand each other."
                ],
                [
                  "hand-heart",
                  "Respectful language",
                  "Messages are checked for respectful wording before anyone sees them."
                ]
              ]
            }
          },
          {
            "date": "2026-11-28",
            "reason": "Replaced with copy based on the CEO product documents (docs/all-products-summary.md); restore by copying these fields back.",
            "status": "In design",
            "summary": "For aged care, hospitals and dental.",
            "desc": "A human rights stack for aged care, hospitals and dental. Currently in design.",
            "highlights": [
              [
                "Three care settings",
                "Designed for aged care, hospitals and dental."
              ],
              [
                "Currently in design",
                "Talk to the Formee team to follow its progress."
              ]
            ]
          },
          {
            "date": "2026-11-28",
            "reason": "Health rebuilt from the Aged Care Build documents (docs/all-products-summary.md); restore from here if needed.",
            "scene": "rights"
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" titles (user 11/28)",
            "page.statement": {
              "title": "AI suggests. People decide.",
              "text": "Four protections are locked on and can never be switched off.",
              "items": [
                [
                  "hand-heart",
                  "Consent first"
                ],
                [
                  "lock",
                  "Privacy by default"
                ],
                [
                  "users",
                  "Human oversight"
                ],
                [
                  "file-check",
                  "Audit trail"
                ]
              ]
            }
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" lines (user 11/28)",
            "highlights.2": [
              "People decide",
              "AI only suggests. Staff confirm, change or reject every suggestion, and anyone can press stop.",
              "shield-check"
            ]
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" lines (user 11/28)",
            "page.features.2.title": "AI suggests, staff decide"
          },
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "highlights.1.1": "No cameras in bedrooms or bathrooms. Faces and bodies are blurred on site, and video never leaves the building.",
            "page.faq.3.1": "No. Raw video never leaves the building. Only short event messages, such as a possible fall in the lounge, are sent.",
            "page.features.0.points.2": "Only short event messages leave the site, never video",
            "page.statement.text": "Consent, privacy, oversight and an audit trail are locked on and can never be switched off.",
            "page.journey.steps.4.1": "Every AI action and every staff decision is written to a record that cannot be secretly changed.",
            "page.features.1.points.2": "Withdraw at any time, and related AI processing stops within about a minute"
          }
        ],
        "page": {
          "salesNote": "AI Human Rights Stack is set up at each site, with cameras in approved shared areas and an on-site AI box, so the Formee team plans and prices it with you.",
          "journey": {
            "type": "gates",
            "title": "How every AI action is checked.",
            "text": "Before anything runs, the same four checks happen every time. If all four pass, staff decide. If one fails, nothing runs.",
            "cols": [
              [
                "hand-heart",
                "Consent"
              ],
              [
                "map-pin",
                "Location"
              ],
              [
                "bot",
                "AI model"
              ],
              [
                "octagon-x",
                "Stop button"
              ]
            ],
            "cases": [
              {
                "ask": "Alert staff about a possible fall",
                "sub": "Lounge · Margaret, Room 12",
                "checks": [
                  [
                    "ok",
                    "Said yes to fall alerts"
                  ],
                  [
                    "ok",
                    "Lounge"
                  ],
                  [
                    "ok",
                    "Approved for falls"
                  ],
                  [
                    "ok",
                    "Not paused"
                  ]
                ],
                "out": [
                  "ok",
                  "Sent to staff",
                  "Lee checks and decides"
                ]
              },
              {
                "ask": "Translate a phone call",
                "sub": "Margaret, Room 12",
                "checks": [
                  [
                    "no",
                    "Withdrawn on 12 Nov"
                  ],
                  [
                    "skip",
                    "Not checked"
                  ],
                  [
                    "skip",
                    "Not checked"
                  ],
                  [
                    "skip",
                    "Not checked"
                  ]
                ],
                "out": [
                  "no",
                  "Nothing runs",
                  "Staff help the usual way"
                ]
              }
            ]
          },
          "features": [
            {
              "title": "Alerts in shared areas, never private spaces",
              "text": "Cameras and microphones in approved shared areas notice events that need a person, and tell staff.",
              "points": [
                "Possible falls, calls for help and wandering in shared areas",
                "Faces and bodies blurred on the device before anything else happens",
                "Designed so only short event messages leave the site, not video"
              ],
              "visual": "scene:hr2Alert",
            "still": true
            },
            {
              "title": "Consent, one purpose at a time",
              "text": "Consent is never all or nothing. People choose each AI use separately and can change their mind whenever they like.",
              "points": [
                "Yes or no for each purpose, recorded with the date",
                "Guardians and substitute decision-makers can decide, and the record shows who did",
                "Withdraw at any time, and related AI processing stops quickly"
              ],
              "visual": "scene:hr2Consent",
            "still": true
            },
            {
              "title": "Every suggestion reviewed",
              "text": "The system never makes care, diagnosis or treatment decisions. A person reviews what the AI suggests.",
              "points": [
                "Confirm, change or reject each suggestion, with a reason",
                "High-risk matters always go to a person",
                "Any staff member can stop the AI, and the stop is recorded"
              ],
              "visual": "scene:hr2Review",
            "still": true
            },
            {
              "title": "One rights dashboard, three views",
              "text": "Managers, regulators and families each see what matters to them, on one secure page.",
              "points": [
                "Managers: incidents, consent coverage and settings changes",
                "Regulators and auditors: the audit trail and evidence downloads",
                "Families and residents: their own consent, notices and a way to object or appeal"
              ],
              "visual": "scene:hr2Views",
            "still": true
            }
          ],
          "ai": {
            "type": "minis",
            "title": "AI that helps, inside the rules.",
            "items": [
              [
                "Care-note drafts",
                "AI drafts notes and summaries from staff observations, for staff to check and approve.",
                "hr2MiniNote"
              ],
              [
                "Why did the AI say this?",
                "Every suggestion comes with a plain-language explanation.",
                "hr2MiniWhy"
              ],
              [
                "Speech and translation",
                "On-site speech, translation and large text help people understand each other.",
                "hr2MiniLang"
              ],
              [
                "Respectful language",
                "Messages are checked for respectful wording before anyone sees them.",
                "hr2MiniTone"
              ]
            ]
          },
          "extra": {
            "title": "Built for every care setting.",
            "text": "One platform, with a ready-made profile for each setting.",
            "items": [
              [
                "house-heart",
                "Aged care",
                "Ongoing consent with substitute decision-makers, family views, and larger text and easy-read notices by default.",
                "Photo: carer with a resident in an aged care lounge",
                "assets/tools/ahrs-photo-1.jpg"
              ],
              [
                "building-2",
                "Hospitals",
                "Consent per episode of care, clinical suggestions always reviewed by a clinician, and microphones off by default.",
                "Photo: hospital ward",
                "assets/tools/ahrs-photo-2.jpg"
              ],
              [
                "heart-pulse",
                "Dental clinics",
                "Consent per course of treatment, with cameras and microphones off by default.",
                "Photo: dental clinic",
                "assets/tools/ahrs-photo-3.jpg"
              ]
            ]
          },
          "faq": [
            [
              "Is the AI watching people all the time?",
              "No. Cameras are only in approved shared areas, never in bedrooms or bathrooms, and faces and bodies are blurred on the spot. AI only runs for purposes a person has agreed to."
            ],
            [
              "Can the AI make decisions about care?",
              "No. It can only make suggestions. A staff member always decides, and high-risk matters always go to a person."
            ],
            [
              "What happens if someone says no?",
              "Nothing bad. That AI use stops for them, and staff do the task the usual way."
            ],
            [
              "Does any video go to the cloud?",
              "No. It is designed so raw video stays on site and only short event messages, such as a possible fall in the lounge, are sent."
            ],
            [
              "Does it work for hospitals and dental clinics too?",
              "Yes. There are ready-made profiles for aged care, hospitals and dental clinics."
            ]
          ],
          "order": [
            "statement",
            "journey",
            "features",
            "extra",
            "ai",
            "pricing",
            "faq"
          ],
          "statement": {
            "title": "Four protections, always on.",
            "text": "Consent, privacy, oversight and an audit trail are locked on and cannot be turned off in settings.",
            "items": [
              [
                "hand-heart",
                "Consent first"
              ],
              [
                "lock",
                "Privacy by default"
              ],
              [
                "users",
                "Human oversight"
              ],
              [
                "file-check",
                "Audit trail"
              ]
            ]
          }
        },
        "heroVisual": true,
        "pricing": "contact"
      },
      {
        "slug": "clinicos",
        "name": "ClinicOS",
        "short": "ClinicOS",
        "rowScene": "ciRow",
        "scene": "ciRow",
        "summary": "An AI front desk for clinics that never closes.",
        "desc": "ClinicOS answers calls and messages, finds a time that suits the patient and books it into your calendar, while your team stays in charge of anything clinical or unusual.",
        "highlights": [
          [
            "Answers day and night",
            "Calls, WhatsApp, email and text are answered at any hour, including the morning rush.",
            "phone"
          ],
          [
            "Finds a time that works",
            "If the first time does not suit, it offers other times, another doctor, telehealth or the waitlist.",
            "calendar-clock"
          ],
          [
            "Your team stays in charge",
            "No clinical advice. Urgent symptoms and requests for a person go straight to your staff.",
            "shield-check"
          ]
        ],
        "page": {
          "order": [
            "journey",
            "features",
            "ai",
            "principles",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "flow",
            "title": "From first contact to a booked visit.",
            "steps": [
              [
                "Contact",
                "A patient calls, messages on WhatsApp, emails or texts, at any hour."
              ],
              [
                "Identify",
                "Name and date of birth are checked before any booking details are shared."
              ],
              [
                "Understand",
                "The reason for the visit is matched to the right appointment type. Urgent symptoms are flagged."
              ],
              [
                "Find a time",
                "If the first offer does not suit, it offers other times, another doctor, telehealth or the waitlist."
              ],
              [
                "Book",
                "The time is held while the patient decides, then booked into the calendar."
              ],
              [
                "Follow up",
                "Confirmation, reminders, and a waitlist offer if a slot opens up."
              ]
            ]
          },
          "features": [
            {
              "title": "Finds a time that suits",
              "text": "Clear options instead of a single slot or a transfer. What to offer comes from your clinic's rules, and AI only words it.",
              "points": [
                "Other times, other doctors, telehealth",
                "A waitlist with an alert when a slot opens",
                "Your clinic's fees, never an invented discount"
              ],
              "visual": "scene:ciTimes",
              "still": true
            },
            {
              "title": "A calendar you can trust",
              "text": "Every booking goes through one schedule, designed so the same slot is never booked twice.",
              "points": [
                "Times held during the conversation",
                "Cancelled slots offered to the waitlist",
                "Doctors' own calendar time respected"
              ],
              "visual": "scene:ciSchedule",
              "still": true
            },
            {
              "title": "Reminders that fill the gaps",
              "text": "Reminders go out on the patient's channel, and an \"I can't make it\" reply becomes a new time and an open slot for someone else.",
              "points": [
                "Confirm or reschedule by reply",
                "Freed slots offered to the waitlist",
                "After-hours mode with your own message"
              ],
              "visual": "scene:ciRemind",
              "still": true
            },
            {
              "title": "Your team stays in control",
              "text": "Staff see every conversation, take over when they want and resolve anything flagged.",
              "points": [
                "Requests for a person always honoured",
                "Clinical questions sent to the doctor as a task",
                "Urgent symptoms get emergency instructions"
              ],
              "visual": "scene:ciDesk",
              "still": true
            }
          ],
          "ai": {
            "type": "ask",
            "title": "One message, handled end to end.",
            "text": "A late-night request, answered from the clinic's own schedule and rules.",
            "label": "ClinicOS",
            "who": "WhatsApp · 9:48 pm",
            "q": "Hi, can I book a check-up with Dr Lim next week? Mornings are best.",
            "a": "Dr Lim has Tuesday 9:30 am or Thursday 8:45 am. I can hold one for you while you decide. Which suits you?",
            "sources": [
              "Dr Lim's schedule",
              "Appointment types",
              "Clinic booking rules"
            ],
            "side": [
              [
                "activity",
                "Fills gaps",
                "Offers cancelled slots to patients on the waitlist."
              ],
              [
                "video",
                "Reminds patients",
                "Sends reminders and handles \"I can't make it\" replies."
              ],
              [
                "megaphone",
                "Flags urgent cases",
                "Flags urgent symptoms and hands over to staff."
              ]
            ]
          },
          "principles": {
            "type": "rules",
            "title": "Rules ClinicOS always keeps.",
            "items": [
              [
                "stethoscope",
                "Admin only, never clinical advice.",
                "Bookings and admin only. Clinical questions go to your doctors."
              ],
              [
                "circle-alert",
                "Urgent symptoms go to people.",
                "Emergency instructions are given and your team is alerted."
              ],
              [
                "headset",
                "A person whenever asked.",
                "It says it is an AI assistant and passes the patient to your team on request, with a summary."
              ]
            ]
          },
          "faq": [
            [
              "Does ClinicOS give medical advice?",
              "No. It handles bookings and admin only. Clinical questions go to your doctors, and urgent symptoms get emergency instructions and an alert to your team."
            ],
            [
              "Can patients speak to a person?",
              "Yes, at any time. ClinicOS says it is an AI assistant and passes patients to your team on request, with a summary of the conversation."
            ],
            [
              "Does it work with our current practice software?",
              "ClinicOS is designed to connect to your current system through approved integrations, or to run on its own. Talk to the Formee team about your setup."
            ],
            [
              "Which channels does it cover?",
              "Phone, WhatsApp, email and text, with confirmations sent on the patient's preferred channel."
            ]
          ],
          "plans": {
            "source": "ClinicOS folder: Concept Design ch.7 and Deck slide 14 (working hypotheses, USD): Reception US$499 per location a month with 1,500 AI minutes, about US$0.12 a minute after that; Practice +US$149 per clinician a month; Growth add-on US$199 per location a month; Network custom. No annual discount and no trial in the folder (12/09: folder prices used). Showing ClinicOS prices on the hub is still pending CEO confirmation (summary layout suggests Talk to Our Team until then). 12/10: sold in the cart: Reception per location, Practice per clinician and Growth per location as add-ons on the Reception line, monthly only, no trial (none in the folder).",
            "sub": "Priced per location, with add-ons for clinicians and growth.",
            "foot": "Prices in US dollars per month, before tax. Extra AI minutes about $0.12 each. WhatsApp conversation fees are passed on at cost. Launch prices, reviewed after the first quarter.",
            "items": [
              {
                "name": "Reception",
                "lead": "The AI front desk for one location.",
                "price": "$499",
                "unit": "/month per location",
                "cta": "demo",
                "checks": [
                  "1,500 AI minutes a month",
                  "Phone, WhatsApp, email and text",
                  "Bookings, reminders and waitlist"
                ],
                "buy": "reception"
              },
              {
                "name": "Practice",
                "rec": true,
                "lead": "Added to Reception.",
                "price": "+$149",
                "unit": "/month per clinician",
                "cta": "addon",
                "addon": "practice",
                "checks": [
                  "Priced for each clinician",
                  "Added to a Reception plan"
                ]
              },
              {
                "name": "Growth",
                "lead": "Added to Reception.",
                "price": "+$199",
                "unit": "/month per location",
                "cta": "addon",
                "addon": "growth",
                "checks": [
                  "Priced for each location",
                  "Added to a Reception plan"
                ]
              },
              {
                "name": "Network",
                "lead": "For groups of clinics.",
                "price": "Custom",
                "cta": "contact",
                "checks": [
                  "Many locations",
                  "Planned with the Formee team"
                ]
              }
            ],
            "buy": {
              "trialDays": 0,
              "items": [
                {
                  "key": "reception",
                  "name": "Reception",
                  "month": 499,
                  "qty": {
                    "one": "location",
                    "many": "locations",
                    "min": 1
                  },
                  "addons": [
                    {
                      "key": "practice",
                      "name": "Practice",
                      "one": "clinician",
                      "many": "clinicians",
                      "month": 149
                    },
                    {
                      "key": "growth",
                      "name": "Growth",
                      "one": "location",
                      "many": "locations",
                      "month": 199
                    }
                  ]
                }
              ]
            }
          }
        },
        "archived": [
          {
            "date": "2026-12-10",
            "reason": "Roles section removed at the user's request (it repeated who the page is for, right under the rules).",
            "extra": {"type": "roles", "title": "Built for busy clinics.", "text": "From a single GP practice to a group of sites.", "items": [["stethoscope", "GP and family clinics", "Fewer missed calls and a fuller, better-matched day."], ["trending-up", "Practice managers", "Clear numbers on calls answered, bookings made and gaps filled."], ["users", "Reception teams", "Time back for the patients standing at the desk."]]}
          },
          {
            "date": "2026-12-09",
            "reason": "12/09 rules: feature stills redrawn centred in the stage (ci-f flex; v1 scenes kept in scenes.js), max 3 to 4 rules with no orphan row (identity check is journey step 2, fees are in feature 1), photo placeholders replaced by roles, absolute 'never booked twice' softened, 'Spots' to 'Flags' for urgent symptoms",
            "features[].visual": ["scene:ciLadder", "scene:ciWeek", "scene:ciReminder", "scene:ciConsole"],
            "features[1].text": "Every booking goes through one schedule, so the same slot is never booked twice.",
            "ai.side[2][2]": "Spots urgent symptoms and hands over to staff.",
            "principles.items[2]": ["id-card", "Identity first.", "Name and date of birth are checked before any booking details are shared."],
            "principles.items[4]": ["receipt", "Your fees, your rules.", "What to offer comes from your clinic's rules, and fees from your own price list."],
            "extra": {"type": "photo", "items": [["stethoscope", "GP and family clinics", "Fewer missed calls and a fuller, better-matched day.", "Photo: small GP clinic front desk"], ["trending-up", "Practice managers", "Clear numbers on calls answered, bookings made and gaps filled.", "Photo: practice owner checking the week"], ["users", "Reception teams", "Time back for the patients standing at the desk.", "Photo: receptionist with a patient"]]}
          }
        ]
      }
    ],
    "c1": "var(--color-scale-teal-300)",
    "c2": "var(--color-scale-teal-500)",
    "archived": [
      {
        "date": "2026-11-28",
        "reason": "Health rebuilt from the Aged Care Build documents (docs/all-products-summary.md); restore from here if needed.",
        "desc": "Two AI tools for care: one platform for aged care, and a human rights stack for aged care, hospitals and dental.",
        "tagline": "Aged care, hospitals and dental."
      }
    ],
    "archivedProducts": [
      {
        "date": "2026-11-28",
        "reason": "Health rebuilt from the Aged Care Build documents (docs/all-products-summary.md); restore from here if needed.",
        "product": {
          "slug": "aged-care-platform",
          "name": "Aged Care platform",
          "short": "Aged Care",
          "scene": "agedcare",
          "summary": "AI platform for aged care.",
          "desc": "An AI platform designed for aged care providers, private by design.",
          "highlights": [
            [
              "Built for aged care",
              "An AI platform designed for aged care providers."
            ],
            [
              "Private by design",
              "Privacy and compliance are built in from the start."
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "real-estate",
    "banner": "assets/industries/real-estate-banner.jpg",
    "icon": "house",
    "artIcon": "building-complex",
    "name": "Real Estate",
    "headline": "AI tools for Real Estate.",
    "tagline": "Property research, finance and renovation.",
    "desc": "Plotara brings property research, finance and renovation together, for buyers, owners and investors.",
    "comingSoon": false,
    "products": [
      {
        "slug": "plotara",
        "rowScene": "plRow",
        "name": "Plotara",
        "short": "Plotara",
        "scene": "plHero",
        "summary": "Property research, finance and renovation in one place.",
        "desc": "Plotara brings the facts about a property together, from sales history and building details to running costs, so buyers, owners and investors can decide with more context, then move on to finance, insurance and renovation without switching sites.",
        "highlights": [
          [
            "Property file",
            "Sales history, building details, records and zoning on one page.",
            "file-text"
          ],
          [
            "Value estimate",
            "An indicative price range from comparable sales, with its sources.",
            "chart-scatter"
          ],
          [
            "Finance and trades",
            "Compare loans and get renovation quotes in the same place.",
            "calculator"
          ]
        ],
        "archived": [
          {
            "date": "2026-12-01",
            "reason": "Tool page upgrade (like LMS 2026-11-30): stages journey, mixed still feature visuals pl3*, minis AI section. Old feature visuals were scene:plFile, plValue, plPortfolio, plTrades.",
            "page.journey": {
              "type": "flow",
              "title": "Find, finance, insure and improve.",
              "steps": [
                [
                  "Search",
                  "Describe what you need, or search by address.",
                  [
                    "Search",
                    "Listings"
                  ]
                ],
                [
                  "Research",
                  "One page of facts for each property, each with its source.",
                  [
                    "Property",
                    "Records"
                  ]
                ],
                [
                  "Check the numbers",
                  "Value range, rent and the yearly cost of owning.",
                  [
                    "Valuation",
                    "Finance"
                  ]
                ],
                [
                  "Finance and insure",
                  "Compare loans and insurance, with forms filled in for you to check.",
                  [
                    "Loans",
                    "Insurance"
                  ]
                ],
                [
                  "Improve",
                  "Ask trades for quotes and compare them side by side.",
                  [
                    "Trades",
                    "Quotes"
                  ]
                ]
              ]
            },
            "page.ai": {
              "title": "AI that does the paperwork.",
              "items": [
                [
                  "sparkles",
                  "Plain-language search",
                  "Describe what you need and get matching properties."
                ],
                [
                  "file-check",
                  "Forms filled in",
                  "Loan and insurance forms are filled in, and you confirm every field."
                ],
                [
                  "mail",
                  "Drafting help",
                  "Draft messages to agents, lenders and trades."
                ],
                [
                  "shield-check",
                  "Data stays local",
                  "Personal data is processed in your own country’s region."
                ]
              ]
            }
          },
          {
            "date": "2026-11-28",
            "reason": "Replaced with copy based on the CEO product documents (docs/all-products-summary.md); restore by copying these fields back.",
            "summary": "AI platform for the real estate industry.",
            "desc": "Analyse a site, see what can be built on it and spot the risks before you commit.",
            "highlights": [
              [
                "Made for real estate",
                "Built for the real estate industry."
              ],
              [
                "Part of Formee",
                "One of 15 AI tools across eight industries."
              ]
            ]
          },
          {
            "date": "2026-11-28",
            "reason": "Rebuilt from the CEO Property, BlueGen and Childcare builds (docs/all-products-summary.md).",
            "scene": "plotara",
            "desc": "Research any property, see what it may be worth and what it costs to own, then compare loans and get quotes from trades."
          },
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "page.extra.text": "Buyers and owners use it free of fees to the professionals they choose."
          }
        ],
        "heroVisual": true,
        "page": {
          "order": [
            "features",
            "journey",
            "ai",
            "extra",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "stages",
            "title": "Find, finance, insure and improve.",
            "text": "One address, from the first search to the renovation, with what you get at each step.",
            "steps": [
              {
                "t": "Search",
                "d": "Describe what you need, or search by address.",
                "out": "12 homes",
                "outSub": "match your search"
              },
              {
                "t": "Research",
                "d": "One page of facts for each property, each with its source.",
                "out": "18 facts",
                "outSub": "each with its source"
              },
              {
                "t": "Check the numbers",
                "d": "Value range, rent and the yearly cost of owning.",
                "out": "$1.31M",
                "outSub": "likely value, an estimate"
              },
              {
                "t": "Finance and insure",
                "d": "Compare loans and insurance, with forms filled in for you to check.",
                "out": "3 loans",
                "outSub": "compared by fit and cost"
              },
              {
                "t": "Improve",
                "d": "Ask trades for quotes and compare them side by side.",
                "out": "3 quotes",
                "outSub": "side by side"
              }
            ]
          },
          "features": [
            {
              "title": "One file for every property",
              "text": "Sales history, building details, council records and zoning on one page, each fact labelled with its source.",
              "points": [
                "A sales and listing timeline",
                "Building age, size and roof details where data exists",
                "Permits and drawings kept in one file"
              ],
              "visual": "scene:pl4File",
            "still": true
            },
            {
              "title": "Value and cost estimates",
              "text": "An indicative value range from comparable sales, likely rent and the yearly cost of owning, clearly marked as estimates.",
              "points": [
                "A low, likely and high range",
                "Rent and gross yield",
                "Rates and outgoings in one figure"
              ],
              "visual": "scene:pl3Value",
            "still": true
            },
            {
              "title": "Portfolio and equity",
              "text": "Track every property you own, at home or abroad, with its loans, and see estimated equity in your own currency.",
              "points": [
                "Loans tracked for each property",
                "Totals in your currency",
                "Lenders listed by fit and cost, not by who pays"
              ],
              "visual": "scene:pl3Portfolio",
            "still": true
            },
            {
              "title": "Quotes from trades",
              "text": "Ask builders, architects and engineers for quotes, share only the details you choose and compare offers side by side.",
              "points": [
                "You choose what to share",
                "Reviews only from finished jobs",
                "Free for customers"
              ],
              "visual": "scene:pl3Quotes",
            "still": true
            }
          ],
          "ai": {
            "type": "minis",
            "title": "AI that does the paperwork.",
            "items": [
              [
                "Plain-language search",
                "Describe what you need and get matching properties.",
                "pl3MiniSearch"
              ],
              [
                "Forms filled in",
                "Loan and insurance forms are filled in, and you confirm every field.",
                "pl3MiniForm"
              ],
              [
                "Drafting help",
                "Draft messages to agents, lenders and trades.",
                "pl3MiniDraft"
              ],
              [
                "Data stays local",
                "Personal data is processed in your own country’s region.",
                "pl3MiniRegion"
              ]
            ]
          },
          "extra": {
            "title": "Built for everyone in the deal.",
            "text": "Buyers and owners subscribe. Agents, trades, lenders and insurers join to serve them.",
            "items": [
              [
                "users",
                "Agents and agencies",
                "Buyer and seller leads, branded reports and one inbox for calls and email.",
                "Photo: agent with a client",
                "assets/tools/plotara-photo-1.jpg"
              ],
              [
                "pencil-ruler",
                "Trades and professionals",
                "Quote requests that come with the floor area, age and plans.",
                "Photo: builder reading plans",
                "assets/tools/plotara-photo-2.jpg"
              ],
              [
                "building-2",
                "Banks and insurers",
                "Pre-filled applications and quote requests through a partner portal.",
                "Photo: loan papers and house keys on a desk",
                "assets/tools/plotara-photo-3.jpg"
              ]
            ]
          },
          "faq": [
            [
              "Is the value estimate a formal valuation?",
              "No. It is an indicative range from comparable sales, not a formal valuation or financial advice."
            ],
            [
              "Where does the property data come from?",
              "From licensed data providers, partners and public records where available. Each fact shows its source."
            ],
            [
              "How are lenders ranked?",
              "By fit and total cost. Partners cannot pay to rank higher."
            ],
            [
              "Which countries are covered?",
              "Plotara is built for several markets. Coverage and data depth differ by country."
            ],
            [
              "Can I contact an owner directly?",
              "Only where the owner has agreed, through a masked number or their agent."
            ],
            [
              "How much does Plotara cost?",
              "Owners and buyers pay $15 a month or $150 a year after a 30-day free trial. Agents and trades have their own plans."
            ]
          ],
          "plans": {
            "toggle": true,
            "saveLabel": "2 months free",
            "trialDays": 30,
            "buy": { "trialDays": 30, "source": "Plotara code config/plans.yaml (LOCKED prices, USD): every plan has a 30-day trial", "items": [
              { "key": "owners", "name": "Owners and buyers", "month": 15, "year": 150 },
              { "key": "agent-pro", "name": "Agent Professional (per seat)", "month": 149, "year": 1490 },
              { "key": "trades-basic", "name": "Trades Basic", "year": 500 },
              { "key": "trades-priority", "name": "Trades Priority", "year": 1000 }
            ] },
            "sub": "Home owners and buyers subscribe. Agents and trades pay for their own seats.",
            "foot": "Prices in US dollars before tax, shown in local currency at checkout. Annual billing is two months free.",
            "items": [
              {
                "name": "Owners and buyers",
                "buy": "owners",
                "lead": "For buyers, owners and investors.",
                "m": 15,
                "a": 13,
                "note": "Billed $150 a year on Annual.",
                "rec": true,
                "checks": [
                  "Property files for every home you track",
                  "Value and cost estimates",
                  "Portfolio and equity view"
                ]
              },
              {
                "name": "Agent Professional",
                "buy": "agent-pro",
                "lead": "For agents working with Plotara buyers.",
                "m": 149,
                "a": 124,
                "unit": "/month per seat",
                "note": "Billed $1,490 a year on Annual.",
                "cta": "contact",
                "checks": [
                  "Buyer leads from Plotara",
                  "Listing and client tools",
                  "Team seats for agencies"
                ]
              },
              {
                "name": "Trades",
                "buy": "trades-basic",
                "lead": "For builders and trades quoting on jobs.",
                "price": "$500",
                "unit": "/year",
                "note": "Priority listing is $1,000 a year. A fee applies to jobs won.",
                "cta": "contact",
                "checks": [
                  "Quote requests from owners",
                  "Profile and reviews",
                  "Priority listing option"
                ]
              }
            ]
          }
        }
      }
    ],
    "c1": "var(--color-scale-orange-300)",
    "c2": "var(--color-scale-rose-300)",
    "archived": [
      {
        "date": "2026-11-28",
        "reason": "Replaced with copy based on the CEO product documents (docs/all-products-summary.md); restore by copying these fields back.",
        "tagline": "An AI platform for real estate.",
        "desc": "Plotara is Formee’s AI platform for the real estate industry."
      }
    ]
  },
  {
    "id": "sports",
    "banner": "assets/industries/sports-banner.jpg",
    "icon": "trophy",
    "artIcon": "sport-shoe",
    "name": "Sports",
    "headline": "AI tools for Sports.",
    "tagline": "Clubs, athletes and the venues they play at.",
    "desc": "Primeform for clubs and athletes, from first junior session to senior squad, and Sportsman for the community venues they train and play at.",
    "comingSoon": false,
    "products": [
      {
        "slug": "primeform",
        "app": "https://sports-dev.formee.com/",
        "rowScene": "pfRow",
        "name": "Primeform",
        "short": "Primeform",
        "scene": "pfHero",
        "summary": "AI sports club platform, from first junior session to senior squad.",
        "desc": "Primeform brings each athlete’s training load, wellbeing, video and availability into one record, then helps coaches plan sessions, pick the squad and keep families informed. Built for 30 sports, each through its own Sport Pack.",
        "highlights": [
          [
            "Youth to senior pathway",
            "Plans by age and growth stage, with load capped during growth spurts.",
            "graduation-cap"
          ],
          [
            "Explained match-day picks",
            "Line-up and bench suggestions, with a reason for every player.",
            "list-checks"
          ],
          [
            "One club suite",
            "Members, fees, a branded site, kit store and sponsors for every academy.",
            "building-2"
          ]
        ],
        "archived": [
          {
            "date": "2026-12-01",
            "reason": "Tool page upgrade (like LMS 2026-11-30): three-lane journey, ask AI section, mixed still feature visuals pf3*. Old feature visuals were scene:pfYouth, pfSquad, pfLoad, pfClub.",
            "page.journey": {
              "type": "flow",
              "title": "From sign-up to match day.",
              "steps": [
                [
                  "Set up your club",
                  "Your academy’s own portal, seasons and membership types.",
                  [
                    "Tenant suite",
                    "Membership"
                  ]
                ],
                [
                  "Add athletes",
                  "Rosters, families and parental consent for every minor.",
                  [
                    "Roster",
                    "Family and consent"
                  ]
                ],
                [
                  "Track load and wellbeing",
                  "Sessions and daily check-ins build each athlete’s picture.",
                  [
                    "Load dashboard",
                    "Wellness check-in"
                  ]
                ],
                [
                  "Plan and pick",
                  "Youth schedules and explained squad suggestions.",
                  [
                    "Youth schedule",
                    "Squad selection"
                  ]
                ],
                [
                  "Run the club",
                  "Kit, fees and sponsors in the same place.",
                  [
                    "Kit store",
                    "Sponsors"
                  ]
                ]
              ]
            },
            "page.ai": {
              "title": "Insights a coach can check.",
              "items": [
                [
                  "sparkles",
                  "Coach assistant",
                  "Ask about your squad in plain words and get answers that show where they came from."
                ],
                [
                  "activity",
                  "Load insights",
                  "Spots workload spikes and flags who may need a lighter session."
                ],
                [
                  "image",
                  "Video review",
                  "Tag clips, and blur players without consent before anything is shared."
                ],
                [
                  "megaphone",
                  "Safe club messages",
                  "Drafts updates for parents, and keeps a parent copied on youth chats."
                ]
              ]
            }
          },
          {
            "date": "2026-11-28",
            "reason": "Rebuilt from the CEO Primeform and Sportsman folders (docs/all-products-summary.md).",
            "scene": "primeform",
            "summary": "All-in-one AI sports app covering 30 sports.",
            "desc": "Training load, recovery and performance in one AI sports app, across 30 sports.",
            "highlights": [
              [
                "All-in-one",
                "Everything in one AI sports app."
              ],
              [
                "30 sports",
                "One platform covers 30 different sports."
              ],
              [
                "AI performance",
                "An AI platform built for sports performance."
              ]
            ]
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" lines (user 11/28)",
            "page.faq.finalCall": [
              "Who makes the final call on selection or rest?",
              "The coach and qualified staff. Primeform suggests and explains; people decide."
            ]
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" titles (user 11/28)",
            "page.ai.title": "AI that explains, coaches who decide."
          }
        ],
        "heroVisual": true,
        "page": {
          "order": [
            "features",
            "ai",
            "journey",
            "extra",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "lanes",
            "title": "From sign-up to match day.",
            "text": "Who does each step, from setting up the club to match day.",
            "lanes": [
              [
                "Club admin",
                "Sets up and runs the club",
                "building-2"
              ],
              [
                "Coaches",
                "Track, plan and pick",
                "clipboard-check"
              ],
              [
                "Families",
                "Consent and kit",
                "users"
              ]
            ],
            "steps": [
              {
                "t": "Set up your club",
                "d": "Your academy’s own portal, seasons and membership types.",
                "lane": 0
              },
              {
                "t": "Add athletes",
                "d": "Rosters, families and parental consent for every minor.",
                "lane": 2
              },
              {
                "t": "Track load and wellbeing",
                "d": "Sessions and daily check-ins build each athlete’s picture.",
                "lane": 1
              },
              {
                "t": "Plan and pick",
                "d": "Youth schedules and explained squad suggestions.",
                "lane": 1
              },
              {
                "t": "Run the club",
                "d": "Kit, fees and sponsors in the same place.",
                "lane": 0
              }
            ]
          },
          "features": [
            {
              "title": "Youth and junior schedule",
              "text": "Plans by age and growth stage, with weekly load caps across every team a child plays for.",
              "points": [
                "A growth-phase badge for each athlete",
                "Combined load across school, club and academy",
                "Separate parent and coach views"
              ],
              "visual": "scene:pf3Week",
            "still": true
            },
            {
              "title": "Match-day squad selection",
              "text": "Suggests a starting line-up and bench for each fixture and explains every pick.",
              "points": [
                "Availability and injuries built in",
                "A plain-language reason for each player",
                "The coach can swap any pick"
              ],
              "visual": "scene:pf3Pitch",
            "still": true
            },
            {
              "title": "Load, readiness and return to play",
              "text": "Daily load and wellbeing turn into clear rest, modify or play suggestions for staff to review.",
              "points": [
                "Workload trends for each athlete",
                "Staged return after injury",
                "Clinical notes limited to medical staff"
              ],
              "visual": "scene:pf3Ready",
            "still": true
            },
            {
              "title": "Club suite and kit store",
              "text": "Each academy gets its own branded portal for members, fees, kit and sponsors.",
              "points": [
                "Membership types, seasons and fees",
                "Children request kit, parents approve and pay",
                "Sponsor placements with reports"
              ],
              "visual": "scene:pf3Kit",
            "still": true
            }
          ],
          "ai": {
            "type": "ask",
            "title": "Insights a coach can check.",
            "label": "Coach assistant",
            "who": "Coach Lee · U14 Lions",
            "q": "Who needs a lighter session on Thursday?",
            "a": "Leo Park and Jordan Hale. Both are above their usual load this week, and Jordan reported poor sleep twice.",
            "sources": [
              "Load dashboard · last 7 days",
              "Wellness check-ins · Mon to Wed"
            ],
            "side": [
              [
                "activity",
                "Load insights",
                "Spots workload spikes and flags who may need a lighter session."
              ],
              [
                "video",
                "Video review",
                "Tag clips, and blur players without consent before anything is shared."
              ],
              [
                "megaphone",
                "Safe club messages",
                "Drafts updates for parents, and keeps a parent copied on youth chats."
              ]
            ]
          },
          "extra": {
            "title": "Built for everyone around the athlete.",
            "text": "One record, shared with the right people.",
            "items": [
              [
                "users",
                "Parents and guardians",
                "One view of your child’s schedule, load and consents across every team.",
                "Photo: parent checking a phone at training",
                "assets/tools/primeform-photo-1.jpg"
              ],
              [
                "trophy",
                "Leagues",
                "Combined views across affiliated academies, while each academy keeps its own data.",
                "Photo: sports grounds from above at dusk",
                "assets/tools/primeform-photo-2.jpg"
              ],
              [
                "heart-pulse",
                "Medical and performance staff",
                "Injury records, return-to-play steps and availability in one secure place.",
                "Photo: physio on the sideline",
                "assets/tools/primeform-photo-3.jpg"
              ]
            ]
          },
          "faq": [
            [
              "Which sports does Primeform support?",
              "It is built for 30 sports through Sport Packs, starting with the football codes, basketball, cricket and netball."
            ],
            [
              "Does it work without wearables?",
              "Yes. Teams can log sessions and wellbeing by phone or spreadsheet, and wearable connections are added over time."
            ],
            [
              "Who makes the final call on selection or rest?",
              "The coach and qualified staff. Primeform shows the reasons behind each suggestion, so they can check it."
            ],
            [
              "How are children’s data protected?",
              "Parental consent is required for minors, data stays with the club, and youth messaging always includes a parent."
            ],
            [
              "Can a league use it across academies?",
              "Yes. Each academy keeps its own space, and the league sees combined views."
            ]
          ],
          "plans": {
            "toggle": true,
            "saveLabel": "2 months free",
            "trialDays": 14,
            "buy": { "trialDays": 14, "source": "Primeform code docs/PRICING.md and billing-svc plans.py: USD monthly 29 / 79 / 199, annual = 10 x monthly, trial 14 days (Elite / League 30 days, sold through the team)", "items": [
              { "key": "grassroots", "name": "Grassroots", "month": 29, "year": 290 },
              { "key": "club", "name": "Club", "month": 79, "year": 790 },
              { "key": "pro", "name": "Pro / Academy", "month": 199, "year": 1990 }
            ] },
            "sub": "One subscription per club or academy, sized by how many teams and athletes you run.",
            "foot": "Prices in US dollars per month, before tax. Annual billing is two months free.",
            "items": [
              {
                "name": "Grassroots",
                "buy": "grassroots",
                "lead": "For a small community club.",
                "m": 29,
                "a": 24,
                "checks": [
                  "Athlete records and availability",
                  "Session plans",
                  "Family messages"
                ]
              },
              {
                "name": "Club",
                "buy": "club",
                "lead": "For clubs with several teams.",
                "m": 79,
                "a": 66,
                "rec": true,
                "checks": [
                  "Everything in Grassroots",
                  "Squad selection",
                  "Training load and wellbeing"
                ]
              },
              {
                "name": "Pro / Academy",
                "buy": "pro",
                "lead": "For academies and pathway programmes.",
                "m": 199,
                "a": 166,
                "checks": [
                  "Everything in Club",
                  "Video review",
                  "Youth load caps across teams"
                ]
              },
              {
                "name": "Elite / League",
                "lead": "For leagues and elite programmes.",
                "m": 999,
                "a": 833,
                "note": "Billed $9,990 a year on Annual.",
                "cta": "contact",
                "checks": [
                  "Everything in Pro",
                  "Many academies in one league",
                  "Priority support"
                ]
              }
            ]
          }
        }
      },
      {
        "slug": "sportsman",
        "rowScene": "spRow",
        "name": "Sportsman",
        "short": "Sportsman",
        "scene": "spHero",
        "heroVisual": true,
        "pricing": "contact",
        "summary": "AI field operations for community sports venues.",
        "desc": "Sportsman gives a community venue extra eyes on every zone. Cameras and field stations watch each session, sideline humanoids demonstrate and guide, and coaches, medics and officials stay in charge of every decision.",
        "highlights": [
          [
            "Coaching cues",
            "One clear cue for every player, with progress cards.",
            "pencil-ruler"
          ],
          [
            "Medical alerts",
            "Fatigue signals and staged alerts to the right person.",
            "heart-pulse"
          ],
          [
            "Evidence for officials",
            "Review packs from several angles, with a person making the call.",
            "cctv"
          ]
        ],
        "page": {
          "order": [
            "statement",
            "journey",
            "features",
            "principles",
            "ai",
            "extra",
            "pricing",
            "faq"
          ],
          "salesNote": "Sportsman is installed at each venue with its cameras, field stations and sideline humanoids, so the Formee team plans and prices it with you.",
          "statement": {
            "title": "Extra eyes on every zone of the field.",
            "items": [
              [
                "map-pin",
                "Six zones"
              ],
              [
                "pencil-ruler",
                "Coaching cues"
              ],
              [
                "heart-pulse",
                "Medical alerts"
              ],
              [
                "scale",
                "Evidence for officials"
              ]
            ]
          },
          "journey": {
            "type": "day",
            "phone": "moments",
          "title": "A day at the venue.",
            "text": "One weekday at a community ground: junior sessions in the afternoon, a match in the evening, and people in charge at every step.",
            "start": 15,
            "end": 22,
            "tracks": [
              {
                "name": "Venue team",
                "sub": "Sets up and reviews",
                "icon": "map-pin",
                "items": [
                  [
                    15,
                    15.9,
                    "Set up zones",
                    "",
                    "park"
                  ],
                  [
                    21,
                    22,
                    "Review the day",
                    "",
                    "report"
                  ]
                ]
              },
              {
                "name": "Coaches and stations",
                "sub": "Cues and demonstrations",
                "icon": "pencil-ruler",
                "items": [
                  [
                    16,
                    18,
                    "Junior sessions · six zones",
                    "",
                    "kids"
                  ],
                  [
                    19,
                    21,
                    "Evening match",
                    "",
                    "kids"
                  ]
                ]
              },
              {
                "name": "Medical crew",
                "sub": "Fatigue and heat signals",
                "icon": "heart-pulse",
                "items": [
                  [
                    17,
                    17.9,
                    "Fatigue alert Z5",
                    "",
                    "bot"
                  ],
                  [
                    19.6,
                    20.4,
                    "Heat check",
                    "",
                    "bot"
                  ]
                ]
              },
              {
                "name": "Officials",
                "sub": "Evidence for close calls",
                "icon": "scale",
                "items": [
                  [
                    20,
                    20.9,
                    "Close call review",
                    "",
                    "report"
                  ]
                ]
              }
            ]
          },
          "features": [
            {
              "title": "A field in six zones",
              "text": "Split one field into six zones, each with its own sport module and station.",
              "points": [
                "Six groups training at once",
                "A station with a signal light in each zone",
                "Zone states for play, drills, stoppages and medical"
              ],
              "visual": "scene:sp3Console",
            "still": true
            },
            {
              "title": "Coaching that stays positive",
              "text": "Skill checks turn into one short cue, a safe demonstration and a progress card.",
              "points": [
                "A drill library by age group",
                "The coach can override any cue",
                "Progress cards parents can read"
              ],
              "visual": "scene:sp3Cue",
            "still": true
            },
            {
              "title": "Wellbeing and medical alerts",
              "text": "Movement, workload and optional wearables feed a fatigue signal, and staged alerts reach the right person.",
              "points": [
                "Staged alert levels",
                "Every reading shows how confident it is",
                "A player comes off only after medical sign-off"
              ],
              "visual": "scene:sp4Alert",
            "still": true
            },
            {
              "title": "Evidence for officials",
              "text": "Angles in sync, with a confidence value, go to the official, who makes the final call.",
              "points": [
                "Several sensors must agree",
                "A person confirms before the score changes",
                "A decision log that shows any edit"
              ],
              "visual": "scene:sp3Evidence",
            "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "How Sportsman behaves on the field.",
            "items": [
              [
                "shield-check",
                "No robots in live play",
                "During play, humanoids stay at their stations or on the sideline. Cameras do the watching."
              ],
              [
                "users",
                "People make every call",
                "Coaches, medics and officials decide. Sportsman suggests and gathers evidence."
              ],
              [
                "lock",
                "Wearables are optional",
                "Players never have to wear a device, and consent comes first."
              ],
              [
                "lock",
                "Faces blurred by default",
                "Children's faces are blurred unless families have agreed."
              ],
              [
                "users",
                "A checked coach in charge",
                "A checked coach is always in charge of junior groups."
              ]
            ]
          },
          "ai": {
            "type": "feed",
            "title": "Sensors that help people see more.",
            "items": [
              [
                "5:12 pm",
                "Movement analysis",
                "Knee over toe in Z2. One short cue goes to the station.",
                "Cue sent",
                "activity"
              ],
              [
                "5:20 pm",
                "Fatigue signal",
                "Player 7 is slower than their own normal. The medic is told.",
                "78% confident",
                "heart-pulse"
              ],
              [
                "5:31 pm",
                "Contactless check",
                "Radar and thermal reading while the player rests.",
                "Normal",
                "radar"
              ],
              [
                "8:15 pm",
                "Sensor agreement",
                "Two sensors disagree on a close call, so it goes to the official.",
                "To a person",
                "scale"
              ]
            ]
          },
          "extra": {
            "title": "Built for community sport.",
            "text": "Where many groups share one field.",
            "items": [
              [
                "map-pin",
                "Venue operators",
                "One console for zones, stations and every sport on site.",
                "Photo: community ground at dusk with a camera station",
                "assets/tools/sportsman-photo-1.jpg"
              ],
              [
                "school",
                "Schools and junior academies",
                "Patient, safeguarded coaching support for large groups.",
                "Photo: children at passing practice",
                "assets/tools/sportsman-photo-2.jpg"
              ],
              [
                "map",
                "Leagues and officials",
                "Consistent review evidence for community competitions.",
                "Photo: official with a tablet",
                "assets/tools/sportsman-photo-3.jpg"
              ]
            ]
          },
          "faq": [
            [
              "Do the robots play during matches?",
              "No. During live play, humanoids stay at their stations or on the sideline, and cameras do the watching."
            ],
            [
              "Does Sportsman replace coaches, medics or referees?",
              "No. It suggests and gathers evidence. People make every call."
            ],
            [
              "Do players need to wear devices?",
              "No. Wearables are optional and need consent; they help with heart-rate readings in hard play."
            ],
            [
              "Which sports does it support?",
              "Sport modules start with the football codes, with more field, court and athletics sports to follow."
            ],
            [
              "Can it be used for official competition calls?",
              "Only with each league’s approval and any certification that competition requires."
            ]
          ]
        },
        "archived": [
          {
            "date": "2026-12-01",
            "reason": "Tool page upgrade (like LMS 2026-11-30): venue day timeline, still feature visuals sp3*, sensor log AI section, principles as rules. Old feature visuals were scene:spZones, spCoach, spMedical, spEvidence.",
            "page.journey": {
              "type": "flow",
              "title": "A day at the venue.",
              "steps": [
                [
                  "Set up the field",
                  "Choose the zones and switch on a sport module for each.",
                  [
                    "Zones",
                    "Sport modules"
                  ]
                ],
                [
                  "Coach the session",
                  "Live cues and demonstrations at each station.",
                  [
                    "Coach app",
                    "Progress cards"
                  ]
                ],
                [
                  "Watch wellbeing",
                  "Fatigue and heat signals, sent to the medical crew.",
                  [
                    "Fatigue signal",
                    "Medical app"
                  ]
                ],
                [
                  "Review close calls",
                  "An evidence pack goes to the official.",
                  [
                    "Referee console",
                    "Scoreboard"
                  ]
                ],
                [
                  "Review the day",
                  "Use, alerts and every decision, in one log.",
                  [
                    "Venue console",
                    "Audit log"
                  ]
                ]
              ]
            },
            "page.ai": {
              "title": "Sensors that help people see more.",
              "items": [
                [
                  "activity",
                  "Movement analysis",
                  "Reads body position frame by frame against good technique."
                ],
                [
                  "heart-pulse",
                  "Fatigue signal",
                  "Compares speed, strides and workload with each player’s own normal."
                ],
                [
                  "radar",
                  "Contactless checks",
                  "Radar and thermal screening when a player is still."
                ],
                [
                  "scale",
                  "Sensor agreement",
                  "When sensors disagree, a close call goes to a person."
                ]
              ]
            }
          },
          {
            "date": "2026-11-28",
            "reason": "Fewer \"people decide\" titles (user 11/28)",
            "page.statement": {
              "title": "Extra eyes on every zone. People on every call.",
              "items": [
                [
                  "map-pin",
                  "Six zones"
                ],
                [
                  "pencil-ruler",
                  "Coaching cues"
                ],
                [
                  "heart-pulse",
                  "Medical alerts"
                ],
                [
                  "scale",
                  "Evidence for officials"
                ]
              ]
            }
          },
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "page.statement.title": "Six zones, one view of every player.",
            "page.features.2.points.2": "Only a medic can remove a player",
            "page.ai.items.2.2": "Heat and breathing checks when a player is still."
          }
        ]
      }
    ],
    "c1": "var(--color-scale-rose-300)",
    "c2": "var(--color-brand-accent)",
    "archived": [
      {
        "date": "2026-11-28",
        "reason": "Rebuilt from the CEO Primeform and Sportsman folders (docs/all-products-summary.md).",
        "tagline": "One performance platform, 30 sports.",
        "desc": "Primeform is an all-in-one AI sports app: one performance platform covering 30 sports."
      }
    ]
  },
  {
    "id": "sales-marketing",
    "priceOrder": ["pulse", "bluegen", "closebird", "homereel", "picker", "posthub", "reception-24-7", "solopilot", "zira", "ai-crm"],
    "banner": "assets/industries/sales-marketing-banner.jpg",
    "icon": "trending-up",
    "name": "Sales and Marketing",
    "headline": "AI tools for Sales and Marketing.",
    "tagline": "Lead data and on-brand social content.",
    "desc": "BlueGen for leads, Pulse for social posts, CloseBird for sales, HomeReel and PostHub for video, Reception 24/7 for calls, Picker for shopping, SoloPilot for solo owners and Zira for daily work.",
    "comingSoon": false,
    "products": [
      {
        "slug": "bluegen",
        "app": "https://bluegen-dev.formee.com",
        "rowScene": "bgFlow",
        "heroVisual": true,
        "name": "BlueGen",
        "short": "BlueGen",
        "scene": "bgHero",
        "summary": "Lead data checking and outreach with human approval.",
        "desc": "Checks and organises the lead records you already hold, builds audiences for each client, and prepares outreach that a second person approves before anything is sent.",
        "highlights": [
          [
            "Check your lead data",
            "Clean, de-duplicate and score the records you already have.",
            "list-checks"
          ],
          [
            "Audiences per client",
            "Industry filters for childcare, aged care, retail, dental and education.",
            "radar"
          ],
          [
            "Approval before sending",
            "Every message needs a second person's sign-off.",
            "shield-check"
          ]
        ],
        "page": {
          "journey": {
            "type": "flow",
            "title": "From raw lead lists to approved outreach.",
            "steps": [
              [
                "Import",
                "Bring in CRM exports or lead files. Records are tidied and duplicates merged.",
                []
              ],
              [
                "Check",
                "Stored LinkedIn addresses are checked against your reference data, and doubtful records go to a reviewer.",
                []
              ],
              [
                "Score",
                "Rules and AI checks flag missing or inconsistent records and give each a quality score.",
                []
              ],
              [
                "Target",
                "Save an audience for each client and get a ranked batch every day, never the same lead twice.",
                []
              ],
              [
                "Reach out",
                "Prepare messages from templates. A second person approves every send.",
                []
              ]
            ]
          },
          "features": [
            {
              "title": "Clean, checked lead data",
              "text": "Import the lead data you already have. BlueGen tidies it, merges duplicates and keeps track of where every detail came from.",
              "points": [
                "Names, phone numbers and addresses put into one format",
                "Duplicates merged, never overwritten",
                "Your opt-out and suppression lists applied on import"
              ],
              "visual": "scene:bgImport"
            },
            {
              "title": "LinkedIn addresses checked, not scraped",
              "text": "BlueGen checks the LinkedIn addresses stored on your records against your own reference data. It never looks anything up online.",
              "points": [
                "Each address marked genuine, suspect or unverifiable",
                "Doubtful records go to a person for review",
                "Nothing is collected from websites"
              ],
              "visual": "scene:bgCheck"
            },
            {
              "title": "A targeted batch every day",
              "text": "Save an audience for each client and BlueGen delivers the best-matched leads every morning.",
              "points": [
                "Filters by industry, area and the details that matter to you",
                "Leads ranked by a quality score",
                "Daily batches sent to a file or your CRM"
              ],
              "visual": "scene:bgTarget"
            },
            {
              "title": "Outreach a person approves",
              "text": "Prepare messages from templates for email, SMS or WhatsApp. Nothing goes out until a second person approves it.",
              "points": [
                "Templates for each channel",
                "A second person approves every message",
                "Opt-outs honoured straight away, and every action logged"
              ],
              "visual": "scene:bgOutreach"
            }
          ],
          "ai": {
            "title": "AI where it saves time.",
            "items": [
              [
                "wand-sparkles",
                "Missing details filled in",
                "AI works out details such as job function from a job title, using only what is on the record."
              ],
              [
                "list-checks",
                "A quality score for every lead",
                "Each lead is scored, so your team starts with the best."
              ],
              [
                "shield-check",
                "Privacy built in",
                "AI never sees email addresses, phone numbers or consent details."
              ],
              [
                "clipboard-check",
                "Review briefs",
                "A short note and suggested decision for each record in the review queue."
              ]
            ]
          },
          "extra": {
            "title": "Built for the industries BlueGen serves.",
            "text": "Audiences shaped for the industries BlueGen serves, including childcare, aged care, retail, health and education.",
            "items": [
              [
                "baby",
                "Childcare",
                "Reach families near your centre by area and children's ages.",
                "Photo: parent and child with an educator",
                "assets/tools/bluegen-photo-1.jpg"
              ],
              [
                "house-heart",
                "Aged care and health",
                "Reach families and referrers in the regions you serve.",
                "Photo: health worker with a tablet",
                "assets/tools/bluegen-photo-2.jpg"
              ],
              [
                "school",
                "Colleges and education",
                "Reach prospective students by course interest and area.",
                "Photo: college building",
                "assets/tools/bluegen-photo-3.jpg"
              ]
            ]
          },
          "faq": [
            [
              "Does BlueGen collect leads from LinkedIn?",
              "No. BlueGen works only with data you already hold. It checks the LinkedIn addresses stored on your records against reference data, and never fetches anything from a website."
            ],
            [
              "Who approves outreach?",
              "A second person on your team approves every message before it is sent, and opt-outs are honoured straight away."
            ],
            [
              "What data does the AI see?",
              "Only what it needs. Email addresses, phone numbers and consent details are removed before any AI step."
            ],
            [
              "Does it confirm that an email or phone number is live?",
              "No. It checks format and consistency and scores each record, but it does not test whether a mailbox or number is active."
            ],
            [
              "Who is responsible for consent?",
              "You import the lawful basis and channel consent with each record. BlueGen blocks outreach when they are missing, but it cannot confirm how they were collected."
            ]
          ],
          "order": [
            "journey",
            "principles",
            "features",
            "extra",
            "ai",
            "pricing",
            "faq"
          ],
          "principles": {
            "title": "What BlueGen never does.",
            "items": [
              [
                "link-2-off",
                "No scraping",
                "It works only on lead records you import, never on websites or social media."
              ],
              [
                "shield-check",
                "No message without approval",
                "A second person approves every message, and opt-outs are checked again at send time."
              ],
              [
                "lock",
                "No sensitive targeting",
                "Audiences are never built from health, cultural background or social media likes."
              ]
            ]
          }
        },
        "archived": [
          {
            "date": "2026-11-28",
            "reason": "Replaced with copy based on the CEO product documents (docs/all-products-summary.md); restore by copying these fields back.",
            "summary": "AI lead data verification.",
            "desc": "BlueGen checks and enriches the lead records you already hold, builds a targeted audience for each campaign, and delivers a fresh batch every day, with every message approved by a person.",
            "highlights": [
              [
                "Clean, checked lead data",
                "Import CRM exports or lead files. BlueGen tidies them, merges duplicates and checks every record against your own reference data.",
                "list-checks"
              ],
              [
                "A targeted batch every day",
                "Save an audience by industry, area and need, and get a ranked batch of leads each morning.",
                "radar"
              ],
              [
                "Outreach a person approves",
                "Prepare email, SMS or WhatsApp messages from templates. A second person approves every message before it goes.",
                "shield-check"
              ]
            ]
          },
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "page.principles.items.2": [
              "lock",
              "No sensitive targeting",
              "Audiences are never built from health, cultural background or social media likes."
            ],
            "page.features.0.points.2": "Do-not-contact and suppression lists applied on import",
            "page.faq.4.1": "You import the lawful basis and channel consent with each record. BlueGen blocks outreach when they are missing.",
            "page.journey.steps.2.0": "Enrich",
            "page.journey.steps.2.1": "AI fills in missing details from what is already on each record.",
            "page.journey.steps.3.1": "Save an audience for each campaign and get a ranked batch every day.",
            "page.features.2.text": "Save an audience for each campaign and BlueGen delivers the best-matched leads every morning.",
            "page.extra.title": "Built for five industries."
          }
        ]
      },
      {
        "slug": "pulse",
        "rowScene": "puStudio",
        "name": "Pulse",
        "short": "Pulse",
        "scene": "pulse",
        "external": true,
        "page": {
          "plans": {
            "toggle": true,
            "saveLabel": "Save 15%",
            "sub": "Pulse has its own plans, paid on the Pulse site.",
            "foot": "Prices in US dollars per month, before tax, from the Pulse pricing page (ai.formeeholdings.com/pricing, checked 4 Dec 2026). Monthly credits do not roll over.",
            "items": [
              { "name": "Free Trial", "lead": "Try Pulse once, no plan needed.", "price": "$0", "unit": "one time", "note": "40 credits to try it.", "cta": "visit", "checks": ["40 credits, one time", "8s videos at 720p", "1 brand, 1 member"] },
              { "name": "Basic", "lead": "For one brand posting every week.", "m": 49, "a": 42, "cta": "visit", "checks": ["200 credits a month", "8s videos at 720p", "1 brand, 1 member, 1 custom voice"] },
              { "name": "Standard", "lead": "For teams with a few brands.", "m": 129, "a": 110, "rec": true, "cta": "visit", "checks": ["520 credits a month", "8s and 16s videos at 1080p", "3 brands, 3 members, 3 custom voices"] },
              { "name": "Premium", "lead": "For agencies and many brands.", "m": 299, "a": 254, "cta": "visit", "checks": ["1,200 credits a month", "Videos up to 30s at 1080p", "10 brands, 5 members, 5 custom voices"] }
            ]
          }
        },
        "summary": "AI content platform for social media.",
        "desc": "An AI content platform that turns your brand into ready-to-post images, carousels and videos.",
        "highlights": [
          [
            "On-brand content",
            "Images, carousels and videos that follow your brand kit.",
            "image"
          ],
          [
            "Plan and publish",
            "Plan and schedule posts from one place.",
            "calendar-clock"
          ]
        ],
        "archived": [
          {
            "date": "2026-11-30",
            "reason": "Copy audit fixes (docs/2026-11-30-copy-audit.md); every product assumed launched.",
            "highlights.1.1": "Schedule posts to every channel from one place."
          }
        ]
      },
      {
        "slug": "zira",
        "name": "Zira",
        "short": "Zira",
        "app": "https://zira-dev.formee.com",
        "archived": [
          {"date": "2026-12-18", "reason": "User 12/18: summary shortened so the Zira card is two lines like the other tool cards.", "summary": "Say it or type it. Zira picks the right AI agent and the lowest-cost model for the job."},
          {"date": "2026-12-17", "reason": "User 12/17: the Today lists read as grey text. Audiences moved to picture cards (type minis). Old teams version kept here.", "page.extra": {"type": "teams", "title": "Built for small teams and the agencies that serve them.", "text": "One app for the work that is spread across many tools today.", "items": [["building-2", "Small businesses", "Email, follow-ups, posts and lead lists from one box, in the words of your industry.", [["mail", "Reply to today's enquiries", "Free"], ["message-circle", "Sarah Lim · waitlist spot", "Sent"], ["megaphone", "Messy play day post", "Fri 6 pm"]]], ["briefcase", "Agencies", "Run a workspace for each client under your own brand, with its own colours and logo.", [["palette", "Little Stars", "Coral sky"], ["palette", "Bright Smile Dental", "Ocean calm"], ["palette", "Green Leaf Tuition", "Sage linen"]]], ["baby", "Care and education services", "Industry packs with checklists, and careful providers on by default.", [["baby", "Childcare pack", "6 templates"], ["file-text", "Form: Incident report", "Ready"], ["lock", "No training providers", "On"]]]]}},
          {"date": "2026-12-17", "reason": "User 12/17: avoid two sections with the same three-column text structure. Principles moved to type locks (numbered rules + Admin panel), extra moved to type teams (small screen per audience). Old values kept here.", "page.principles.type": "rules", "page.extra": {"type": "roles", "title": "Built for small teams and the agencies that serve them.", "text": "One app for the work that is spread across many tools today.", "items": [["building-2", "Small businesses", "Email, follow-ups, posts and lead lists from one box, in the words of your industry."], ["briefcase", "Agencies", "Run a workspace for each client under your own brand, with its own colours and logo."], ["baby", "Care and education services", "Industry packs with checklists, and careful providers on by default."]]}},
          {"date": "2026-12-17", "reason": "Zira graphics v2 from the app screenshots (user 12/17). Old values kept here; old scenes kept in scenes.js as zrPacksV1, zrCostV1, zrQueueV1, zrSwitchV1, zrMiniV1.", "page.statement": {"say": "Email the parents about Friday's open day, in English and Malay.", "tiers": [["monitor", "AI on your computer", "Free", true], ["cloud", "Free cloud AI", "Free", false], ["key-round", "Your own AI key", "Your provider's price", false], ["sparkles", "Zira's paid models", "Shown before it runs", false]], "cost": "Free · on this computer", "gate": "You approve", "out": "Sent to 42 parents"}, "page.features.points": ["121 industry packs, plus general business", "Switch packs as the business grows", "Admins choose what may send on its own", "Colours and logo for your brand"]}
        ],
        "rowScene": "zrMini",
        "scene": "zrMini",
        "summary": "Say it or type it. Zira picks the agent and the lowest-cost model.",
        "desc": "Zira is one voice button and one text box for writing, email, CRM updates, social posts and lead lists. Pick your industry to load ready-made prompts and forms, see the cost before each job runs, and approve anything before it is sent.",
        "highlights": [
          [
            "Cost shown before it runs",
            "Each job shows its estimated cost and where it will run before you press Run.",
            "receipt"
          ],
          [
            "Ready for your industry",
            "Choose from 121 industry packs with prompts, forms and checklists.",
            "layout-grid"
          ],
          [
            "You approve what goes out",
            "Emails, messages and posts wait for a person to approve them.",
            "shield-check"
          ]
        ],
        "page": {
          "order": [
            "statement",
            "features",
            "principles",
            "extra",
            "pricing",
            "faq"
          ],
          "statement": {
            "type": "route",
            "title": "One request. The cheapest model that can do it well.",
            "text": "Say or type what you need. Zira picks the agent, tries the free options first and shows the cost before anything runs.",
            "say": "Reply to today's enquiries and offer a visit.",
            "agent": ["mail", "Email agent"],
            "tiers": [
              ["monitor", "Ollama · this PC", "Free", true],
              ["monitor", "LM Studio · this PC", "Free", false],
              ["key-round", "Your provider keys", "Your provider's price", false],
              ["sparkles", "Paid fallback", "Asks over $0.10 a job", false]
            ],
            "cost": "Estimate: Free · ~36s",
            "gate": "Approve & send",
            "gateSub": "Nothing is sent before this",
            "out": "3 sent, 1 scheduled"
          },
          "features": [
            {
              "title": "Ready for your industry",
              "text": "Pick your industry when you start. Zira loads its starter prompts, forms, checklists and words, so the first request already fits your work.",
              "points": [
                "121 industries, plus General Business",
                "Starter prompts and forms for each one",
                "Pick up to 3 industries"
              ],
              "visual": "scene:zrPacks",
              "still": true
            },
            {
              "title": "The cost, before it runs",
              "text": "Every job shows where it will run and what it will cost. Free and local models come first, and a limit per job asks you before it is passed.",
              "points": [
                "Free and local models tried first",
                "A cost limit for every job",
                "Use your own AI key if you prefer"
              ],
              "visual": "scene:zrCost",
              "still": true
            },
            {
              "title": "You approve what goes out",
              "text": "Emails, WhatsApp messages, posts and price offers wait in one queue. A safety check reads each one before it reaches you.",
              "points": [
                "Personal details checked in every draft",
                "Approve, edit or reject in one place",
                "Offers over the limit go to an admin"
              ],
              "visual": "scene:zrQueue",
              "still": true
            },
            {
              "title": "Only the tools you use",
              "text": "Turn features on or off for your company. What is switched off disappears from the screen, so each team sees only what it needs.",
              "points": [
                "More than 60 features to switch on or off",
                "Email, CRM, social and build tools",
                "Colour themes for your brand"
              ],
              "visual": "scene:zrSwitch",
              "still": true
            }
          ],
          "principles": {
            "type": "locks",
            "title": "Rules Zira keeps.",
            "items": [
              ["shield-check", "A person approves what goes out.", "Emails, messages, posts and offers wait for approval. Anything past your limits goes to an admin."],
              ["eye-off", "Personal details are removed first.", "ID numbers, card numbers and keys are taken out before a request goes to a cloud model."],
              ["lock", "Sensitive work stays with careful providers.", "For health, childcare, aged care, disability, legal and finance, only providers that do not train on your data are used."]
            ],
            "panel": {
              "title": "Admin · Features",
              "sub": "Little Stars · Childcare",
              "signIcon": "shield-check",
              "signLabel": "Approve & send",
              "rows": [
                ["Approval before sending", "Email, WhatsApp, posts and offers", "sign", 1],
                ["Agent safety reviewer", "Reads every request before a cloud model", "lock", 2],
                ["No training providers only", "On for childcare", "lock", 3]
              ]
            }
          },
          "extra": {
            "type": "minis",
            "title": "Built for small teams and the agencies that serve them.",
            "text": "One app for the work that is spread across many tools today.",
            "items": [
              ["Small businesses", "Email, follow-ups, posts and lead lists from one box, in the words of your industry.", "zrAudSmb"],
              ["Agencies", "Run a workspace for each client under your own brand, with its own colours and logo.", "zrAudAgency"],
              ["Care and education services", "Industry packs with checklists, and careful providers on by default.", "zrAudCare"]
            ]
          },
          "faq": [
            [
              "What can I ask Zira to do?",
              "Write and send emails, draft WhatsApp messages and social posts, update your CRM, find leads and prepare documents. You say or type the request, and Zira picks the agent for it."
            ],
            [
              "How is the cost worked out?",
              "Zira tries AI on your computer and free cloud AI first, then your own AI key, then its paid models. The estimated cost is shown before each job runs, and a limit per job asks you before it is passed."
            ],
            [
              "Does Zira send anything on its own?",
              "Not by default. Emails, messages, posts and offers wait for a person to approve them. An admin can let some tools send on their own, but anything past your limits still goes to an admin."
            ],
            [
              "Can I use my own AI key?",
              "Yes. Add a key from your own AI provider and Zira uses it before its paid models. Keys are stored encrypted."
            ],
            [
              "How is Zira different from AI CRM and CloseBird?",
              "AI CRM is a CRM with an edition for each industry, and CloseBird is a sales agent. Zira is one place to ask for everyday work across email, messages, posts, CRM updates and lead lists, for any industry."
            ],
            [
              "How can I try Zira?",
              "Use Try Zira on this page, or request a demo and the Formee team will walk you through it."
            ]
          ],
          "plans": {
            "source": "Zira folder (summary 2-44, shared 12/16): three price sets. Pricing Benchmark Report (build zira-ai_v1.0-phase6, 10 Dec 2026, recommended): per company a month Starter RM0 / Pro RM149 (10 users) / Business RM449 (25 users), extra user RM15, Agency RM1,290 (10 client workspaces, extra RM79), Enterprise from RM3,000 (dedicated install for regulated industries). Code app/integrations/payments.py: RM0 / RM99 / RM299 / RM999 per company, no user limits, sandbox payments only. Stakeholder Deck slide 9: Free $0 / Pro $19 / Business $49 per seat, Agency $499 + $5 per tenant, Enterprise custom. 12/17 (user): the pricing report used, as before when a pricing-only document and the code differed (Well-being & Fitness, BuildPulse, Tessera). RM kept (Malaysia first). No annual price in the documents. Zubair to confirm.",
            "sub": "One price per company a month, with users included.",
            "foot": "Prices in Malaysian ringgit per company a month, before tax. Indicative prices from the product documents, to be confirmed.",
            "items": [
              {
                "name": "Starter",
                "lead": "To try Zira at no cost.",
                "price": "RM0",
                "unit": "/company a month",
                "cta": "demo",
                "checks": [
                  "AI on your computer first",
                  "Industry packs included"
                ],
                "buy": "starter"
              },
              {
                "name": "Pro",
                "lead": "For a small team.",
                "price": "RM149",
                "unit": "/company a month",
                "rec": true,
                "cta": "demo",
                "checks": [
                  "10 users included",
                  "Extra users RM15 a month"
                ],
                "buy": "pro"
              },
              {
                "name": "Business",
                "lead": "For a growing company.",
                "price": "RM449",
                "unit": "/company a month",
                "cta": "demo",
                "checks": [
                  "25 users included",
                  "Extra users RM15 a month"
                ],
                "buy": "business"
              },
              {
                "name": "Agency",
                "lead": "For agencies serving clients.",
                "price": "RM1,290",
                "unit": "/month",
                "cta": "demo",
                "checks": [
                  "10 client workspaces",
                  "Extra workspaces RM79 a month"
                ],
                "buy": "agency"
              },
              {
                "name": "Enterprise",
                "lead": "For regulated industries.",
                "price": "RM3,000",
                "unit": "/month, starting price",
                "cta": "contact",
                "checks": [
                  "A dedicated installation",
                  "Planned with the Formee team"
                ]
              }
            ],
            "buy": {
              "trialDays": 0,
              "cur": "RM",
              "items": [
                {
                  "key": "starter",
                  "name": "Starter",
                  "month": 0
                },
                {
                  "key": "pro",
                  "name": "Pro",
                  "month": 149,
                  "addons": [
                    {
                      "key": "users",
                      "name": "Extra users",
                      "one": "extra user",
                      "many": "extra users",
                      "month": 15
                    }
                  ]
                },
                {
                  "key": "business",
                  "name": "Business",
                  "month": 449,
                  "addons": [
                    {
                      "key": "users",
                      "name": "Extra users",
                      "one": "extra user",
                      "many": "extra users",
                      "month": 15
                    }
                  ]
                },
                {
                  "key": "agency",
                  "name": "Agency",
                  "month": 1290,
                  "addons": [
                    {
                      "key": "workspaces",
                      "name": "Extra workspaces",
                      "one": "extra workspace",
                      "many": "extra workspaces",
                      "month": 79
                    }
                  ]
                }
              ]
            }
          }
        },
        "pricingSource": "Pricing Benchmark Report recommended prices (summary 2-44), see page.plans.source. Sold in the cart in ringgit, monthly only, no trial."
      },
      {
        "slug": "reception-24-7",
        "name": "Reception 24/7",
        "short": "Reception 24/7",
        "rowScene": "rcRow",
        "scene": "rcRow",
        "summary": "An AI front desk that answers every call and message, day and night.",
        "desc": "Reception 24/7 answers your phone, WhatsApp, email, website chat and social comments with one AI assistant that knows your business. It books appointments, takes messages and follows up new enquiries, within rules you set.",
        "highlights": [
          [
            "Every channel, one assistant",
            "Calls, texts, WhatsApp, email and social comments answered with the same knowledge and rules.",
            "headset"
          ],
          [
            "Books while you work",
            "Checks your calendar, holds a slot and sends a confirmation in the customer's channel.",
            "calendar-check"
          ],
          [
            "Rules the AI cannot break",
            "Consent, calling hours, payments and price lists are checked in code, not left to the AI.",
            "shield-check"
          ]
        ],
        "page": {
          "order": [
            "journey",
            "features",
            "principles",
            "ai",
            "extra",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "day",
            "phone": "sync",
          "phoneTracks": [
            { "name": "Your team", "icon": "users", "items": [[6, 8, "Morning digest", "", "report"], [9, 17, "Open hours", "", "kids"], [19.5, 22, "Urgent call", "", "report"]] },
            { "name": "Phone", "icon": "phone", "items": [[6, 9, "Answers before you open", "", "bot"], [12, 14, "Lunch rush", "", "bot"], [17, 22, "Answers after hours", "", "bot"]] },
            { "name": "Messages", "icon": "message-circle", "items": [[6.5, 9, "WhatsApp booking", "", "bot"], [19, 21.5, "Comment to DM", "", "bot"]] }
          ],
          "title": "A day at the front desk.",
            "text": "Your team takes the calls they can while you are open. The assistant covers the rest, and you see everything in the morning.",
            "start": 6,
            "end": 22,
            "tracks": [
              {
                "name": "Your team",
                "sub": "Open 9 am to 5 pm",
                "icon": "users",
                "items": [
                  [
                    9,
                    17,
                    "Open hours",
                    "Transfers to you when you turn them on",
                    "kids"
                  ]
                ]
              },
              {
                "name": "Phone",
                "sub": "Calls and missed calls",
                "icon": "phone",
                "items": [
                  [
                    6,
                    9,
                    "Answers before you open",
                    "",
                    "bot"
                  ],
                  [12, 14.2, "Lunch rush",
                    "",
                    "bot"
                  ],
                  [
                    17,
                    22,
                    "Answers after hours",
                    "",
                    "bot"
                  ]
                ]
              },
              {
                "name": "Messages",
                "sub": "WhatsApp, text, chat, email, social",
                "icon": "message-circle",
                "items": [
                  [6.6, 9, "WhatsApp booking",
                    "",
                    "bot"
                  ],
                  [18.8, 21.4, "Comment to DM",
                    "",
                    "bot"
                  ]
                ]
              },
              {
                "name": "Owner",
                "sub": "Digest and urgent calls",
                "icon": "bell-ring",
                "items": [
                  [6, 8.2, "Morning digest",
                    "",
                    "report"
                  ],
                  [19.6, 22, "Urgent call",
                    "",
                    "report"
                  ]
                ]
              }
            ],
            "notes": [
              [
                "shield-check",
                "Says it is an AI",
                "Every call starts with a greeting that says so."
              ],
              [
                "bell-ring",
                "Urgent calls reach you",
                "Emergency words page the owner instead of waiting."
              ],
              [
                "clock",
                "Your hours, your rules",
                "Opening hours, transfers and what it can book are set by you."
              ]
            ]
          },
          "features": [
            {
              "title": "One assistant on every channel",
              "text": "Phone, text, WhatsApp, website chat, email and social comments share one knowledge base, one contact memory and one set of rules.",
              "points": [
                "Recognises returning customers across channels",
                "Moves public comments to private messages",
                "Shows clearly what each platform allows"
              ],
              "visual": "scene:rcChannels",
              "still": true
            },
            {
              "title": "Bookings and messages",
              "text": "It checks your free times, holds a slot while the caller decides and sends the confirmation in the channel they used.",
              "points": [
                "Books, reschedules and cancels",
                "Takes a message when it cannot help",
                "Texts back after a missed call"
              ],
              "visual": "scene:rcBooking",
              "still": true
            },
            {
              "title": "New enquiries followed up",
              "text": "Enquiries from web forms, lead ads, missed calls and comments are scored and followed up by call, text and email.",
              "points": [
                "A score from 0 to 100, with the reasons",
                "Stops on a reply, a booking or an opt-out",
                "Marketing messages only with consent"
              ],
              "visual": "scene:rcLeads",
              "still": true
            },
            {
              "title": "Your screens, your way",
              "text": "Hide the parts of the app you do not use, for yourself, a role or everyone. The assistant keeps working and nothing is lost.",
              "points": [
                "Show or hide any feature",
                "Settings for each role and person",
                "Change it back at any time"
              ],
              "visual": "scene:rcVisibility",
              "still": true
            },
            {
              "title": "Changes tested before they go live",
              "text": "Tell it what to change in plain words. It runs practice calls against your rules first and only publishes if they pass.",
              "points": [
                "Practice scenarios before going live",
                "Roll back in one step",
                "A morning digest of what changed"
              ],
              "visual": "scene:rcPublish",
              "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "Rules the assistant cannot break.",
            "items": [
              [
                "shield-check",
                "It says it is an AI.",
                "Every call starts with a greeting that says so, with a recording notice where required."
              ],
              [
                "credit-card",
                "Card numbers never reach the AI.",
                "Payments go through a secure link, and recording pauses if a card number is spoken."
              ],
              [
                "clock",
                "Consent and calling hours are checked in code.",
                "Follow-ups go only to people who agreed, at allowed times, and stop on an opt-out."
              ]
            ]
          },
          "ai": {
            "type": "feed",
            "title": "While you are closed.",
            "text": "What one night can look like, ready in your morning digest.",
            "items": [
              [
                "9:12 pm",
                "New caller answered",
                "Asked about prices. The assistant answered from your price list and texted the details.",
                "Answered",
                "phone"
              ],
              [
                "9:35 pm",
                "Urgent call",
                "The caller was in pain. The owner was paged, and the first morning slot was held.",
                "Paged you",
                "bell-ring"
              ],
              [
                "10:40 pm",
                "Booking by WhatsApp",
                "A cleaning booked for Thursday 9:30 am, with a confirmation and a reminder.",
                "Booked",
                "calendar-check"
              ],
              [
                "6:30 am",
                "Morning digest",
                "Last night's calls, messages and bookings, in one summary.",
                "Digest",
                "mail"
              ]
            ]
          },
          "extra": {
            "title": "Built for businesses that cannot miss a call.",
            "text": "Owner-run and multi-site service businesses.",
            "items": [
              [
                "stethoscope",
                "Clinics and dental practices",
                "Bookings and reminders handled while you are with patients.",
                "Photo: clinic front desk",
                "assets/tools/reception-clinic.jpg"
              ],
              [
                "wrench",
                "Trades and field services",
                "Jobs captured and booked while you are on site.",
                "Photo: tradesperson on a call",
                "assets/tools/reception-trades.jpg"
              ],
              [
                "scissors",
                "Salons and professional services",
                "Enquiries from every channel answered in one place.",
                "Photo: salon reception",
                "assets/tools/reception-salon.jpg"
              ]
            ]
          },
          "faq": [
            [
              "Will callers know they are talking to an AI?",
              "Yes. The assistant says it is an AI assistant in its greeting, and recording notices are given where required."
            ],
            [
              "What if a caller asks for a person?",
              "It answers what it can. If you turn on transfers, it passes the call to you, and if nobody answers it takes a message and books a call-back."
            ],
            [
              "Does it take card payments on the call?",
              "No. It sends a secure payment link, and card details never go to the AI."
            ],
            [
              "Which channels does it answer?",
              "Phone, text, WhatsApp, website chat, email and comments on your social pages. Some platforms only allow replies to public comments."
            ],
            [
              "How can I try Reception 24/7?",
              "Request a demo on this page and the Formee team will walk you through it."
            ]
          ],
          "plans": {
            "toggle": true,
            "saveLabel": "2 months free",
            "source": "Reception 24:7 folder: Concept Design ch.9, Deck slide 14 and code shared/plans.py (US$39 / 129 / 299 a month, Enterprise custom, overage per minute 0.18 / 0.12 / 0.10). Annual = 10 x monthly, per month rounded (12/09). No free trial in the folder. 12/10 (user: a price that cannot be bought makes no sense): sold in the cart at the folder prices, yearly = 10 x monthly, no trial (none in the folder), paid today.",
            "sub": "Plans grow with how many calls and messages you handle.",
            "foot": "Prices in US dollars per month, before tax. Annual billing is two months free. Extra voice minutes are $0.18, $0.12 or $0.10 by plan. Launch prices, reviewed after the first quarter.",
            "items": [
              {
                "name": "Starter",
                "lead": "For one location getting started.",
                "m": 39,
                "a": 33,
                "cta": "demo",
                "checks": [
                  "250 voice minutes and 500 messages a month",
                  "Missed-call text-back",
                  "1 location"
                ],
                "buy": "starter"
              },
              {
                "name": "Growth",
                "lead": "For a busy single site.",
                "m": 129,
                "a": 108,
                "rec": true,
                "cta": "demo",
                "checks": [
                  "1,000 voice minutes and 3,000 messages",
                  "Callback for new enquiries",
                  "2 campaigns and deposit links"
                ],
                "buy": "growth"
              },
              {
                "name": "Pro",
                "lead": "For up to 3 locations.",
                "m": 299,
                "a": 249,
                "cta": "demo",
                "checks": [
                  "3,000 voice minutes and 10,000 messages",
                  "Unlimited campaigns",
                  "API access"
                ],
                "buy": "pro"
              },
              {
                "name": "Enterprise",
                "lead": "For larger groups.",
                "price": "Custom",
                "cta": "contact",
                "checks": [
                  "Committed volumes",
                  "Unlimited locations",
                  "Single sign-on"
                ]
              }
            ],
            "buy": {
              "trialDays": 0,
              "items": [
                {
                  "key": "starter",
                  "name": "Starter",
                  "month": 39,
                  "year": 390
                },
                {
                  "key": "growth",
                  "name": "Growth",
                  "month": 129,
                  "year": 1290
                },
                {
                  "key": "pro",
                  "name": "Pro",
                  "month": 299,
                  "year": 2990
                }
              ]
            }
          }
        },
        "archived": [
          {
            "date": "2026-12-09",
            "reason": "12/09 rules: no integration names shown as connected (Teams, named social platforms), max 3 to 4 rules with no orphan row, photo placeholders replaced by roles, feed urgent call moved inside the evening shown in the day journey",
            "features[0].text": "Phone, text, WhatsApp, website chat, email, Teams and social comments share one knowledge base, one contact memory and one set of rules.",
            "principles.items[3]": ["receipt", "Only your prices.", "Amounts that are not on your price list are blocked before they are said."],
            "principles.items[4]": ["bell-ring", "Emergencies go to people.", "Emergency words page the owner and give the local emergency number."],
            "ai.items (urgent call)": ["11:05 pm", "Urgent call", "The caller was in pain. The owner was paged, and the first morning slot was held.", "Paged you", "bell-ring"],
            "extra": {"type": "photo", "items": [["stethoscope", "Clinics and dental practices", "Bookings and reminders handled while you are with patients.", "Photo: clinic front desk"], ["wrench", "Trades and field services", "Jobs captured and booked while you are on site.", "Photo: tradesperson on a call"], ["scissors", "Salons and professional services", "Enquiries from every channel answered in one place.", "Photo: salon reception"]]},
            "faq (Which channels does it answer?)": "Phone, text, WhatsApp, website chat, email, Teams and comments on Facebook, Instagram, TikTok, X and LinkedIn. Some platforms only allow replies to public comments.",
            "scenes.rcBooking greeting": "Hi, you have reached Harbour Dental. I am the practice's AI assistant, and this call may be recorded."
          }
        ]
      },
      {
        "slug": "picker",
        "name": "Picker",
        "short": "Picker",
        "rowScene": "pkRow",
        "scene": "pkRow",
        "summary": "One cart for groceries, meals and everyday goods.",
        "desc": "Picker lets families order from many suppliers in one checkout. Type a list, snap a photo, write it by hand or say it out loud, then check the list before anything is ordered.",
        "highlights": [
          [
            "Order any way",
            "Type, photo, handwriting or voice. Picker drafts the list and you confirm it.",
            "list-checks"
          ],
          [
            "One cart, many suppliers",
            "Each supplier gets its own order. You pay once.",
            "shopping-cart"
          ],
          [
            "Safe for families",
            "Every purchase by someone under 18 needs a parent's approval.",
            "shield-check"
          ]
        ],
        "page": {
          "order": [
            "statement",
            "journey",
            "features",
            "principles",
            "extra",
            "pricing",
            "faq"
          ],
          "statement": {
            "title": "Order anything, any way.",
            "items": [
              [
                "message-square",
                "Type a list"
              ],
              [
                "camera",
                "Snap a product"
              ],
              [
                "pen-line",
                "Photo a handwritten list"
              ],
              [
                "mic",
                "Say it out loud"
              ]
            ]
          },
          "journey": {
            "type": "zones",
            "phone": "route",
            "split": true,
            "title": "From a list to your door.",
            "text": "Write your shopping list the way you already do. Picker checks it and splits it, and each supplier delivers its own part.",
            "links": [
              "One payment",
              "One order per supplier"
            ],
            "zones": [
              {
                "t": "At home",
                "sub": "Shoppers and parents",
                "icon": "house",
                "steps": [
                  ["Ask", "Type it, snap it, write it or say it."],
                  ["Check", "Picker drafts your list. Lines it is unsure about wait for you."],
                  ["Approve", "Under 18? A parent approves the payment first."]
                ]
              },
              {
                "t": "Picker",
                "sub": "Catalogue rules and checkout",
                "icon": "shield-check",
                "steps": [
                  ["Screen", "Every listing, search and checkout is checked against the categories never sold."],
                  ["Split", "One payment becomes one order for each supplier."]
                ]
              },
              {
                "t": "Suppliers",
                "sub": "Packing and delivery",
                "icon": "store",
                "steps": [
                  ["Ship", "Each supplier sends its own order. You are charged when it ships."],
                  ["Track", "Delivery windows, tracking links and proof of delivery in one place."]
                ]
              }
            ]
          },
          "features": [
            {
              "title": "Four ways to order",
              "text": "Picker reads typed lists, product photos, handwritten notes and spoken lists, and turns them into a draft you can edit.",
              "points": [
                "Spoken lists are read back to you",
                "Unsure lines are never added on their own",
                "Location data is removed from photos"
              ],
              "visual": "scene:pkList",
              "still": true
            },
            {
              "title": "One cart, many suppliers",
              "text": "Groceries, meals and household goods from different suppliers in one checkout, with the fees shown before you pay.",
              "points": [
                "One order for each supplier",
                "Charged when your order ships",
                "Two-person delivery for large items"
              ],
              "visual": "scene:pkSplit",
              "still": true
            },
            {
              "title": "Parents approve every purchase",
              "text": "Children can build a list. A parent approves each payment before anyone is charged.",
              "points": [
                "An approval request with a single-use link",
                "Pay later options hidden for under-18s",
                "Spending limits checked first"
              ],
              "visual": "scene:pkParent",
              "still": true
            },
            {
              "title": "A values-based catalogue",
              "text": "Some categories are never sold on Picker, and restricted items carry a clear badge.",
              "points": [
                "Toys need a local safety mark",
                "Age checks for adults-only goods",
                "No prescription medicines"
              ],
              "visual": "scene:pkRules",
              "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "How Picker keeps shopping safe.",
            "items": [
              [
                "list-checks",
                "Nothing is ordered until you confirm.",
                "Picker drafts the list. You check it, and unsure lines wait for you."
              ],
              [
                "users",
                "Parents approve under-18 payments.",
                "Every checkout by someone under 18 needs a parent's approval first."
              ],
              [
                "ban",
                "Some things are never sold.",
                "Alcohol, pork and pork products, weapons, vapes, gambling and adult content."
              ]
            ]
          },
          "extra": {
            "title": "Built for families and the suppliers who serve them.",
            "text": "One app for shoppers, and a portal for each supplier.",
            "items": [
              [
                "users",
                "Families",
                "Children build the list, and parents approve the payment.",
                "Photo: family writing a shopping list",
                "assets/tools/picker-families.jpg"
              ],
              [
                "store",
                "Suppliers",
                "Upload a catalogue by spreadsheet, receive orders and get paid after delivery.",
                "Photo: supplier packing orders",
                "assets/tools/picker-suppliers.jpg"
              ],
              [
                "shield-check",
                "The Picker team",
                "Checks new listings, approvals and payouts.",
                "Photo: operations team at work",
                "assets/tools/picker-team.jpg"
              ]
            ]
          },
          "faq": [
            [
              "What can't I buy on Picker?",
              "Alcohol, pork and pork-derived products, weapons, vapes, gambling and adult content are never sold. Prescription medicines are not sold, and toys need a local safety mark."
            ],
            [
              "Can my child use Picker?",
              "Yes, with a parent. Every payment by someone under 18 needs a parent's approval before anyone is charged."
            ],
            [
              "When am I charged?",
              "Your card is checked at checkout and charged when your order ships. Some local payment methods charge at checkout instead."
            ],
            [
              "How long are my photos and voice notes kept?",
              "They are deleted after 30 days, and location data is removed from photos before anything is stored."
            ],
            [
              "Where will Picker be available?",
              "Picker is planned for Australia, Malaysia, the UK, the US, Canada, New Zealand, Japan, India and Korea. Contact the Formee team for launch updates."
            ]
          ],
          "plans": {
            "source": "Picker folder config/business.yaml and docs/INSTALLER_CONFIGURATION_GUIDE.md Part C (all TODO-CONFIRM, illustrative values from the Concept Plan): customer service fee 6% of the order items, minimum 3.00 in the local currency unit (the guide itself says 3 yen, 3 won and 3 rupees are wrong), or the processing floor if higher; wholesaler fee 0 to 40% per signed contract (40% is the hard cap, 0% before signing, no default); no subscription; no Picker delivery fee; no retailer margin. Summary 2-24 and 3-4-0 (12/09): shown as folder values. Commission model, so cards stay consult-type (cta contact).",
            "sub": "No subscription. Shoppers pay a service fee on each order, and suppliers pay a fee agreed in their contract.",
            "foot": "Fees in local currency, shown before you pay. Launch fees, reviewed after the first quarter.",
            "items": [
              {
                "name": "Shoppers",
                "lead": "A service fee on each order.",
                "price": "6%",
                "unit": "of the order",
                "note": "Minimum 3.00 in local currency.",
                "cta": "contact",
                "checks": [
                  "No subscription",
                  "No delivery fee from Picker",
                  "Charged when your order ships"
                ]
              },
              {
                "name": "Suppliers",
                "lead": "A fee set in each supplier contract.",
                "price": "0 to 40%",
                "unit": "of each sale",
                "note": "Agreed in each signed supplier contract.",
                "cta": "contact",
                "checks": [
                  "Catalogue upload by spreadsheet",
                  "One order per supplier",
                  "Paid after delivery"
                ]
              }
            ]
          }
        },
        "archived": [
{
  "date": "2026-12-09",
  "reason": "12/09 rules refine: journey moved off the over-used stages type to zones (home, Picker, suppliers); 4 rules left an orphan in the 3-column grid, the photos rule moved to the FAQ (its title 'not kept' also contradicted the 30-day deletion); FAQ answer 'No' contradicted the 30-day deletion; supplier price 'Up to 40%' hid the 0% default; feature stills redrawn centred (pk-f)",
  "journey": {
            "type": "stages",
            "title": "From a list to your door.",
            "text": "Write your shopping list the way you already do. Nothing is ordered until you confirm.",
            "steps": [
              {
                "t": "Ask",
                "d": "Type it, snap it, write it or say it.",
                "out": "“2 milk, bread, eggs”",
                "outSub": "In your words"
              },
              {
                "t": "Check",
                "d": "Picker drafts your list. Lines it is unsure about wait for you.",
                "out": "4 lines",
                "outSub": "1 to check"
              },
              {
                "t": "Approve",
                "d": "Under 18? A parent approves the payment first.",
                "out": "Parent approval",
                "outSub": "Single-use link"
              },
              {
                "t": "Pay once",
                "d": "One payment, split into one order per supplier. You are charged when it ships.",
                "out": "3 suppliers",
                "outSub": "1 payment"
              },
              {
                "t": "Track",
                "d": "Delivery windows, tracking links and proof of delivery in one place.",
                "out": "Delivered",
                "outSub": "With proof"
              }
            ]
          },
  "principles.items[3]": [
                "camera-off",
                "Photos and voice are not kept.",
                "They are deleted after 30 days, and location data is removed from photos."
              ],
  "faq (Are my photos and voice notes kept?)": "No. They are deleted after 30 days, and location data is removed from photos.",
  "plans.items[1]": {"price": "Up to 40%", "unit": "per sale", "note": "Agreed per supplier."},
  "scenes": "pkList v1 had a tilted photo card and the note pinned to the top; pkSplit, pkParent, pkRules were absolutely placed near the top of the stage"
}
]
      },
      {
        "slug": "solopilot",
        "name": "SoloPilot",
        "short": "SoloPilot",
        "rowScene": "soRow",
        "scene": "soBatch",
        "summary": "A sales and marketing team for one-person businesses.",
        "desc": "SoloPilot prepares your posts, replies to new leads within minutes, books calls and drafts quotes. You approve every post, quote and price before anything goes out.",
        "highlights": [
          [
            "Replies while you work",
            "New calls, messages and form leads get a reply and a booking link within minutes.",
            "send"
          ],
          [
            "You approve what goes out",
            "Posts, quotes and discounts wait for one tap from you.",
            "shield-check"
          ],
          [
            "Learns what sells",
            "Each week it shows which posts led to paid deposits and plans more of those.",
            "trending-up"
          ]
        ],
        "page": {
          "order": [
            "journey",
            "features",
            "principles",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "lanes",
            "phone": "rail",
            "phoneSparkles": true,
            "title": "You touch each deal three times.",
            "you": 2,
            "text": "SoloPilot does the work in between. You approve the content, take the call and approve the quote.",
            "lanes": [
              [
                "The lead",
                "Finds you and gets in touch",
                "users"
              ],
              [
                "SoloPilot",
                "Prepares, replies and follows up",
                "sparkles"
              ],
              [
                "You",
                "Approve and close",
                "shield-check"
              ]
            ],
            "steps": [
              {
                "t": "Content drafted",
                "d": "Topics, posts and a short video, each morning.",
                "lane": 1
              },
              {
                "t": "You approve",
                "d": "One tap on the day's batch.",
                "lane": 2
              },
              {
                "t": "Gets in touch",
                "d": "A call, message or form.",
                "lane": 0
              },
              {
                "t": "Reply and booking",
                "d": "Scored, answered and booked.",
                "lane": 1
              },
              {
                "t": "You take the call",
                "d": "With a brief ready beforehand.",
                "lane": 2
              },
              {
                "t": "Quote drafted",
                "d": "From your voice note, inside your prices.",
                "lane": 1
              },
              {
                "t": "You approve",
                "d": "Send, edit or hold.",
                "lane": 2
              }
            ]
          },
          "features": [
            {
              "title": "Content, prepared daily",
              "text": "Research, posts and short videos drafted in your voice, and scheduled once you approve.",
              "points": [
                "Written to your own voice file",
                "Checked against your rules",
                "Approve all, edit or reject"
              ],
              "visual": "scene:soBatch",
              "still": true
            },
            {
              "title": "Every lead answered fast",
              "text": "New leads are scored and sent a booking link, with text confirmations and reminders.",
              "points": [
                "Hot leads sent to you straight away",
                "Quiet hours respected",
                "STOP honoured at once"
              ],
              "visual": "scene:soLead",
              "still": true
            },
            {
              "title": "Quotes inside your prices",
              "text": "Quotes are drafted from your call notes and checked against your price range.",
              "points": [
                "Discounts capped by your rules",
                "Deposit worked out automatically",
                "Sent only after you tap Send"
              ],
              "visual": "scene:soQuote",
              "still": true
            },
            {
              "title": "See what earns money",
              "text": "A weekly report links paid deposits to the posts and channels behind them.",
              "points": [
                "Deposits by topic and channel",
                "Suggested changes to your files",
                "Never applied without you"
              ],
              "visual": "scene:soLearn",
              "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "Rules SoloPilot always keeps.",
            "items": [
              [
                "shield-check",
                "You approve what goes out.",
                "Content batches, quotes, discounts and messages outside your templates wait for you."
              ],
              [
                "users",
                "Refunds stay with you.",
                "Refunds, cancellations, contract changes and complaints are never automated."
              ],
              [
                "gauge",
                "Spending stops at your cap.",
                "At the daily cost cap you set, marketing and learning work stop. Replies to leads keep going."
              ]
            ]
          },
          "faq": [
            [
              "Does SoloPilot post or send anything on its own?",
              "Only the message templates you approve in advance. Every content batch, quote and discount waits for your approval."
            ],
            [
              "How do I tell it how to work?",
              "Through three short text files: your voice, your offer and price range, and your rules. Change them in plain English."
            ],
            [
              "Can it change my prices?",
              "No. Quotes must stay inside the range you set, and refunds and contract changes are never automated."
            ],
            [
              "Can I stop it?",
              "Yes. One command pauses all marketing and outbound work at once."
            ]
          ],
          "plans": {
            "toggle": true,
            "source": "No price in the SoloPilot folder (only running-cost estimates, about US$389 / 754 / 1,669 a month). 12/07 CEO email launch price used: Starter US$97, Pro US$297 a month, annual 20% off (temporary, 12/09). Internal system or product for sale is still an open question in the Concept document. 12/10: sold in the cart at the CEO's 12/07 launch prices; 14-day trial like the other software tools (assumed, not in the email).",
            "sub": "Temporary launch prices while plans are confirmed.",
            "foot": "Prices in US dollars per month, before tax. Launch prices, reviewed after the first quarter. The 20% annual saving is provisional.",
            "items": [
              {
                "name": "Starter",
                "lead": "For a solo consultant or coach.",
                "m": 97,
                "a": 78,
                "cta": "demo",
                "buy": "starter",
                "checks": ["Secure payment by Stripe", "30-day money-back guarantee"]
              },
              {
                "name": "Pro",
                "rec": true,
                "lead": "For a small team of up to three.",
                "m": 297,
                "a": 238,
                "cta": "demo",
                "buy": "pro",
                "checks": ["Secure payment by Stripe", "30-day money-back guarantee"]
              }
            ],
            "buy": {
              "trialDays": 14,
              "items": [
                {
                  "key": "starter",
                  "name": "Starter",
                  "month": 97,
                  "year": 936
                },
                {
                  "key": "pro",
                  "name": "Pro",
                  "month": 297,
                  "year": 2856
                }
              ]
            }
          }
        },
        "archived": [
          {
            "date": "2026-12-09",
            "reason": "12/09 rules: graphics bunched at the top of the stage and showed named social platforms (replaced by centred stills; old scenes kept as soBatchV1, soLeadV1, soQuoteV1, soLearnV1 in scenes.js), 4 rules left an orphan card in the 3-column grid (price and pause rules are covered by the FAQ), annual saving now marked provisional",
            "features[].visual (before)": ["scene:soBatchV1", "scene:soLeadV1", "scene:soQuoteV1", "scene:soLearnV1"],
            "principles.items[1]": ["tag", "Prices stay in your range.", "Quotes outside your price range or above your discount cap are refused."],
            "principles.items[3]": ["pause", "One command to pause.", "A single Slack command stops all marketing and outbound work at once."],
            "plans.foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter."
          }
        ]
      },
      {
        "slug": "closebird",
        "name": "CloseBird",
        "short": "CloseBird",
        "app": "https://closebird-dev.formee.com/app/",
        "rowScene": "cbThread",
        "scene": "cbGate",
        "pricing": "contact",
        "contactNote": "Pricing coming soon",
        "archived": [{"date": "2026-12-10", "reason": "Statement pills replaced by a picture (user 12/10: CloseBird and PostHub opened the same way and the pills hid the point). Restore by copying back.", "from": {"page.statement": {"title": "An AI sales agent that works inside your rules.", "text": "CloseBird does the work between a new prospect and a booked meeting. Code, not the AI model, decides what can be sent.", "items": [["search", "Finds and researches prospects"], ["pen-line", "Drafts personal outreach"], ["messages-square", "Holds the conversation"], ["handshake", "Discusses price"], ["calendar-check", "Books meetings"], ["database", "Updates your CRM"]]}}}],
        "summary": "An AI sales agent that finds leads, talks to them and books meetings.",
        "desc": "CloseBird researches prospects, drafts outreach and handles replies across email, phone, messaging and social channels in one conversation per person. A rules engine checks every send and caps every discount, and a person approves before anything goes out.",
        "highlights": [
          [
            "One conversation per person",
            "Email, calls, messaging and social messages land in a single thread.",
            "messages-square"
          ],
          [
            "Discounts within your rules",
            "The agent can discuss price but never goes past the cap you set.",
            "handshake"
          ],
          [
            "Checks before every send",
            "Opt-outs, quiet hours and consent are checked before a message or call goes out.",
            "shield-check"
          ]
        ],
        "page": {
          "order": [
            "statement",
            "features",
            "principles",
            "pricing",
            "faq"
          ],
          "salesNote": "CloseBird is set up for your company with your channels, rules and price limits, so the Formee team plans and prices it with you.",
          "statement": {
            "type": "relay",
            "title": "An AI sales agent<br>that works inside your rules.",
            "text": "CloseBird does the work between a new prospect and a booked meeting. Code, not the AI model, decides what can be sent.",
            "from": "New prospect",
            "to": "Meeting booked",
            "stages": [
              [
                "search",
                "Find and research",
                "",
                false
              ],
              [
                "pen-line",
                "Draft outreach",
                "You approve each send",
                true
              ],
              [
                "messages-square",
                "Hold the conversation",
                "",
                true
              ],
              [
                "handshake",
                "Discuss price",
                "Past your cap, you decide",
                true
              ],
              [
                "calendar-check",
                "Book the meeting",
                "",
                true
              ],
              [
                "database",
                "Update the CRM",
                "",
                false
              ]
            ],
            "rail": "Rules in code check every message and call before it goes out",
            "checks": [
              "Opt-outs",
              "Consent",
              "Quiet hours",
              "Daily limits",
              "Price cap"
            ]
          },
          "features": [
            {
              "title": "Prospects found and researched",
              "text": "CloseBird finds prospects, researches each one and drafts a first message written for that person.",
              "points": [
                "Research kept with each prospect",
                "Written for each person",
                "Every draft waits for approval"
              ],
              "visual": "scene:cbResearch",
              "still": true
            },
            {
              "title": "One conversation per person",
              "text": "Email, phone, messaging and social channels come together in one thread for each person.",
              "points": [
                "Replies sorted and answered in context",
                "Calls summarised in the thread",
                "The whole history in one place"
              ],
              "visual": "scene:cbThread",
              "still": true
            },
            {
              "title": "Checked before every send",
              "text": "A rules engine sits between the AI and every message or call. It allows, holds or blocks each one.",
              "points": [
                "Opt-outs, consent and quiet hours",
                "Do Not Call checks and daily limits",
                "An opt-out on one channel stops them all"
              ],
              "visual": "scene:cbGate",
              "still": true
            },
            {
              "title": "Price within your rules",
              "text": "The agent can discuss price inside the limits you set. Anything past them goes to a person.",
              "points": [
                "Maximum discount and floor price",
                "Step size and number of counter-offers",
                "Requests past your cap wait for a person"
              ],
              "visual": "scene:cbPrice",
              "still": true
            },
            {
              "title": "Meetings booked, CRM up to date",
              "text": "When a prospect picks a time, the meeting goes in your calendar and the deal moves on in your CRM.",
              "points": [
                "Booked straight from a reply",
                "Goes into your calendar",
                "Contacts and deals kept up to date"
              ],
              "visual": "scene:cbMeet",
              "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "Rules CloseBird always keeps.",
            "items": [
              [
                "shield-check",
                "A person approves what goes out.",
                "Every send waits for approval until you switch on autopilot for a channel. Autopilot sends still pass every rule."
              ],
              [
                "user-check",
                "The agent never approves a price.",
                "A request past your cap goes to a person. The agent tells the buyer it will check with the team."
              ],
              [
                "eye-off",
                "Your limits stay private.",
                "The agent never tells a buyer your cap or floor. Competitor prices you record are hidden from the agent and buyers."
              ]
            ]
          },
          "faq": [
            [
              "Does CloseBird send anything on its own?",
              "Not by default. Every message and call waits for a person to approve it. You can switch on autopilot channel by channel, and those sends still pass the rules engine."
            ],
            [
              "How is CloseBird different from AI CRM?",
              "AI CRM is a CRM with an edition for each industry. CloseBird is a sales agent: it finds prospects, holds the conversations, discusses price and books meetings, and keeps your CRM up to date."
            ],
            [
              "Which channels does it use?",
              "Email, phone, messaging and social channels, in one conversation per person. The Formee team sets up the channels and your CRM connection with you."
            ],
            [
              "How does it handle price?",
              "Within the rules you set: maximum discount, floor price, step size, number of counter-offers and what it can offer instead of a discount. Past your cap, it asks a person and tells the buyer it will check with the team."
            ],
            [
              "What does it check before a send?",
              "Opt-outs, consent records, quiet hours, sender details, Do Not Call checks and daily limits. Each decision is logged with the rule and the reason. The rule sets are designed to support Australian, Malaysian and EU rules, and should be checked with your own adviser."
            ],
            [
              "Is my company's data kept apart?",
              "Yes. Each company has its own data, users, roles and channel connections, kept apart at the database level."
            ]
          ]
        },
        "pricingSource": "No CloseBird price in the folder or the 12/07 CEO email (summary 2-42: price not set, Talk to Our Team, CEO to confirm). The Price Benchmarking Clause example (Pro A$1,000, max 15%, floor A$880, cap 12%) is a customer's own price list in the negotiation feature, not our price; Deck competitor prices are not ours either. Consult-type, 12/10."
      },
      {
        "slug": "posthub",
        "name": "PostHub",
        "short": "PostHub",
        "app": "https://posthub-dev.formee.com",
        "rowScene": "phbFan",
        "scene": "phbApprove",
        "pricing": "contact",
        "contactNote": "Pricing coming soon",
        "archived": [{"date": "2026-12-14", "reason": "Figma 587:37 drops the OS line beside Your computer (the hero and desc still say Windows, macOS and Linux). Restore by copying back.", "from": {"page.statement.os": "Windows, macOS or Linux"}}, {"date": "2026-12-10", "reason": "Statement pills replaced by a picture (user 12/10: CloseBird and PostHub opened the same way and the pills hid the point). Restore by copying back.", "from": {"page.statement": {"title": "Your footage, edited and posted from your own computer.", "text": "PostHub is a desktop app for Windows, macOS and Linux. Your media, drafts and keys stay on your machine. Only AI requests and the final post go out.", "items": [["monitor", "Runs on your computer"], ["scissors", "Edits the footage you shot"], ["languages", "Chinese, Japanese and Korean subtitles"], ["mic", "Takes voice commands"], ["shield-check", "Posts only after you approve"], ["key-round", "Never asks for a paid AI key"]]}}}],
        "summary": "A desktop app that edits your video and posts it after you approve.",
        "desc": "PostHub is a desktop app for Windows, macOS and Linux. Drop in a video, say or type what you want, and it trims the reel, makes a version for each platform's frame, writes captions and adds English, Chinese, Japanese and Korean subtitles. Nothing is posted until you approve it.",
        "highlights": [
          [
            "Runs on your computer",
            "Editing, subtitles and drafts stay on your machine, with keys in your system keychain.",
            "monitor"
          ],
          [
            "Speak your edits",
            "Hold a key and give commands in English, Mandarin, Japanese or Korean.",
            "mic"
          ],
          [
            "CJK subtitles",
            "Simplified, Traditional and bilingual Chinese, plus Japanese and Korean, in SRT, VTT or burned in.",
            "languages"
          ]
        ],
        "page": {
          "order": [
            "statement",
            "features",
            "ai",
            "pricing",
            "faq"
          ],
          "salesNote": "PostHub is set up on your own computer with your own platform connections, so the Formee team plans it with you.",
          "statement": {
            "type": "local",
            "title": "Your footage, edited and posted from your own computer.",
            "text": "PostHub is a desktop app. Your media, drafts and keys stay on your machine. Only AI requests and the final post go out.",
            "box": "Your computer",
            "ratioImg": {
              "9:16": "assets/tools/posthub-post-9x16.jpg",
              "1:1": "assets/tools/posthub-post-1x1.jpg",
              "16:9": "assets/tools/posthub-post-16x9.jpg"
            },
            "file": "One video",
            "fileSub": "Dropped in",
            "steps": [
              [
                "scissors",
                "Cut and reframed",
                null
              ],
              [
                "captions",
                "Subtitled",
                [
                  "EN",
                  "中文",
                  "日本語",
                  "한국어"
                ]
              ],
              [
                "type",
                "A caption for each platform",
                null
              ]
            ],
            "gate": "You approve",
            "gateSub": "Click, or say yes",
            "stays": "Media, drafts and keys stay here",
            "out": [
              [
                "sparkles",
                "AI requests",
                "Free tiers only, or none with a local model",
                null
              ],
              [
                "send",
                "The final post",
                "In the right shape for each platform",
                [
                  "9:16",
                  "1:1",
                  "16:9"
                ]
              ]
            ]
          },
          "features": [
            {
              "title": "The reel, cut for you",
              "text": "Drop in one video or image. PostHub cuts the silences and filler words, reframes it to vertical and makes a cover.",
              "points": [
                "Silences and filler words removed",
                "Vertical reframe that follows faces",
                "Trim, split, reorder and undo by hand"
              ],
              "visual": "scene:phbCut",
              "still": true
            },
            {
              "title": "A version for every frame",
              "text": "One clip becomes a version for each platform's aspect ratio, each with a caption written for that platform.",
              "points": [
                "9:16, 4:5, 1:1 and 16:9",
                "A caption for each platform",
                "Templates you can reuse"
              ],
              "visual": "scene:phbFan",
              "still": true
            },
            {
              "title": "Subtitles for Chinese, Japanese and Korean viewers",
              "text": "English, Simplified and Traditional Chinese, Japanese and Korean subtitles, or two languages on screen at once.",
              "points": [
                "Bilingual subtitles in one frame",
                "Traditional Chinese with Taiwan and Hong Kong wording",
                "SRT, VTT or burned into the video"
              ],
              "visual": "scene:phbSubs",
              "still": true
            },
            {
              "title": "Say what you want",
              "text": "Hold a key and talk, or type. PostHub turns the request into edits you can check before anything changes.",
              "points": [
                "English, Mandarin, Japanese and Korean, or a mix",
                "Speech recognised on your computer",
                "Your voice is never uploaded"
              ],
              "visual": "scene:phbVoice",
              "still": true
            },
            {
              "title": "Nothing posts until you say yes",
              "text": "Every post waits for your click or a spoken yes. Then it goes out now, or at a time you pick on the calendar.",
              "points": [
                "Direct posting where a platform allows it",
                "Assisted publish: files and caption ready, upload page opened for you",
                "Suggested times are suggestions, not measurements"
              ],
              "visual": "scene:phbApprove",
              "still": true
            }
          ],
          "ai": {
            "type": "specimen",
            "title": "AI that writes, on your terms.",
            "text": "One request for captions, and what happens around it.",
            "label": "Ask PostHub",
            "icon": "clapperboard",
            "check": "Ran on this computer",
            "checkIcon": "monitor",
            "ai": "Draft",
            "who": "Open day reel · 0:42",
            "q": "Write a short, friendly caption for the 9:16 version.",
            "a": "Saturday is open day! Come and see the new studio, meet the team and stay for coffee. Doors open at 9.",
            "book": "Editable until you approve",
            "bookIcon": "pen-line",
            "notes": [
              ["monitor", "Local AI first", "By default the AI runs on your computer, with a model you install."],
              ["key-round", "Never a paid key", "A cloud fallback is optional and takes free-tier keys only. Paid keys are refused."],
              ["lock", "Keys in your keychain", "AI keys and platform tokens are kept in your system keychain."],
              ["type", "Text, not images", "AI writes captions, translations and edit plans. It never makes new images or video."],
              ["languages", "Traditional Chinese by conversion", "Converted from Simplified with regional wording, not machine-translated."],
              ["user-check", "You have the last word", "Every caption and edit plan waits for you to approve it."]
            ]
          },
          "faq": [
            [
              "How is PostHub different from Pulse?",
              "Pulse creates new brand images, carousels and videos with AI on the web. PostHub edits the footage you already shot and publishes it from your own computer."
            ],
            [
              "Does PostHub post anything on its own?",
              "No. Nothing goes out until you click or say yes. If you change a post after approving it, it goes back to you for review."
            ],
            [
              "How does it post to each platform?",
              "Where a platform's official connection allows it, PostHub posts directly; you set up your own developer app on that platform first. Elsewhere it uses assisted publish: it prepares the files and caption and opens the upload page for you to post. It never scrapes and never stores your passwords."
            ],
            [
              "Where are my files and keys kept?",
              "On your computer. Editing, subtitles, speech recognition and drafts run locally, and keys sit in your system keychain. Only AI requests and the final post leave your machine."
            ],
            [
              "Do I need a paid AI service?",
              "No. AI runs on your computer by default, with a local model you install. You can add free-tier keys for a cloud fallback; PostHub refuses paid keys."
            ],
            [
              "Can I schedule posts?",
              "Yes. A month and week calendar lets you drag posts to new times, with suggested times marked as suggestions. PostHub does not measure views or reactions. Scheduled posts go out while the app is running."
            ]
          ]
        },
        "pricingSource": "No PostHub price in the folder or the 12/07 CEO email (summary 2-43: Concept 'not yet decided', Deck 'Free core plus optional Pro; no figure set yet', Benchmark proposes no figure, Manual 'not yet decided'). The code has no pricing, licence or payment code (code rule: 'Nothing you do in PostHub costs money'). Benchmark and Deck prices are competitors', not ours. Consult-type, CEO to confirm, 12/10."
      },
      {
        "slug": "homereel",
        "name": "HomeReel",
        "short": "HomeReel",
        "app": "https://home-reel-dev.formee.com",
        "rowScene": "hrlMini",
        "scene": "hrlMini",
        "pricing": "contact",
        "contactNote": "Pricing coming soon",
        "summary": "Turn phone clips into one captioned video on your own computer.",
        "desc": "HomeReel joins clips from different phones and cameras into one video, cuts pauses, adds English, Chinese and Malay subtitles, and exports every shape. You approve each version before it is posted to YouTube, Instagram, Facebook Pages or LinkedIn.",
        "highlights": [
          [
            "Clips joined into one video",
            "Clips from different phones and cameras are matched and joined, with a check at every join.",
            "film"
          ],
          [
            "Subtitles in four scripts",
            "English, Simplified and Traditional Chinese, and Malay, as files or burned in.",
            "languages"
          ],
          [
            "Nothing posts without you",
            "Each version waits for your approval before it goes out.",
            "shield-check"
          ]
        ],
        "page": {
          "order": [
            "statement",
            "features",
            "journey",
            "principles",
            "extra",
            "pricing",
            "faq"
          ],
          "salesNote": "HomeReel runs on your own computer with your own platform connections, so the Formee team plans it with you.",
          "statement": {
            "type": "reel",
            "title": "Many clips in. One video out.",
            "text": "Clips from your phone are joined, checked at every join and captioned, on your own computer. Nothing posts until you approve it.",
            "clips": [
              [
                "IMG_4821.MOV",
                "0:42"
              ],
              [
                "IMG_4822.MOV",
                "1:05"
              ],
              [
                "IMG_4825.MOV",
                "0:38"
              ],
              [
                "IMG_4830.MOV",
                "0:51"
              ]
            ],
            "plan": {
              "title": "Edit plan",
              "sub": "Brand story reel · 6 s · 4 clips joined",
              "rows": [
                [
                  "0:00",
                  "On the stoop",
                  "IMG_4821 · 1.4 s",
                  "assets/tools/homereel-clip-1.jpg"
                ],
                [
                  "0:01",
                  "The queue outside",
                  "IMG_4822 · 1.6 s",
                  "assets/tools/homereel-clip-2.jpg"
                ],
                [
                  "0:03",
                  "Cutting the denim",
                  "IMG_4825 · 1.5 s",
                  "assets/tools/homereel-clip-3.jpg"
                ],
                [
                  "0:04",
                  "Times Square",
                  "IMG_4830 · 1.5 s",
                  "assets/tools/homereel-clip-4.jpg"
                ]
              ],
              "check": "join checked"
            },
            "video": [
              "assets/tools/homereel-video-en.jpg",
              ""
            ],
            "langs": [
              "English",
              "Chinese (Simplified)",
              "Chinese (Traditional)",
              "Malay"
            ],
            "gate": "You approve",
            "gateSub": "Then it posts"
          },
          "features": [
            {
              "title": "Clips in from any phone",
              "text": "Scan the code with your phone's camera, enter the PIN shown on your computer and send clips over the same Wi-Fi. Sideways, HDR and HEVC clips are fixed as they arrive.",
              "points": [
                "QR upload with a one-time PIN",
                "USB, SD card and shared folders too",
                "Rotation and colour fixed on arrival"
              ],
              "visual": "scene:hrlImport",
              "still": true
            },
            {
              "title": "Edit by saying what you want",
              "text": "Pick a template, say or type the edit and choose the format. HomeReel listens to the clips, plans the edit and puts the video together on your computer.",
              "points": [
                "Pauses and filler words cut",
                "Your logo, intro and outro",
                "Music lowered under speech"
              ],
              "visual": "scene:hrlSay",
              "still": true
            },
            {
              "title": "Subtitles and every shape",
              "text": "Add subtitles in English, Simplified or Traditional Chinese and Malay, and export each shape your platforms need.",
              "points": [
                "Subtitle files or burned in",
                "9:16, 1:1, 4:5 and 16:9",
                "Up to 4K"
              ],
              "visual": "scene:hrlShapes",
              "still": true
            },
            {
              "title": "Approved, then posted",
              "text": "Each version waits for your approval. Approved posts go to YouTube, Instagram, Facebook Pages and LinkedIn, now or at a time you pick.",
              "points": [
                "An edit after approval needs approving again",
                "A calendar of what is scheduled",
                "Files ready for X and TikTok to upload yourself"
              ],
              "visual": "scene:hrlPost",
              "still": true
            }
          ],
          "principles": {
            "type": "stays",
            "title": "Rules HomeReel keeps.",
            "items": [
              [
                "shield-check",
                "Nothing posts without you.",
                "Approval belongs to one file, caption and account. Change any of them and it waits for you again."
              ],
              [
                "monitor",
                "Your footage stays on your computer.",
                "Videos, subtitles and settings are kept on your machine. Only AI requests and the posts you approve go out."
              ],
              [
                "film",
                "Only your own clips.",
                "HomeReel works with footage you shot or own, and never downloads other people's posts."
              ]
            ],
            "box": {
              "n": 2,
              "title": "This computer",
              "items": [
                [
                  "film",
                  "Videos"
                ],
                [
                  "captions",
                  "Subtitles"
                ],
                [
                  "palette",
                  "Brand kit"
                ],
                [
                  "sliders-horizontal",
                  "Settings"
                ]
              ],
              "lock": "No HomeReel servers or account"
            },
            "outs": [
              [
                0,
                "message-square",
                "Text to the AI you connect",
                "Your own free keys, or AI on this computer",
                null
              ],
              [
                1,
                "send",
                "Posts you approve",
                "Asked again after any change",
                [
                  "YouTube",
                  "Instagram",
                  "Facebook Pages",
                  "LinkedIn"
                ]
              ]
            ],
            "no": [
              3,
              "download",
              "Other people's posts",
              "Never downloaded"
            ]
          },
          "extra": {
            "type": "minis",
            "title": "Built for people who film on their phones.",
            "text": "From one shop owner to a marketing team.",
            "items": [
              [
                "Small businesses",
                "Product clips turned into reels with subtitles in three languages.",
                "hrlAudShop"
              ],
              [
                "Creators and podcasters",
                "Long recordings cut into short clips, without uploading the footage anywhere.",
                "hrlAudPod"
              ],
              [
                "Marketing teams",
                "Your brand kit and templates on every video the team makes.",
                "hrlAudTeam"
              ]
            ]
          },
          "faq": [
            [
              "Where does HomeReel run?",
              "On your own computer, on Windows, macOS or Linux. Your videos, subtitles and settings stay on that computer."
            ],
            [
              "Which platforms can it post to?",
              "YouTube, Instagram, Facebook Pages and LinkedIn, after you approve each post. For X and TikTok it prepares the file for you to upload."
            ],
            [
              "Which subtitle languages does it support?",
              "English, Simplified Chinese, Traditional Chinese and Malay, as subtitle files or burned into the video."
            ],
            [
              "Which AI does it use?",
              "Free AI services with your own free keys first, and AI on your computer when they are not available. Free tiers are set by each provider and can change."
            ],
            [
              "How is HomeReel different from PostHub and Pulse?",
              "HomeReel joins and edits many clips into one video. PostHub takes one finished video and prepares it for many platforms. Pulse creates social content with AI in the cloud."
            ],
            [
              "How can I try HomeReel?",
              "Use Try HomeReel on this page, or request a demo and the Formee team will walk you through it."
            ]
          ],
          "journey": {
            "type": "joins",
            "title": "Five checks at every join.",
            "text": "Clips from different phones, sizes and frame rates become one video. Every join is checked before you see it.",
            "clips": [
              [
                "assets/tools/homereel-clip-1.jpg",
                "On the stoop",
                "Phone A · 9:16"
              ],
              [
                "assets/tools/homereel-clip-2.jpg",
                "The queue outside",
                "Phone B · sideways, fixed"
              ],
              [
                "assets/tools/homereel-clip-3.jpg",
                "Cutting the denim",
                "Camera · 4K"
              ],
              [
                "assets/tools/homereel-clip-4.jpg",
                "Times Square",
                "Phone A · HDR, fixed"
              ]
            ],
            "open": 2,
            "checks": [
              "Length",
              "Sound",
              "Black frames",
              "Freezes",
              "Sync"
            ],
            "foot": "A join that fails a check is made again before the video is saved."
          }
        },
        "pricingSource": "No HomeReel price in the folder (summary 2-45: documents say 'zero cost' and 'no subscriptions' for the user's AI costs only; no sale price or plans). Talk to Our Team until Zubair decides whether it is sold or given away, and whether PostHub replaces it.",
        "archived": [
          {
            "date": "2026-12-17",
            "reason": "User 12/17: page read like the other tools. Added journey 'joins' (five checks at every join), principles moved to type 'stays' (what stays on the computer and what leaves), audiences moved to picture cards (minis). Old values kept here.",
            "page.order": [
              "statement",
              "features",
              "principles",
              "extra",
              "pricing",
              "faq"
            ],
            "page.principles": {
              "type": "locks",
              "title": "Rules HomeReel keeps.",
              "items": [
                [
                  "shield-check",
                  "Nothing posts without you.",
                  "Approval belongs to one file, caption and account. Change any of them and it waits for you again."
                ],
                [
                  "monitor",
                  "Your footage stays on your computer.",
                  "Videos, subtitles and settings are kept on your machine. Only AI requests and the posts you approve go out."
                ],
                [
                  "film",
                  "Only your own clips.",
                  "HomeReel works with footage you shot or own, and never downloads other people's posts."
                ]
              ],
              "panel": {
                "title": "Publish settings",
                "sub": "Brand story reel · Instagram Reels, Facebook Page",
                "signIcon": "shield-check",
                "signLabel": "Approve",
                "rows": [
                  [
                    "Approval before posting",
                    "Asked again after any change",
                    "sign",
                    1
                  ],
                  [
                    "Footage on this computer",
                    "No HomeReel servers or account",
                    "lock",
                    2
                  ],
                  [
                    "Only your own clips",
                    "No downloads of other people's posts",
                    "lock",
                    3
                  ]
                ]
              }
            },
            "page.extra": {
              "type": "teams",
              "title": "Built for people who film on their phones.",
              "text": "From one shop owner to a marketing team.",
              "items": [
                [
                  "store",
                  "Small businesses",
                  "Product clips turned into reels with subtitles in three languages.",
                  [
                    [
                      "film",
                      "Brand story reel",
                      "6 s"
                    ],
                    [
                      "captions",
                      "Captions",
                      "Malay"
                    ],
                    [
                      "calendar",
                      "Instagram Reels",
                      "Fri 6 pm"
                    ]
                  ]
                ],
                [
                  "mic",
                  "Creators and podcasters",
                  "Long recordings cut into short clips, without uploading the footage anywhere.",
                  [
                    [
                      "mic",
                      "Episode recording",
                      "48 min"
                    ],
                    [
                      "scissors",
                      "Pauses cut",
                      "3 clips"
                    ],
                    [
                      "monitor",
                      "Kept on this computer",
                      "Local"
                    ]
                  ]
                ],
                [
                  "users",
                  "Marketing teams",
                  "Your brand kit and templates on every video the team makes.",
                  [
                    [
                      "palette",
                      "Brand kit",
                      "Logo · intro · outro"
                    ],
                    [
                      "layout-grid",
                      "Short for every platform",
                      "Template"
                    ],
                    [
                      "ratio",
                      "Four shapes",
                      "9:16 to 16:9"
                    ]
                  ]
                ]
              ]
            }
          }
        ]
      },
      {
        "slug": "ai-crm",
        "name": "AI CRM",
        "short": "AI CRM",
        "rowScene": "crmRow",
        "scene": "crmRow",
        "pricing": "contact",
        "editions": 19,
        "heroPhoto": "assets/tools/ai-crm-hero.jpg",
        "summary": "An AI-first CRM, with an edition built for each industry.",
        "desc": "AI CRM is one core with an edition for each industry, from hotels and retail to clinics, schools and builders. AI agents draft replies, bookings and campaigns, and your team approves anything that matters.",
        "highlights": [
          [
            "An edition for your industry",
            "Hospitality, retail, health, education, childcare, real estate, construction and more.",
            "layers"
          ],
          [
            "Agents draft, people decide",
            "Money, contracts and campaigns wait in an approval queue.",
            "users"
          ],
          [
            "Within limits you set",
            "Feature switches, a monthly AI cap and a full record of every action.",
            "shield-check"
          ]
        ],
        "page": {
          "order": [
            "basics",
            "statement",
            "editions",
            "pricing",
            "faq"
          ],
          "basics": {
            "type": "tour",
            "title": "What AI CRM does for your team.",
            "text": "One screen, one customer message. This is the work AI CRM takes off your team, and what stays with you.",
            "items": [
              ["inbox", "One inbox for every message", "Customer messages land in one list, not in five people's mailboxes."],
              ["record", "The whole story on one record", "Bookings, notes and billing sit next to the message, so anyone can pick it up."],
              ["draft", "Replies drafted for you", "An AI agent reads the record and prepares the reply and the change. Your team checks it instead of typing it."],
              ["ok", "Nothing goes out without you", "Money, bookings and campaigns wait for a person, and AI use stays within a monthly cap you set."]
            ],
            "foot": "Shown in HospitalityPulse. Every edition works the same way with the records of its trade."
          },
          "salesNote": "Ten editions share the AI CRM launch plans ($49, $99 and $199 a month, 20% off with annual billing). The others have their own plans, in their own currency and unit.",
          "statement": {
            "type": "core",
            "title": "One core, an edition for each industry.",
            "text": "Every edition runs on the same core, so the rules work the same wherever you use it.",
            "editions": ["hospitalitypulse", "carepulse", "edupulse", "estatepulse", "logistics-crm"],
            "items": [
              ["toggle-right", "Feature switches", "On or off for the company, a site, a role or one person.", "switches"],
              ["users", "Approval queue", "Money, contracts and campaigns wait for a person.", "queue"],
              ["coins", "Monthly AI cap", "AI use stays within a budget you set.", "cap"],
              ["list-checks", "Works without AI", "Rule-based fallbacks keep core tasks running.", "fallback"],
              ["file-check", "Audit log", "What agents and people did, on the record.", "log"]
            ]
          },
          "editions": {
            "title": "Pick your edition.",
            "text": "Each edition has its own page with its screens and plans."
          },
          "principles": {
            "type": "rules",
            "title": "The same rules in every edition.",
            "items": [
              [
                "users",
                "Agents draft, people decide.",
                "You set how much agents may do. Money, contracts and campaigns wait in an approval queue."
              ],
              [
                "toggle-right",
                "Within limits you set.",
                "Switch features on or off for the company, a location, a role or one person, and keep AI use within a monthly budget."
              ],
              [
                "list-checks",
                "Works without AI, and on the record.",
                "Rule-based fallbacks keep core tasks running when AI is off, and an audit log records what agents and people did."
              ]
            ]
          },
          "faq": [
            [
              "Which edition should I pick?",
              "The one built for your industry. If none fits, talk to the Formee team about the closest edition."
            ],
            [
              "Are the Pulse editions part of Pulse?",
              "No. MarketPulse, HospitalityPulse, RetailPulse, CarePulse, EduPulse CRM, KinderPulse CRM, EstatePulse and BuildPulse are AI CRM editions. They are different products from Pulse, Formee's social content tool."
            ],
            [
              "Kinetic or Well-being & Fitness CRM?",
              "Kinetic Recreation Cloud is for courts, trails, parks and activity operators. Well-being & Fitness CRM is for gyms, personal trainers and studios. They are separate editions."
            ],
            [
              "How is AI CRM priced?",
              "Ten editions (AutoPulse, BuildPulse, CarePulse, EduPulse CRM, EstatePulse, HospitalityPulse, KinderPulse CRM, LegalCRM, Marine and Aquatic CRM and RetailPulse) share the launch plans: $49, $99 or $199 a month, 20% off with annual billing. MarketPulse, Logistics CRM, Kinetic, Well-being & Fitness CRM, AgriCore CRM, Defence CRM, Tessera IT CRM and Sports CRM have their own plans, shown on their pages."
            ],
            [
              "How can I try an edition?",
              "Editions on the launch plans start with a 14-day free trial when you add them to your cart. For the others, request a demo and the Formee team will walk you through the edition for your industry."
            ]
          ]
        },
        "archived": [
          {"date": "2026-12-10", "reason": "Edition cards no longer show prices (user 12/10: too busy); intro sentence about the price line dropped. Card prices stay in each edition's from field.", "from": {"page.editions.text": "Each edition has its own page with its screens and plans. The line on each card shows where its plans start."}},
          {
            "date": "2026-12-10",
            "reason": "AI CRM hub upgrade: the statement pills became a core diagram (statement.type 'core': sample editions on top, five shared modules with a small example each), and the rules section was dropped from order because the diagram now says the same thing. Restore by copying these fields back.",
            "page.order": ["statement", "editions", "principles", "pricing", "faq"],
            "page.statement": {"title": "One core, an edition for each industry.", "text": "Every edition shares the same core, so the rules work the same wherever you use it.", "items": [["toggle-right", "Feature switches"], ["users", "Approval queue"], ["coins", "Monthly AI cap"], ["list-checks", "Works without AI"], ["file-check", "Audit log"]]}
          },
          {
            "date": "2026-12-09",
            "reason": "AI CRM hub refine (12/09 rules): rules 5 to 3 (orphan in the 3-col grid; switches + AI cap merged, works without AI + audit log merged), sales note and editions text now point to the price line on each card and the shared 12/07 CEO email CRM prices (HospitalityPulse, RetailPulse) instead of 'priced per customer record' (no edition is), Pulse FAQ now names every Pulse edition as a different product, Kinetic vs Fitness FAQ added (12/09 decision), crmRow '+3 more' to '+4 more' (12 editions)",
            "page.salesNote": "Each AI CRM edition has its own plans. Open an edition to see its prices, or talk to the Formee team.",
            "page.editions.text": "Each edition has its own page, with its screens, plans and prices.",
            "page.principles (before)": {"type":"rules","title":"The same rules in every edition.","items":[["users","Agents draft, people decide.","You set how much agents may do. Money, contracts and campaigns wait in an approval queue."],["coins","A cap on AI spending.","AI use stays within a monthly budget you set for your company."],["list-checks","Works without AI.","Rule-based fallbacks keep core tasks running when AI is off."],["toggle-right","Switch features on or off.","For the whole company, a location, a role or one person."],["file-check","Every action recorded.","An audit log of what agents and people did, with each company's data kept separate."]]},
            "page.faq (before)": [["Which edition should I pick?","The one built for your industry. If none fits, talk to the Formee team about the closest edition."],["Is AI CRM the same as Pulse?","No. AI CRM editions manage customers, bookings and sales. Pulse is Formee's separate tool for social media content."],["How is AI CRM priced?","Each edition has its own plans, shown on its page. Some are priced per user, per location or per customer record."],["How can I try an edition?","Request a demo and the Formee team will walk you through the edition for your industry."]]
          }
        ]
      }
    ],
    "c1": "var(--color-scale-cyan-300)",
    "c2": "var(--color-scale-blue-400)",
    "archived": [
    { "date": "2026-12-18", "reason": "HomeReel (2-45) and Zira (2-44) added; desc names them, other phrases shortened to stay within 3 lines at 1440 in the home explorer (user).", "desc": "BlueGen for lead data, Pulse for social content, PostHub for video posts, Reception 24/7 for calls, Picker for one-cart shopping, SoloPilot for solo businesses and CloseBird for sales." },
    { "date": "2026-12-10", "reason": "PostHub (2-43) added as a standalone tool; desc names it, and the other phrases are shortened to stay within 3 lines at 1440 in the home explorer.", "desc": "BlueGen for lead data, Pulse for social content, Reception 24/7 for calls and messages, Picker for one-cart shopping, SoloPilot for one-person businesses and CloseBird as an AI sales agent." },
    { "date": "2026-12-10", "reason": "CloseBird (2-42) added as a standalone tool; desc names it and 'and outreach' after BlueGen dropped to stay within 3 lines at 1440.", "desc": "BlueGen for lead data and outreach, Pulse for social content, Reception 24/7 for calls and messages, Picker for one-cart shopping and SoloPilot for one-person businesses." },
    { "date": "2026-12-10", "reason": "Shortened to 3 lines for the home explorer panel; AI CRM moved to its own row there (user).", "desc": "Lead data checking and approved outreach with BlueGen, on-brand social content with Pulse, an AI front desk with Reception 24/7, one-cart shopping with Picker, a sales and marketing team for one-person businesses with SoloPilot, and AI CRM editions for each industry." },
      {
        "date": "2026-11-28",
        "reason": "Replaced with copy based on the CEO product documents (docs/all-products-summary.md); restore by copying these fields back.",
        "tagline": "Verified lead data for sales and marketing.",
        "desc": "Lead data you can trust with BlueGen, and on-brand social content with Pulse. Two tools for teams that sell and market."
      }
    ]
  }
];
  BUSINESSES.forEach(b => b.products.forEach(p => { if (p.external) p.href = PULSE_URL; }));
  const PRICING = {
  "tiers": [
    {
      "id": "basic",
      "name": "Basic",
      "monthly": 29,
      "annual_monthly": 23,
      "trial_card_required": true
    },
    {
      "id": "standard",
      "name": "Standard",
      "monthly": 79,
      "annual_monthly": 63,
      "trial_card_required": true
    },
    {
      "id": "premium",
      "name": "Premium",
      "monthly": 199,
      "annual_monthly": 159,
      "trial_card_required": true
    },
    {
      "id": "enterprise",
      "name": "Enterprise",
      "contact_sales": true
    }
  ],
  "annualDiscount": 20,
  "bundleDiscount": 25,
  "trialDays": 14,
  "moneyBackDays": 30,
  "pending": "Launch prices, reviewed after the first quarter",
  // Confirmed by the CEO by email (2026-12-07). Temporary launch pricing, to be reviewed after the first quarter.
  // software = the shared Basic / Standard / Premium tiers above. crm and solopilot are for tools not on the hub yet:
  // use these when their product pages are added (developer).
  "launchPricing": {
    "confirmed": "2026-12-07, CEO email",
    "software": { "tools": ["watchdog", "bluegen", "lms", "sms", "hr-module", "course-design", "grading", "crew-os"], "plans": [["Basic", 29], ["Standard", 79], ["Premium", 199]], "annualDiscount": 20, "bundleDiscount": 25 },
    "crm": { "tools": ["AutoPulse", "BuildPulse", "CarePulse", "EduPulse CRM", "EstatePulse", "HospitalityPulse", "KinderPulse CRM", "LegalCRM", "Marine and Aquatic CRM", "RetailPulse"], "plans": [["Starter", 49], ["Growth", 99], ["Scale", 199], ["Enterprise", "contact"]], "annualDiscount": 20, "bundleDiscount": 25 },
    "solopilot": { "tools": ["SoloPilot"], "plans": [["Starter", 97], ["Pro", 297]], "annualDiscount": 20 }
  },
  "bundles": [
    {
      "id": "hr-bundle",
      "industry": "hr",
      "name": "HR bundle",
      "tools": [
        "hr-module",
        "crew-os"
      ]
    },
    {
      "id": "education-bundle",
      "industry": "education",
      "name": "Education bundle",
      "tools": [
        "lms",
        "sms",
        "course-design",
        "grading"
      ]
    }
  ],
  "archivedBundles": [
    {
      "date": "2026-11-28",
      "reason": "Lumina now shows its own family, teacher and school plans (user 11/28), so it left the Education bundle. Put lumina-for-kids back into education-bundle tools to restore.",
      "id": "education-bundle",
      "industry": "education",
      "name": "Education bundle",
      "tools": ["lms", "sms", "lumina-for-kids", "grading", "course-design"]
    },
    {
      "date": "2026-11-28",
      "reason": "BigBrother and Aegis are priced per site by the Formee team, so Security has one self-serve tool left. Move back into bundles to restore.",
      "id": "security-bundle",
      "industry": "security",
      "name": "Security bundle",
      "tools": [
        "bigbrother",
        "security-watchdog"
      ]
    }
  ],
  "regions": [
    {
      "id": "southeastasia",
      "name": "Southeast Asia (Singapore)"
    },
    {
      "id": "australiaeast",
      "name": "Australia East (Sydney)"
    },
    {
      "id": "westeurope",
      "name": "West Europe (Netherlands)"
    },
    {
      "id": "eastus",
      "name": "East US (Virginia)"
    }
  ],
  "comparison": [
    {
      "label": "Free trial",
      "values": {
        "basic": "14 days, card on file",
        "standard": "14 days, card on file",
        "premium": "14 days, card on file",
        "enterprise": "By arrangement"
      }
    },
    {
      "label": "30-day money-back guarantee",
      "values": {
        "basic": true,
        "standard": true,
        "premium": true,
        "enterprise": "By arrangement"
      }
    },
    {
      "label": "Industry bundles at 25% off",
      "values": {
        "basic": true,
        "standard": true,
        "premium": true,
        "enterprise": "By arrangement"
      }
    },
    {
      "label": "One Formee account for every tool",
      "values": {
        "basic": true,
        "standard": true,
        "premium": true,
        "enterprise": true
      }
    },
    {
      "label": "Hosted on Microsoft Azure",
      "values": {
        "basic": true,
        "standard": true,
        "premium": true,
        "enterprise": true
      }
    },
    {
      "label": "Credits and usage",
      "values": {
        "basic": "To be set by Formee",
        "standard": "To be set by Formee",
        "premium": "To be set by Formee",
        "enterprise": "Custom"
      }
    },
    {
      "label": "Features included",
      "values": {
        "basic": "To be set by Formee",
        "standard": "To be set by Formee",
        "premium": "To be set by Formee",
        "enterprise": "Custom"
      }
    },
    {
      "label": "Support",
      "values": {
        "basic": "To be set by Formee",
        "standard": "To be set by Formee",
        "premium": "To be set by Formee",
        "enterprise": "To be set by Formee"
      }
    }
  ],
  "paymentMethods": [
    "Cards",
    "Apple Pay",
    "Google Pay"
  ]
};
  const FAQ = [
    ['What is Formee?', 'Formee offers {tools} AI tools across 8 industries: HR, Education, Security, Childcare, Health, Real Estate, Sports, and Sales and Marketing. Every tool sits on one secure platform.'],
    ['How do I try a tool?', 'Add it to your cart and start a free trial, or request a demo and the Formee team will show you around. Robot and on-site services, such as BigBrother, Aegis, Childcare Humanoid Robotics and Sportsman, are planned with the Formee team.'],
    ['Can I use more than one Formee tool?', 'Yes. All Formee tools share the same platform, so you can choose the tools that fit your industry and use them together.'],
    ['Where is my data hosted?', 'Formee runs on Microsoft Azure, with hosting options across multiple countries.'],
    ['How does Formee handle privacy?', 'Every Formee tool is designed with privacy in mind from the start.'],
    ['How much does Formee cost?', 'Basic is $29, Standard $79 and Premium $199 per tool per month, with 20% off on annual billing and 25% off industry bundles. Enterprise is arranged with the Formee team.'],
    ['Is there a free trial?', 'Yes. Most software tools start with a 14-day free trial (Plotara 30 days). You add a card at the start and it is charged only when the trial ends. Robot and on-site services are planned with the Formee team.'],
    ['Can I get my money back?', 'Yes. Your first payment is covered by a 30-day money-back guarantee.'],
    ['How do the tools connect?', 'One Formee account holds every tool you choose. You can add tools or cancel them from your account at any time.']
  ];
  // Pricing questions before launch (2026-12-03): checkout and accounts are not live yet, so only what is true today.
  // The checkout-era questions are kept in PRICING_FAQ_LAUNCH; swap them back in when payment opens.
  const PRICING_FAQ = [
    ['Can I buy a tool today?', 'Not yet. Online checkout opens at launch. Until then, talk to the Formee team and we will set you up.'],
    ['Are these prices final?', 'They are starter prices and may change before launch.'],
    ['How will billing work at launch?', 'Per tool, monthly or yearly (20% off), with 25% off an industry bundle. Each tool is its own subscription.'],
    ['Will there be a free trial?', 'Yes, every software tool will start with a 14-day free trial (a card for Premium).'],
    ['How are robot and on-site services priced?', 'With the Formee team, for your site.']
  ];
  // Checkout is live in the prototype (BUY_ON, 12/07): pages.js shows these instead of PRICING_FAQ. Matches the cart and account:
  // per-tool trials (Plotara 30 days, Lumina paid now), one subscription per tool, Stripe only, no PDF download.
  const PRICING_FAQ_LAUNCH = [
    ['Can I buy a tool online?', 'Yes. Add tools or an industry bundle to your cart and check out securely with Stripe.'],
    ['Is there a free trial?', 'Most tools start with a free trial: 14 days on most, 30 days on Plotara and Well-being & Fitness CRM. You add a card when the trial starts and it is charged only when the trial ends. Some tools are paid when you buy them, such as Lumina for Kids, Reception 24/7 and ClinicOS. Each tool\'s pricing shows which.'],
    ['How does billing work?', 'Each tool is its own subscription, billed on its own date. Most tools can be paid monthly or yearly (up to 20% less), and a few are sold yearly only. Industry bundles cost 25% less than the same tools bought separately.'],
    ['Can I change or cancel a plan?', 'Yes, from Subscriptions in your account. If you cancel, you keep access until the end of the period you have paid for.'],
    ['Can I get a refund?', 'Yes, within 30 days of your first payment. Contact us and we will refund the card you paid with.'],
    ['Where are my invoices?', 'They are listed in Billing in your account and emailed to you.'],
    ['How is tax handled?', 'Stripe calculates tax, GST or VAT from your billing address and shows it before you pay. Prices on this page exclude tax.'],
    ['Where is my data kept?', 'On Microsoft Azure. If your organisation needs its data kept in a particular country, talk to the Formee team.'],
    ['Which payment methods can I use?', 'Cards, Apple Pay and Google Pay through Stripe. Formee never stores card details.'],
    ['How are robot and on-site services priced?', 'With the Formee team, for your site.']
  ];
  let TOOLS = BUSINESSES.reduce((n, b) => n + b.products.length, 0); // recounted below once CRM_EDITIONS exists (12/10)
  // AI CRM editions (v4, 12/09, user): one "AI CRM" tool in Sales and Marketing; each edition has its own page (tool.html?id=<slug>)
  // but is not listed in menus, industry lists, pricing or the cart. Editions without a page yet link to a demo request.
  // MarketPulse added 12/09 (user: every CEO product goes on the hub); its FAQ says how it differs from Pulse.
  const CRM_EDITIONS = [
    {
      "slug": "marketpulse",
      "name": "MarketPulse",
      "app": "https://salesandmarketing-dev.formee.com/app/",
      "short": "MarketPulse",
      "parent": "ai-crm",
      "ind": "Marketing and sales",
      "icon": "megaphone",
      "summary": "Leads, deals and campaigns in one workspace, with AI agents for small teams.",
      "from": "From A$249 per company a month",
      "rowScene": "mpRow",
      "scene": "mpInbox",
      "desc": "MarketPulse brings leads, conversations, deals and campaigns into one workspace for teams in Australia and Malaysia. AI agents capture and score leads, draft replies and quotes, and wait for approval before anything sensitive goes out.",
      "highlights": [
        [
          "One inbox",
          "Email, messaging apps, text and social messages in one place.",
          "inbox"
        ],
        [
          "Leads that move",
          "Leads are captured, scored and routed to the right person.",
          "target"
        ],
        [
          "Approval first",
          "Negotiation and publishing always wait for a person.",
          "shield-check"
        ]
      ],
      "page": {
        "order": [
          "journey",
          "features",
          "principles",
          "pricing",
          "faq"
        ],
        "journey": {
          "type": "stages",
          "title": "From the first message to a closed deal.",
          "text": "Small teams lose leads between social messages, email and spreadsheets. MarketPulse keeps every lead, conversation and deal in one workspace.",
          "steps": [
            {
              "t": "Capture",
              "d": "Leads arrive from forms, ads and messages and become one record.",
              "out": "One record",
              "mini": "mpStCapture",
              "outSub": "for every lead, from any channel"
            },
            {
              "t": "Score and route",
              "d": "Each lead is scored and sent to the right person.",
              "out": "An owner",
              "mini": "mpStScore",
              "outSub": "by score, region and language"
            },
            {
              "t": "Follow up",
              "d": "Replies and sequences are drafted for your team to send.",
              "out": "A draft",
              "mini": "mpStFollow",
              "outSub": "approved before it goes out"
            },
            {
              "t": "Quote",
              "d": "Quotes are prepared from your price book, with tax added.",
              "out": "A quote",
              "mini": "mpStQuote",
              "outSub": "with GST or SST"
            },
            {
              "t": "Close",
              "d": "Won deals update the pipeline and the forecast.",
              "out": "A forecast",
              "mini": "mpStClose",
              "outSub": "for the quarter"
            }
          ]
        },
        "features": [
          {
            "title": "Every message in one inbox",
            "text": "Email, WhatsApp, SMS and social messages arrive in one place, linked to the lead they came from.",
            "points": [
              "Email, WhatsApp, SMS, Facebook and Instagram",
              "Replies drafted in the customer's language",
              "WhatsApp templates outside the 24-hour window"
            ],
            "visual": "scene:mpInbox",
            "still": true
          },
          {
            "title": "Pipeline and forecast",
            "text": "Deals, sequences and a revenue forecast for the quarter, in one view for the whole team.",
            "points": [
              "Stages you set",
              "Sequences that pause when a lead replies",
              "Forecast by stage and owner"
            ],
            "visual": "scene:mpPipeline",
            "still": true
          },
          {
            "title": "Agents you control",
            "text": "Each agent has a limit you set. Some actions, like negotiation, always wait for a person.",
            "points": [
              "Draft only, approval queue or act within limits",
              "Negotiation always needs approval",
              "AI budget alerts at 80% and a stop at 100%"
            ],
            "visual": "scene:mpAgents",
            "still": true
          },
          {
            "title": "Built for Australia and Malaysia",
            "text": "Quotes with GST or SST from your price book, and replies in English, Malay and Chinese.",
            "points": [
              "GST and SST on quotes",
              "English, Malay and Chinese",
              "Hosted on Microsoft Azure"
            ],
            "visual": "scene:mpQuote",
            "still": true
          }
        ],
        "principles": {
          "type": "rules",
          "title": "Agents draft. People approve.",
          "items": [
            [
              "shield-check",
              "Negotiation waits for a person.",
              "Discounts and counter-offers are prepared, never sent on their own."
            ],
            [
              "ban",
              "Opt-outs always apply.",
              "A contact who opts out is never messaged again, whatever an agent is allowed to do."
            ],
            [
              "gauge",
              "AI spend has a ceiling.",
              "You get an alert at 80% of the monthly AI allowance, and AI stops at 100%."
            ]
          ]
        },
        "faq": [
          [
            "Does it post to social media on its own?",
            "No. Drafts wait for approval before they are scheduled."
          ],
          [
            "Which countries is it for?",
            "Australia and Malaysia, with GST and SST support."
          ],
          [
            "How is it different from Pulse?",
            "Pulse creates social content. MarketPulse is a CRM for leads, conversations and deals."
          ],
          [
            "How can I try MarketPulse?",
            "Request a demo and the Formee team will walk you through it."
          ]
        ],
        "plans": {
          "source": "MarketPulse pricing benchmark and Price Benchmarking Guide (docs, 6 Dec 2026; same values in src/marketpulse/catalog.py): AUD per company a month billed yearly, before GST: Starter 249 / Growth 690 / Complete 1,590, monthly billing 286 / 793 / 1,828, Enterprise from A$36,000 a year. Malaysia RM549 / 1,490 / 3,490 (Enterprise from RM78,000). 12/09: folder price used. 12/10 (user): Monthly / Annual switch, monthly = monthly-billing price, annual = billed-yearly price (about 13% less). 12/10: sold in the cart in Australian dollars (cart totals kept per currency), yearly = A$249 / 690 / 1,590 x 12, no trial in the documents, paid today. Enterprise stays quoted.",
          "sub": "Priced per company, with users, contacts and an AI allowance included.",
          "foot": "Prices in Australian dollars per company a month, before GST. Annual billing saves about 13%. Indicative prices from the product documents.",
          "items": [
            {
              "name": "Starter",
              "lead": "3 users and 2,500 contacts.",
              "unit": "/company a month",
              "note": "AI allowance A$40 a month.",
              "cta": "demo",
              "m": 286,
              "a": 249,
              "cur": "A$",
              "buy": "starter"
            },
            {
              "name": "Growth",
              "rec": true,
              "lead": "10 users and 10,000 contacts.",
              "unit": "/company a month",
              "note": "AI allowance A$140 a month.",
              "cta": "demo",
              "m": 793,
              "a": 690,
              "cur": "A$",
              "buy": "growth"
            },
            {
              "name": "Complete",
              "lead": "25 users and 50,000 contacts.",
              "unit": "/company a month",
              "note": "AI allowance A$360 a month.",
              "cta": "demo",
              "m": 1828,
              "a": 1590,
              "cur": "A$",
              "buy": "complete"
            },
            {
              "name": "Enterprise",
              "lead": "Dedicated database, your own keys and single sign-on.",
              "price": "A$36,000",
              "unit": "/year",
              "note": "Starting price, quoted for your organisation.",
              "cta": "contact"
            }
          ],
          "toggle": true,
          "saveLabel": "Save 13%",
          "buy": {
            "trialDays": 0,
            "cur": "A$",
            "items": [
              {
                "key": "starter",
                "name": "Starter",
                "month": 286,
                "year": 2988
              },
              {
                "key": "growth",
                "name": "Growth",
                "month": 793,
                "year": 8280
              },
              {
                "key": "complete",
                "name": "Complete",
                "month": 1828,
                "year": 19080
              }
            ]
          }
        }
      },
      "archived": [
        {"date": "2026-12-10", "reason": "MarketPulse plan cards get a Monthly / Annual switch (user 12/10). Restore by copying back.", "page.plans": {"source": "MarketPulse pricing benchmark and Price Benchmarking Guide (docs, 6 Dec 2026; same values in src/marketpulse/catalog.py): AUD per company a month billed yearly, before GST: Starter 249 / Growth 690 / Complete 1,590, monthly billing 286 / 793 / 1,828, Enterprise from A$36,000 a year. Malaysia RM549 / 1,490 / 3,490 (Enterprise from RM78,000). 12/09: folder price used.", "sub": "Priced per company, with users, contacts and an AI allowance included.", "foot": "Prices in Australian dollars per company a month, billed yearly, before GST. Indicative prices from the product documents.", "items": [{"name": "Starter", "lead": "3 users and 2,500 contacts.", "price": "A$249", "unit": "/company a month", "note": "A$286 on monthly billing. AI allowance A$40 a month.", "cta": "demo"}, {"name": "Growth", "lead": "10 users and 10,000 contacts.", "price": "A$690", "unit": "/company a month", "note": "A$793 on monthly billing. AI allowance A$140 a month.", "cta": "demo"}, {"name": "Complete", "lead": "25 users and 50,000 contacts.", "price": "A$1,590", "unit": "/company a month", "note": "A$1,828 on monthly billing. AI allowance A$360 a month.", "cta": "demo"}, {"name": "Enterprise", "lead": "Dedicated database, your own keys and single sign-on.", "price": "A$36,000", "unit": "/year", "note": "Starting price, quoted for your organisation.", "cta": "demo"}]}},
        {
          "date": "2026-12-09",
          "reason": "AI CRM hub refine: card price line added from this page's plans; highlight named a messaging app as a channel (12/09 rule: no integration names as connected)",
          "highlights[0][1] (card)": "Email, WhatsApp, SMS and social messages in one place."
        }
      ]
    },
    {
      "slug": "hospitalitypulse",
      "name": "HospitalityPulse",
      "app": "https://hospitality-dev.formee.com",
      "short": "HospitalityPulse",
      "rowScene": "hpRow",
      "scene": "hpRow",
      "summary": "Guest messages, bookings and rooms for hotels, restaurants, venues and tours.",
      "from": "From $49 a month",
      "desc": "HospitalityPulse brings guest messages, bookings, rooms, dining and group sales into one place. AI agents answer guests and take bookings within your rules, and anything involving money or exceptions goes to your team.",
      "highlights": [
        [
          "One inbox for every channel",
          "Web chat, messaging apps, text, email, calls and social messages arrive in one place, linked to the guest.",
          "inbox"
        ],
        [
          "AI that books within your rules",
          "Booking and table agents quote only your real rates and availability, and hand off when they should.",
          "calendar-check"
        ],
        [
          "Your team approves what matters",
          "Refunds, contracts, rate changes and campaigns wait for a person before they go out.",
          "shield-check"
        ]
      ],
      "page": {
        "order": ["statement", "places", "journey", "features", "principles", "extra", "pricing", "faq"],
        "places": {
          "title": "From the front desk to the dining room.",
          "text": "Every part of a hospitality business, in one record.",
          "items": [
            {
              "chip": "Front office",
              "brief": "A hotel front desk in a calm boutique lobby, a staff member handing a key card to a guest with a small suitcase",
              "src": "assets/crm/hospitalitypulse-1.jpg"
            },
            {
              "chip": "Restaurant",
              "brief": "Evening service in a warm restaurant, a server bringing plates to a table of four, soft pendant lights",
              "src": "assets/crm/hospitalitypulse-2.jpg"
            },
            {
              "chip": "Events and tours",
              "brief": "A venue being set for a small wedding or function, long tables, staff placing glassware, late afternoon light",
              "src": "assets/crm/hospitalitypulse-3.jpg"
            }
          ]
        },
        "statement": {
          "title": "Set up for your kind of venue.",
          "text": "Start from a ready-made setup, then switch features on or off.",
          "items": [
            [
              "hotel",
              "Hotels and resorts"
            ],
            [
              "utensils",
              "Restaurants and bars"
            ],
            [
              "calendar",
              "Venues and events"
            ],
            [
              "map-pin",
              "Tours and travel"
            ],
            [
              "layers",
              "Hospitality groups"
            ]
          ]
        },
        "journey": {
          "type": "semester",
          "phone": "stay",
          "phoneIcons": ["message-square", "calendar-check", "smartphone", "bed", "shield-check", "star"],
            "title": "One stay, from the first message to the next visit.",
          "text": "Each part of HospitalityPulse has its moment in a guest's stay, and the guest inbox runs the whole way through.",
          "cols": [
            "Enquiry",
            "Booked",
            "Before arrival",
            "Arrival",
            "In house",
            "Check-out",
            "After the stay"
          ],
          "steps": [
            {
              "t": "Guest inbox and AI agents",
              "d": "Web chat, WhatsApp, text, email, calls and social messages land in one guest record.",
              "who": "AI agents and front office",
              "live": true,
              "bars": [
                [
                  0,
                  6,
                  "Every channel, one guest record"
                ]
              ]
            },
            {
              "t": "Booking and deposit",
              "d": "Rooms, tables and tours are held from your live rates, with a payment link for the deposit.",
              "who": "Reservations",
              "bars": [
                [
                  0,
                  1,
                  "Hold and deposit link"
                ]
              ]
            },
            {
              "t": "Guest portal",
              "d": "Guests check in online, ask for what they need and order to the room.",
              "who": "Guests",
              "bars": [
                [
                  2,
                  4,
                  "Online check-in and requests"
                ]
              ]
            },
            {
              "t": "Rooms and housekeeping",
              "d": "Arrivals are matched to rooms as each one is ready.",
              "who": "Housekeeping",
              "bars": [
                [
                  3,
                  5,
                  "Room-ready plan"
                ]
              ]
            },
            {
              "t": "Approvals",
              "d": "Rates outside your policy, refunds and credits wait for a manager.",
              "who": "Managers",
              "bars": [
                [
                  0,
                  1,
                  "Rates outside policy"
                ],
                [
                  4,
                  5,
                  "Refunds and credits"
                ]
              ]
            },
            {
              "t": "After the stay",
              "d": "Review requests, offers and loyalty, sent only to guests who agreed.",
              "who": "Marketing",
              "bars": [
                [
                  5,
                  6,
                  "Reviews and offers"
                ]
              ]
            }
          ]
        },
        "features": [
          {
            "title": "AI guest agents",
            "text": "Booking, table, concierge and support agents on web chat, WhatsApp and phone, working within your rules.",
            "points": [
              "Says it is AI on the first reply",
              "Prices only from your live rates",
              "Hands over to staff at any time"
            ],
            "visual": "scene:hyAgent",
            "still": true
          },
          {
            "title": "Reservations across properties",
            "text": "Every stay across your properties in one list: confirm, check in, check out and send payment links.",
            "points": [
              "Upcoming, arriving today and in-house views",
              "Channel and room for every booking",
              "Search by guest, email or booking reference"
            ],
            "visual": "scene:hyStays",
            "still": true
          },
          {
            "title": "Rooms and housekeeping",
            "text": "Room status by type, from occupied and dirty to clean and inspected, with a room-ready plan for the team.",
            "points": [
              "Status for every room",
              "Out-of-order rooms marked",
              "A room-ready plan you can run"
            ],
            "visual": "scene:hyRooms",
            "still": true
          },
          {
            "title": "Dining floor and allergens",
            "text": "Tables, covers and courses on a floor map, with the waitlist, menu and allergy checks beside it.",
            "points": [
              "Table map with covers and course",
              "Waitlist in the same view",
              "Allergy claims only from approved menu details"
            ],
            "visual": "scene:hyFloor",
            "still": true
          }
        ],
        "principles": {
          "type": "chat",
          "title": "Rules the agents always keep.",
          "text": "One guest conversation, and the three rules behind every reply.",
          "head": [
            "Booking agent",
            "Guest chat · Harbour View Hotel"
          ],
          "msgs": [
            [
              "guest",
              "Hi, can you do $150 a night for 12 to 14 March?"
            ],
            [
              "ai",
              "Hi Emma, I am the hotel’s AI assistant. Our best rate for those nights is $189, breakfast included.",
              1
            ],
            [
              "guest",
              "Great, book it. My card is •••• •••• •••• 4821",
              3,
              "Masked"
            ],
            [
              "ai",
              "Booked. Please pay the deposit with this secure link.",
              3,
              "Pay deposit"
            ],
            [
              "sys",
              "Emma agreed to offers · No messages from 9 pm to 8 am",
              2
            ]
          ],
          "items": [
            [
              "receipt",
              "Prices only from your rates.",
              "Agents quote your live rates and policy, and never reveal your floor price."
            ],
            [
              "mail",
              "Consent on every send.",
              "Marketing goes only to guests who agreed, with quiet hours at night and a cap on how often."
            ],
            [
              "credit-card",
              "Card numbers are masked.",
              "Deposits go through a payment link, and card details are never shown to the AI."
            ]
          ]
        },
        "extra": {
          "type": "teams",
          "title": "Built for every part of hospitality.",
          "text": "Each team opens HospitalityPulse to its own first screen.",
          "items": [
            [
              "building-2",
              "General managers and owners",
              "One view of guests, bookings and revenue across properties.",
              [
                [
                  "receipt",
                  "Rate change for March",
                  "Approve"
                ],
                [
                  "layers",
                  "Bookings across properties",
                  "3 sites"
                ],
                [
                  "file-check",
                  "Overnight agent summary",
                  "Ready"
                ]
              ]
            ],
            [
              "headset",
              "Front office and reservations",
              "Fewer repeat questions, with AI handling routine requests.",
              [
                [
                  "users",
                  "Arrivals today",
                  "VIP marked"
                ],
                [
                  "message-circle",
                  "Late checkout request",
                  "Agent replied"
                ],
                [
                  "circle-alert",
                  "Room 214 complaint",
                  "Handed to you"
                ]
              ]
            ],
            [
              "calendar",
              "Sales and events teams",
              "Enquiries, proposals and event orders in one pipeline.",
              [
                [
                  "mail",
                  "Wedding enquiry, 120 guests",
                  "New"
                ],
                [
                  "file-check",
                  "Proposal for the Lee family",
                  "Signature"
                ],
                [
                  "calendar",
                  "Event order, Saturday",
                  "Confirmed"
                ]
              ]
            ]
          ]
        },
        "faq": [
          [
            "Can the AI give away discounts?",
            "No. It only quotes rates from your own policy, never reveals your floor, and sends anything outside the policy to a manager."
          ],
          [
            "Which systems does it work with?",
            "It is designed to connect to property management, point of sale, booking engine and messaging systems. Each connection depends on that partner's approval, so ask the Formee team about your setup."
          ],
          [
            "Where is guest data stored?",
            "On Microsoft Azure, in a region chosen for your country. Ask the Formee team which regions are available."
          ],
          [
            "Is HospitalityPulse the same as Pulse?",
            "No. HospitalityPulse is a different product from Pulse, our social content tool. HospitalityPulse is an AI CRM for hotels, restaurants, venues and tour operators."
          ],
          [
            "How can I try HospitalityPulse?",
            "Request a demo and the Formee team will walk you through it."
          ]
        ],
        "plans": {
            "toggle": true,
            "source": "12/10 (user decision): 12/07 CEO email CRM launch prices for the seven CRM editions it names (BuildPulse, CarePulse, EduPulse CRM, EstatePulse, HospitalityPulse, RetailPulse, KinderPulse CRM): Starter US$49, Growth US$99, Scale US$199 a month, Enterprise Talk to Our Team, annual 20% off (US$39 / 79 / 159 a month), 14-day trial like the other software tools. Folder prices are in archived.",
            "sub": "Launch prices, the same for every edition on these plans.",
            "foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter.",
            "items": [
              {
                "name": "Starter",
                "lead": "To get started.",
                "m": 49,
                "a": 39,
                "buy": "starter"
              },
              {
                "name": "Growth",
                "lead": "For growing teams.",
                "m": 99,
                "a": 79,
                "buy": "growth",
                "rec": true
              },
              {
                "name": "Scale",
                "lead": "For larger operations.",
                "m": 199,
                "a": 159,
                "buy": "scale"
              },
              {
                "name": "Enterprise",
                "lead": "For hospitality groups.",
                "price": "Custom",
                "cta": "contact",
                "note": "Planned with the Formee team."
              }
            ],
            "buy": {
              "trialDays": 14,
              "source": "12/07 CEO email CRM launch prices; yearly = annual price x 12",
              "items": [
                {
                  "key": "starter",
                  "name": "Starter",
                  "month": 49,
                  "year": 468
                },
                {
                  "key": "growth",
                  "name": "Growth",
                  "month": 99,
                  "year": 948
                },
                {
                  "key": "scale",
                  "name": "Scale",
                  "month": 199,
                  "year": 1908
                }
              ]
            }
          }
      },
      "archived": [
          {"date": "2026-12-10", "reason": "Added a places photo section (photo placeholders) after the opening section", "page.order": ["statement", "journey", "features", "principles", "extra", "pricing", "faq"]},
        {
          "date": "2026-12-10",
          "reason": "Features 6 to 4 at the user's request: the morning brief and the approval queue were cut (approvals are covered by the AI CRM core page).",
          "features (removed)": [{"title": "A brief for every morning", "text": "Tonight's occupancy, today's arrivals, approvals waiting and what the agents did overnight, on one screen.", "points": ["Arrivals with returning and VIP guests marked", "Bookings on the books for the next two weeks", "Housekeeping and tour departures at a glance"], "visual": "scene:hyBrief", "still": true}, {"title": "People approve what matters", "text": "Agents draft. People decide. Money, signatures, rate changes and campaigns always wait for a person.", "points": ["Approve, edit or reject each draft", "Who drafted it and why, on every item", "Nothing outside your policy goes out on its own"], "visual": "scene:hyQueue", "still": true}]
        },
        {"date": "2026-12-10", "reason": "12/10 user: rules and roles looked the same as each other. Rules became one guest chat with the rules pinned (type chat), roles became team first screens (type teams). Restore by copying back.", "principles": {"type": "rules", "title": "Rules the agents always keep.", "items": [["receipt", "Prices only from your rates.", "Agents quote your live rates and policy, and never reveal your floor price."], ["mail", "Consent on every send.", "Marketing goes only to guests who agreed, with quiet hours at night and a cap on how often."], ["credit-card", "Card numbers are masked.", "Deposits go through a payment link, and card details are never shown to the AI."]]}, "extra": {"type": "roles", "title": "Built for every part of hospitality.", "text": "From the front office to the events team.", "items": [["building-2", "General managers and owners", "One view of guests, bookings and revenue across properties."], ["headset", "Front office and reservations", "Fewer repeat questions, with AI handling routine requests."], ["calendar", "Sales and events teams", "Enquiries, proposals and event orders in one pipeline."]]}},
        {"date": "2026-12-10", "reason": "AI CRM editions on the 12/07 CEO email launch prices (user 12/10: seven editions to US$49 / 99 / 199 so they can be bought in the cart; tell the CEO they were put in this way). Restore by copying back.", "from": "From $49 a month", "page.plans": {"toggle": true, "source": "No folder price: the 12/06 Pricing and Subscription Benchmark is a template with every amount \"[TBC - proposed for approval]\" and no competitor research; it sets the unit as per property per month. v1.2 code has plan names only (starter / growth / scale / enterprise). Sample room rates in MYR (demo data) are not prices. 12/09, rule 5: 12/07 CEO email CRM launch prices used as temporary values: Starter US$49, Growth US$99, Scale US$199 a month, Enterprise Talk to Our Team, annual 20% off (US$39 / 79 / 159 a month).", "sub": "Temporary launch prices while plans are confirmed.", "foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter.", "items": [{"name": "Starter", "lead": "To get started.", "m": 49, "a": 39, "cta": "demo"}, {"name": "Growth", "lead": "For growing teams.", "m": 99, "a": 79, "cta": "demo"}, {"name": "Scale", "lead": "For larger operations.", "m": 199, "a": 159, "cta": "demo"}, {"name": "Enterprise", "lead": "For hospitality groups.", "price": "Custom", "cta": "contact", "checks": ["Planned with the Formee team"]}]}},
        {
          "date": "2026-12-09",
          "reason": "AI CRM hub refine: card price line added (12/07 CEO email CRM price, as on this page); card summary named a booking widget the refined page does not show, now matches the page (hotels, restaurants, venues and tour operators); highlight named a messaging app",
          "summary (card)": "Bookings, guests, rooms and tours in one system, with a guest portal and booking widget.",
          "highlights[0][1] (card)": "Web chat, WhatsApp, text, email, calls and social messages arrive in one place, linked to the guest."
        },
        {
          "date": "2026-12-09",
          "reason": "12/09 rules: journey stages (over-used) to semester (one stay, parts of the system by moment), four app screenshots (internal feature IDs, MYR, OTA names in the folder captures) and the v1 stills replaced by drawn stills centred in the stage (hy-f), rules 4 to 3 ('money waits' is feature 6, allergy rule is feature 5; consent rule added from the folder's send rules), photo placeholders to roles, Pulse FAQ says it is a different product, data location FAQ added, statement icons hotel and utensils",
          "statement.items": [
            [
              "building-2",
              "Hotels and resorts"
            ],
            [
              "receipt",
              "Restaurants and bars"
            ],
            [
              "calendar",
              "Venues and events"
            ],
            [
              "map-pin",
              "Tours and travel"
            ],
            [
              "layers",
              "Hospitality groups"
            ]
          ],
          "journey": {
            "type": "stages",
            "title": "From the first message to the next stay.",
            "text": "Every conversation, booking and preference lands in one guest record.",
            "steps": [
              {
                "t": "Guests message",
                "d": "Web chat, WhatsApp, email, calls and social messages arrive in one inbox.",
                "out": "One inbox",
                "outSub": "Linked to the guest"
              },
              {
                "t": "AI answers",
                "d": "Agents answer from your approved knowledge and quote your live rates.",
                "out": "Your rates only",
                "outSub": "Says it is AI"
              },
              {
                "t": "Book",
                "d": "Rooms, tables and tours are held, with a payment link for the deposit.",
                "out": "Held",
                "outSub": "Deposit link sent"
              },
              {
                "t": "Team approves",
                "d": "Refunds, contracts, rate changes and campaigns wait for a person.",
                "out": "Approvals",
                "outSub": "People decide"
              },
              {
                "t": "After the stay",
                "d": "Reviews, offers and loyalty follow, with consent checked on every send.",
                "out": "Next stay",
                "outSub": "Consent checked"
              }
            ]
          },
          "features[].visual": [
            "shot:assets/shots/hospitalitypulse-home.jpg",
            "scene:hpChat",
            "shot:assets/shots/hospitalitypulse-reservations.jpg",
            "shot:assets/shots/hospitalitypulse-rooms.jpg",
            "shot:assets/shots/hospitalitypulse-dining.jpg",
            "scene:hpApprovals"
          ],
          "features[].alt": [
            "HospitalityPulse home brief",
            null,
            "HospitalityPulse reservations",
            "HospitalityPulse rooms and housekeeping",
            "HospitalityPulse dining floor",
            null
          ],
          "features[2].text": "Every stay in one list: confirm, check in, check out and take payments.",
          "features[5].title": "Your team approves what matters",
          "principles.items": [
            [
              "receipt",
              "Prices only from your rates.",
              "Agents quote your live rates and policy, and never reveal your floor price."
            ],
            [
              "shield-check",
              "Allergy answers from approved details.",
              "An item is called allergy free only when your approved menu details say so."
            ],
            [
              "credit-card",
              "Card numbers are masked.",
              "Deposits go through a payment link, and card details are never shown to the AI."
            ],
            [
              "users",
              "Money waits for a person.",
              "Refunds, credits, contracts and rate changes go to your team before they happen."
            ]
          ],
          "extra": {
            "title": "Built for every part of hospitality.",
            "text": "From the front office to the events team.",
            "items": [
              [
                "building-2",
                "General managers and owners",
                "One view of guests, bookings and revenue across properties.",
                "Photo: manager in a hotel lobby"
              ],
              [
                "headset",
                "Front office and reservations",
                "Fewer repeat questions, with AI handling routine requests.",
                "Photo: hotel front desk"
              ],
              [
                "calendar",
                "Sales and events teams",
                "Enquiries, proposals and event orders in one pipeline.",
                "Photo: event venue set up for dinner"
              ]
            ]
          },
          "faq": [
            [
              "Can the AI give away discounts?",
              "No. It only quotes rates from your own policy, never reveals your floor, and sends anything outside the policy to a manager."
            ],
            [
              "Which systems does it work with?",
              "It is designed to connect to property management, point of sale, booking engine and messaging systems. Connections depend on each partner's approval. Ask the Formee team about your setup."
            ],
            [
              "Is HospitalityPulse related to Pulse?",
              "HospitalityPulse is an AI CRM for hospitality teams. Pulse is Formee's separate tool for social media content."
            ],
            [
              "How can I try HospitalityPulse?",
              "Request a demo and the Formee team will walk you through it."
            ]
          ],
          "plans.source": "No folder price (the 12/06 pricing benchmark is a template with every value TBC). 12/07 CEO email CRM launch price used as a temporary value: Starter US$49, Growth US$99, Scale US$199, Enterprise contact, annual 20% off (12/09)."
        }
      ],
      "parent": "ai-crm",
      "ind": "Hospitality",
      "icon": "building-2"
    },
    {
      "slug": "retailpulse",
      "name": "RetailPulse",
      "app": "https://retail-dev.formee.com/app/",
      "short": "RetailPulse",
      "parent": "ai-crm",
      "ind": "Retail",
      "icon": "store",
      "summary": "A CRM for retailers with stores and an online shop, from till to inbox.",
      "from": "From $49 a month",
      "rowScene": "rtRow",
      "scene": "rpTill",
      "desc": "RetailPulse brings the till, the shop floor, the online shop and the marketing team into one retail CRM. Five AI agents prepare the work within your rules, a rule-based fallback takes over when AI is off, and your team approves what matters.",
      "highlights": [
        [
          "Know who is at the till",
          "Shopper profile, points and in-stock picks before you take payment.",
          "shopping-bag"
        ],
        [
          "Agents that ask first",
          "Five agents prepare the work, and your team approves, edits or rejects.",
          "shield-check"
        ],
        [
          "Works with AI off",
          "Every AI feature has a rule-based fallback, so the store keeps running.",
          "toggle-right"
        ]
      ],
      "page": {
        "order": ["journey", "places", "features", "ai", "principles", "pricing", "faq"],
        "places": {
          "title": "Built for the store and the online shop.",
          "text": "The till, the shelves and the orders, in one record.",
          "items": [
            {
              "chip": "In store",
              "brief": "A small independent homewares store, a staff member helping a customer at the counter, warm natural light",
              "src": "assets/crm/retailpulse-1.jpg"
            },
            {
              "chip": "On the shelves",
              "brief": "A staff member restocking a neat shelf of products, close and candid, no readable labels",
              "src": "assets/crm/retailpulse-2.jpg"
            },
            {
              "chip": "Online orders",
              "brief": "A packing table in the back room, a staff member packing an online order into a plain box with tissue paper",
              "src": "assets/crm/retailpulse-3.jpg"
            }
          ]
        },
        "journey": {
          "type": "record",
          "phone": ["Linen shirt bought, points added", "Browsed wide-leg trousers, wishlist saved", "Return for running small, exchanged", "Agreed to email and WhatsApp, win-back journey", "In-stock picks, reward ready to redeem"],
          "phoneIcons": ["shopping-bag", "globe", "undo-2", "megaphone", "store"],
          "title": "One shopper record, from the till to the inbox.",
          "text": "Every visit, order, return and message adds to the same record, so the next person who serves the shopper starts with the full picture.",
          "base": "Nadia A.",
          "sub": "Belongs to the brand she first bought from",
          "steps": [
            {
              "t": "At the till",
              "who": "Store associate",
              "d": "A purchase is linked to her profile by phone, email or loyalty ID.",
              "fields": [
                [
                  "Bought",
                  "Linen shirt, M"
                ],
                [
                  "Points",
                  "Added"
                ]
              ]
            },
            {
              "t": "Online",
              "who": "Online shop",
              "d": "Browsing and wishlist items join the same record.",
              "fields": [
                [
                  "Browsed",
                  "Wide-leg trousers"
                ],
                [
                  "Wishlist",
                  "Saved"
                ]
              ]
            },
            {
              "t": "Service",
              "who": "Support team",
              "d": "A return is logged with the reason she gave.",
              "fields": [
                [
                  "Return",
                  "Runs small"
                ],
                [
                  "Outcome",
                  "Exchanged"
                ]
              ]
            },
            {
              "t": "Marketing",
              "who": "Marketing team",
              "d": "Campaigns reach her only on the channels she agreed to.",
              "fields": [
                [
                  "Consent",
                  "Email, WhatsApp"
                ],
                [
                  "Journey",
                  "Win-back"
                ]
              ]
            },
            {
              "t": "Back in store",
              "who": "Store associate",
              "d": "The associate sees what she likes and what is in stock.",
              "fields": [
                [
                  "Suggested",
                  "In-stock picks"
                ],
                [
                  "Reward",
                  "Ready to redeem"
                ]
              ]
            }
          ]
        },
        "features": [
          {
            "title": "Clienteling at the till",
            "text": "Associates see who is at the counter, what they like and what to suggest, before they take payment.",
            "points": [
              "Find a shopper by phone, email or loyalty ID",
              "Rewards to redeem and missing details suggested at checkout",
              "Keeps selling offline and syncs when back online"
            ],
            "visual": "scene:rpTill",
            "still": true
          },
          {
            "title": "Five agents, one approval queue",
            "text": "Sales, Support, Marketing, Analytics and Operations agents prepare the work. Your team approves, edits or rejects it.",
            "points": [
              "Each proposal shows the data it used",
              "Agent actions are logged and can be undone",
              "AI switched off by business, brand or store"
            ],
            "visual": "scene:rpQueue",
            "still": true
          },
          {
            "title": "The same screen with AI on or off",
            "text": "When AI is off, a rule-based twin fills the same screen, so nobody learns two ways of working.",
            "points": [
              "Rule-based summaries and timelines",
              "Exact-match duplicate checks",
              "Consent shown in both modes"
            ],
            "visual": "scene:rpTwin",
            "still": true
          },
          {
            "title": "Switch on what each store needs",
            "text": "Every feature has its own switch at business, brand or store level, and the most specific setting wins.",
            "points": [
              "Store, then brand, then business",
              "Some switches locked at business level",
              "Every change written to the audit log"
            ],
            "visual": "scene:rpSwitch",
            "still": true
          }
        ],
        "ai": {
          "type": "minis",
          "title": "What the five agents prepare.",
          "text": "Stock, money and bulk messages wait for a person.",
          "items": [
            [
              "Ask RetailPulse",
              "Ask in plain words, get a list.",
              "rpMiniAsk"
            ],
            [
              "What changed today",
              "Changes explained, and undone if needed.",
              "rpMiniChange"
            ],
            [
              "Clients to contact",
              "Who to contact today, with a draft.",
              "rpMiniClients"
            ],
            [
              "Stock to watch",
              "Low stock flagged, with a transfer to approve.",
              "rpMiniStock"
            ]
          ]
        },
        "principles": {
          "type": "rules",
          "title": "Rules RetailPulse always keeps.",
          "items": [
            [
              "tag",
              "Money follows your rules.",
              "Discounts, refunds and store credit follow the rules you set, and anything outside them waits for a person."
            ],
            [
              "users",
              "Shoppers stay with their brand.",
              "A shopper belongs to the brand they first bought from, and sales at another brand's store are marked cross-brand."
            ],
            [
              "mail",
              "Consent before every message.",
              "Email, SMS and WhatsApp go only to shoppers who agreed, on that channel."
            ]
          ]
        },
        "faq": [
          [
            "Does RetailPulse include checkout at the till?",
            "Yes. RetailPulse covers checkout, stock, orders and returns for your stores and online shop, and is designed to keep selling offline and sync later. Talk to the Formee team about your current setup."
          ],
          [
            "Can the AI give away discounts on its own?",
            "No. Discounts, refunds and store credit follow the rules you set, and anything outside them waits for a person to approve."
          ],
          [
            "What happens when AI is switched off?",
            "Every AI feature has a rule-based fallback, so screens and daily work carry on without AI. You can switch AI off for the whole business, one brand or one store."
          ],
          [
            "Are shoppers shared across our brands?",
            "No. A shopper belongs to the brand they first bought from. A sale at another brand's store is still recorded, marked cross-brand."
          ],
          [
            "Is RetailPulse the same as Pulse?",
            "No. RetailPulse is a different product from Pulse, our social content tool. RetailPulse is an AI CRM for retailers with stores and an online shop."
          ],
          [
            "How can I try RetailPulse?",
            "Request a demo and the Formee team will walk you through it."
          ]
        ],
        "plans": {
            "toggle": true,
            "source": "12/10 (user decision): 12/07 CEO email CRM launch prices for the seven CRM editions it names (BuildPulse, CarePulse, EduPulse CRM, EstatePulse, HospitalityPulse, RetailPulse, KinderPulse CRM): Starter US$49, Growth US$99, Scale US$199 a month, Enterprise Talk to Our Team, annual 20% off (US$39 / 79 / 159 a month), 14-day trial like the other software tools. Folder prices are in archived.",
            "sub": "Launch prices, the same for every edition on these plans.",
            "foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter.",
            "items": [
              {
                "name": "Starter",
                "lead": "To get started.",
                "m": 49,
                "a": 39,
                "buy": "starter"
              },
              {
                "name": "Growth",
                "lead": "For growing teams.",
                "m": 99,
                "a": 79,
                "buy": "growth",
                "rec": true
              },
              {
                "name": "Scale",
                "lead": "For larger operations.",
                "m": 199,
                "a": 159,
                "buy": "scale"
              },
              {
                "name": "Enterprise",
                "lead": "For retail groups.",
                "price": "Custom",
                "cta": "contact",
                "note": "Planned with the Formee team."
              }
            ],
            "buy": {
              "trialDays": 14,
              "source": "12/07 CEO email CRM launch prices; yearly = annual price x 12",
              "items": [
                {
                  "key": "starter",
                  "name": "Starter",
                  "month": 49,
                  "year": 468
                },
                {
                  "key": "growth",
                  "name": "Growth",
                  "month": 99,
                  "year": 948
                },
                {
                  "key": "scale",
                  "name": "Scale",
                  "month": 199,
                  "year": 1908
                }
              ]
            }
          }
      },
      "archived": [
          {"date": "2026-12-10", "reason": "Added a places photo section (photo placeholders) after the opening section (user 12/10, second round)", "page.order": ["journey", "features", "ai", "principles", "pricing", "faq"]},
        {"date": "2026-12-10", "reason": "User: too much small text. AI minis cut to one line each and their captions shortened.", "ai (before)": {"text": "Each agent works in its own area. Anything involving stock, money or a message to many shoppers waits for a person.", "captions": ["Ask a question in plain words and get a list you can act on.", "The Analytics agent explains a change, shows the data it used and can be undone.", "The Sales agent ranks who to contact today and drafts the message for an associate.", "The Operations agent flags low stock and suggests a transfer for a manager to approve."]}},
        {"date": "2026-12-10", "reason": "AI CRM editions on the 12/07 CEO email launch prices (user 12/10: seven editions to US$49 / 99 / 199 so they can be bought in the cart; tell the CEO they were put in this way). Restore by copying back.", "from": "From $49 a month", "page.plans": {"toggle": true, "source": "No folder price: 1.0 and 2.0 documents name Starter / Growth / Scale / Enterprise with no amounts, the 2.0 Deck asks per location, per seat or both, and RM amounts in the pilot data are demo data, not prices. 12/09, rule 5: 12/07 CEO email CRM launch prices used as temporary values: Starter US$49, Growth US$99, Scale US$199 a month, Enterprise Talk to Our Team, annual 20% off (US$39 / 79 / 159 a month).", "sub": "Temporary launch prices while plans are confirmed.", "foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter.", "items": [{"name": "Starter", "lead": "To get started.", "m": 49, "a": 39, "cta": "demo"}, {"name": "Growth", "lead": "For growing retailers.", "m": 99, "a": 79, "cta": "demo"}, {"name": "Scale", "lead": "For larger retailers.", "m": 199, "a": 159, "cta": "demo"}, {"name": "Enterprise", "lead": "For retail groups.", "price": "Custom", "cta": "contact", "checks": ["Planned with the Formee team"]}]}},
        {
          "date": "2026-12-09",
          "reason": "12/09 rules: record journey kept (one shopper record fits the product; ledger record 1). v1 rt- stills sat at the top of the stage and followed the folder mockups closely: replaced by four drawn stills centred in the stage (rp-f; till with offline tag, approval queue with audit trail and undo, AI on and off side by side, business / brand / store switch levels). AI feed to minis (Ask RetailPulse, what changed, clients to contact, stock to watch; drawn, not the mockup PNGs which carry 'Sample data', RM amounts and internal feature IDs). Rules 4 to 3 (AI-off rule is feature 3). Plan leads made neutral (no store-count scoping in the folder). Pulse FAQ says it is a different product; brand FAQ and demo FAQ added. Scene rtTill to rpTill.",
          "features": [
            {
              "title": "Clienteling at the till",
              "text": "Associates see who is at the counter, what they like and what is in stock, before they take payment.",
              "points": [
                "Find a shopper by phone, email or loyalty ID",
                "Rewards and missing details suggested at checkout",
                "Keeps selling offline and syncs when back online"
              ],
              "visual": "scene:rtTill",
              "still": true
            },
            {
              "title": "Five agents, one approval queue",
              "text": "Sales, Support, Marketing, Analytics and Operations agents prepare the work. Your team approves, edits or rejects it.",
              "points": [
                "Each proposal shows the data it used",
                "Agent actions can be undone",
                "AI switched off by business, brand or store"
              ],
              "visual": "scene:rtQueue",
              "still": true
            },
            {
              "title": "The same screen with AI on or off",
              "text": "When AI is off, a rule-based twin fills the same screen, so nobody learns two ways of working.",
              "points": [
                "Rule-based summaries and timelines",
                "Exact-match duplicate checks",
                "Consent shown in both modes"
              ],
              "visual": "scene:rtTwin",
              "still": true
            },
            {
              "title": "Switch on what each store needs",
              "text": "Every feature has its own switch at business, brand or store level, and the most specific setting wins.",
              "points": [
                "Store, then brand, then business",
                "Some switches locked at business level",
                "Every change written to the audit log"
              ],
              "visual": "scene:rtSwitches",
              "still": true
            }
          ],
          "ai": {
            "type": "feed",
            "title": "A day with the five agents.",
            "text": "Each agent works in its own area. Anything involving stock, money or a message to many shoppers waits for a person.",
            "items": [
              [
                "8:05 am",
                "Analytics agent",
                "Flagged that returns of one shirt are up and explained the most common reason.",
                "Explained",
                "trending-up"
              ],
              [
                "9:30 am",
                "Operations",
                "AI was switched off at one store, so its reorder rules kept running on their own.",
                "Rule-based",
                "toggle-right"
              ],
              [
                "10:15 am",
                "Operations agent",
                "Suggested moving 18 pairs of jeans from another store. A manager approved it.",
                "Approved",
                "truck"
              ],
              [
                "10:42 am",
                "Support agent",
                "Offered an exchange on a return, with the refund shown alongside.",
                "Approved",
                "undo-2"
              ],
              [
                "11:20 am",
                "Marketing agent",
                "Drafted a win-back email for lapsed buyers. It is waiting for approval.",
                "Waiting",
                "megaphone"
              ]
            ]
          },
          "principles": {
            "type": "rules",
            "title": "Rules RetailPulse always keeps.",
            "items": [
              [
                "tag",
                "Money follows your rules.",
                "Discounts, refunds and store credit follow the rules you set, and anything outside them waits for a person."
              ],
              [
                "toggle-right",
                "AI off still works.",
                "Every AI feature has a rule-based fallback, so the till and the back office keep running."
              ],
              [
                "users",
                "Shoppers stay with their brand.",
                "A shopper belongs to the brand they first bought from, and sales at another brand's store are marked cross-brand."
              ],
              [
                "mail",
                "Consent before every message.",
                "Email, SMS and WhatsApp go only to shoppers who agreed, on that channel."
              ]
            ]
          },
          "faq": [
            [
              "Does RetailPulse include checkout at the till?",
              "Yes. RetailPulse covers checkout, stock, orders and returns for your stores and online shop, and is designed to keep selling offline and sync later. Talk to the Formee team about your current setup."
            ],
            [
              "Can the AI give away discounts on its own?",
              "No. Discounts, refunds and store credit follow the rules you set, and anything outside them waits for a person to approve."
            ],
            [
              "What happens when AI is switched off?",
              "Every AI feature has a rule-based fallback, so screens and daily work carry on without AI. You can switch AI off for the whole business, one brand or one store."
            ],
            [
              "Is RetailPulse related to Pulse?",
              "RetailPulse is an AI CRM edition for retailers. Pulse is Formee's separate tool for social media content."
            ]
          ],
          "plans.items.leads": [
            "For a single store.",
            "For growing retailers.",
            "For several stores and brands.",
            "For retail groups."
          ],
          "scene": "rtTill"
        }
      ]
    },
    {
      "slug": "carepulse",
      "app": "https://healthcare-dev.formee.com",
      "name": "CarePulse",
      "short": "CarePulse",
      "parent": "ai-crm",
      "ind": "Health",
      "icon": "stethoscope",
      "summary": "A CRM for hospitals, GP clinics, dental and allied health practices.",
      "from": "From $49 a month",
      "rowScene": "cpSwitches",
      "scene": "hcSchedule",
      "desc": "CarePulse brings enquiries, bookings, intake, patient records and follow-up into one system for hospitals, GP clinics, dental and allied health. AI agents prepare the work, a rule-based twin takes over when AI is off, and anything clinical stays with your team.",
      "highlights": [
        [
          "Enquiry to appointment",
          "Open times across your providers, with a waitlist for the gaps.",
          "calendar-check"
        ],
        [
          "One record per patient",
          "Allergies, care plans and activity in one place.",
          "file-text"
        ],
        [
          "Switched on per site",
          "Presets for GP, dental, allied health and hospitals.",
          "layers"
        ]
      ],
      "page": {
        "order": [
          "journey",
          "features",
          "ai",
          "principles",
          "extra",
          "pricing",
          "faq"
        ],
        "journey": {
          "type": "modes",
          "phone": "switch",
          "title": "From first enquiry to follow-up.",
          "text": "Agents and the front desk handle the work before the visit. From the visit on, clinical work stays with your team: AI drafts wait for a clinician to check.",
          "switchAt": 1,
          "switchLabel": "Clinical work goes to people",
          "segments": [
            {
              "t": "Front desk",
              "sub": "Agents prepare, staff check",
              "tone": "base",
              "steps": [
                [
                  "Enquiry",
                  "A new patient asks by phone, text or web form and gets open times."
                ],
                [
                  "Book",
                  "Booked with a provider, or a place on the waitlist."
                ],
                [
                  "Prepare",
                  "Reminders, intake forms and an eligibility check before the visit."
                ]
              ]
            },
            {
              "t": "Clinical team",
              "sub": "People decide",
              "tone": "live",
              "steps": [
                [
                  "Visit",
                  "A drafted note for the clinician to check and sign off."
                ],
                [
                  "Follow up",
                  "Recalls and care plan reviews flagged for your team."
                ]
              ]
            }
          ]
        },
        "features": [
          {
            "title": "One schedule for every provider",
            "text": "GP, telehealth, allied health and dental appointments on one day view, with a waitlist beside it.",
            "points": [
              "Every provider on one screen",
              "Open gaps offered to the waitlist",
              "Colours for each kind of visit"
            ],
            "visual": "scene:hcSchedule",
            "still": true
          },
          {
            "title": "Intake before the visit",
            "text": "Patients fill in their forms before they arrive, and the front desk sees what is still missing.",
            "points": [
              "Pre-visit forms, step by step",
              "Card details read from a photo, checked by staff",
              "Eligibility checks before the visit"
            ],
            "visual": "scene:hcIntake",
            "still": true
          },
          {
            "title": "One record for each patient",
            "text": "Allergies, care plans and activity in one view, with a summary drafted before the visit for the clinician to check.",
            "points": [
              "Allergies shown up front",
              "Care plan reviews that are due",
              "Visits, messages and invoices in one timeline"
            ],
            "visual": "scene:hcRecord",
            "still": true
          },
          {
            "title": "Five agents, each with a rule-based twin",
            "text": "Agents prepare bookings, forms, notes, recalls and reports. When AI is off or fails, a rule-based twin finishes the task.",
            "points": [
              "Switch AI on or off for each agent",
              "Drafts for clinicians to check",
              "Work carries on when AI is off"
            ],
            "visual": "scene:hcAgents",
            "still": true
          },
          {
            "title": "Switched on for each site",
            "text": "Start from a preset for your kind of service, then switch features on or off for each site.",
            "points": [
              "Presets for GP, dental, allied health and hospitals",
              "Consent and audit locked on",
              "Every change recorded"
            ],
            "visual": "scene:hcSites",
            "still": true
          }
        ],
        "principles": {
          "type": "locks",
          "title": "Rules CarePulse always keeps.",
          "text": "Most switches are yours to set for each site. The ones behind these rules are locked.",
          "items": [
            [
              "stethoscope",
              "Clinical decisions stay with clinicians.",
              "AI prepares drafts. Clinicians check and sign off."
            ],
            [
              "circle-alert",
              "Urgent messages go to people.",
              "Urgent words raise an alert for your team, and CarePulse does not give clinical advice."
            ],
            [
              "lock",
              "Consent and audit are always on.",
              "These switches cannot be turned off for any site."
            ]
          ],
          "panel": {
            "title": "Site settings",
            "sub": "Northside Clinic · GP and allied health",
            "rows": [
              ["Visit note drafts", "Saved only after a clinician signs off", "sign", 1],
              ["Urgent word alerts", "Sent to the front desk lead", "lock", 2],
              ["Consent and audit", "Locked on for every site", "lock", 3]
            ]
          }
        },
        "extra": {
          "type": "presets",
          "title": "Built for health services.",
          "text": "One system. Each kind of service starts from its own preset, then each site switches features on or off.",
          "cols": [
            [
              "stethoscope",
              "GP and allied health"
            ],
            [
              "clipboard-list",
              "Dental"
            ],
            [
              "building-2",
              "Hospitals"
            ]
          ],
          "rows": [
            [
              "Online booking and waitlist",
              [
                1,
                1,
                0
              ]
            ],
            [
              "Pre-visit intake forms",
              [
                1,
                0,
                0
              ]
            ],
            [
              "Telehealth links",
              [
                1,
                0,
                0
              ]
            ],
            [
              "Recalls and reminders",
              [
                1,
                1,
                0
              ]
            ],
            [
              "Tooth chart and treatment plans",
              [
                0,
                1,
                0
              ]
            ],
            [
              "Beds and admissions",
              [
                0,
                0,
                1
              ]
            ],
            [
              "Care pathways and follow-up after discharge",
              [
                0,
                0,
                1
              ]
            ]
          ],
          "foot": "Consent and audit are on in every preset."
        },
        "faq": [
          [
            "Does CarePulse give medical advice?",
            "No. CarePulse handles enquiries, bookings and follow-up. Clinical questions and urgent messages go to your team."
          ],
          [
            "Which services is it for?",
            "Hospitals, GP clinics, dental and allied health. Each site switches on only the features it needs."
          ],
          [
            "What happens when AI is switched off?",
            "Each agent has a rule-based twin, so bookings, forms and reminders carry on. You can switch AI on or off for each agent."
          ],
          [
            "Where is patient data kept?",
            "CarePulse is designed to keep each organisation's data in the region it is set up for. Talk to the Formee team about your setup."
          ],
          [
            "Is CarePulse the same as Pulse?",
            "No. CarePulse is a different product from Pulse, our social content tool. CarePulse is an AI CRM edition for health services."
          ],
          [
            "How can I try CarePulse?",
            "Request a demo and the Formee team will walk you through it for your service."
          ]
        ],
        "plans": {
            "toggle": true,
            "source": "12/10 (user decision): 12/07 CEO email CRM launch prices for the seven CRM editions it names (BuildPulse, CarePulse, EduPulse CRM, EstatePulse, HospitalityPulse, RetailPulse, KinderPulse CRM): Starter US$49, Growth US$99, Scale US$199 a month, Enterprise Talk to Our Team, annual 20% off (US$39 / 79 / 159 a month), 14-day trial like the other software tools. Folder prices are in archived.",
            "sub": "Launch prices, the same for every edition on these plans.",
            "foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter.",
            "items": [
              {
                "name": "Starter",
                "lead": "To get started.",
                "m": 49,
                "a": 39,
                "buy": "starter"
              },
              {
                "name": "Growth",
                "lead": "For growing teams.",
                "m": 99,
                "a": 79,
                "buy": "growth",
                "rec": true
              },
              {
                "name": "Scale",
                "lead": "For larger operations.",
                "m": 199,
                "a": 159,
                "buy": "scale"
              },
              {
                "name": "Enterprise",
                "lead": "For hospitals and groups.",
                "price": "Custom",
                "cta": "contact",
                "note": "Planned with the Formee team."
              }
            ],
            "buy": {
              "trialDays": 14,
              "source": "12/07 CEO email CRM launch prices; yearly = annual price x 12",
              "items": [
                {
                  "key": "starter",
                  "name": "Starter",
                  "month": 49,
                  "year": 468
                },
                {
                  "key": "growth",
                  "name": "Growth",
                  "month": 99,
                  "year": 948
                },
                {
                  "key": "scale",
                  "name": "Scale",
                  "month": 199,
                  "year": 1908
                }
              ]
            }
          },
        "ai": {
          "type": "feed",
          "title": "A morning with the five agents.",
          "text": "Agents prepare the work and people decide. Anything clinical waits for a clinician.",
          "items": [
            [
              "7:40 am",
              "Access agent",
              "Replied to an overnight web enquiry with three open times. The patient chose 10:00 am.",
              "Booked",
              "calendar-check"
            ],
            [
              "8:15 am",
              "Intake and revenue agent",
              "Read the details from a card photo into an intake form, for the front desk to check.",
              "Checked",
              "id-card"
            ],
            [
              "9:12 am",
              "Care coordination",
              "The agent timed out, so the rule-based twin sent the recall reminders due today.",
              "Rule-based",
              "toggle-right"
            ],
            [
              "9:50 am",
              "Clinical documentation agent",
              "Drafted a visit note. It waits for the clinician to check and sign off.",
              "Waiting",
              "file-pen-line"
            ],
            [
              "11:30 am",
              "Insights",
              "AI is switched off for reports at this practice, so the rule-based twin built the bookings report.",
              "Rule-based",
              "trending-up"
            ]
          ]
        }
      },
      "archived": [
        {"date": "2026-12-10", "reason": "User: the two unnumbered rows above 1, 2, 3, 3 looked like something was missing. Panel now shows only the rows the three rules lock, numbered 1, 2, 3.", "principles.panel.rows (before)": [["AI booking replies", "Access agent", "on", 0], ["Telehealth links", "Video visits", "off", 0], ["Visit note drafts", "Saved only after a clinician signs off", "sign", 1], ["Urgent word alerts", "Sent to the front desk lead", "lock", 2], ["Consent records", "Locked on for every site", "lock", 3], ["Audit log", "Locked on for every site", "lock", 3]]},
        {"date": "2026-12-10", "reason": "12/10 user: rules and roles looked the same as each other. Rules became a locked site settings panel (type locks), roles became a preset matrix (type presets). Restore by copying back.", "principles": {"type": "rules", "title": "Rules CarePulse always keeps.", "items": [["stethoscope", "Clinical decisions stay with clinicians.", "AI prepares drafts. Clinicians check and sign off."], ["circle-alert", "Urgent messages go to people.", "Urgent words raise an alert for your team, and CarePulse does not give clinical advice."], ["lock", "Consent and audit are always on.", "These switches cannot be turned off for any site."]]}, "extra": {"type": "roles", "title": "Built for health services.", "text": "One system, set up for each kind of service.", "items": [["stethoscope", "GP and allied health", "Online booking, intake forms, telehealth links and recalls."], ["clipboard-list", "Dental", "A tooth chart, treatment plans, recalls and reminders."], ["building-2", "Hospitals", "Beds, admissions and care pathways, with follow-up after discharge."]]}},
        {"date": "2026-12-10", "reason": "AI CRM editions on the 12/07 CEO email launch prices (user 12/10: seven editions to US$49 / 99 / 199 so they can be bought in the cart; tell the CEO they were put in this way). Restore by copying back.", "from": "From A$299 per site a month", "page.plans": {"source": "CarePulse folder 11/28 Concept Document s.11 and Customer Deck slide 15 (illustrative, per site): Essentials A$299, Growth A$699 a month, Enterprise contact. 12/09: folder price used. 12/09 refine: folder price kept (rule 5, product not in Figma); 12/07 CEO email CRM $49 / $99 / $199 not used because the folder has a price. Enterprise stays contact (hospitals and groups, quoted in the folder).", "sub": "Priced per site.", "foot": "Prices in Australian dollars per site per month, before tax. Indicative launch prices from the product documents, reviewed after the first quarter.", "items": [{"name": "Essentials", "lead": "For a single practice.", "price": "A$299", "unit": "/month per site", "cta": "demo"}, {"name": "Growth", "lead": "For busy and growing sites.", "price": "A$699", "unit": "/month per site", "cta": "demo"}, {"name": "Enterprise", "lead": "For hospitals and groups.", "price": "Custom", "cta": "contact", "checks": ["Planned with the Formee team"]}]}},
        {
          "date": "2026-12-09",
          "reason": "12/09 rules: journey flow to modes (front desk with agents, then a switch where clinical work goes to people; frees a flow slot so CarePulse and ClinicOS no longer share a journey type). 3 shot: features (folder app captures: Compliance menu, demo data, amounts without currency, internal agent IDs on the agents screen) and the v1 cp- stills replaced by 5 drawn stills centred in the stage (hc- prefix, hc-f flex). Agent name \"Insights and compliance\" shown as \"Insights\" (banned word). AI feed added (five agents, twin taking over). Rules 4 to 3 (works-without-AI rule is feature 4 and an FAQ; 4 left an orphan in the 3-column grid). Extra photos to roles (dental tooth chart, hospital beds and admissions from the 12/08 packs). FAQ: Pulse answer says different product, AI off and data location added. Scene cpSwitches to hcSchedule (rowScene cpSwitches kept for the card).",
          "scene": "cpSwitches",
          "order": [
            "journey",
            "features",
            "principles",
            "extra",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "flow",
            "title": "From first enquiry to follow-up.",
            "steps": [
              [
                "Enquiry",
                "A new patient asks by phone, text or web form."
              ],
              [
                "Book",
                "Open times across providers, or a place on the waitlist."
              ],
              [
                "Prepare",
                "Reminders and intake forms before the visit."
              ],
              [
                "Care",
                "One record for the visit, the care plan and the invoice."
              ],
              [
                "Follow up",
                "Recalls and check-ins after the visit."
              ]
            ]
          },
          "features": [
            {
              "title": "One schedule for every provider",
              "text": "GP, telehealth, allied health and dental appointments on one day view, with a waitlist beside it.",
              "points": [
                "Every provider on one screen",
                "A waitlist for open gaps",
                "Colours for each kind of visit"
              ],
              "visual": "shot:assets/shots/carepulse-schedule.jpg",
              "alt": "CarePulse schedule"
            },
            {
              "title": "Intake before the visit",
              "text": "Patients fill in their forms before they arrive, and the front desk sees what is still missing.",
              "points": [
                "Pre-visit forms, step by step",
                "Card details read from a photo",
                "Eligibility checks before the visit"
              ],
              "visual": "shot:assets/shots/carepulse-intake.jpg",
              "alt": "CarePulse intake"
            },
            {
              "title": "One record for each patient",
              "text": "Allergies, care plans, recent results and activity in one view, for the people who need it.",
              "points": [
                "Allergies shown up front",
                "Care plans and recent results",
                "Visits, messages and invoices in one timeline"
              ],
              "visual": "shot:assets/shots/carepulse-patient.jpg",
              "alt": "CarePulse patient record"
            },
            {
              "title": "Five agents, each with a rule-based twin",
              "text": "Agents prepare bookings, forms, notes and recalls. When AI is off or fails, a rule-based twin keeps the work going.",
              "points": [
                "Switch AI on or off for each agent",
                "Drafts for clinicians to check",
                "Nothing stops when AI is off"
              ],
              "visual": "scene:cpAgents",
              "still": true
            },
            {
              "title": "Switched on for each site",
              "text": "Start from a preset for your kind of service, then switch features on or off for each site.",
              "points": [
                "Presets for GP, dental, allied health and hospitals",
                "Consent and audit locked on",
                "Changes recorded"
              ],
              "visual": "scene:cpSwitches",
              "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "Rules CarePulse always keeps.",
            "items": [
              [
                "stethoscope",
                "Clinical decisions stay with clinicians.",
                "AI prepares drafts. Clinicians check and sign off."
              ],
              [
                "circle-alert",
                "Urgent messages go to people.",
                "Urgent words raise an alert for your team."
              ],
              [
                "lock",
                "Consent and audit are always on.",
                "These switches cannot be turned off for any site."
              ],
              [
                "list-checks",
                "Works without AI.",
                "A rule-based twin takes over when AI is off or fails."
              ]
            ]
          },
          "extra": {
            "title": "Built for health services.",
            "text": "One system, set up for each kind of service.",
            "items": [
              [
                "stethoscope",
                "GP and allied health",
                "Online booking, intake forms and recalls.",
                "Photo: GP clinic waiting room"
              ],
              [
                "heart-pulse",
                "Dental",
                "Treatment plan follow-up, recalls and reminders.",
                "Photo: dental front desk"
              ],
              [
                "building-2",
                "Hospitals",
                "Admissions, care coordination and follow-up.",
                "Photo: hospital reception"
              ]
            ]
          },
          "faq": [
            [
              "Does CarePulse give medical advice?",
              "No. CarePulse handles enquiries, bookings and follow-up. Clinical questions and urgent messages go to your team."
            ],
            [
              "Which services is it for?",
              "Hospitals, GP clinics, dental and allied health. Each site switches on only the features it needs."
            ],
            [
              "Is CarePulse related to Pulse?",
              "CarePulse is an AI CRM edition for health services. Pulse is Formee's separate tool for social media content."
            ],
            [
              "How can I try CarePulse?",
              "Request a demo and the Formee team will walk you through it for your service."
            ]
          ]
        }
      ]
    },
    {
      "slug": "edupulse",
      "name": "EduPulse CRM",
      "app": "https://education-dev.formee.com",
      "short": "EduPulse CRM",
      "parent": "ai-crm",
      "ind": "Education",
      "icon": "graduation-cap",
      "summary": "A student recruitment CRM for colleges, with an AI team you supervise.",
      "from": "From $49 a month",
      "rowScene": "epPipeline",
      "scene": "euRecord",
      "desc": "A student recruitment CRM for colleges. Every enquiry from lead forms, web forms and messages lands in one student record, AI agents reply and follow up within the limits you set, and fees, visas, offers and bulk sends wait for your team.",
      "highlights": [
        [
          "Every channel, one thread",
          "Lead forms, messaging apps, email and text in one thread per student.",
          "inbox"
        ],
        [
          "Describe the students you want",
          "Type who you are looking for and get a segment from consented data.",
          "search"
        ],
        [
          "Your team approves",
          "Fee answers, offers, bulk sends and ad spend wait for a person.",
          "shield-check"
        ]
      ],
      "page": {
        "order": [
          "journey",
          "features",
          "ai",
          "pricing",
          "faq"
        ],
        "journey": {
          "type": "lanes",
          "phone": "rail",
          "title": "Who does what, from enquiry to offer.",
          "you": 1,
          "text": "AI agents reply and follow up. Counsellors take fees, applications and offers.",
          "lanes": [
            [
              "AI agents",
              "Reply, follow up and prepare",
              "sparkles"
            ],
            [
              "Your counsellors",
              "Check, approve and decide",
              "users"
            ]
          ],
          "steps": [
            {
              "t": "Enquiry captured",
              "d": "From a lead form, web form or message, into one record.",
              "lane": 0
            },
            {
              "t": "First reply",
              "d": "Asks about course, intake and eligibility, and scores the lead.",
              "lane": 0
            },
            {
              "t": "Fee question held",
              "d": "The draft reply waits for a counsellor to edit and approve.",
              "lane": 1
            },
            {
              "t": "Follow-up",
              "d": "Reminders and a counselling call booked.",
              "lane": 0
            },
            {
              "t": "Application checked",
              "d": "Documents reviewed against a checklist.",
              "lane": 1
            },
            {
              "t": "Offer approved",
              "d": "Issued only after approval, then the deposit.",
              "lane": 1
            }
          ]
        },
        "features": [
          {
            "title": "One student record",
            "text": "Every enquiry, call and offer in one record.",
            "points": [
              "Stages from enquiry to hand-off",
              "Consent for each channel",
              "One timeline"
            ],
            "visual": "scene:euRecord",
            "still": true
          },
          {
            "title": "One inbox, every channel",
            "text": "WhatsApp, email, text and chat in one thread, with AI drafts.",
            "points": [
              "Fee and visa replies go to a person",
              "Student summaries",
              "WhatsApp window shown"
            ],
            "visual": "scene:euInbox",
            "still": true
          },
          {
            "title": "A send queue that checks first",
            "text": "Every message is checked before it goes.",
            "points": [
              "Consent on each channel",
              "Quiet hours",
              "Unsubscribe on bulk sends"
            ],
            "visual": "scene:euQueue",
            "still": true
          },
          {
            "title": "Audience studio",
            "text": "Describe the students you want, and EduPulse builds the list.",
            "points": [
              "Under-18s left out",
              "Campaigns start paused",
              "Ad spend approved by a person"
            ],
            "visual": "scene:euAudience",
            "still": true
          },
          {
            "title": "An AI team you supervise",
            "text": "Agents qualify, follow up and draft, in the mode you choose.",
            "points": [
              "Off, Approval-only or Automatic",
              "Starts in Approval-only",
              "Every action logged"
            ],
            "visual": "scene:euAgents",
            "still": true
          },
          {
            "title": "Applications to offers",
            "text": "Applications, documents and offers in the same record.",
            "points": [
              "Document checklist",
              "Offers only after approval",
              "Agent commissions tracked"
            ],
            "visual": "scene:euOffer",
            "still": true
          }
        ],
        "faq": [
          [
            "Does the AI talk to students on its own?",
            "Only as far as you allow. Each agent starts in Approval-only mode, and replies about fees, visas and offers, bulk sends and ad spend always come to your team."
          ],
          [
            "Which channels does EduPulse cover?",
            "Lead forms from social and search ads, your web forms and event QR codes, plus conversations on WhatsApp, email, text and web chat."
          ],
          [
            "Does it replace our student management system?",
            "No. EduPulse covers recruitment, from the first enquiry to an approved offer and deposit. Enrolment, timetables, attendance and fees stay in your student management system."
          ],
          [
            "Is it set up for international students in Australia?",
            "It is designed to support Australian providers recruiting international students, with consent records, quiet hours and offers that need approval. Offer wording, deposits and reporting are set up with you, checked by your team before go-live, and stay your responsibility."
          ],
          [
            "Can we work with education agents?",
            "Yes. Students referred by an agent are linked to that agent, and commissions are tracked from referral to payment."
          ],
          [
            "Is EduPulse the same as Pulse?",
            "No. EduPulse is a different product from Pulse, our social content tool. EduPulse is an AI CRM edition for student recruitment."
          ]
        ],
        "plans": {
            "toggle": true,
            "source": "12/10 (user decision): 12/07 CEO email CRM launch prices for the seven CRM editions it names (BuildPulse, CarePulse, EduPulse CRM, EstatePulse, HospitalityPulse, RetailPulse, KinderPulse CRM): Starter US$49, Growth US$99, Scale US$199 a month, Enterprise Talk to Our Team, annual 20% off (US$39 / 79 / 159 a month), 14-day trial like the other software tools. Folder prices are in archived.",
            "sub": "Launch prices, the same for every edition on these plans.",
            "foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter.",
            "items": [
              {
                "name": "Starter",
                "lead": "To get started.",
                "m": 49,
                "a": 39,
                "buy": "starter"
              },
              {
                "name": "Growth",
                "lead": "For growing teams.",
                "m": 99,
                "a": 79,
                "buy": "growth",
                "rec": true
              },
              {
                "name": "Scale",
                "lead": "For larger operations.",
                "m": 199,
                "a": 159,
                "buy": "scale"
              },
              {
                "name": "Enterprise",
                "lead": "For larger institutions.",
                "price": "Custom",
                "cta": "contact",
                "note": "Planned with the Formee team."
              }
            ],
            "buy": {
              "trialDays": 14,
              "source": "12/07 CEO email CRM launch prices; yearly = annual price x 12",
              "items": [
                {
                  "key": "starter",
                  "name": "Starter",
                  "month": 49,
                  "year": 468
                },
                {
                  "key": "growth",
                  "name": "Growth",
                  "month": 99,
                  "year": 948
                },
                {
                  "key": "scale",
                  "name": "Scale",
                  "month": 199,
                  "year": 1908
                }
              ]
            }
          },
        "ai": {
          "type": "feed",
          "title": "A morning in admissions.",
          "text": "What the AI team did before 11 am, and what it left for people.",
          "items": [
            [
              "8:02 am",
              "Six new enquiries answered",
              "The Qualifier asked about course, intake and English test, and scored each lead.",
              "Sent within your rules",
              "message-circle"
            ],
            [
              "8:15 am",
              "A question about fees held",
              "Copilot drafted a reply for Priya to edit. Nothing went to the student.",
              "Waiting for a counsellor",
              "shield-alert"
            ],
            [
              "9:30 am",
              "Two counselling calls booked",
              "Nurture followed up with students who had agreed to hear from you.",
              "Approved by Priya",
              "calendar-check"
            ],
            [
              "10:05 am",
              "A segment from a brief",
              "Lead finder read a plain-English brief and saved a paused campaign.",
              "Paused",
              "search"
            ],
            [
              "10:40 am",
              "A student summary",
              "What we know, what is still missing and a suggested next step, ready before the call.",
              "For the counsellor",
              "sparkles"
            ]
          ]
        },
      },
      "archived": [
        {
          "date": "2026-12-10",
          "reason": "User: too much small text. Feature copy shortened and the rules section removed (two of its three rules are already feature points).",
          "features (before)": [{"title": "One student record", "text": "From the first enquiry to the offer, everything about a student sits in one record your whole team can see.", "points": ["Stages from New to Handed off", "Consent recorded for each channel", "Notes, tasks and a full timeline"]}, {"title": "One inbox, every channel", "text": "WhatsApp, email, text and web chat in one thread per student, with AI drafts your counsellors can edit.", "points": ["Replies about fees and visas held for a person", "Copilot drafts and student summaries", "WhatsApp window shown before you send"]}, {"title": "A send queue that checks first", "text": "Every message is checked before it goes, whether a person or an agent wrote it.", "points": ["Consent checked on each channel", "Quiet hours respected", "Unsubscribe link on every bulk send"]}, {"title": "Audience studio", "text": "Describe the students you want in plain English, and EduPulse builds the segment from consented data.", "points": ["Under-18s and opted-out contacts left out", "Campaigns created paused", "Ad spend always approved by a person"]}, {"title": "An AI team you supervise", "text": "Agents that qualify, follow up and draft replies, each one switched on by you and set to its own mode.", "points": ["Off, Approval-only or Automatic", "Approval-only when first switched on", "Every agent action logged"]}, {"title": "Applications to offers", "text": "Applications, documents and offers in the same record, with the education agent who referred the student.", "points": ["A document checklist for each application", "Offers issued only after approval", "Agent commissions tracked"]}],
          "principles": {"type": "rules", "title": "Rules EduPulse always keeps.", "items": [["shield-check", "Fees, visas and offers go to a person.", "Replies on these topics are held for a counsellor, whatever mode an agent is in."], ["users", "Under-18s are never targeted.", "Segments and campaigns leave out under-18s and anyone who opted out."], ["ban", "No scraping.", "Leads come from your own forms, ads and messages, never from collected profiles."]]}
        },
        {"date": "2026-12-10", "reason": "12/10 user: rules and roles were two same-looking 3-column sections in a row. Roles dropped: the lanes journey and the One student record feature already show the three teams. Restore by copying back.", "extra": {"type": "roles", "title": "One record, three teams.", "text": "Each team sees the same student, with the parts of the work that are theirs.", "items": [["users", "Counsellors", "Their students, held replies to approve, and a summary before every call."], ["file-check", "Admissions", "Applications, document checklists and offers waiting for approval."], ["megaphone", "Marketing", "Segments from a brief, paused campaigns and ad spend sent for approval."]]}, "order": ["journey", "features", "ai", "principles", "extra", "pricing", "faq"]},
        {"date": "2026-12-10", "reason": "AI CRM editions on the 12/07 CEO email launch prices (user 12/10: seven editions to US$49 / 99 / 199 so they can be bought in the cart; tell the CEO they were put in this way). Restore by copying back.", "from": "From A$0.75 per active student a month", "page.plans": {"source": "Education_CRM_Price_Benchmark_2026 s.8 (12/06, indicative, for planning): Core A$0.75 to 1.00 per active student a month (site minimum about A$149, unlimited staff), Growth + AI + A$0.40 to 0.60 per student (about A$1.15 to 1.60 in total), Australian regulatory pack + A$0.25 per student or A$99 per site, Agency edition A$15 to 25 per counsellor a month (RM39 to 59), Enterprise published per-student rate with volume discount, no setup fee, annual 10 to 15% off. Malaysia RM2.00 to 2.75 per student (minimum about RM399, SST extra) and Growth + AI + RM1.00 to 1.50 not shown (other market, rule 5). Code plan names Starter / Growth / Enterprise have no amounts. 12/09: folder price used. 12/09 refine: folder price kept (rule 5, product not in Figma, folder has a price); 12/07 CEO email CRM $49 / $99 / $199 not used. Agency edition card and the regulatory pack line removed from the page (agent portal screens not built; pack named after CRICOS / PRISMS work whose layout the folder marks as placeholder), kept here.", "sub": "Priced per active student, with unlimited staff.", "foot": "Prices in Australian dollars per active student per month, before tax. No setup fee. Annual billing is 10 to 15% off. Indicative launch prices from the product documents, reviewed after the first quarter.", "items": [{"name": "Core", "lead": "For one college.", "price": "A$0.75 to 1.00", "unit": "/active student a month", "note": "Site minimum about A$149. Unlimited staff.", "cta": "demo"}, {"name": "Growth + AI", "lead": "Adds the AI agents.", "price": "+A$0.40 to 0.60", "unit": "/active student a month", "note": "About A$1.15 to 1.60 per student in total.", "cta": "demo"}, {"name": "Enterprise", "lead": "For larger institutions.", "price": "Custom", "cta": "contact", "checks": ["Published per-student rate", "Volume discount"]}]}},
        {
          "date": "2026-12-09",
          "reason": "AI CRM hub refine: card price line added from this page's plans; highlight named a messaging app",
          "highlights[0][1] (card)": "Lead forms, WhatsApp, email and text in one thread per student."
        },
        {
          "date": "2026-12-09",
          "reason": "12/09 rules: lanes kept (AI agents vs counsellors is the product core; lanes 2 = solopilot, edupulse) with 6 steps (fee question held, follow-up and application check added). The 4 v1 ep- stills (top-bunched) replaced by 6 drawn stills centred in the stage (eu- prefix, eu-f flex): student record with stage track + consent by channel + timeline, inbox list + thread with fee reply held for a counsellor, send queue (consent, quiet hours, WhatsApp window, refused text) + per-student checks, audience brief + how it was read + 214 - 9 - 17 = 188 + paused campaign with ad spend approval, agent board with Off / Approval-only / Automatic + always-a-person list, application checklist + conditional offer for approval + education agent commission. Features 4 to 6 (send queue and applications added; Messenger / Instagram names removed). AI feed added (Qualifier, Copilot, Nurture, Lead finder; new agents not shown). Rules 4 to 3 (offers rule is feature 6, consent rule is feature 3; no-scraping rule added from the documents). Extra roles added. FAQ 4 to 6 (Australia 'designed to support', education agents; Pulse answer says different product). Plans: Agency edition card removed (4 cards wrapped the price; agent portal screens not built) and 'Australian compliance pack' line removed (banned word; CRICOS / PRISMS layout placeholder), both kept in plans.source. docs/img/2-12 not used (SCEI demo tenant name, fake KPIs 'Under 1 s' and 'AI override rate 100%', 'Not built yet' labels, internal field IDs, WhatsApp and Meta source names). Scene epPipeline to euRecord (rowScene epPipeline kept for the card).",
          "scene": "epPipeline",
          "desc": "EduPulse brings every enquiry from social ads, WhatsApp, email and web forms into one student record, lets AI agents reply and follow up, and keeps fees, offers and bulk sends for your team to approve.",
          "order": [
            "journey",
            "features",
            "principles",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "lanes",
            "title": "Who does what, from enquiry to offer.",
            "you": 1,
            "text": "AI agents prepare the work. Counsellors make the calls that matter.",
            "lanes": [
              [
                "AI agents",
                "Prepare and follow up",
                "sparkles"
              ],
              [
                "Your counsellors",
                "Approve and decide",
                "users"
              ]
            ],
            "steps": [
              {
                "t": "Enquiry captured",
                "d": "From lead forms, web forms and messages.",
                "lane": 0
              },
              {
                "t": "First reply",
                "d": "Asks about course, timing and eligibility.",
                "lane": 0
              },
              {
                "t": "Handed over",
                "d": "A counsellor takes the conversation.",
                "lane": 1
              },
              {
                "t": "Application",
                "d": "Documents checked against a checklist.",
                "lane": 0
              },
              {
                "t": "Offer approved",
                "d": "Issued only after approval.",
                "lane": 1
              }
            ]
          },
          "features": [
            {
              "title": "One student record",
              "text": "From the first enquiry to enrolment, everything about a student sits in one place.",
              "points": [
                "Pipeline from New to Handed off",
                "Consent recorded for each channel",
                "Notes, tasks and timeline"
              ],
              "visual": "scene:epPipeline",
              "still": true
            },
            {
              "title": "A unified inbox",
              "text": "WhatsApp, email, text, Messenger, Instagram and web chat in one thread per student.",
              "points": [
                "AI drafts shown in the thread",
                "Sensitive topics held for a person",
                "WhatsApp window shown before you send"
              ],
              "visual": "scene:epHeld",
              "still": true
            },
            {
              "title": "Audience studio",
              "text": "Describe the students you want, and EduPulse builds the segment from consented data.",
              "points": [
                "Under-18s and opted-out contacts left out",
                "Campaigns created paused",
                "Ad spend always approved"
              ],
              "visual": "scene:epAudience",
              "still": true
            },
            {
              "title": "An AI team you supervise",
              "text": "Agents that qualify, follow up and draft replies, each switched on by you.",
              "points": [
                "Off, Approval-only or Automatic",
                "Approval-only when first switched on",
                "Every action logged"
              ],
              "visual": "scene:epAgents",
              "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "Rules EduPulse always keeps.",
            "items": [
              [
                "shield-check",
                "Fees, visas and offers wait for a person.",
                "Replies on sensitive topics are held for a counsellor."
              ],
              [
                "users",
                "Under-18s are left out.",
                "Segments and campaigns never include under-18s."
              ],
              [
                "file-check",
                "Offers only after approval.",
                "An offer cannot be issued until it is approved."
              ],
              [
                "mail",
                "Consent first.",
                "Messages go only to students who agreed, on each channel."
              ]
            ]
          },
          "faq": [
            [
              "Does the AI talk to students on its own?",
              "Only as far as you allow. Each agent starts by preparing work for a person to approve, and fees, visas, offers and bulk sends always come to your team."
            ],
            [
              "Which channels does EduPulse cover?",
              "Lead forms from social and search ads, plus conversations on WhatsApp, email, text, Messenger, Instagram and web chat."
            ],
            [
              "Does it replace our student management system?",
              "No. EduPulse handles recruitment up to enrolment and is designed to connect to your student management system."
            ],
            [
              "Is EduPulse related to Pulse?",
              "EduPulse is an AI CRM edition for student recruitment. Pulse is Formee's separate tool for social media content."
            ]
          ],
          "plans": {
            "source": "Education_CRM_Price_Benchmark_2026 s.8 (indicative): Core A$0.75 to 1.00 per active student a month (site minimum about A$149, unlimited staff), Growth + AI + A$0.40 to 0.60, Australian compliance pack + A$0.25 per student or A$99 per site, Agency edition A$15 to 25 per counsellor, Enterprise published per-student rate, annual 10 to 15% off. 12/09: folder price used.",
            "sub": "Priced per active student, with unlimited staff.",
            "foot": "Prices in Australian dollars per month, before tax. Australian compliance pack: +A$0.25 per student or A$99 per site. Annual billing is 10 to 15% off. Indicative launch prices from the product documents, reviewed after the first quarter.",
            "items": [
              {
                "name": "Core",
                "lead": "For one college.",
                "price": "A$0.75 to 1.00",
                "unit": "/active student a month",
                "note": "Site minimum about A$149. Unlimited staff.",
                "cta": "demo"
              },
              {
                "name": "Growth + AI",
                "lead": "Adds the AI agents.",
                "price": "+A$0.40 to 0.60",
                "unit": "/active student a month",
                "note": "About A$1.15 to 1.60 per student in total.",
                "cta": "demo"
              },
              {
                "name": "Agency edition",
                "lead": "For education agents.",
                "price": "A$15 to 25",
                "unit": "/counsellor a month",
                "cta": "demo"
              },
              {
                "name": "Enterprise",
                "lead": "For larger institutions.",
                "price": "Custom",
                "cta": "contact",
                "checks": [
                  "Published per-student rate",
                  "Volume discount"
                ]
              }
            ]
          }
        }
      ]
    },
    {
      "slug": "kinderpulse",
      "name": "KinderPulse CRM",
      "app": "https://childcare-dev.formee.com/ui/",
      "short": "KinderPulse CRM",
      "parent": "ai-crm",
      "ind": "Childcare",
      "icon": "baby",
      "summary": "Enquiries, enrolments, billing and safety for childcare centres in one place.",
      "from": "From $49 a month",
      "rowScene": "kpRow",
      "scene": "kdEnquiry",
      "desc": "An operations platform for Australian childcare centres, from the first enquiry to enrolment, attendance, subsidy billing and family updates. Every feature has its own switch, and anything sent to families waits for a person to approve it.",
      "highlights": [
        [
          "From enquiry to enrolment",
          "Answer enquiries, book tours, order the waitlist and send enrolment forms.",
          "list-checks"
        ],
        [
          "Ratios and safety",
          "Sign-out checks against the authorised list, rooms against your ratio settings and sleep checks.",
          "shield-check"
        ],
        [
          "Families approved first",
          "Messages and offers to families wait in an approval queue.",
          "users"
        ]
      ],
      "page": {
        "order": ["statement", "places", "journey", "features", "ai", "principles", "pricing", "faq"],
        "places": {
          "title": "Built for the room, the playground and drop-off.",
          "text": "Where children learn and play, and where families arrive.",
          "items": [
            {
              "chip": "In the room",
              "brief": "A bright early learning room with low shelves and craft tables, an educator sitting with children, children seen from behind",
              "src": "assets/crm/kinderpulse-1.jpg"
            },
            {
              "chip": "Outdoor play",
              "brief": "A childcare centre playground with a sandpit and garden beds, children playing in hats, faces not shown",
              "src": "assets/crm/kinderpulse-2.jpg"
            },
            {
              "chip": "Drop-off",
              "brief": "A parent at the centre entrance handing a small backpack to an educator in the morning, child seen from behind",
              "src": "assets/crm/kinderpulse-3.jpg"
            }
          ]
        },
        "statement": {
          "title": "Set up for your kind of service.",
          "text": "Questions, rooms and fees follow the service you run.",
          "items": [
            [
              "baby",
              "Long day care"
            ],
            [
              "school",
              "Kindergarten and preschool"
            ],
            [
              "calendar-check",
              "Outside school hours care"
            ]
          ]
        },
        "journey": {
          "type": "record",
          "phone": ["Ava, 2 years, for Mon, Wed and Thu", "Tue 10:00, summary sent after", "1 of 6, likely start in March", "Forms pre-filled, immunisation uploaded", "Toddlers, 2 authorised collectors"],
          "title": "One child's record, from the first enquiry to the first day.",
          "text": "Each step adds to the same record, so nobody asks a family the same question twice.",
          "base": "Ava · Toddler room",
          "sub": "Example record",
          "steps": [
            {
              "t": "Enquiry",
              "who": "AI assistant",
              "d": "A parent asks on the website. The assistant says it is an AI and starts the record.",
              "fields": [
                [
                  "Child",
                  "Ava, 2 years"
                ],
                [
                  "Days",
                  "Mon, Wed, Thu"
                ],
                [
                  "Fee estimate",
                  "Sent"
                ]
              ]
            },
            {
              "t": "Tour",
              "who": "Family and director",
              "d": "The family picks a tour time. The director's voice note is tidied into the record.",
              "fields": [
                [
                  "Tour",
                  "Tue 10:00"
                ],
                [
                  "Notes",
                  "From a voice note"
                ],
                [
                  "Summary",
                  "Sent after the tour"
                ]
              ]
            },
            {
              "t": "Waitlist",
              "who": "Director",
              "d": "Your priority rules place Ava, with the reason shown. The director approves the offer.",
              "fields": [
                [
                  "Position",
                  "1 of 6"
                ],
                [
                  "Reason",
                  "Sibling enrolled"
                ],
                [
                  "Likely start",
                  "March"
                ]
              ]
            },
            {
              "t": "Enrolment",
              "who": "Family and office",
              "d": "Forms arrive filled in from the enquiry. Missing and expiring documents are flagged.",
              "fields": [
                [
                  "Forms",
                  "Pre-filled"
                ],
                [
                  "Immunisation",
                  "Uploaded"
                ],
                [
                  "Photos",
                  "Family sharing only"
                ]
              ]
            },
            {
              "t": "First day",
              "who": "Educators",
              "d": "Sign-in, authorised collectors and allergies are ready in the room before Ava arrives.",
              "fields": [
                [
                  "Room",
                  "Toddlers"
                ],
                [
                  "Collectors",
                  "2 authorised"
                ],
                [
                  "Allergies",
                  "None recorded"
                ]
              ]
            }
          ]
        },
        "features": [
          {
            "title": "Enquiries and tours",
            "text": "One assistant answers enquiries on your website, says it is an AI, and hands families to your team when they ask.",
            "points": [
              "Gap fee estimate after the subsidy",
              "Tours booked by the family",
              "A follow-up list for the director"
            ],
            "visual": "scene:kdEnquiry",
            "still": true
          },
          {
            "title": "A waitlist you can explain",
            "text": "Order the waitlist with your own priority rules, with a reason and a likely start date for every child.",
            "points": [
              "Priority rules you set",
              "Offers only after the director approves",
              "Missing documents flagged"
            ],
            "visual": "scene:kdWaitlist",
            "still": true
          },
          {
            "title": "Ratios and sleep checks",
            "text": "Room numbers update as children and educators sign in, with an early warning before a room goes over your ratio settings.",
            "points": [
              "Live headcount for each room",
              "Early warning ahead of time",
              "Sleep-check reminders"
            ],
            "visual": "scene:kdRooms",
            "still": true
          },
          {
            "title": "Safe sign-out",
            "text": "Every collector is checked against the child's authorised list. Anyone else is refused, and the director is alerted.",
            "points": [
              "Authorised collectors for each child",
              "Director alerted on a refusal",
              "Medication needs a second witness"
            ],
            "visual": "scene:kdSignout",
            "still": true
          },
          {
            "title": "Statements families understand",
            "text": "Statements explain each family's gap fee in plain English, and session reports are checked before lodging.",
            "points": [
              "Gap fee after the subsidy",
              "Absence days counted",
              "Payment plans for families who need them"
            ],
            "visual": "scene:kdStatement",
            "still": true
          },
          {
            "title": "Updates and photo consent",
            "text": "Daily updates are drafted from what educators recorded, and photos are checked against each child's consent before they are shared.",
            "points": [
              "Updates wait for staff approval",
              "Educators tag every child in a photo",
              "Faces blurred when consent is missing"
            ],
            "visual": "scene:kdFamily",
            "still": true
          }
        ],
        "ai": {
          "type": "ask",
          "title": "Ask KinderPulse.",
          "text": "The director's assistant reads and drafts. It does not send, offer or change anything on its own.",
          "label": "Ask KinderPulse",
          "who": "Director · reads and drafts only",
          "q": "Which rooms have space on Fridays from March?",
          "a": "Toddlers has 2 places on Fridays from March, and Kindy has 1. Three families on the waitlist asked for Fridays. I can draft offers for you to approve.",
          "sources": [
            "Occupancy forecast",
            "Toddler room waitlist",
            "Kindy waitlist"
          ],
          "side": [
            [
              "mic",
              "Learning records from a voice note",
              "Educators speak, KinderPulse drafts the observation, and the educator approves it."
            ],
            [
              "calendar-clock",
              "Roster suggestions",
              "Built from expected attendance, ratio settings and qualifications, for the director to approve."
            ],
            [
              "toggle-right",
              "Works with AI off",
              "Each AI feature has a rule-based fallback, so the centre keeps running when AI is switched off."
            ]
          ]
        },
        "principles": {
          "type": "rules",
          "title": "Rules KinderPulse always keeps.",
          "items": [
            [
              "shield-alert",
              "Child safety goes to a person first.",
              "Messages that raise a safety concern reach a person before any AI reply."
            ],
            [
              "users",
              "Families hear from people.",
              "Messages, offers and records for families wait for staff approval."
            ],
            [
              "camera-off",
              "AI never identifies children.",
              "Photos are only checked for where faces are, so they can be blurred."
            ]
          ]
        },
        "faq": [
          [
            "Does KinderPulse recognise children's faces?",
            "No. It only finds where faces are in a photo so it can blur them when a tagged child does not have consent. Educators tag every child in the photo."
          ],
          [
            "Does anything go to families without a person checking?",
            "Messages, offers, updates and records for families wait in an approval queue for your staff."
          ],
          [
            "Can we switch features off?",
            "Yes. Every feature has its own switch, for the whole organisation or one centre."
          ],
          [
            "Which services is it for?",
            "Long day care, kindergarten and preschool, outside school hours care and family day care, built first for Australian services."
          ],
          [
            "Are ratio and subsidy settings ready for our state?",
            "They are designed to support Australian services and are set up with you for your state. Your team checks them before go-live and stays responsible for them."
          ],
          [
            "Is KinderPulse the same as Pulse?",
            "No. KinderPulse is a different product from Pulse, our social content tool. KinderPulse is an AI CRM edition for childcare centres."
          ]
        ],
        "plans": {
            "toggle": true,
            "source": "12/10 (user decision): 12/07 CEO email CRM launch prices for the seven CRM editions it names (BuildPulse, CarePulse, EduPulse CRM, EstatePulse, HospitalityPulse, RetailPulse, KinderPulse CRM): Starter US$49, Growth US$99, Scale US$199 a month, Enterprise Talk to Our Team, annual 20% off (US$39 / 79 / 159 a month), 14-day trial like the other software tools. Folder prices are in archived.",
            "sub": "Launch prices, the same for every edition on these plans.",
            "foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter.",
            "items": [
              {
                "name": "Starter",
                "lead": "To get started.",
                "m": 49,
                "a": 39,
                "buy": "starter"
              },
              {
                "name": "Growth",
                "lead": "For growing teams.",
                "m": 99,
                "a": 79,
                "buy": "growth",
                "rec": true
              },
              {
                "name": "Scale",
                "lead": "For larger operations.",
                "m": 199,
                "a": 159,
                "buy": "scale"
              },
              {
                "name": "Enterprise",
                "lead": "For groups of centres.",
                "price": "Custom",
                "cta": "contact",
                "note": "Planned with the Formee team."
              }
            ],
            "buy": {
              "trialDays": 14,
              "source": "12/07 CEO email CRM launch prices; yearly = annual price x 12",
              "items": [
                {
                  "key": "starter",
                  "name": "Starter",
                  "month": 49,
                  "year": 468
                },
                {
                  "key": "growth",
                  "name": "Growth",
                  "month": 99,
                  "year": 948
                },
                {
                  "key": "scale",
                  "name": "Scale",
                  "month": 199,
                  "year": 1908
                }
              ]
            }
          },
      },
      "archived": [
          {"date": "2026-12-10", "reason": "Added a places photo section (photo placeholders) after the opening section (user 12/10, second round)", "page.order": ["statement", "journey", "features", "ai", "principles", "pricing", "faq"]},
        {"date": "2026-12-10", "reason": "12/10 user: rules and roles were two same-looking 3-column sections in a row. Roles moved to the top as statement pills (type, name); descriptions dropped (features cover them). Restore by copying back.", "extra": {"type": "roles", "title": "Set up for your kind of service.", "text": "Questions, rooms and fees follow the service you run.", "items": [["baby", "Long day care", "Rooms by age, ratios through the day, and fees after the subsidy."], ["school", "Kindergarten and preschool", "Terms, sessions and state kindergarten funding rules, set up with you."], ["calendar-check", "Outside school hours care", "Before and after school sessions, and holiday program bookings."]]}, "order": ["journey", "features", "ai", "principles", "extra", "pricing", "faq"]},
        {"date": "2026-12-10", "reason": "AI CRM editions on the 12/07 CEO email launch prices (user 12/10: seven editions to US$49 / 99 / 199 so they can be bought in the cart; tell the CEO they were put in this way). Restore by copying back.", "from": "From A$2.00 per child a month", "page.plans": {"source": "Childcare_Software_Price_Benchmark_2026 s.8 (12/06, indicative): Core A$2.00 to 2.50 per child a month (centre minimum about A$79, cap about A$299), Growth + AI + A$1.00 to 1.50 per child (about A$3.00 to 4.00 in total), Group / Enterprise published per-child rate with volume discount, annual 10 to 15% off. Malaysia RM5 to 7 per child (minimum about RM199) not shown (other market, rule 5). Older 11/27 KinderPulse documents: A$149 / 299 / 499 per centre a month (illustrative), not used. 12/09: folder price used. 12/09 refine: folder price kept (rule 5, product not in Figma, folder has a price); 12/07 CEO email CRM $49 / $99 / $199 not used. Group stays contact (quoted per group).", "sub": "Priced per child, with a minimum and a cap for each centre.", "foot": "Prices in Australian dollars per child per month, before tax. Annual billing is 10 to 15% off. Indicative launch prices from the product documents, reviewed after the first quarter.", "items": [{"name": "Core", "lead": "For one centre.", "price": "A$2.00 to 2.50", "unit": "/child a month", "note": "Centre minimum about A$79, capped at about A$299.", "cta": "demo"}, {"name": "Growth + AI", "lead": "Adds the AI agents.", "price": "+A$1.00 to 1.50", "unit": "/child a month", "note": "About A$3.00 to 4.00 per child in total.", "cta": "demo"}, {"name": "Group", "lead": "For groups of centres.", "price": "Custom", "cta": "contact", "checks": ["Published per-child rate", "Volume discount"]}]}},
        {
          "date": "2026-12-09",
          "reason": "AI CRM hub refine: card price line added from this page's plans; highlight said live room ratios, the refined page shows rooms against your ratio settings",
          "highlights[1][1] (card)": "Sign-out checks against the authorised list, live room ratios and sleep checks."
        },
        {
          "date": "2026-12-09",
          "reason": "12/09 rules: journey stages to record (one child's record filled from enquiry to first day; stages was over-used, record now 2: retailpulse, kinderpulse). The 4 v1 kp- stills (top-bunched) replaced by 6 drawn stills centred in the stage (kd- prefix, kd-f flex): enquiry chat with AI label + fee estimate + tour times, priority rules + waitlist + offer for approval, rooms against ratio settings + sleep checks, sign-out refusal + director alert + medication witness, plain-English statement + pre-lodging checks, daily update draft + photo consent check. Ratio numbers (1:4, 1:11) removed from graphics (state values unverified; shown as 'your ratio settings'). AI day timeline (mostly non-AI items) to ask (director assistant, reads and drafts only). Rules 4 to 3 (orphan in 3-column grid; collector and medication rules are feature 4, sleep-check rule is feature 3); child-safety-first and no-identification rules added. Extra roles added (service types). FAQ 4 to 6 (faces, state settings; Pulse answer says different product). docs/img/2-17 not used (CarePulse name, fake KPIs, children's faces, Compliance menu, WhatsApp icon, AI reply adding a collector). Scene kpRow to kdEnquiry (rowScene kpRow kept for the card).",
          "scene": "kpRow",
          "order": [
            "journey",
            "features",
            "ai",
            "principles",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "stages",
            "title": "From the first enquiry to the first day.",
            "text": "Every family, child and fee in one place, built first for Australian services.",
            "steps": [
              {
                "t": "Enquiry",
                "d": "Families ask on your website and messaging channels.",
                "out": "Reply",
                "outSub": "Says it is an AI"
              },
              {
                "t": "Tour",
                "d": "Families book a tour that suits them.",
                "out": "Booked",
                "outSub": "Self-booked"
              },
              {
                "t": "Waitlist",
                "d": "Your own priority rules order the waitlist.",
                "out": "Ranked",
                "outSub": "With reasons"
              },
              {
                "t": "Offer and enrol",
                "d": "A place is offered after the director approves.",
                "out": "Approved",
                "outSub": "By the director"
              },
              {
                "t": "Attend and bill",
                "d": "Sign-in, ratios and subsidy billing from day one.",
                "out": "Statement",
                "outSub": "In plain English"
              }
            ]
          },
          "features": [
            {
              "title": "A waitlist you can explain",
              "text": "Order the waitlist with your own priority rules, with a reason for every position.",
              "points": [
                "Priority rules you set",
                "Offers only after director approval",
                "Missing documents flagged"
              ],
              "visual": "scene:kpWaitlist",
              "still": true
            },
            {
              "title": "Ratios, room by room",
              "text": "Ratios update as children and educators arrive, with an early warning before a breach.",
              "points": [
                "Live headcount for each room",
                "Early warning before a ratio breach",
                "Sleep-check reminders"
              ],
              "visual": "scene:kpRatios",
              "still": true
            },
            {
              "title": "Safe sign-out",
              "text": "Every collector is checked against the authorised list. Anyone else is refused, and the director is alerted.",
              "points": [
                "Authorised collector list for each child",
                "Director alerted on a refusal",
                "Medication needs a second witness"
              ],
              "visual": "scene:kpSignin",
              "still": true
            },
            {
              "title": "Statements families understand",
              "text": "Statements explain each family's gap fee in plain English, and session reports are checked before lodging.",
              "points": [
                "Gap fee after the subsidy",
                "Absence days tracked",
                "Payment plans for families who need them"
              ],
              "visual": "scene:kpStatement",
              "still": true
            }
          ],
          "ai": {
            "type": "day",
            "title": "A day in the centre.",
            "text": "Who does what, from the first drop-off to the last pick-up.",
            "start": 7,
            "end": 18,
            "tracks": [
              {
                "name": "Families",
                "sub": "Drop-off and pick-up",
                "icon": "users",
                "items": [
                  [
                    7,
                    9,
                    "Drop-off",
                    "Sign-in checked",
                    "kids"
                  ],
                  [
                    15,
                    18,
                    "Pick-up",
                    "Collectors checked",
                    "kids"
                  ]
                ]
              },
              {
                "name": "Rooms",
                "sub": "Ratios and sleep checks",
                "icon": "shield-check",
                "items": [
                  [
                    9,
                    12,
                    "Ratios live",
                    "",
                    "bot"
                  ],
                  [
                    12,
                    14.5,
                    "Sleep checks",
                    "Reminders",
                    "bot"
                  ],
                  [
                    15.2,
                    16.8,
                    "Ratio warning",
                    "",
                    "report"
                  ]
                ]
              },
              {
                "name": "Office",
                "sub": "Enquiries and billing",
                "icon": "mail",
                "items": [
                  [
                    9.5,
                    11,
                    "Tour booked",
                    "",
                    "bot"
                  ],
                  [
                    12.6,
                    14.6,
                    "Offer approved",
                    "",
                    "report"
                  ],
                  [
                    16.5,
                    17.8,
                    "Statements",
                    "",
                    "bot"
                  ]
                ]
              }
            ],
            "notes": [
              [
                "users",
                "Families first",
                "Anything for families waits for staff approval."
              ],
              [
                "shield-check",
                "Safety rules",
                "Collectors, ratios and sleep checks run all day."
              ],
              [
                "toggle-right",
                "Your switches",
                "Every feature can be switched on or off for each centre."
              ]
            ]
          },
          "principles": {
            "type": "rules",
            "title": "Rules KinderPulse always keeps.",
            "items": [
              [
                "id-card",
                "Only authorised collectors.",
                "Anyone not on the list is refused, and the director is alerted."
              ],
              [
                "users",
                "Families hear from people.",
                "Messages, offers and records for families wait for staff approval."
              ],
              [
                "shield-check",
                "Sleep checks only get stricter.",
                "AI can shorten sleep-check intervals, never lengthen them."
              ],
              [
                "heart-pulse",
                "Medication is double-checked.",
                "Dose and timing are matched, and a second person witnesses it."
              ]
            ]
          },
          "faq": [
            [
              "Does anything go to families without a person checking?",
              "No. Messages, offers and records for families wait in an approval queue for your staff."
            ],
            [
              "Can we switch features off?",
              "Yes. Every feature has its own switch, for the whole organisation or one centre."
            ],
            [
              "Which services is it for?",
              "Long day care, kindergartens and preschools, built first for Australian services."
            ],
            [
              "Is KinderPulse related to Pulse?",
              "KinderPulse is an AI CRM edition for childcare. Pulse is Formee's separate tool for social media content."
            ]
          ],
          "plansSource": "Childcare_Software_Price_Benchmark_2026 s.8 (12/06, indicative): Core A$2.00 to 2.50 per child a month (centre minimum about A$79, cap about A$299), Growth + AI + A$1.00 to 1.50 per child, Group published per-child rate, annual 10 to 15% off. 12/09: folder price used."
        }
      ]
    },
    {
      "slug": "estatepulse",
      "name": "EstatePulse",
      "app": "https://realestate-dev.formee.com",
      "short": "EstatePulse",
      "parent": "ai-crm",
      "ind": "Real estate",
      "icon": "house",
      "summary": "A CRM for Australian real estate agencies, with checks on every message.",
      "from": "From $49 a month",
      "rowScene": "esRow",
      "scene": "etEnquiry",
      "desc": "EstatePulse brings an agency's daily work into one place: enquiries, listings, inspections, offers, rentals and trust accounts. Five AI agents draft and book within the limits you set, switch to rule-based automation when they should, and every message is checked before it goes out.",
      "highlights": [
        [
          "Answer enquiries fast",
          "Enquiries get a reply and an inspection time, and harder questions go to an agent.",
          "message-circle"
        ],
        [
          "Checks before anything is sent",
          "Every email, SMS, post and ad is checked for consent, opt-outs and price wording first.",
          "shield-check"
        ],
        [
          "Set up for how you work",
          "Switch modules on for sales, rentals, commercial or projects, office by office.",
          "toggle-right"
        ]
      ],
      "page": {
        "order": ["statement", "places", "journey", "features", "ai", "principles", "pricing", "faq"],
        "places": {
          "title": "Built for open homes, offices and rentals.",
          "text": "Sales, property management and the office, in one place.",
          "items": [
            {
              "chip": "Open home",
              "brief": "A Saturday open home in a bright living room, an agent talking with a couple, a few visitors looking around",
              "src": "assets/crm/estatepulse-1.jpg"
            },
            {
              "chip": "For sale",
              "brief": "The front of a modern suburban family home in afternoon light, neat garden, no sign text visible",
              "src": "assets/crm/estatepulse-2.jpg"
            },
            {
              "chip": "Rentals",
              "brief": "A property manager doing a routine inspection in a tidy apartment kitchen, holding a tablet, taking a photo",
              "src": "assets/crm/estatepulse-3.jpg"
            }
          ]
        },
        "statement": {
          "title": "Set up for your kind of agency.",
          "text": "Start from a ready-made setup, then switch modules on or off for each office.",
          "items": [
            [
              "house",
              "Sales agencies"
            ],
            [
              "building-2",
              "Property managers"
            ],
            [
              "briefcase",
              "Commercial and project teams"
            ]
          ]
        },
        "journey": {
          "type": "gates",
          "title": "Checked before anything goes out.",
          "text": "Every email, SMS, post and ad passes the same checks when it is queued and again when it is sent. If one fails, it waits for a person.",
          "askLabel": "Ready to send",
          "cols": [
            [
              "mail",
              "Consent"
            ],
            [
              "file-check",
              "Sender and opt-out"
            ],
            [
              "phone",
              "Do Not Call"
            ],
            [
              "receipt",
              "Price wording"
            ]
          ],
          "cases": [
            {
              "ask": "New listing email",
              "sub": "Buyers matched to 14 Wren Street",
              "checks": [
                [
                  "ok",
                  "Consent on record"
                ],
                [
                  "ok",
                  "Agency and unsubscribe link"
                ],
                [
                  "skip",
                  "Email only"
                ],
                [
                  "ok",
                  "Matches the price guide"
                ]
              ],
              "out": [
                "ok",
                "Sent",
                "Logged on each buyer's record"
              ]
            },
            {
              "ask": "Social ad for an open home",
              "sub": "Open home at 9 Myrtle Lane",
              "checks": [
                [
                  "ok",
                  "Audience allowed"
                ],
                [
                  "ok",
                  "Agency named"
                ],
                [
                  "skip",
                  "Not a call"
                ],
                [
                  "no",
                  "Price below the guide range"
                ]
              ],
              "out": [
                "no",
                "Held for the agent",
                "Wording sent back with the reason"
              ]
            },
            {
              "ask": "Follow-up call list",
              "sub": "Last month's open home visitors",
              "checks": [
                [
                  "ok",
                  "Consent on record"
                ],
                [
                  "ok",
                  "Caller identified"
                ],
                [
                  "no",
                  "Two numbers on the register"
                ],
                [
                  "skip",
                  "No price mentioned"
                ]
              ],
              "out": [
                "no",
                "Two numbers removed",
                "The rest go to the agent's call list"
              ]
            }
          ],
          "foot": "Withdrawn consent also stops messages that are already queued."
        },
        "features": [
          {
            "title": "Enquiries answered, agents in charge",
            "text": "The email agent drafts the factual reply and offers inspection times. Questions about price, negotiation or legal matters go to the agent.",
            "points": [
              "Replies drafted from the listing details",
              "Price and legal questions handed to a person",
              "Consent for each channel shown beside the thread"
            ],
            "visual": "scene:et3Enquiry",
            "still": true
          },
          {
            "title": "Leads routed to the right agent",
            "text": "Enquiries are assigned by your rules and move on if no one responds in time, with the source kept on the lead.",
            "points": [
              "Listing agent, round robin or a shared pool",
              "Time limits that hand the lead on",
              "Every step logged on the lead"
            ],
            "visual": "scene:et3Routing",
            "still": true
          },
          {
            "title": "Five agents, on AI or automation",
            "text": "Lead generation, email, messaging, negotiation and calling agents each run on AI or on rule-based automation, with the autonomy you choose.",
            "points": [
              "From suggest only to act and report",
              "Falls back to automation when AI fails or the budget runs out",
              "The reason is shown when it falls back"
            ],
            "visual": "scene:et3Agents",
            "still": true
          },
          {
            "title": "Offers and contracts",
            "text": "Offers are ranked for the vendor to decide, and a contract cannot be sent until the buyer's checks are complete.",
            "points": [
              "Offers side by side with their conditions",
              "Identity checks before any contract goes out",
              "Cooling-off dates from your state settings"
            ],
            "visual": "scene:et3Offers",
            "still": true
          },
          {
            "title": "Rentals and inspections",
            "text": "Property managers run inspections on a phone, even without signal, and arrears follow the steps you set up to a notice a person issues.",
            "points": [
              "Entry, routine and exit checklists with photos",
              "Arrears reminders on the days you choose",
              "Notices drafted, then issued only by your team"
            ],
            "visual": "scene:et3Rentals",
            "still": true
          },
          {
            "title": "Trust accounts that balance",
            "text": "Ledgers for sales and rentals that cannot go below zero, designed to support your trust accounting with a reconciliation that must balance before sign-off.",
            "points": [
              "Receipts numbered in order",
              "Reversals instead of edits",
              "Sign-off by the licensee"
            ],
            "visual": "scene:et3Trust",
            "still": true
          }
        ],
        "principles": {
          "type": "rules",
          "title": "Things the agents never do.",
          "items": [
            [
              "file-check",
              "Contracts, offers and tenants stay with people.",
              "Agents cannot send a contract, accept an offer or select a tenant."
            ],
            [
              "tag",
              "Notices and advertised prices come from people.",
              "State notices are issued by your team, and an agent cannot change an advertised price or price guide."
            ],
            [
              "shield-check",
              "Suspicious matters go to a person.",
              "Extra identity checks and any report about a suspicious transaction are handled by your team."
            ]
          ]
        },
        "faq": [
          [
            "Who is EstatePulse for?",
            "Real estate agencies in Australia, from single offices to franchise groups, including property management, commercial and project sales teams."
          ],
          [
            "Does the AI send messages on its own?",
            "Only within the limits you set. Replies and posts go through the same checks, and risky actions wait for a person to approve."
          ],
          [
            "Can we turn off features we do not use?",
            "Yes. Each office can switch modules on or off. A small set of features, such as consent records and the audit log, always stays on."
          ],
          [
            "Does it follow each state's rules?",
            "It is designed to support state differences such as cooling-off periods, notice periods and price guide wording. Check the settings with your own adviser before you rely on them."
          ],
          [
            "Does it replace our trust accounting system?",
            "Not on its own. The trust ledgers are designed to support your process, and your trust auditor should review them before you rely on them."
          ],
          [
            "Is EstatePulse related to Pulse?",
            "No, it is a different product. EstatePulse is an AI CRM edition for real estate agencies. Pulse is Formee's tool for social media content."
          ]
        ],
        "plans": {
            "toggle": true,
            "source": "12/10 (user decision): 12/07 CEO email CRM launch prices for the seven CRM editions it names (BuildPulse, CarePulse, EduPulse CRM, EstatePulse, HospitalityPulse, RetailPulse, KinderPulse CRM): Starter US$49, Growth US$99, Scale US$199 a month, Enterprise Talk to Our Team, annual 20% off (US$39 / 79 / 159 a month), 14-day trial like the other software tools. Folder prices are in archived.",
            "sub": "Launch prices, the same for every edition on these plans.",
            "foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter.",
            "items": [
              {
                "name": "Starter",
                "lead": "To get started.",
                "m": 49,
                "a": 39,
                "buy": "starter"
              },
              {
                "name": "Growth",
                "lead": "For growing teams.",
                "m": 99,
                "a": 79,
                "buy": "growth",
                "rec": true
              },
              {
                "name": "Scale",
                "lead": "For larger operations.",
                "m": 199,
                "a": 159,
                "buy": "scale"
              },
              {
                "name": "Enterprise",
                "lead": "For multi-office and franchise groups.",
                "price": "Custom",
                "cta": "contact",
                "note": "Planned with the Formee team."
              }
            ],
            "buy": {
              "trialDays": 14,
              "source": "12/07 CEO email CRM launch prices; yearly = annual price x 12",
              "items": [
                {
                  "key": "starter",
                  "name": "Starter",
                  "month": 49,
                  "year": 468
                },
                {
                  "key": "growth",
                  "name": "Growth",
                  "month": 99,
                  "year": 948
                },
                {
                  "key": "scale",
                  "name": "Scale",
                  "month": 199,
                  "year": 1908
                }
              ]
            }
          },
        "ai": {
          "type": "feed",
          "title": "Overnight at the agency.",
          "text": "What the agents did after hours, and what they left for people in the morning.",
          "items": [
            [
              "7:10 pm",
              "Four enquiries answered",
              "The email agent replied with listing facts and offered inspection times.",
              "Within your limits",
              "message-circle"
            ],
            [
              "8:45 pm",
              "A price question handed to James",
              "The buyer asked what the vendor would accept. The reply answered the facts only.",
              "Waiting for James",
              "users"
            ],
            [
              "11:20 pm",
              "Two queued messages stopped",
              "A buyer withdrew consent for SMS, so messages already in the queue were not sent.",
              "Stopped by the checks",
              "ban"
            ],
            [
              "5:30 am",
              "Vendor reports drafted",
              "Weekly reports for six listings, ready for the listing agents to check before they go.",
              "For review",
              "file-text"
            ],
            [
              "6:30 am",
              "Morning briefing ready",
              "Offers in, inspections today and listings that need attention, for each agent.",
              "For the team",
              "sparkles"
            ]
          ]
        }
      },
      "archived": [
          {"date": "2026-12-10", "reason": "Added a places photo section (photo placeholders) after the opening section (user 12/10, second round)", "page.order": ["statement", "journey", "features", "ai", "principles", "pricing", "faq"]},
          {"date": "2026-12-10", "reason": "Feature graphics too text-heavy (user 12/10): replaced the et- stills with lighter et3- stills, one idea each", "features.visual": ["scene:etEnquiry", "scene:etRouting", "scene:etAgents", "scene:etOffers", "scene:etRentals", "scene:etTrust"]},
        {"date": "2026-12-10", "reason": "12/10 user: rules and roles were two same-looking 3-column sections in a row. Roles moved to the top as statement pills (type, name); descriptions dropped (features cover them). Restore by copying back.", "extra": {"type": "roles", "title": "Set up for your kind of agency.", "text": "Start from a ready-made setup, then switch modules on or off for each office.", "items": [["house", "Sales agencies", "Leads, listings, inspections, offers and vendor reports in one pipeline."], ["building-2", "Property managers", "Rent roll, arrears, maintenance and inspections, with settings for your state."], ["briefcase", "Commercial and project teams", "Leases and key dates, or lots, holds and buyer updates for off-the-plan projects."]]}, "order": ["journey", "features", "ai", "principles", "extra", "pricing", "faq"]},
        {"date": "2026-12-10", "reason": "AI CRM editions on the 12/07 CEO email launch prices (user 12/10: seven editions to US$49 / 99 / 199 so they can be bought in the cart; tell the CEO they were put in this way). Restore by copying back.", "from": "From A$99 per user a month", "page.plans": {"source": "EstatePulse 1.0 docs (Archive/docs: Concept Document s.12, Stakeholder Deck 'Pricing to test', illustrative): Starter A$99, Growth A$249, Pro A$399 per user a month plus usage credits; ad spend paid direct, never marked up. v2 docs have no price. 12/09: folder price used.", "sub": "Priced per user, plus usage credits.", "foot": "Prices in Australian dollars per user per month, before tax, plus usage credits. Ad spend is paid directly and never marked up. Indicative prices from the product documents.", "items": [{"name": "Starter", "lead": "For a single office.", "price": "A$99", "unit": "/user a month", "cta": "demo"}, {"name": "Growth", "lead": "For growing agencies.", "price": "A$249", "unit": "/user a month", "cta": "demo"}, {"name": "Pro", "lead": "For multi-office and franchise groups.", "price": "A$399", "unit": "/user a month", "cta": "demo"}]}},
        {
          "date": "2026-12-09",
          "reason": "12/09 rules: gates kept (the send checks are the product core; gates 2 = iceman, estatepulse). Journey addresses changed to invented ones (27 Auburn Grove came from the folder mockup). The 4 v1 es- stills (top-bunched, one card clipped low) replaced by 6 drawn stills centred in the stage (et- prefix, et-f flex): enquiry thread with price question handed on + consent panel, lead routing timeline with a 10-minute hand-on + routing rules, five agents on AI or automation with fallback reason + AI budget + always-a-person list, offers ranked + contract waiting for buyer checks + cooling-off from state settings, offline phone inspection + arrears ladder to a notice for a person, trust ledger 226,330 + 126,500 + 5,000 - 450 = 357,380 + balanced reconciliation. Features 4 to 6 (lead routing and offers added, inspections merged into rentals). 'WhatsApp' agent shown as 'Messaging' (no app names as integrations). AI feed added (overnight; no response-time figures, no voice-call claims). Rules 4 to 3 (orphan in the 3-col grid; trust sign-off is feature 6; AML reporting rule added from the documents). FAQ 4 to 6 (state rules and trust accounting 'designed to support'; Pulse answer says different product). Folder price A$99 / 249 / 399 per user kept. docs/img/2-13 not used (fake KPIs and percentages, response-time claims, internal IDs E17 / S17, portal and messaging app source labels, live voice call screen). Extra roles: property managers line 'by each state\'s rules' softened to 'with settings for your state'.",
          "scene": "esInbox",
          "desc": "EstatePulse brings an agency's daily work into one place: enquiries, listings, inspections, offers, rentals and trust accounts. Five AI agents draft and book within your limits, switch to rule-based automation when they should, and every message is checked before it goes out.",
          "order": [
            "journey",
            "features",
            "principles",
            "extra",
            "pricing",
            "faq"
          ],
          "journeyCases": [
            [
              "New listing email",
              "Buyers matched to 15 Elm Road"
            ],
            [
              "Social ad for an open home",
              "27 Auburn Grove"
            ],
            [
              "Follow-up call list",
              "Last month's open home visitors"
            ]
          ],
          "features": [
            {
              "title": "Enquiries answered, agents in charge",
              "text": "AI drafts the factual reply and offers inspection times. Questions about price, negotiation or legal matters go to the agent.",
              "points": [
                "Replies drafted from the listing details",
                "Price and legal questions handed to a person",
                "Consent and contact preferences shown beside the thread"
              ],
              "visual": "scene:esInbox",
              "still": true
            },
            {
              "title": "Five agents, on AI or automation",
              "text": "Lead generation, email, WhatsApp, negotiation and calling agents each run on AI or on rule-based automation, with the autonomy you choose.",
              "points": [
                "From suggest only to act and report",
                "Falls back to automation when AI fails or runs out of budget",
                "The reason is shown when it falls back"
              ],
              "visual": "scene:esAgents",
              "still": true
            },
            {
              "title": "Inspections from the mobile app",
              "text": "Property managers run entry, routine and exit inspections on a phone, even without signal.",
              "points": [
                "Checklists by inspection type",
                "Photos and notes on each item",
                "Syncs when back online"
              ],
              "visual": "scene:esInspect",
              "still": true
            },
            {
              "title": "Trust accounts that balance",
              "text": "Ledgers for sales and rentals that cannot go below zero, with a reconciliation that must balance before the licensee signs off.",
              "points": [
                "Receipts numbered in order",
                "Reversals instead of edits",
                "Sign-off by the licensee"
              ],
              "visual": "scene:esTrust",
              "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "Things the agents never do.",
            "items": [
              [
                "file-check",
                "Contracts and offers stay with people.",
                "Agents cannot send a contract, accept an offer or select a tenant."
              ],
              [
                "receipt",
                "Trust money needs the licensee.",
                "Withdrawals and reconciliations are signed off by a person."
              ],
              [
                "mail",
                "Notices come from a person.",
                "State notices to tenants and landlords are issued only by your team."
              ],
              [
                "tag",
                "Advertised prices are set by people.",
                "An agent cannot change an advertised price or price guide."
              ]
            ]
          },
          "faq": [
            [
              "Who is EstatePulse for?",
              "Real estate agencies in Australia, from single offices to franchise groups, including property management, commercial and project sales teams."
            ],
            [
              "Does the AI send messages on its own?",
              "Only within the limits you set. Replies and posts go through the same checks, and risky actions wait for a person to approve."
            ],
            [
              "Can we turn off features we do not use?",
              "Yes. Each office can switch modules on or off. A small set of features, such as consent records and the audit log, always stays on."
            ],
            [
              "Is EstatePulse related to Pulse?",
              "EstatePulse is an AI CRM edition for real estate agencies. Pulse is Formee's separate tool for social media content."
            ]
          ]
        }
      ]
    },
    {
      "slug": "buildpulse",
      "name": "BuildPulse",
      "app": "https://construction-dev.formee.com",
      "short": "BuildPulse",
      "parent": "ai-crm",
      "ind": "Construction",
      "icon": "construction",
      "summary": "A CRM for builders and trades, from the first enquiry to handover.",
      "from": "From $49 a month",
      "rowScene": "bpRow",
      "scene": "bdEnquiry",
      "desc": "BuildPulse answers new enquiries, books site visits, compares supplier quotes and keeps projects, purchase orders, site logs and handover lists in one place. AI agents draft the work, and anything that leaves the company waits for a person to approve it.",
      "highlights": [
        [
          "Every enquiry answered",
          "New enquiries get a reply and a choice of site-visit times, within your permitted hours.",
          "message-square"
        ],
        [
          "Quotes to handover",
          "Compare subcontractor quotes, draft estimates and keep site logs in one system.",
          "clipboard-list"
        ],
        [
          "Drafts, then approval",
          "Agents start switched off, and nothing leaves the company until a person approves it.",
          "shield-check"
        ]
      ],
      "page": {
        "order": ["statement", "places", "journey", "features", "ai", "principles", "pricing", "faq"],
        "places": {
          "title": "Built for the site, not just the office.",
          "text": "From the first slab to handover, on site and in the office.",
          "items": [
            {
              "chip": "On site",
              "brief": "A residential building site with timber wall frames going up on a concrete slab, two carpenters at work, clear morning sky",
              "src": "assets/crm/buildpulse-1.jpg"
            },
            {
              "chip": "Site walk",
              "brief": "A site supervisor in a hi-vis vest and hard hat walking past a framed house, checking a phone",
              "src": "assets/crm/buildpulse-2.jpg"
            },
            {
              "chip": "Handover",
              "brief": "A finished new single-storey home at handover, a builder walking through the front door with the owners",
              "src": "assets/crm/buildpulse-3.jpg"
            }
          ]
        },
        "statement": {
          "title": "Set up for the way you build.",
          "text": "Start with the agents and modules your work needs, then switch more on as you grow.",
          "items": [
            [
              "house",
              "Residential builders"
            ],
            [
              "wrench",
              "Trades and subcontractors"
            ],
            [
              "building-2",
              "Commercial contractors"
            ]
          ]
        },
        "journey": {
          "type": "phases",
          "title": "From enquiry to handover, a person at every gate.",
          "text": "Agents draft the work in each phase. Your team approves before the job moves on or anything leaves the company.",
          "steps": [
            {
              "t": "Enquiry",
              "icon": "message-square",
              "d": "A reply with site-visit times, then a follow-up.",
              "items": [
                "Reply with visit times",
                "Follow-up"
              ],
              "gate": "Visit booked"
            },
            {
              "t": "Estimate",
              "icon": "calculator",
              "d": "Takeoff from the plans, line items and supplier quotes.",
              "items": [
                "Takeoff from the plans",
                "Line items",
                "Missing-item check",
                "Quote request"
              ],
              "gate": "Quote approved"
            },
            {
              "t": "Build",
              "icon": "hard-hat",
              "d": "Daily logs, questions, orders and toolbox talks.",
              "items": [
                "Daily log",
                "RFI",
                "Purchase order",
                "Toolbox talk"
              ],
              "gate": "Signed off"
            },
            {
              "t": "Handover",
              "icon": "house",
              "d": "Client updates, variations and the punch list.",
              "items": [
                "Weekly client update",
                "Variation explanation",
                "Punch list"
              ],
              "gate": "Handed over"
            }
          ]
        },
        "features": [
          {
            "title": "A front door for every enquiry",
            "text": "Forms, texts, emails and missed calls land in one inbox. New enquiries get a reply with times to visit, sent within your permitted hours.",
            "points": [
              "Site-visit times that allow for travel",
              "Late messages held until permitted hours",
              "A person can take over at any time"
            ],
            "visual": "scene:bdEnquiry",
            "still": true
          },
          {
            "title": "Quotes compared like for like",
            "text": "Supplier and subcontractor quotes for a package are lined up item by item, so gaps show before you choose.",
            "points": [
              "Items left unpriced flagged",
              "Lowest complete quote marked",
              "Requests to suppliers drafted for approval"
            ],
            "visual": "scene:bdQuotes",
            "still": true
          },
          {
            "title": "Purchase orders with limits",
            "text": "Orders are raised against the project, and anything above a person's limit goes to a manager before it is sent.",
            "points": [
              "Approval limits for each person",
              "Deliveries checked against the programme",
              "Every approval logged on the order"
            ],
            "visual": "scene:bdOrders",
            "still": true
          },
          {
            "title": "Site logs from a voice note",
            "text": "Supervisors talk through the day, and BuildPulse drafts the daily log with weather, labour by company, work done and issues.",
            "points": [
              "Issues turned into tasks",
              "Photos and notes on the log",
              "Signed off and locked by the supervisor"
            ],
            "visual": "scene:bdDiary",
            "still": true
          },
          {
            "title": "Quality and safety on site",
            "text": "Punch lists by trade with photos, toolbox talk drafts and induction checks, designed to support your own quality and safety process.",
            "points": [
              "Punch list items closed with a photo",
              "Toolbox talks drafted for the supervisor",
              "Missing inductions shown before work starts"
            ],
            "visual": "scene:bdSite",
            "still": true
          },
          {
            "title": "Agents you switch on one by one",
            "text": "Sixteen agents start switched off. Each agent and each of its abilities has its own switch for the company, a project or a person.",
            "points": [
              "Works inside, or sends outside after approval",
              "A monthly AI spending cap",
              "Sign-in, admin and audit log always on"
            ],
            "visual": "scene:bdAgents",
            "still": true
          }
        ],
        "ai": {
          "type": "ask",
          "title": "Answers from your own project documents.",
          "text": "Every answer cites its source. When the documents do not say, BuildPulse says it does not know.",
          "label": "Ask BuildPulse",
          "who": "Site supervisor · Kestrel Rise, lot 4",
          "q": "What concrete strength is specified for the slab on lot 4?",
          "a": "32 MPa, from the structural drawings. The specification also asks for test cylinders at 7 and 28 days.",
          "sources": [
            "Structural drawings S-102",
            "Concrete specification 3.4"
          ],
          "side": [
            [
              "mic",
              "Field reporting",
              "Turns a voice note into a daily log with weather, labour and issues."
            ],
            [
              "file-text",
              "RFIs",
              "Drafts a question to the designer, citing the project's own documents."
            ],
            [
              "calculator",
              "Estimating",
              "Drafts a takeoff and line items from the plans, and checks for missing items."
            ],
            [
              "send",
              "Client updates",
              "Drafts weekly updates and variation explanations for you to approve."
            ]
          ]
        },
        "principles": {
          "type": "locks",
          "title": "Rules BuildPulse always keeps.",
          "items": [
            [
              "send",
              "Agents draft, people send.",
              "Anything that leaves the company waits in Approvals and goes out exactly as a person approved it."
            ],
            [
              "shield-check",
              "Checked before it is sent.",
              "Consent, Do Not Call and calling hours are checked, and messages outside hours wait until they are allowed."
            ],
            [
              "lock",
              "Some things never switch off.",
              "Sign-in, at least one admin and the audit log stay on, whatever else you switch off."
            ]
          ],
          "text": "Agents and modules switch on one by one. These rules stay in place whatever you switch.",
          "panel": {
            "title": "Company settings",
            "sub": "Riverside Homes · Residential",
            "signLabel": "Approval",
            "signIcon": "send",
            "rows": [
              [
                "Quote follow-ups",
                "Agent drafts, a person approves",
                "sign",
                1
              ],
              [
                "Client SMS updates",
                "Consent and calling hours checked first",
                "on",
                2
              ],
              [
                "Sign-in, admin and audit log",
                "Locked on for every company",
                "lock",
                3
              ]
            ]
          }
        },
        "faq": [
          [
            "Does BuildPulse send messages on its own?",
            "Only within the limits you set. Agents can suggest, draft for approval or act, and every message is checked for consent and permitted hours first."
          ],
          [
            "Is it built for Australia?",
            "It is designed around ABNs, GST, state settings and Australian calling hours. Check the settings with your own adviser before you rely on them."
          ],
          [
            "Does it look after site safety for us?",
            "No. It is designed to support your safety process with toolbox talk drafts, induction checks and records. Your team stays responsible for safety on site."
          ],
          [
            "Does it replace legal or tax advice?",
            "No. Deadlines and reports are worked out for you, but your lawyer or accountant should confirm them."
          ],
          [
            "Can we turn off what we do not use?",
            "Yes. Agents, modules and abilities can be switched on or off for the company, a project or a person. Sign-in, admin access and the audit log always stay on."
          ],
          [
            "Is BuildPulse related to Pulse?",
            "No, it is a different product. BuildPulse is an AI CRM edition for builders and trades. Pulse is Formee's tool for social media content."
          ]
        ],
        "plans": {
            "toggle": true,
            "source": "12/10 (user decision): 12/07 CEO email CRM launch prices for the seven CRM editions it names (BuildPulse, CarePulse, EduPulse CRM, EstatePulse, HospitalityPulse, RetailPulse, KinderPulse CRM): Starter US$49, Growth US$99, Scale US$199 a month, Enterprise Talk to Our Team, annual 20% off (US$39 / 79 / 159 a month), 14-day trial like the other software tools. Folder prices are in archived.",
            "sub": "Launch prices, the same for every edition on these plans.",
            "foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter.",
            "items": [
              {
                "name": "Starter",
                "lead": "To get started.",
                "m": 49,
                "a": 39,
                "buy": "starter"
              },
              {
                "name": "Growth",
                "lead": "For growing teams.",
                "m": 99,
                "a": 79,
                "buy": "growth",
                "rec": true
              },
              {
                "name": "Scale",
                "lead": "For larger operations.",
                "m": 199,
                "a": 159,
                "buy": "scale"
              },
              {
                "name": "Enterprise",
                "lead": "For large building groups.",
                "price": "Custom",
                "cta": "contact",
                "note": "Planned with the Formee team."
              }
            ],
            "buy": {
              "trialDays": 14,
              "source": "12/07 CEO email CRM launch prices; yearly = annual price x 12",
              "items": [
                {
                  "key": "starter",
                  "name": "Starter",
                  "month": 49,
                  "year": 468
                },
                {
                  "key": "growth",
                  "name": "Growth",
                  "month": 99,
                  "year": 948
                },
                {
                  "key": "scale",
                  "name": "Scale",
                  "month": 199,
                  "year": 1908
                }
              ]
            }
          },
      },
      "archived": [
          {"date": "2026-12-10", "reason": "Rules panel had too many numbers (user 12/10): 6 rows to 3, one per rule like CarePulse; Supplier emails row dropped, the three locked rows merged", "page.principles.panel.rows": [["Quote follow-ups", "Agent drafts, a person approves", "sign", 1], ["Client SMS updates", "Consent and calling hours checked first", "on", 2], ["Supplier emails", "Off for this company", "off", 0], ["Sign-in", "Locked on", "lock", 3], ["At least one admin", "Locked on", "lock", 3], ["Audit log", "Locked on", "lock", 3]]},
          {"date": "2026-12-10", "reason": "Added a places photo section (photo placeholders) after the opening section (user 12/10, second round)", "page.order": ["statement", "journey", "features", "ai", "principles", "pricing", "faq"]},
        {"date": "2026-12-10", "reason": "12/10: rules shown as a company settings panel (type locks).", "principles": {"type": "rules", "title": "Rules BuildPulse always keeps.", "items": [["send", "Agents draft, people send.", "Anything that leaves the company waits in Approvals and goes out exactly as a person approved it."], ["shield-check", "Checked before it is sent.", "Consent, Do Not Call and calling hours are checked, and messages outside hours wait until they are allowed."], ["lock", "Some things never switch off.", "Sign-in, at least one admin and the audit log stay on, whatever else you switch off."]]}},
        {"date": "2026-12-10", "reason": "12/10 user: rules and roles were two same-looking 3-column sections in a row. Roles moved to the top as statement pills (type, name); descriptions dropped (features cover them). Restore by copying back.", "extra": {"type": "roles", "title": "Set up for the way you build.", "text": "Start with the agents and modules your work needs, then switch more on as you grow.", "items": [["house", "Residential builders", "From first enquiry to handover, with clients kept up to date each week."], ["wrench", "Trades and subcontractors", "Answer new jobs quickly, compare supplier quotes and keep site logs."], ["building-2", "Commercial contractors", "Purchase orders, RFIs, quality and safety records across several projects."]]}, "order": ["journey", "features", "ai", "principles", "extra", "pricing", "faq"]},
        {"date": "2026-12-10", "reason": "AI CRM editions on the 12/07 CEO email launch prices (user 12/10: seven editions to US$49 / 99 / 199 so they can be bought in the cart; tell the CEO they were put in this way). Restore by copying back.", "from": "From A$299 per company a month, billed yearly", "page.plans": {"source": "BuildPulse Pricing Benchmark 12/06 (latest build/docs/buildpulse-pricing-benchmark s.6, recommended): per company, billed yearly A$299 / A$749 / A$1,690 a month (monthly +15%: A$344 / A$861 / A$1,944), 5 / 15 / 40 users included (extra A$35 / 39 / 45), AI use A$50 / 150 / 400 a month, Enterprise from A$45,000 a year. Malaysia RM690 / 1,690 / 3,890 not shown. 11/28 per-user A$79 / 149 / 249 is the older build. 12/09: folder price used.", "sub": "Priced per company, with users and AI use included.", "foot": "Prices in Australian dollars per company, before GST. Monthly billing costs about 15% more. Indicative prices from the product documents.", "items": [{"name": "Starter", "lead": "For small builders and trades.", "price": "A$299", "unit": "/month, billed yearly", "note": "5 users and A$50 of AI use a month included. Extra users A$35.", "cta": "demo"}, {"name": "Builder", "lead": "For growing builders.", "price": "A$749", "unit": "/month, billed yearly", "note": "15 users and A$150 of AI use a month included. Extra users A$39.", "cta": "demo"}, {"name": "Complete", "lead": "For commercial contractors.", "price": "A$1,690", "unit": "/month, billed yearly", "note": "40 users and A$400 of AI use a month included. Extra users A$45.", "cta": "demo"}, {"name": "Enterprise", "lead": "For large groups.", "price": "A$45,000", "unit": "/year, starting price", "cta": "contact", "checks": ["Billed yearly", "Planned with the Formee team"]}]}},
        {
          "date": "2026-12-09",
          "reason": "AI CRM hub refine: card price line added from this page's plans; card summary said engineering firms, the refined page is for residential builders, trades and commercial contractors",
          "summary (card)": "An AI-first CRM for builders, trades and engineering firms."
        },
        {
          "date": "2026-12-09",
          "reason": "12/09 rules: phases kept (enquiry to handover with an approval lock between phases fits the 'agents draft, people approve' core; phases 1). Phases reworked to Enquiry / Estimate / Build / Handover with the drafts each phase makes (12/08 build: procurement, quality, safety, client communication agents). The 4 v1 bp- stills (top-bunched, project name 'units 5 to 8' close to the folder mockup) replaced by 6 centred bd- stills. Rule 'Margins and spend need a manager' moved into feature 3 (purchase order limits); rules 4 to 3 with the locked safeguards. Enterprise 'From A$45,000' wrapped onto two lines in its card. docs/img/2-5 not used (fake KPIs, real suburb addresses, a real supplier name, internal agent IDs, WhatsApp agent).",
          "scene": "bpEnquiry",
          "desc": "BuildPulse answers new enquiries, books site visits, helps with quotes and estimates, and keeps projects, site logs and purchasing in one place. AI agents draft the work, and anything that leaves the company waits for a person to approve it.",
          "order": [
            "journey",
            "features",
            "ai",
            "principles",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "phases",
            "title": "From enquiry to payment, a person at every gate.",
            "text": "Agents draft the work at each stage. Your team approves before anything moves on or leaves the company.",
            "steps": [
              {
                "t": "Enquiry",
                "icon": "message-square",
                "d": "A reply and site-visit times.",
                "items": [
                  "Reply",
                  "Site-visit times"
                ],
                "gate": "Booked"
              },
              {
                "t": "Estimate",
                "icon": "calculator",
                "d": "Quantities, line items and quotes.",
                "items": [
                  "Takeoff from the plans",
                  "Line items",
                  "Quote comparison",
                  "Missing-item check"
                ],
                "gate": "Approved"
              },
              {
                "t": "On site",
                "icon": "clipboard-check",
                "d": "Daily logs, questions and safety.",
                "items": [
                  "Daily log",
                  "RFI",
                  "Safety documents"
                ],
                "gate": "Signed off"
              },
              {
                "t": "Paid",
                "icon": "receipt",
                "d": "Claims, variations and follow-ups.",
                "items": [
                  "Payment claim",
                  "Variation",
                  "Invoice reminder"
                ],
                "gate": "Sent"
              }
            ]
          },
          "features": [
            {
              "title": "A front door for every enquiry",
              "text": "Forms, texts, emails and calls land in one inbox, and new enquiries get a reply with times to visit.",
              "points": [
                "Site-visit times that allow for travel",
                "Replies held until permitted hours",
                "A person can take over at any time"
              ],
              "visual": "scene:bpEnquiry",
              "still": true
            },
            {
              "title": "Quotes compared like for like",
              "text": "Subcontractor and supplier quotes are lined up item by item, so gaps show before you choose.",
              "points": [
                "Items left unpriced flagged",
                "Lowest complete quote marked",
                "Counter-offers drafted for approval"
              ],
              "visual": "scene:bpLevel",
              "still": true
            },
            {
              "title": "Site logs from a voice note",
              "text": "Supervisors talk through the day, and BuildPulse drafts the daily log with weather, labour, work done and issues.",
              "points": [
                "Issues turned into tasks",
                "Photos and notes on the log",
                "Signed off and locked by the supervisor"
              ],
              "visual": "scene:bpDiary",
              "still": true
            },
            {
              "title": "Agents you switch on one by one",
              "text": "Each agent and each of its abilities has its own switch for the company, a project or a person.",
              "points": [
                "Every agent starts off",
                "Works inside or sends outside after approval",
                "A monthly AI spending cap"
              ],
              "visual": "scene:bpAgents",
              "still": true
            }
          ],
          "ai": {
            "who": "Site supervisor · Townhouses, units 5 to 8",
            "q": "What concrete strength is specified for the slab on units 5 to 8?",
            "a": "32 MPa, from the structural drawings. The specification also asks for test cylinders at 7 and 28 days.",
            "sources": [
              "Structural drawings S-201",
              "Concrete specification 4.2"
            ],
            "side": [
              [
                "mic",
                "Site diary",
                "Turns a voice note into a daily log with weather, labour and deliveries."
              ],
              [
                "file-text",
                "RFIs",
                "Drafts a question to the designer, citing the project's own documents."
              ],
              [
                "calculator",
                "Estimates",
                "Builds a first estimate from the room schedule on the plans."
              ],
              [
                "send",
                "Follow-ups",
                "Drafts reminders for quotes and overdue invoices for you to approve."
              ]
            ]
          },
          "principles": {
            "type": "rules",
            "title": "Rules BuildPulse always keeps.",
            "items": [
              [
                "send",
                "Agents draft, people send.",
                "Anything that leaves the company waits in Approvals and goes out exactly as a person approved it."
              ],
              [
                "toggle-right",
                "Every agent starts off.",
                "Each agent and ability has its own switch for the company, a project and a person."
              ],
              [
                "calculator",
                "Margins and spend need a manager.",
                "Estimates below your margin floor and large purchase orders go to a manager first."
              ],
              [
                "shield-check",
                "Checked before it is sent.",
                "Consent, Do Not Call and calling hours are checked, and messages outside hours wait until they are allowed."
              ]
            ]
          },
          "faq": [
            [
              "Does BuildPulse send messages on its own?",
              "Only within the limits you set. Agents can suggest, draft for approval or act, and every message is checked for consent and permitted hours first."
            ],
            [
              "Is it built for Australia?",
              "Yes. It uses ABNs, GST and state rules for payment claims and calling hours."
            ],
            [
              "Does it replace legal or tax advice?",
              "No. Deadlines and reports are worked out for you, but your lawyer or accountant should confirm them."
            ],
            [
              "Is BuildPulse related to Pulse?",
              "BuildPulse is an AI CRM edition for builders and trades. Pulse is Formee's separate tool for social media content."
            ]
          ],
          "enterprisePrice": [
            "From A$45,000",
            "/year"
          ]
        }
      ]
    },
    {
      "slug": "logistics-crm",
      "name": "Logistics CRM",
      "app": "https://logistics.formee.com/app/",
      "short": "Logistics CRM",
      "parent": "ai-crm",
      "ind": "Logistics",
      "icon": "truck",
      "summary": "A CRM and operations system for forwarders, carriers and 3PLs.",
      "from": "From $95 per user a month, plus a platform fee",
      "rowScene": "lgRow",
      "scene": "loRecord",
      "desc": "Logistics CRM keeps each shipment in one record, from the first quote to the last invoice. AI reads emails and documents and prepares bookings and replies, and people approve anything that commits price, liability or customs status.",
      "highlights": [
        [
          "Quote to invoice",
          "Quotes, bookings, documents and invoices in one record for each shipment.",
          "package"
        ],
        [
          "Reads what arrives",
          "Emails and documents become draft bookings and fields for your team to check.",
          "file-text"
        ],
        [
          "Works offline",
          "Drivers and warehouse staff keep working with no signal and sync later.",
          "truck"
        ]
      ],
      "page": {
        "order": ["statement", "places", "journey", "features", "ai", "principles", "pricing", "faq"],
        "places": {
          "title": "Built for the dock, the yard and the road.",
          "text": "Every shipment, from the warehouse to the customer.",
          "items": [
            {
              "chip": "Warehouse",
              "brief": "A wide warehouse aisle with pallet racking, a forklift moving a pallet, cool daylight from high windows",
              "src": "assets/crm/logistics-crm-1.jpg"
            },
            {
              "chip": "At the port",
              "brief": "Stacked shipping containers at a port at dusk, a gantry crane in the background, no company names visible",
              "src": "assets/crm/logistics-crm-2.jpg"
            },
            {
              "chip": "On the road",
              "brief": "A truck being loaded at a loading dock, a worker guiding pallets in with a pallet jack",
              "src": "assets/crm/logistics-crm-3.jpg"
            }
          ]
        },
        "statement": {
          "title": "Built for forwarders, carriers and 3PLs.",
          "text": "Start with the modules your work needs, then switch more on as you grow.",
          "items": [
            [
              "ship",
              "Freight forwarders"
            ],
            [
              "truck",
              "Carriers"
            ],
            [
              "warehouse",
              "3PLs"
            ]
          ]
        },
        "journey": {
          "type": "zones",
          "phone": "line",
          "title": "From the sales desk to the last invoice.",
          "text": "One shipment record moves between the office, the road and the back office, so nobody keys the same details twice.",
          "links": [
            "Booking confirmed",
            "Proof of delivery"
          ],
          "zones": [
            {
              "t": "Sales and customer desk",
              "sub": "Quotes, bookings and replies",
              "icon": "mail",
              "steps": [
                [
                  "Quote",
                  "Rates from your rate sheets, with discounts checked against your limits."
                ],
                [
                  "Book",
                  "Emails and documents become a draft booking to check."
                ]
              ]
            },
            {
              "t": "On the road and in the warehouse",
              "sub": "Drivers, dispatch and warehouse staff",
              "icon": "truck",
              "steps": [
                [
                  "Dispatch",
                  "Jobs planned into routes and sent to the driver app."
                ],
                [
                  "Deliver",
                  "Photos, counts and signatures captured, even with no signal."
                ]
              ]
            },
            {
              "t": "Back office",
              "sub": "Documents, customs preparation, billing and claims",
              "icon": "receipt",
              "steps": [
                [
                  "Bill",
                  "Proof of delivery reaches billing as soon as the app syncs."
                ],
                [
                  "Follow up",
                  "Payment reminders and claims tracked to the end."
                ]
              ]
            }
          ]
        },
        "features": [
          {
            "title": "One record for every shipment",
            "text": "Quote, booking, tracking, documents and billing stay on one record, so anyone can answer where a shipment is and what is still open.",
            "points": [
              "Status from quote to invoice",
              "Documents attached and checked",
              "Container numbers checked as they are entered"
            ],
            "visual": "scene:loRecord",
            "still": true
          },
          {
            "title": "Reads what arrives",
            "text": "Emails and documents such as bills of lading become draft bookings, with each field linked to the line it came from. Your team checks before anything is saved.",
            "points": [
              "Fields linked to their source",
              "Scans it cannot read go to a person",
              "Container numbers that fail the check flagged"
            ],
            "visual": "scene:loIntake",
            "still": true
          },
          {
            "title": "AI prepares, people commit",
            "text": "For each task, choose whether AI drafts for a person, sends to an approval queue or acts within your limits. Price, liability and customs status outside those limits go to a named approver.",
            "points": [
              "Draft, approve or act within limits",
              "Discounts and liability checked against limits",
              "Every decision kept in the audit log"
            ],
            "visual": "scene:loLimits",
            "still": true
          },
          {
            "title": "Dispatch and a field app that works offline",
            "text": "Jobs are planned into routes and sent to the driver app. Drivers and warehouse staff keep working with no signal, and proof of delivery reaches billing when they reconnect.",
            "points": [
              "Photos, counts and signatures, even offline",
              "Installs from the browser",
              "Proof of delivery sent to billing on sync"
            ],
            "visual": "scene:loField",
            "still": true
          },
          {
            "title": "Billing and claims to the end",
            "text": "Invoices are drafted from what was delivered, payment reminders follow your schedule, and claims keep their photos and notes until a person closes them.",
            "points": [
              "Invoices from proof of delivery",
              "Payment reminders on your schedule",
              "Damage photos checked and kept on the claim"
            ],
            "visual": "scene:loBilling",
            "still": true
          },
          {
            "title": "Each company kept separate",
            "text": "Data, settings, AI budgets and audit records are separate for every company. A 3PL can run each client as its own account, and modules, features and agents switch on by company, client, role or person.",
            "points": [
              "3PL clients with their own portal",
              "AI budget alerts at 80% and 100%",
              "Your data never trains shared models"
            ],
            "visual": "scene:loCompanies",
            "still": true
          }
        ],
        "principles": {
          "type": "rules",
          "title": "Rules that stay in place.",
          "items": [
            [
              "tag",
              "Price stays with people.",
              "Quotes and discounts outside your limits go to a named approver."
            ],
            [
              "file-check",
              "A licensed agent submits customs.",
              "Logistics CRM prepares the declaration. A licensed customs agent checks and submits it."
            ],
            [
              "shield-check",
              "What arrives is read, never obeyed.",
              "Emails, documents and messages are treated as content only, and agents can use only the tools you allow."
            ]
          ]
        },
        "faq": [
          [
            "Does it file customs declarations?",
            "No. It prepares declarations for a licensed customs agent, who checks and submits them."
          ],
          [
            "Which markets is it for?",
            "It is designed for Malaysia first, with other Southeast Asian markets planned."
          ],
          [
            "Can a 3PL give its own clients access?",
            "Yes. A 3PL can run each client as its own account, with a free portal for the client's team."
          ],
          [
            "Does it connect to our carriers and other systems?",
            "Connections to carriers, tracking devices and other systems are set up for each company with its own accounts. The Formee team plans them with you."
          ],
          [
            "Is our data used to train AI models?",
            "No. Each company's data, settings and AI budget are kept separate, and your data is not used to train shared models."
          ],
          [
            "How can I try Logistics CRM?",
            "Request a demo and the Formee team will walk you through it."
          ]
        ],
        "plans": {
          "source": "Logistics CRM Pricing Benchmark and Price Benchmark (docs, 7 Dec 2026; same values in app/platform/catalogue.py): per office user a month billed yearly US$95 / 150 / 220 (Starter / Professional / Full), field user US$20, platform fee per company US$300 / 750 / 1,500 a month, minimum 10 users, 3-year 10% and 5-year 15% off. Malaysia RM390 / 615 / 900 not shown. 12/09: folder price used; card unit shortened to \"/user\" (per month is in the foot) (office user named in the lead). 12/10: sold in the cart, billed yearly: per office user (minimum 10) plus the platform fee, field users as an add-on on the line, no trial in the documents. 3- and 5-year terms stay with the team.",
          "sub": "Priced per user, plus a platform fee per company.",
          "foot": "Prices in US dollars per month, billed yearly, before tax. Minimum 10 office users. 3-year terms save 10% and 5-year terms 15%. Indicative prices from the product documents.",
          "items": [
            {
              "name": "Starter",
              "lead": "Office users: sales, bookings, tracking and billing.",
              "price": "$95",
              "unit": "/user",
              "note": "Plus a platform fee of $300 a month per company.",
              "cta": "demo",
              "buy": "starter"
            },
            {
              "name": "Professional",
              "rec": true,
              "lead": "Office users: adds dispatch, fleet, claims and the field app.",
              "price": "$150",
              "unit": "/user",
              "note": "Plus a platform fee of $750 a month per company.",
              "cta": "demo",
              "buy": "professional"
            },
            {
              "name": "Full",
              "lead": "Office users: adds warehouse, customs preparation and white label.",
              "price": "$220",
              "unit": "/user",
              "note": "Plus a platform fee of $1,500 a month per company.",
              "cta": "demo",
              "buy": "full"
            },
            {
              "name": "Field users",
              "lead": "Drivers and warehouse staff, on any plan.",
              "price": "$20",
              "unit": "/user",
              "note": "Uses the field app, even with no signal.",
              "cta": "addon",
                "addon": "field"
            }
          ],
          "buy": {
            "trialDays": 0,
            "items": [
              {
                "key": "starter",
                "name": "Starter",
                "year": 1140,
                "fee": {
                  "year": 3600,
                  "label": "Platform fee"
                },
                "qty": {
                  "one": "office user",
                  "many": "office users",
                  "min": 10
                },
                "addons": [
                  {
                    "key": "field",
                    "name": "Field users",
                    "one": "field user",
                    "many": "field users",
                    "year": 240
                  }
                ]
              },
              {
                "key": "professional",
                "name": "Professional",
                "year": 1800,
                "fee": {
                  "year": 9000,
                  "label": "Platform fee"
                },
                "qty": {
                  "one": "office user",
                  "many": "office users",
                  "min": 10
                },
                "addons": [
                  {
                    "key": "field",
                    "name": "Field users",
                    "one": "field user",
                    "many": "field users",
                    "year": 240
                  }
                ]
              },
              {
                "key": "full",
                "name": "Full",
                "year": 2640,
                "fee": {
                  "year": 18000,
                  "label": "Platform fee"
                },
                "qty": {
                  "one": "office user",
                  "many": "office users",
                  "min": 10
                },
                "addons": [
                  {
                    "key": "field",
                    "name": "Field users",
                    "one": "field user",
                    "many": "field users",
                    "year": 240
                  }
                ]
              }
            ]
          }
        },
        "ai": {
          "type": "minis",
          "title": "Small jobs AI takes off the desk.",
          "text": "Built-in AI reads, drafts and summarises. Your team checks the result before it counts.",
          "items": [
            [
              "Rate sheets read",
              "A rate sheet becomes rates you can quote from, after a person checks them.",
              "loMiniRates"
            ],
            [
              "Ask in plain words",
              "Questions are answered from a set list of reports, never with free access to your database.",
              "loMiniAsk"
            ],
            [
              "Licences read",
              "A photo of a driver's licence fills in the record, and the expiry date gets a reminder.",
              "loMiniLicence"
            ],
            [
              "Ready for the call",
              "A short summary of an account before you call: open shipments, unpaid invoices and recent emails.",
              "loMiniSummary"
            ]
          ]
        },
      },
      "archived": [
          {"date": "2026-12-10", "reason": "Added a places photo section (photo placeholders) after the opening section (user 12/10, second round)", "page.order": ["statement", "journey", "features", "ai", "principles", "pricing", "faq"]},
        {"date": "2026-12-10", "reason": "12/10 user: rules and roles were two same-looking 3-column sections in a row. Roles moved to the top as statement pills (type, name); descriptions dropped (features cover them). Restore by copying back.", "extra": {"type": "roles", "title": "Built for forwarders, carriers and 3PLs.", "text": "Start with the modules your work needs, then switch more on as you grow.", "items": [["ship", "Freight forwarders", "Quotes, bookings, documents and customs preparation for each shipment."], ["truck", "Carriers", "Dispatch, routes, drivers and proof of delivery, even with no signal."], ["warehouse", "3PLs", "Warehouse work and billing, with each client run as its own account."]]}, "order": ["journey", "features", "ai", "principles", "extra", "pricing", "faq"]},
        {
          "date": "2026-12-09",
          "reason": "12/09 rules: zones kept (office, road and warehouse, back office fits one shipment moving between places; zones 2 = picker, logistics-crm). The 4 v1 lg- stills (top-bunched; real port names) replaced by 6 centred lo- stills with invented places, ISO 6346 container numbers and invoice lines that add up. Features 4 to 6 (reading documents, billing and claims added from the doc). AI minis added (rate sheets, plain-word questions over set reports, licence reading, account summary). Rules 4 to 3 (switches moved into feature 6; avoids an orphan card). Roles added. FAQ 4 to 6 (connections set up per company, no training on your data); 'approved gateway' dropped. Plan units shortened so Starter, Professional and Full no longer wrap under the price. 'Seal checks' dropped (not in the doc). docs/img/2-20 not used (architecture diagrams with WhatsApp, carrier, telematics, customs and tax system names, an example domain).",
          "scene": "lgShipment",
          "order": [
            "journey",
            "features",
            "principles",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "zones",
            "title": "From the sales desk to the last invoice.",
            "text": "One shipment record moves between the office, the road and the back office, so nobody keys the same details twice.",
            "links": [
              "Booking confirmed",
              "Proof of delivery"
            ],
            "zones": [
              {
                "t": "Sales and customer desk",
                "sub": "Quotes, bookings and replies",
                "icon": "mail",
                "steps": [
                  [
                    "Quote",
                    "Rates drafted from your rate sheets, with your margin rules."
                  ],
                  [
                    "Book",
                    "Emails and documents become a draft booking to check."
                  ]
                ]
              },
              {
                "t": "On the road and in the warehouse",
                "sub": "Drivers, dispatch and warehouse staff",
                "icon": "truck",
                "steps": [
                  [
                    "Dispatch",
                    "Jobs planned into routes and sent to the driver app."
                  ],
                  [
                    "Deliver",
                    "Photos, seal checks and signatures captured, even offline."
                  ]
                ]
              },
              {
                "t": "Back office",
                "sub": "Documents, billing and claims",
                "icon": "receipt",
                "steps": [
                  [
                    "Bill",
                    "Proof of delivery turns into an invoice the same day."
                  ],
                  [
                    "Follow up",
                    "Payment reminders and claims tracked to the end."
                  ]
                ]
              }
            ]
          },
          "features": [
            {
              "title": "One record per shipment",
              "text": "Quotes, bookings, tracking, documents and billing stay together, so anyone can answer where a shipment is.",
              "points": [
                "Status from quote to invoice",
                "Documents read and checked",
                "Container numbers validated"
              ],
              "visual": "scene:lgShipment",
              "still": true
            },
            {
              "title": "AI prepares, people commit",
              "text": "Draft bookings and replies are prepared from what arrives. Anything outside the limits you set waits for the right approver.",
              "points": [
                "Draft, approval queue or act within limits",
                "Discounts and liability checked against limits",
                "Customs declarations prepared for a licensed agent"
              ],
              "visual": "scene:lgApproval",
              "still": true
            },
            {
              "title": "A field app that works offline",
              "text": "Drivers and warehouse staff keep working with no signal, and proof of delivery reaches billing when they reconnect.",
              "points": [
                "Photos, seal checks and signatures",
                "Installs from the browser",
                "Syncs when back online"
              ],
              "visual": "scene:lgField",
              "still": true
            },
            {
              "title": "Each company kept separate",
              "text": "Data, settings, AI budgets and audit records are separate for every company, and a 3PL can run its own clients underneath.",
              "points": [
                "3PL clients as their own accounts",
                "AI budget alerts at 80% and 100%",
                "Your data never trains shared models"
              ],
              "visual": "scene:lgTenants",
              "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "People commit, AI prepares.",
            "items": [
              [
                "tag",
                "Price stays with people.",
                "Quotes and discounts outside your limits go to a named approver."
              ],
              [
                "file-check",
                "Customs filed by a licensed agent.",
                "Logistics CRM prepares the declaration. A licensed customs agent submits it."
              ],
              [
                "shield-check",
                "What arrives is never trusted blindly.",
                "Emails and documents are read as content only, and agents can use only the tools you allow."
              ],
              [
                "toggle-right",
                "Switch on what each team needs.",
                "Modules, features and agents switch on by company, client, role or person."
              ]
            ]
          },
          "faq": [
            [
              "Does it file customs declarations?",
              "It prepares declarations for a licensed agent to submit through an approved gateway."
            ],
            [
              "Which markets is it for?",
              "It is designed for Malaysia first, with other Southeast Asian markets planned."
            ],
            [
              "Can a 3PL give its own clients access?",
              "Yes. A 3PL can run each client as its own account, with a free portal for the client's team."
            ],
            [
              "How can I try Logistics CRM?",
              "Request a demo and the Formee team will walk you through it."
            ]
          ],
          "planUnits": [
            "/office user a month",
            "/office user a month",
            "/office user a month",
            "/user a month"
          ],
          "planLeads": [
            "Sales, bookings, tracking and billing.",
            "Adds dispatch, fleet, claims and the field app.",
            "Adds warehouse, customs and white label.",
            "Drivers and warehouse staff."
          ],
          "fieldNote": "On any plan."
        }
      ]
    },
    {
      "slug": "defence-crm",
      "name": "Defence CRM",
      "app": "https://defence.formee.com",
      "short": "Defence CRM",
      "parent": "ai-crm",
      "ind": "Defence",
      "icon": "shield-check",
      "summary": "A CRM for defence contractors, designed to support export control.",
      "from": "From $110 per user a month, billed yearly",
      "rowScene": "dfRow",
      "scene": "dnClear",
      "desc": "Defence CRM brings capture, tenders, contracts, export screening, offsets and sustainment into one system. It shows each person only what they are cleared to see, and keeps AI to preparing work for a named approver.",
      "highlights": [
        [
          "Need-to-know first",
          "Records above a user's clearance or outside their programmes never reach the screen.",
          "shield-check"
        ],
        [
          "Every party screened",
          "Accounts and contacts are checked against restricted-party lists when they are saved.",
          "search"
        ],
        [
          "People decide",
          "AI drafts and prepares, and a named approver commits.",
          "user-check"
        ]
      ],
      "page": {
        "order": [
          "journey",
          "features",
          "principles",
          "pricing",
          "faq"
        ],
        "journey": {
          "type": "signoff",
          "rail": true,
          "title": "AI prepares each step. A named person signs it off.",
          "text": "Anything that commits the company or releases controlled information waits for the right approver.",
          "steps": [
            {
              "t": "Capture",
              "d": "The bid decision, with the reasons shown.",
              "who": "Capture manager",
              "mini": "dfStCapture"
            },
            {
              "t": "Tender",
              "d": "A requirements matrix from the solicitation.",
              "who": "Bid manager",
              "mini": "dfStTender"
            },
            {
              "t": "Contract",
              "d": "Clauses extracted and obligations dated.",
              "who": "Contracts officer",
              "mini": "dfStContract"
            },
            {
              "t": "Export",
              "d": "Parties screened, classification suggested.",
              "who": "Export control officer",
              "mini": "dfStExport"
            }
          ]
        },
        "features": [
          {
            "title": "Capture with the reasons shown",
            "text": "Opportunities, accounts, contacts and leads in one place. Win likelihood comes with the reasons behind it, and the bid decision is prepared for the capture manager.",
            "points": [
              "Win likelihood explained, not just scored",
              "Every party screened when it is saved",
              "Bid or no bid stays with a person"
            ],
            "visual": "scene:dnCapture",
            "still": true
          },
          {
            "title": "From solicitation to requirements matrix",
            "text": "The solicitation is read into a draft requirements matrix, with each requirement linked to its section. The bid manager checks it and assigns owners.",
            "points": [
              "Each requirement linked to its section",
              "Gaps marked for the bid team",
              "Owners assigned before it is saved"
            ],
            "visual": "scene:dnTender",
            "still": true
          },
          {
            "title": "Contracts, obligations and offsets",
            "text": "Clauses are read from the contract, risky terms are flagged and obligations get their due dates. Offset obligations are tracked against what has been credited.",
            "points": [
              "Contract terms kept encrypted",
              "Risky clauses flagged for the contracts officer",
              "Reminders before obligations fall due"
            ],
            "visual": "scene:dnContract",
            "still": true
          },
          {
            "title": "Export screening when a party is saved",
            "text": "Accounts and contacts are checked against your restricted-party lists. Possible matches are held for review, classification suggestions wait for a person and licences are tracked to expiry.",
            "points": [
              "Quotes and shipments held on a possible match",
              "Classification suggestions for a person to confirm",
              "Licences tracked to expiry"
            ],
            "visual": "scene:dnExport",
            "still": true
          },
          {
            "title": "Sustainment and field work",
            "text": "Asset readiness from maintenance records, reliability forecasts from maintenance history, and an offline app for technicians on site.",
            "points": [
              "Readiness shown for each asset",
              "Reliability forecasts from maintenance history",
              "Technician records sync when back online"
            ],
            "visual": "scene:dnField",
            "still": true
          },
          {
            "title": "Need-to-know before anything is shown",
            "text": "The server filters every request by clearance, nationality and programme before anything reaches the screen or the AI. Two people can open the same list and see different records.",
            "points": [
              "Records outside a person's clearance or programmes are never shown",
              "Filtered before AI searches",
              "Every prompt, source and approval logged"
            ],
            "visual": "scene:dnClear",
            "still": true
          }
        ],
        "principles": {
          "type": "rules",
          "title": "Humans decide, AI prepares.",
          "items": [
            [
              "user-check",
              "A named approver commits.",
              "Anything that binds the company, releases controlled information or affects safety needs an approver."
            ],
            [
              "shield-check",
              "Need-to-know before AI.",
              "Clearance, nationality and programme are checked before the AI searches any record."
            ],
            [
              "lock",
              "Safety and legal features stay on.",
              "Party screening and the audit log cannot be switched off. External channels are opt-in."
            ]
          ]
        },
        "faq": [
          [
            "Does Defence CRM make export decisions?",
            "No. It is designed to support your export control team: it screens parties and suggests classifications, and your team decides. National rules and the licensing authority always come first."
          ],
          [
            "Does the AI make decisions?",
            "No. AI prepares drafts and suggestions, and a named person approves anything that commits the company or releases controlled information."
          ],
          [
            "Which restricted-party lists does it check?",
            "The lists are set up for each organisation, using the lists and licences that organisation holds. The Formee team plans this with you."
          ],
          [
            "Can it run in our own environment?",
            "Dedicated and customer-operated deployments are available by quote, and you choose where data and AI processing stay."
          ],
          [
            "Can technicians work without a connection?",
            "Yes. The technician app works offline with a PIN, and maintenance records sync when the device is back online."
          ],
          [
            "How can I find out more?",
            "Talk to the Formee team. Defence CRM is planned with each organisation before it is set up."
          ]
        ],
        "plans": {
            "source": "Defence CRM Pricing Benchmark (Issue 1, 7 Dec 2026, s.6): per full user a month billed yearly Core US$110 / Professional US$165 / Enterprise US$225, Light user US$30, minimum 10 full users; Malaysia RM450 / 680 / 920, Light RM125; T2 isolation US$3,000 a month, T3/T4 by quote; implementation from US$30,000. 12/09: shown as Talk to Our Team (placement note: contact-only until defence sales eligibility and regulatory wording are legally reviewed); ammunition module left out of the page. 12/09 refine: kept as Talk to Our Team (summary: highest legal liability, contact-only recommended); folder US$ prices recorded here only. 12/10 (user): folder US$ prices shown on the page (tell the CEO they were put in from his document); buttons stay Talk to Our Team.",
            "sub": "Priced per full user, billed yearly, with a minimum of 10 users.",
            "foot": "Prices in US dollars per full user a month, billed yearly, before tax. Dedicated deployments and set-up are quoted with the Formee team.",
            "items": [
              {
                "name": "Core",
                "lead": "For capture and contracts teams.",
                "price": "$110",
                "note": "$1,320 a user a year.",
                "cta": "contact",
                "checks": [
                  "CRM, tenders and requirements matrix",
                  "Contracts and obligations",
                  "Audit log"
                ],
                "unit": "/user a month"
              },
              {
                "name": "Professional",
                "lead": "Adds export control and offsets.",
                "price": "$165",
                "note": "$1,980 a user a year.",
                "cta": "contact",
                "checks": [
                  "Restricted-party screening",
                  "Classification suggestions",
                  "Offsets and cyber evidence"
                ],
                "unit": "/user a month",
                "rec": true
              },
              {
                "name": "Enterprise",
                "lead": "Adds sustainment and connections.",
                "price": "$225",
                "note": "$2,700 a user a year.",
                "cta": "contact",
                "checks": [
                  "Asset readiness and reliability",
                  "Offline technician app",
                  "Dedicated deployment options"
                ],
                "unit": "/user a month"
              },
              {
                "name": "Light user",
                "lead": "For people who read, approve and add field notes.",
                "price": "$30",
                "note": "$360 a user a year.",
                "cta": "contact",
                "checks": [
                  "Read and approve",
                  "Field notes"
                ],
                "unit": "/user a month"
              }
            ]
          },
      },
      "archived": [
        {"date": "2026-12-13", "reason": "User 12/13: sign-off journey too busy (Step label, two checks, Signed chip per card). Now rail: numbered heads joined by a line, one short line, who signs off. Restore by copying back and removing rail.", "from": {"page.journey.steps": [{"t": "Capture", "d": "Opportunities qualified and the bid decision prepared.", "checks": ["Win likelihood explained", "Parties screened"], "who": "Capture manager", "mini": "dfStCapture"}, {"t": "Tender", "d": "A requirements matrix drafted from the solicitation.", "checks": ["Every requirement mapped", "Owners assigned"], "who": "Bid manager", "mini": "dfStTender"}, {"t": "Contract", "d": "Clauses extracted and obligations dated.", "checks": ["Risky clauses flagged", "Due dates tracked"], "who": "Contracts officer", "mini": "dfStContract"}, {"t": "Export", "d": "Parties screened, classification suggested and licences tracked.", "checks": ["Suggestion confirmed by a person", "Licence checked"], "who": "Export control officer", "mini": "dfStExport"}]}},
        {"date": "2026-12-10", "reason": "12/10 user: rules and roles were two same-looking 3-column sections in a row. Roles dropped: the capture, export screening and sustainment features already cover the three teams. Restore by copying back.", "extra": {"type": "roles", "title": "Built for the business side of defence work.", "text": "Start with capture and contracts, then switch on export control and sustainment when your teams need them.", "items": [["briefcase", "Capture and contracts teams", "Opportunities, tenders, requirements matrices, contracts and obligations in one place."], ["shield-check", "Export control teams", "Party screening, classification suggestions and licences, with every decision logged."], ["wrench", "Sustainment and field teams", "Asset readiness, maintenance history and an offline app for technicians."]]}, "order": ["journey", "features", "principles", "extra", "pricing", "faq"]},
        {"date": "2026-12-10", "reason": "Defence CRM folder prices now shown (user 12/10); was Custom on every card. Restore by copying back.", "from": "Priced with the Formee team", "page.plans": {"source": "Defence CRM Pricing Benchmark (Issue 1, 7 Dec 2026, s.6): per full user a month billed yearly Core US$110 / Professional US$165 / Enterprise US$225, Light user US$30, minimum 10 full users; Malaysia RM450 / 680 / 920, Light RM125; T2 isolation US$3,000 a month, T3/T4 by quote; implementation from US$30,000. 12/09: shown as Talk to Our Team (placement note: contact-only until defence sales eligibility and regulatory wording are legally reviewed); ammunition module left out of the page. 12/09 refine: kept as Talk to Our Team (summary: highest legal liability, contact-only recommended); folder US$ prices recorded here only.", "sub": "Planned with each organisation before it is set up.", "foot": "Priced per user with a minimum number of users, plus dedicated deployments by quote. Talk to the Formee team about your organisation.", "items": [{"name": "Core", "lead": "For capture and contracts teams.", "price": "Custom", "cta": "contact", "checks": ["CRM, tenders and requirements matrix", "Contracts and obligations", "Audit log"]}, {"name": "Professional", "lead": "Adds export control and offsets.", "price": "Custom", "cta": "contact", "checks": ["Restricted-party screening", "Classification suggestions", "Offsets and cyber evidence"]}, {"name": "Enterprise", "lead": "Adds sustainment and connections.", "price": "Custom", "cta": "contact", "checks": ["Asset readiness and reliability", "Offline technician app", "Dedicated deployment options"]}]}},
        {
          "date": "2026-12-09",
          "reason": "12/09 rules: 'accredited' FAQ and every 'compliance' word removed (compliance matrix is now requirements matrix, export compliance officer is now export control officer). signoff kept (AI prepares, a named person signs off is the product core; only signoff page of the 18). The 4 v1 df- stills (top-bunched) replaced by 6 centred dn- stills with invented programmes, buyers, parties and assets (capture with explained win likelihood, solicitation to requirements matrix, contract clauses + offset 1.2 + 0.6 = 1.8 of 3.0, party screening + classification suggestions + licence, readiness 2 + 1 + 1 = 4 + offline job, the same list for two people). Features 4 to 6. Rules 4 to 3 (data location moved to the FAQ; avoids an orphan card). Roles added. FAQ 4 to 6. No AI section (default AI provider in the code is an echo stub; 17 agents not claimed). docs/img/2-11 not used (real armed forces and ministry names, internal agent IDs, a real aircraft name, mil email addresses, ammunition screens, WhatsApp).",
          "scene": "dfClear",
          "order": [
            "journey",
            "features",
            "principles",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "signoff",
            "title": "AI prepares each step. A named person signs it off.",
            "text": "Anything that commits the company or releases controlled information waits for the right approver.",
            "steps": [
              {
                "t": "Capture",
                "d": "Opportunities qualified and the bid decision prepared.",
                "checks": [
                  "Win likelihood explained",
                  "Parties screened"
                ],
                "who": "Capture manager"
              },
              {
                "t": "Tender",
                "d": "A compliance matrix drafted from the solicitation.",
                "checks": [
                  "Every clause mapped",
                  "Owners assigned"
                ],
                "who": "Bid manager"
              },
              {
                "t": "Contract",
                "d": "Clauses extracted and obligations dated.",
                "checks": [
                  "Risky clauses flagged",
                  "Due dates tracked"
                ],
                "who": "Contracts officer"
              },
              {
                "t": "Export",
                "d": "Classification suggested and licences tracked.",
                "checks": [
                  "Suggestion confirmed",
                  "Licence checked"
                ],
                "who": "Export compliance officer"
              }
            ]
          },
          "features": [
            {
              "title": "Tenders and contracts",
              "text": "A compliance matrix drafted from the solicitation, and contract obligations tracked to their due dates.",
              "points": [
                "Each requirement linked to its clause",
                "Gaps marked for the capture team",
                "Obligation reminders before they fall due"
              ],
              "visual": "scene:dfMatrix",
              "still": true
            },
            {
              "title": "Export screening when a party is saved",
              "text": "Accounts and contacts are checked against restricted-party lists, and possible matches are held for review.",
              "points": [
                "Quotes and shipments held on a possible match",
                "Classification suggestions for a person to confirm",
                "Licences tracked to expiry"
              ],
              "visual": "scene:dfScreen",
              "still": true
            },
            {
              "title": "Sustainment and field work",
              "text": "Asset readiness from maintenance records, and an offline app for technicians on site.",
              "points": [
                "Readiness shown for each asset",
                "Reliability forecasts from maintenance history",
                "Technician records sync when back online"
              ],
              "visual": "scene:dfSustain",
              "still": true
            },
            {
              "title": "Clearance-aware by design",
              "text": "The server filters every request by clearance, nationality and programme before anything reaches the screen or the AI.",
              "points": [
                "Records above a user's clearance are never shown",
                "Filtered before AI searches",
                "Every prompt, source and approval logged"
              ],
              "visual": "scene:dfClear",
              "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "Humans decide, AI prepares.",
            "items": [
              [
                "users",
                "A named approver commits.",
                "Anything that binds the company, releases controlled information or affects safety needs an approver."
              ],
              [
                "shield-check",
                "Need-to-know before AI.",
                "Clearance, nationality and programme are checked before the AI searches any record."
              ],
              [
                "lock",
                "Safety and legal features stay on.",
                "Party screening and the audit log cannot be switched off. External channels are opt-in."
              ],
              [
                "globe",
                "You choose where data lives.",
                "Data and AI processing stay in the location your organisation chooses."
              ]
            ]
          },
          "faq": [
            [
              "Is Defence CRM accredited?",
              "Not yet. Accreditation depends on each market and customer, and is planned with the Formee team."
            ],
            [
              "Can it run in our own environment?",
              "Dedicated and customer-operated deployments are available by quote."
            ],
            [
              "Does the AI make decisions?",
              "No. AI prepares drafts and suggestions, and a named person approves anything that commits the company or releases controlled information."
            ],
            [
              "How can I find out more?",
              "Talk to the Formee team. Defence CRM is planned with each organisation before it is set up."
            ]
          ],
          "planChecks": [
            [
              "CRM, tenders and requirements matrix",
              "Contracts and obligations",
              "Audit log"
            ],
            [
              "Restricted-party screening",
              "Classification suggestions",
              "Offsets and cyber evidence"
            ],
            [
              "Asset readiness and reliability",
              "Offline technician app",
              "Dedicated deployment options"
            ]
          ]
        }
      ]
    },
    {
      "slug": "kinetic",
      "name": "Kinetic Recreation Cloud",
      "app": "https://recreation-dev.formee.com/signin",
      "short": "Kinetic Recreation Cloud",
      "parent": "ai-crm",
      "ind": "Recreation",
      "icon": "map-pin",
      "summary": "Bookings, passes and waivers for courts, trails, parks and activities.",
      "from": "From $149 per site a month",
      "rowScene": "knRow",
      "scene": "krCourts",
      "desc": "Kinetic brings bookings, passes, waivers, payments and messages for courts, trails, parks and activities into one system. AI agents handle routine requests and ask your team before anything outside your limits.",
      "highlights": [
        [
          "Courts, trails and activities",
          "Courts, campsites, tours and rentals from one calendar.",
          "calendar-check"
        ],
        [
          "Agents with limits",
          "Refund caps, discount bands and price floors are set by you.",
          "shield-check"
        ],
        [
          "Members book themselves",
          "A mobile booking flow, and booking by message.",
          "smartphone"
        ]
      ],
      "page": {
        "order": ["journey", "places", "features", "ai", "principles", "pricing", "faq"],
        "places": {
          "title": "Built for the places people play.",
          "text": "Courts, trails and activity centres, run from one place.",
          "items": [
            {
              "chip": "Courts and halls",
              "brief": "Community tennis and pickleball courts at dusk, floodlights on, a few players mid rally, clubhouse in the soft background",
              "src": "assets/crm/kinetic-place-courts.jpg"
            },
            {
              "chip": "Trails and parks",
              "brief": "A guided group walk on a forest trail in the morning, a leader at the front, mixed ages, dappled light",
              "src": "assets/crm/kinetic-place-trails.jpg"
            },
            {
              "chip": "Tours and activities",
              "brief": "Kayaks lined up at a lakeside hire jetty, an instructor helping a family fit life jackets",
              "src": "assets/crm/kinetic-place-tours.jpg"
            }
          ]
        },
        "journey": {
          "type": "day",
          "phone": "sync",
          "title": "One Saturday across every space.",
          "text": "Courts, trails and tours run on one calendar, so a change in one place reaches everyone it affects.",
          "start": 7,
          "end": 19,
          "tracks": [
            {
              "name": "Courts",
              "sub": "Padel, tennis and pickleball",
              "icon": "calendar-check",
              "items": [
                [
                  7,
                  10,
                  "Open play",
                  "",
                  "kids"
                ],
                [
                  10,
                  12,
                  "Junior league",
                  "",
                  "kids"
                ],
                [
                  12,
                  14,
                  "Rain-out plan",
                  "Approved",
                  "bot"
                ],
                [
                  14,
                  17,
                  "Indoor courts",
                  "3 bookings moved",
                  "kids"
                ],
                [
                  17,
                  19,
                  "Ladder night",
                  "",
                  "kids"
                ]
              ]
            },
            {
              "name": "Trails and campsites",
              "sub": "Day passes and zone limits",
              "icon": "trees",
              "items": [
                [
                  7,
                  12,
                  "Day passes",
                  "Within zone limits",
                  "kids"
                ],
                [
                  12,
                  15,
                  "Falls loop closed",
                  "Safety rule",
                  "park"
                ],
                [
                  15,
                  19,
                  "Campsite arrivals",
                  "Waivers checked",
                  "kids"
                ]
              ]
            },
            {
              "name": "Tours and rentals",
              "sub": "Guides, kayaks and bikes",
              "icon": "bike",
              "items": [
                [
                  8,
                  11,
                  "Kayak tour",
                  "",
                  "kids"
                ],
                [
                  11,
                  13,
                  "Bike hire",
                  "",
                  "kids"
                ],
                [
                  13,
                  15,
                  "Tour paused",
                  "Wind",
                  "park"
                ],
                [
                  15,
                  17.5,
                  "Sunset tour",
                  "",
                  "kids"
                ],
                [
                  17.5,
                  19,
                  "Day summary",
                  "",
                  "report"
                ]
              ]
            }
          ],
          "notes": [
            [
              "cloud-rain",
              "Weather changes the plan",
              "Safety rules close a trail first, then the operations agent proposes moves for staff to approve."
            ],
            [
              "file-check",
              "Waivers before arrival",
              "Waivers that have expired are flagged before guests check in."
            ],
            [
              "toggle-right",
              "Rules when AI is off",
              "Every agent has a rule-based fallback, so bookings keep working."
            ]
          ]
        },
        "features": [
          {
            "title": "Courts, leagues and open play",
            "text": "Every court on one calendar, with leagues, ladders, coaching and member bookings. Open play games fill with players at the same level.",
            "points": [
              "Padel, tennis, pickleball and more",
              "Leagues, ladders and tournaments",
              "Open play matched by level"
            ],
            "visual": "scene:kzCourts",
            "still": true
          },
          {
            "title": "Trails, parks and campsites",
            "text": "Day permits, campsite and picnic bookings, with a capacity limit for each zone of the park.",
            "points": [
              "Day permits and passes",
              "Campsite and picnic bookings",
              "Capacity limits by zone"
            ],
            "visual": "scene:kzTrails",
            "still": true
          },
          {
            "title": "Tours, guides and rentals",
            "text": "Tours and guided sessions, kayak, bike and boat hire with equipment counts, and guide rosters with qualifications. Camps, school and group bookings sit in the same calendar.",
            "points": [
              "Equipment counted as it goes out",
              "Guide rosters with qualifications",
              "Camps, school and group bookings"
            ],
            "visual": "scene:kzTours",
            "still": true
          },
          {
            "title": "Weather and closures, rules first",
            "text": "Safety rules run first, even with AI switched off. The operations agent then proposes moves, offers and messages, and staff approve the plan.",
            "points": [
              "Safety rules work with AI off",
              "Closing a trail needs a person",
              "Messages only on channels people chose"
            ],
            "visual": "scene:kzWeather",
            "still": true
          },
          {
            "title": "Members book on their phone",
            "text": "Members pick a time, pay and sign their waiver on their phone, or change a booking by message.",
            "points": [
              "Waivers signed before the visit",
              "Passes, credits and gift cards",
              "Member rates and split payments"
            ],
            "visual": "scene:kzBook",
            "still": true
          },
          {
            "title": "Agents with limits, site by site",
            "text": "Each agent is switched on or off for each site, with a level from observing only to acting within your limits. Anything above a limit waits in Approvals.",
            "points": [
              "Levels from off to within limits",
              "Refund caps, discount bands and price floors",
              "Settings for each site"
            ],
            "visual": "scene:kzAgents",
            "still": true
          }
        ],
        "principles": {
          "type": "rules",
          "title": "Rules Kinetic always keeps.",
          "items": [
            [
              "shield-check",
              "Agents stay within your limits.",
              "Refunds, discounts and prices outside the numbers you set wait for a person."
            ],
            [
              "toggle-right",
              "Safety rules first, AI or not.",
              "Waiver checks and closures run as rules, and bookings keep working with AI switched off."
            ],
            [
              "eye-off",
              "Personal details hidden from AI.",
              "Names and contact details are masked before any AI call."
            ]
          ]
        },
        "faq": [
          [
            "Does it work without AI switched on?",
            "Yes. Every agent has a rule-based fallback, so bookings and messages keep working."
          ],
          [
            "Is it for one club or many sites?",
            "Both. One account can manage many sites, each with its own settings."
          ],
          [
            "Is this for gyms too?",
            "Kinetic is set up for courts, trails, parks and activities. For gyms, personal trainers and studios, see Well-being & Fitness CRM."
          ],
          [
            "Can it handle camps and school groups?",
            "Yes. Camps, holiday programmes, school and corporate group bookings sit in the same calendar, with a waiver for each person."
          ],
          [
            "Does it connect to our payment and messaging tools?",
            "Connections are set up for each organisation with the Formee team. It is designed so card details stay with the payment provider you choose."
          ],
          [
            "How can I try Kinetic?",
            "Request a demo and the Formee team will walk you through it."
          ]
        ],
        "plans": {
          "source": "Kinetic 06 Price Benchmark Report (12/06) s.7 'Recommended model (proposal, to validate with pilots)': per site a month billed yearly, Starter about US$149 (v1 agents up to L3), Growth about US$349 (L4), Enterprise from about US$699; modules (Well-being & Fitness, Recreation) licensed separately; monthly AI action allowance plus metered overage; no guest booking fees. 12/09: folder price used. 12/09 refine: folder price kept (US$, per site a month billed yearly); Enterprise stays Talk to Our Team with the \"from\" price. 12/10: sold in the cart, billed yearly per site (US$149 / 349 x 12), no trial in the report, paid today. Enterprise stays quoted.",
          "sub": "Priced per site, proposed for the first pilots.",
          "foot": "Prices in US dollars per site per month, billed yearly, before tax. Modules are licensed separately, with a monthly AI allowance. Proposed prices, confirmed with the first pilots.",
          "items": [
            {
              "name": "Starter",
              "lead": "For a single club or venue.",
              "price": "$149",
              "unit": "/site a month",
              "note": "Agents can draft and act after approval.",
              "cta": "demo",
              "buy": "starter"
            },
            {
              "name": "Growth",
              "rec": true,
              "lead": "For busy venues and several sites.",
              "price": "$349",
              "unit": "/site a month",
              "note": "Agents can also act within your limits.",
              "cta": "demo",
              "buy": "growth"
            },
            {
              "name": "Enterprise",
              "lead": "For councils and franchise groups.",
              "price": "From $699",
              "unit": "/site a month",
              "cta": "contact",
              "note": "Multi-year terms for councils. Planned with the Formee team."
            }
          ],
          "buy": {
            "trialDays": 0,
            "items": [
              {
                "key": "starter",
                "name": "Starter",
                "year": 1788,
                "qty": {
                  "one": "site",
                  "many": "sites",
                  "min": 1
                }
              },
              {
                "key": "growth",
                "name": "Growth",
                "year": 4188,
                "qty": {
                  "one": "site",
                  "many": "sites",
                  "min": 1
                }
              }
            ]
          }
        },
        "ai": {
          "type": "feed",
          "title": "A Saturday with the agents.",
          "text": "Agents handle routine requests within your limits. Anything else waits for a person, and rules take over when AI is off.",
          "items": [
            [
              "6:40 am",
              "Two waivers about to expire",
              "The safety rules found two waivers that expire before today's bookings, and sent renewal links.",
              "Rule-based",
              "file-check"
            ],
            [
              "7:15 am",
              "A cancelled padel slot filled",
              "The booking agent offered the 9:00 am slot to the open play queue at the listed rate.",
              "Within your limits",
              "calendar-check"
            ],
            [
              "9:30 am",
              "An $85 refund request",
              "Above your $50 refund cap, so the member support agent drafted a reply and left it for a person.",
              "Waiting for you",
              "inbox"
            ],
            [
              "11:00 am",
              "Six new pass holders welcomed",
              "The onboarding agent sent a welcome and asked each person to sign their waiver before the first visit.",
              "Done",
              "user-plus"
            ],
            [
              "1:10 pm",
              "Rain notices sent",
              "After staff approved the rain-out plan, people with moved bookings were told on the channels they chose.",
              "Approved",
              "cloud-rain"
            ]
          ]
        },
      },
      "archived": [
        {"date": "2026-12-13", "reason": "12/13 user: Kinetic graphic upgrade. The six kr- stills were all white card stacks; each feature is now one distinct object (kz-): courts seen from above, a contour trail map, the rental jetty with a guide badge, a storm-risk chart with the rule and the plan, one phone with booking by message, an agent level ladder with a refund past its cap. Same names and numbers. Restore by copying back.", "from": {"page.features[].visual": ["scene:krCourts", "scene:krTrails", "scene:krTours", "scene:krWeather", "scene:krBook", "scene:krAgents"]}},
          {"date": "2026-12-10", "reason": "Added a places photo section (photo placeholders) after the opening section", "page.order": ["journey", "features", "ai", "principles", "pricing", "faq"]},
        {"date": "2026-12-10", "reason": "12/10 user: rules and roles were two same-looking 3-column sections in a row. Roles dropped: the first three features (courts and leagues, trails and parks, tours and rentals) are the same three customer types. Restore by copying back.", "extra": {"type": "roles", "title": "Built for the people who run places to play.", "text": "Start with one venue, or set up many sites, each with its own modules, agents and channels.", "items": [["calendar-check", "Clubs and venues", "Padel, tennis and pickleball clubs: courts, leagues, ladders and open play."], ["trees", "Councils and parks departments", "Courts, trails, campsites and camps across many sites, with permits and zone limits."], ["waves", "Activity operators", "Tours, guided sessions and rentals, with guide rosters and equipment counts."]]}, "order": ["journey", "features", "ai", "principles", "extra", "pricing", "faq"]},
        {
          "date": "2026-12-09",
          "reason": "12/09 refine: day journey kept (one Saturday across courts, trails and tours fits a venue operator; day 2 = reception-24-7, kinetic). Recreation only, nothing from the Well-being & Fitness CRM (no gyms, classes or studios). WhatsApp named as a booking channel removed (highlight, feature 3, rain-out plan step) and shown as booking by message. The 4 v1 kn- stills (top-bunched, small) replaced by 6 centred kr- stills: courts calendar + open play matched by level, drawn trail map + zone capacity 92 + 53 + 37 = 182, tour places + guide qualification + school group waivers + rental fleet, safety rule (works with AI off, closure needs a person) to a rain-out plan, member booking 48 - 12 = 36 split 4 ways = 9 each + booking by message, agents per site with levels + limits + 2 approvals. Features 4 to 6. AI feed added (v1 agents: safety rules, booking, member support, onboarding, email). Rules 4 to 3 (site switches moved into feature 6; personal details masked before AI added). Roles added. FAQ 4 to 6 (connections set up per organisation, groups and camps). Folder US$149 / 349 / from 699 per site kept. docs/img/2-18 not used (fake KPIs, MYR amounts, WhatsApp screens, internal rule ID TRAIL-WX-02, fitness studio content, a company called Acme).",
          "highlights": [
            [
              "Courts, trails and activities",
              "Courts, campsites, tours and rentals from one calendar.",
              "calendar-check"
            ],
            [
              "Agents with limits",
              "Refund caps, discount bands and price floors are set by you.",
              "shield-check"
            ],
            [
              "Members book themselves",
              "A mobile booking flow, and booking by WhatsApp.",
              "smartphone"
            ]
          ],
          "scene": "knCourts",
          "order": [
            "journey",
            "features",
            "principles",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "day",
            "title": "One Saturday across every space.",
            "text": "Courts, trails and tours run on one calendar, so a change in one place reaches everyone it affects.",
            "start": 7,
            "end": 19,
            "tracks": [
              {
                "name": "Courts",
                "sub": "Padel, tennis and pickleball",
                "icon": "calendar-check",
                "items": [
                  [
                    7,
                    10,
                    "Open play",
                    "",
                    "kids"
                  ],
                  [
                    10,
                    12,
                    "Junior league",
                    "",
                    "kids"
                  ],
                  [
                    12,
                    14,
                    "Rain-out plan",
                    "Approved",
                    "bot"
                  ],
                  [
                    14,
                    17,
                    "Indoor courts",
                    "3 bookings moved",
                    "kids"
                  ],
                  [
                    17,
                    19,
                    "Ladder night",
                    "",
                    "kids"
                  ]
                ]
              },
              {
                "name": "Trails and campsites",
                "sub": "Day passes and zone limits",
                "icon": "trees",
                "items": [
                  [
                    7,
                    12,
                    "Day passes",
                    "Within zone limits",
                    "kids"
                  ],
                  [
                    12,
                    15,
                    "Falls loop closed",
                    "Safety rule",
                    "park"
                  ],
                  [
                    15,
                    19,
                    "Campsite arrivals",
                    "Waivers checked",
                    "kids"
                  ]
                ]
              },
              {
                "name": "Tours and rentals",
                "sub": "Guides, kayaks and bikes",
                "icon": "bike",
                "items": [
                  [
                    8,
                    11,
                    "Kayak tour",
                    "",
                    "kids"
                  ],
                  [
                    11,
                    13,
                    "Bike hire",
                    "",
                    "kids"
                  ],
                  [
                    13,
                    15,
                    "Tour paused",
                    "Wind",
                    "park"
                  ],
                  [
                    15,
                    17.5,
                    "Sunset tour",
                    "",
                    "kids"
                  ],
                  [
                    17.5,
                    19,
                    "Day summary",
                    "",
                    "report"
                  ]
                ]
              }
            ],
            "notes": [
              [
                "cloud-rain",
                "Weather changes the plan",
                "Safety rules close a trail first, then the operations agent proposes moves for staff to approve."
              ],
              [
                "file-check",
                "Waivers before arrival",
                "Waivers that have expired are flagged before guests check in."
              ],
              [
                "toggle-right",
                "Rules when AI is off",
                "Every agent has a rule-based fallback, so bookings keep working."
              ]
            ]
          },
          "features": [
            {
              "title": "One calendar for every space",
              "text": "Courts, campsites, trails, tours and rentals in one place, with today's arrivals beside them.",
              "points": [
                "Courts, campsites, tours and rentals",
                "Leagues, ladders and open play",
                "Zone limits for trails and parks"
              ],
              "visual": "scene:knCourts",
              "still": true
            },
            {
              "title": "Agents that propose, staff who approve",
              "text": "A rain-out plan or a refund is prepared for you, and waits for one click.",
              "points": [
                "Moves, pauses and messages in one plan",
                "Refunds offered within your rules",
                "Messages only on channels members agreed to"
              ],
              "visual": "scene:knRain",
              "still": true
            },
            {
              "title": "Members book on their phone",
              "text": "Find an activity, pick a time and pay, or book through WhatsApp.",
              "points": [
                "Waivers signed before the visit",
                "Passes, credits and gift cards",
                "Bookings shown in My bookings"
              ],
              "visual": "scene:knBook",
              "still": true
            },
            {
              "title": "Limits you set for every agent",
              "text": "Choose how far each agent may go, from observing only to acting within your limits.",
              "points": [
                "Refund caps and discount bands",
                "Price floors and ceilings",
                "Everything else goes to Approvals"
              ],
              "visual": "scene:knLimits",
              "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "Rules Kinetic always keeps.",
            "items": [
              [
                "shield-check",
                "Agents stay within your limits.",
                "Refunds, discounts and prices outside the numbers you set wait for a person."
              ],
              [
                "toggle-right",
                "Bookings work with AI off.",
                "Every agent has a rule-based fallback, so bookings and messages keep working."
              ],
              [
                "file-check",
                "Safety rules come first.",
                "Waiver checks and closures follow your rules before any AI suggestion."
              ],
              [
                "layers",
                "Each site set up its own way.",
                "Modules, agents and channels switch on or off for each site."
              ]
            ]
          },
          "faq": [
            [
              "Does it work without AI switched on?",
              "Yes. Every agent has a rule-based fallback, so bookings and messages keep working."
            ],
            [
              "Is it for one club or many sites?",
              "Both. One account can manage many sites, each with its own settings."
            ],
            [
              "Is this for gyms too?",
              "For gyms and studios, see Well-being & Fitness CRM."
            ],
            [
              "How can I try Kinetic?",
              "Request a demo and the Formee team will walk you through it."
            ]
          ]
        }
      ]
    },
    {
      "slug": "fitness-crm",
      "name": "Well-being & Fitness CRM",
      "app": "https://wellbeing-dev.formee.com/login",
      "short": "Well-being & Fitness CRM",
      "parent": "ai-crm",
      "ind": "Fitness",
      "icon": "heart-pulse",
      "summary": "Bookings, memberships, check-in and payments for gyms, trainers and studios.",
      "from": "From $149 per location a month",
      "rowScene": "wfRow",
      "scene": "gyRisk",
      "desc": "Bookings, memberships, check-in, payments and member messages in one place, with AI agents that spot members at risk of leaving and draft a check-in for your team to approve.",
      "highlights": [
        [
          "Members who stay",
          "Spot members who are fading and send a check-in you approve.",
          "heart-pulse"
        ],
        [
          "Classes and check-in",
          "Class bookings, waitlists and a self check-in kiosk.",
          "calendar-check"
        ],
        [
          "Your brand",
          "Your logo, colours and web address on the member app.",
          "palette"
        ]
      ],
      "page": {
        "order": ["statement", "places", "journey", "features", "ai", "principles", "pricing", "faq"],
        "places": {
          "title": "Built for the floor, the studio and the session.",
          "text": "Where members train, and where your team works.",
          "items": [
            {
              "chip": "Gym floor",
              "brief": "A coach guiding a member through a kettlebell movement on a bright, tidy gym floor, natural window light",
              "src": "assets/crm/fitness-crm-place-floor.jpg"
            },
            {
              "chip": "Studio classes",
              "brief": "A small spin or yoga class in a warm studio, instructor at the front, members focused, no faces to camera",
              "src": "assets/crm/fitness-crm-place-studio.jpg"
            },
            {
              "chip": "Front desk",
              "brief": "A friendly front desk at a boutique gym, a staff member greeting a member arriving with a towel and water bottle",
              "src": "assets/crm/fitness-crm-place-desk.jpg"
            }
          ]
        },
        "statement": {
          "title": "Built for gyms, coaches and studios.",
          "text": "Start with one location, or run many, each with its own switches, agents and branding.",
          "items": [
            [
              "dumbbell",
              "Personal trainers"
            ],
            [
              "person-standing",
              "Class studios"
            ],
            [
              "building-2",
              "Gyms and groups"
            ]
          ]
        },
        "journey": {
          "type": "semester",
          "title": "A member's first twelve weeks, in one place.",
          "text": "Each part of the CRM has its moment, from the first message to the weeks when a member could quietly drift away.",
          "cols": [
            "Enquiry",
            "Trial",
            "Joins",
            "Weeks 2 to 4",
            "Weeks 5 to 8",
            "Weeks 9 to 12",
            "From week 13"
          ],
          "steps": [
            {
              "t": "Inbox and leads",
              "d": "Website and message enquiries get a reply and a trial offer.",
              "who": "AI agents and front desk",
              "bars": [
                [
                  0,
                  1,
                  "Reply and trial offer"
                ]
              ]
            },
            {
              "t": "Intake",
              "d": "Goals are saved, and health details kept apart for coaches with permission.",
              "who": "Coaches",
              "bars": [
                [
                  1,
                  2,
                  "Goals and health details"
                ]
              ]
            },
            {
              "t": "Classes and check-in",
              "d": "Members book, join waitlists and check in at the kiosk.",
              "who": "Members",
              "live": true,
              "bars": [
                [
                  1,
                  6,
                  "Bookings, waitlists and kiosk check-in"
                ]
              ]
            },
            {
              "t": "Memberships and payments",
              "d": "Memberships billed on schedule, with sales at the front desk.",
              "who": "Front desk",
              "bars": [
                [
                  2,
                  6,
                  "Billed on schedule"
                ]
              ]
            },
            {
              "t": "Class suggestions",
              "d": "Classes suggested from goals and habits, to members who agreed.",
              "who": "AI agents",
              "bars": [
                [
                  2,
                  3,
                  "Classes picked for them"
                ]
              ]
            },
            {
              "t": "Retention",
              "d": "Members who are fading are flagged, and a check-in is drafted.",
              "who": "AI agents, staff approve",
              "bars": [
                [
                  4,
                  6,
                  "At-risk flags and check-ins"
                ]
              ]
            }
          ]
        },
        "features": [
          {
            "title": "Members at risk, a check-in you approve",
            "text": "Every night each member gets a risk score with the reason. The retention agent drafts a check-in, and your team edits, approves or dismisses it.",
            "points": [
              "The reason shown for every flag",
              "Edit, approve or dismiss",
              "Your edit is checked again before it goes"
            ],
            "visual": "scene:gyRisk",
            "still": true
          },
          {
            "title": "Classes, waitlists and late cancels",
            "text": "Capacity for each class, waitlists that offer a freed place in order, and late-cancel fees set by your rules.",
            "points": [
              "Capacity and waitlist for each class",
              "Freed places offered in order",
              "Late-cancel fees by your rules"
            ],
            "visual": "scene:gySched",
            "still": true
          },
          {
            "title": "Kiosk check-in and the front desk",
            "text": "Members check in at a kiosk by the door with their member code. Passes, drinks and hire items are sold at the front desk.",
            "points": [
              "Self check-in with a member code",
              "Visits counted for every member",
              "Point of sale at the desk"
            ],
            "visual": "scene:gyDesk",
            "still": true
          },
          {
            "title": "A member app in your brand",
            "text": "Members book, join waitlists and pay on their phone, under your logo and colours. Button colours are darkened until white text reads clearly.",
            "points": [
              "Installs from the browser",
              "Your own web address",
              "Readable buttons in your colour"
            ],
            "visual": "scene:gyApp",
            "still": true
          },
          {
            "title": "Health details kept private",
            "text": "Intake health details are stored apart from the member record. Only coaches with permission see them, and agents see a flag, never the notes.",
            "points": [
              "Coaches with permission only",
              "Agents see a flag, not the notes",
              "Replies that read as medical advice go to a coach"
            ],
            "visual": "scene:gyHealth",
            "still": true
          },
          {
            "title": "Every agent is a switch",
            "text": "Each agent and feature is switched on or off for each location, with how far it may go: insight only, draft for approval, or act. All agents share one set of contact limits.",
            "points": [
              "Insight, draft or act for each agent",
              "Quiet hours and one weekly contact limit",
              "A monthly AI budget, with rules after it"
            ],
            "visual": "scene:gyAgents",
            "still": true
          }
        ],
        "principles": {
          "type": "rules",
          "title": "Rules this CRM always keeps.",
          "items": [
            [
              "heart-pulse",
              "No medical advice.",
              "Replies that read as medical advice are held for a coach, and agents never see health notes."
            ],
            [
              "mail",
              "Consent and one contact limit.",
              "Messages go only on channels members agreed to, within one weekly limit across every agent."
            ],
            [
              "shield-check",
              "Approval runs what you saw.",
              "An approved action runs exactly as shown, and any edit is checked again first."
            ]
          ]
        },
        "faq": [
          [
            "Does the AI message members on its own?",
            "Only within the limits you set: channels each member agreed to, one weekly contact limit and quiet hours. Anything outside them waits for approval."
          ],
          [
            "Does the AI give health or exercise advice?",
            "No. Replies that read as medical advice are held for a coach to answer, and agents see a flag, never a member's health notes."
          ],
          [
            "Can I run more than one location?",
            "Yes. Each location has its own settings and switches, and second and later locations are priced lower."
          ],
          [
            "Does it connect to our payment and messaging tools?",
            "Connections are set up for each business with the Formee team, using your own accounts or managed sending. It is designed so card details stay with the payment provider you choose."
          ],
          [
            "Does it handle courts, trails or tours?",
            "This edition is for gyms, personal trainers and studios. For courts, parks and activities, see Kinetic Recreation Cloud."
          ],
          [
            "How can I try it?",
            "Request a demo and the Formee team will walk you through it."
          ]
        ],
        "plans": {
          "source": "Well-being & Fitness Price Benchmark Report (12/06) s.9 'Recommended pricing model (benchmark-derived)', USD per location a month: Essentials $149, Growth $329 (2,000 AI actions), Pro $549 (6,000 AI actions, branded app), Enterprise by quote ($700+ basis); second and later locations 20% off; annual 10 to 20% off; overage $0.05 per AI action; 30-day trial, no free plan. Code catalog.json $79 / 199 / 399 is a placeholder, not used. 12/09: folder price used. 12/09 refine: folder price kept (US$, per location a month); Enterprise stays Talk to Our Team (folder basis $700+ not shown). 12/10: sold in the cart, monthly per location, second and later locations 20% off, 30-day trial (from the report). Annual saving (10 to 20%) not offered until set. 12/10 (user): annual set to 20% for now (provisional), monthly-equivalent rounded: 119 / 263 / 439, billed 1,428 / 3,156 / 5,268 a year per location.",
          "toggle": true,
          "sub": "Priced per location, with a 30-day trial.",
          "foot": "Prices in US dollars per location per month, before tax. Second and later locations save 20%. The 20% annual saving is provisional. Indicative prices from the product documents.",
          "items": [
            {
              "name": "Essentials",
              "lead": "For personal trainers and small studios.",
              "m": 149,
              "a": 119,
              "unit": "/location a month",
              "note": "Bookings, memberships, check-in and payments.",
              "cta": "demo",
              "buy": "essentials"
            },
            {
              "name": "Growth",
              "rec": true,
              "lead": "For busy gyms and studios.",
              "m": 329,
              "a": 263,
              "unit": "/location a month",
              "note": "Includes 2,000 AI actions a month.",
              "cta": "demo",
              "buy": "growth"
            },
            {
              "name": "Pro",
              "lead": "For multi-location gyms.",
              "m": 549,
              "a": 439,
              "unit": "/location a month",
              "note": "Includes 6,000 AI actions a month and a branded member app.",
              "cta": "demo",
              "buy": "pro"
            },
            {
              "name": "Enterprise",
              "lead": "For franchise groups.",
              "price": "Custom",
              "cta": "contact",
              "note": "Planned with the Formee team."
            }
          ],
          "buy": {
            "trialDays": 30,
            "items": [
              {
                "key": "essentials",
                "name": "Essentials",
                "month": 149,
                "year": 1428,
                "qty": {
                  "one": "location",
                  "many": "locations",
                  "min": 1,
                  "extraPct": 20
                }
              },
              {
                "key": "growth",
                "name": "Growth",
                "month": 329,
                "year": 3156,
                "qty": {
                  "one": "location",
                  "many": "locations",
                  "min": 1,
                  "extraPct": 20
                }
              },
              {
                "key": "pro",
                "name": "Pro",
                "month": 549,
                "year": 5268,
                "qty": {
                  "one": "location",
                  "many": "locations",
                  "min": 1,
                  "extraPct": 20
                }
              }
            ]
          }
        },
        "ai": {
          "type": "day",
          "phone": "sync",
          "phoneKey": "Waiting for you",
          "title": "A Monday with the agents.",
          "text": "Agents work within your switches and limits. Messages wait outside quiet hours, and rules keep things running when AI is off.",
          "start": 6,
          "end": 22,
          "tracks": [
            {
              "name": "Retention",
              "sub": "Churn prediction and member retention",
              "icon": "heart-pulse",
              "items": [
                [
                  6,
                  8,
                  "Risk scores",
                  "Updated overnight",
                  "report"
                ],
                [
                  8,
                  12,
                  "6 check-ins drafted",
                  "Waiting for you",
                  "bot"
                ],
                [
                  12,
                  20,
                  "Approved check-ins sent",
                  "Within contact limits",
                  "kids"
                ],
                [
                  20,
                  22,
                  "Quiet hours",
                  "Held until 7 am",
                  "park"
                ]
              ]
            },
            {
              "name": "Leads",
              "sub": "Lead generation and email",
              "icon": "user-plus",
              "items": [
                [
                  7,
                  10,
                  "3 enquiries answered",
                  "Trial offered",
                  "kids"
                ],
                [
                  10,
                  14,
                  "Trial follow-ups",
                  "Up to 3 a lead",
                  "kids"
                ],
                [
                  14,
                  17,
                  "A freeze request",
                  "Waiting for you",
                  "bot"
                ],
                [
                  17,
                  20,
                  "2 trials booked",
                  "",
                  "kids"
                ],
                [
                  20,
                  22,
                  "Quiet hours",
                  "",
                  "park"
                ]
              ]
            },
            {
              "name": "Classes",
              "sub": "Class suggestions and briefings",
              "icon": "dumbbell",
              "items": [
                [
                  6,
                  8,
                  "Coach briefings",
                  "New faces, staff flags",
                  "report"
                ],
                [
                  8,
                  15,
                  "Classes suggested",
                  "To members who agreed",
                  "kids"
                ],
                [
                  15,
                  18,
                  "6 pm Reformer full",
                  "Waitlist place offered",
                  "kids"
                ],
                [
                  18,
                  20,
                  "Week plan",
                  "Ready for review",
                  "bot"
                ],
                [
                  20,
                  22,
                  "Quiet hours",
                  "",
                  "park"
                ]
              ]
            }
          ],
          "notes": [
            [
              "moon",
              "Quiet hours",
              "Messages drafted outside the hours you set wait in Approvals."
            ],
            [
              "users",
              "One contact limit",
              "A weekly limit per member counts every agent together."
            ],
            [
              "toggle-right",
              "Rules when AI is off",
              "If AI is off or the monthly budget is used up, rule-based fallbacks keep things running."
            ]
          ]
        },
      },
      "archived": [
          {"date": "2026-12-10", "reason": "Added a places photo section (photo placeholders) after the opening section", "page.order": ["statement", "journey", "features", "ai", "principles", "pricing", "faq"]},
        {"date": "2026-12-10", "reason": "Annual billing added at 20% for now (user 12/10; the report says 10 to 20%, rate not set). Restore by copying back.", "from": {"page.plans.foot": "Prices in US dollars per location per month, before tax. Second and later locations save 20%, and annual billing saves 10 to 20%. Indicative prices from the product documents.", "page.plans.items prices": "$149 / $329 / $549 (price strings, no toggle)", "page.plans.buy": "monthly only"}},
        {"date": "2026-12-10", "reason": "12/10 user: rules and roles were two same-looking 3-column sections in a row. Roles moved to the top as statement pills (type, name); descriptions dropped (features cover them). Restore by copying back.", "extra": {"type": "roles", "title": "Built for gyms, coaches and studios.", "text": "Start with one location, or run many, each with its own switches, agents and branding.", "items": [["dumbbell", "Personal trainers", "Clients, sessions, intake and payments, with check-ins drafted for you."], ["person-standing", "Class studios", "Pilates, yoga, spin and boxing: class capacity, waitlists and late-cancel rules."], ["building-2", "Gyms and groups", "One or many locations, a kiosk at each door, and a member app in your brand."]]}, "order": ["journey", "features", "ai", "principles", "extra", "pricing", "faq"]},
        {
          "date": "2026-12-09",
          "reason": "12/09 refine: journey stages to semester (a member's first twelve weeks: inbox and leads, intake, classes and check-in all the way, memberships, class suggestions, retention; stages 2 to 1, semester 1 to 2). Gym, studio, class and well-being content only, nothing from Kinetic (no courts, trails or tours). The 4 v1 wf- stills (small, off-centre, feature 1 showed a draft 'by WhatsApp') replaced by 6 centred gy- stills: members at risk with reasons + check-in draft by email with 1 of 2 contacts this week, week of classes + full class with late cancel fee and waitlist, kiosk + check-ins + front desk sale 180.00 + 3.50 + 2.00 = 185.50, member app (home, book, brand colour darkened for readable buttons), intake with health details kept apart + who sees what + a reply held as medical advice for a coach, agents per location (Insight / Draft / Act, Voice off) + shared limits + AI budget. Features 4 to 6. AI day added (one Monday: retention, leads, classes; quiet hours). Rules 4 to 3 (works with AI off moved to the AI notes and FAQ). Roles added. FAQ 4 to 6 (no health advice, connections set up per business, Kinetic name fixed to its page). Folder US$149 / 329 / 549 per location kept, Enterprise contact. docs/img/2-34 not used (demo tenant name 'Harbour Fitness' shown as the brand, fake KPIs and revenue, WhatsApp agent, 'Configure features' with all 13 agents).",
          "scene": "wfApprove",
          "order": [
            "journey",
            "features",
            "principles",
            "pricing",
            "faq"
          ],
          "journey": {
            "type": "stages",
            "title": "From the first enquiry to members who stay.",
            "text": "Every step of a member's time with you sits in one record, so nobody falls through the gaps.",
            "steps": [
              {
                "t": "Enquiry",
                "d": "Leads from your website and messages get a reply and a trial offer.",
                "out": "Trial booked",
                "outSub": "Drafted for approval"
              },
              {
                "t": "Trial",
                "d": "Intake answers and goals are saved, and health notes kept private.",
                "out": "Member",
                "outSub": "Membership started"
              },
              {
                "t": "Classes",
                "d": "Members book, join waitlists and check in at the kiosk.",
                "out": "Check-in",
                "outSub": "Visits counted"
              },
              {
                "t": "Payments",
                "d": "Memberships billed on schedule, with sales at the front desk.",
                "out": "Paid",
                "outSub": "Receipts sent"
              },
              {
                "t": "Retention",
                "d": "Members who are fading are flagged, and a check-in is drafted.",
                "out": "Back in class",
                "outSub": "You approve"
              }
            ]
          },
          "features": [
            {
              "title": "Approvals you can edit",
              "text": "Every AI draft can be edited, and your edit is checked again before it goes out.",
              "points": [
                "Members at risk flagged with the reason",
                "Approve, edit or dismiss",
                "Quiet hours and weekly contact limits"
              ],
              "visual": "scene:wfApprove",
              "still": true
            },
            {
              "title": "Class schedule and kiosk",
              "text": "Capacity, waitlists and late-cancel rules for each class, with a self check-in kiosk at the door.",
              "points": [
                "Waitlists fill spots automatically",
                "Late-cancel fees by your rules",
                "Check in with a member code"
              ],
              "visual": "scene:wfClasses",
              "still": true
            },
            {
              "title": "A member app in your brand",
              "text": "Members book, pay and update their details on their phone, under your logo and colours.",
              "points": [
                "Installs from the browser",
                "Your own web address",
                "Bookings and membership in one place"
              ],
              "visual": "scene:wfApp",
              "still": true
            },
            {
              "title": "Health notes kept private",
              "text": "Only coaches with permission see health notes. Agents see a flag, never the notes themselves.",
              "points": [
                "Intake answers stored separately",
                "Medical advice caught before sending",
                "Privacy requests handled on schedule"
              ],
              "visual": "scene:wfHealth",
              "still": true
            }
          ],
          "principles": {
            "type": "rules",
            "title": "Rules this CRM always keeps.",
            "items": [
              [
                "heart-pulse",
                "No medical advice.",
                "Replies that read as medical advice are held for a coach."
              ],
              [
                "mail",
                "Consent and contact limits.",
                "Messages go only on channels members agreed to, within a weekly limit across every agent."
              ],
              [
                "shield-check",
                "Approval runs what you saw.",
                "An approved action runs exactly as shown, and edits are checked again."
              ],
              [
                "toggle-right",
                "Works with AI off.",
                "If AI is off or the monthly budget is used up, rule-based fallbacks keep things running."
              ]
            ]
          },
          "faq": [
            [
              "Does the AI message members on its own?",
              "Only within the limits you set. Drafts wait for approval outside quiet hours and contact limits."
            ],
            [
              "Can I run more than one location?",
              "Yes. Each location has its own settings, and later locations are priced lower."
            ],
            [
              "Does it handle courts, trails or tours?",
              "For courts, parks and activities, see Kinetic Recreation Cloud."
            ],
            [
              "How can I try it?",
              "Request a demo and the Formee team will walk you through it."
            ]
          ],
          "plansSource": "Well-being & Fitness Price Benchmark Report (12/06) s.9 'Recommended pricing model (benchmark-derived)', USD per location a month: Essentials $149, Growth $329 (2,000 AI actions), Pro $549 (6,000 AI actions, branded app), Enterprise by quote ($700+ basis); second and later locations 20% off; annual 10 to 20% off; overage $0.05 per AI action; 30-day trial, no free plan. Code catalog.json $79 / 199 / 399 is a placeholder, not used. 12/09: folder price used."
        }
      ]
    },
    {
      "slug": "agricore",
      "app": "https://agriculture-dev.formee.com/",
      "name": "AgriCore CRM",
      "short": "AgriCore",
      "parent": "ai-crm",
      "ind": "Agriculture",
      "icon": "sprout",
      "summary": "Farm records, audits and sales in one system for farms and agribusinesses.",
      "from": "From A$89 per organisation a month",
      "rowScene": "acRecord",
      "scene": "acRecord",
      "desc": "AgriCore brings paddocks, crops, livestock, spray records, contracts and invoices together, with AI that drafts records and advice while your team decides what is saved or sent.",
      "highlights": [
        [
          "Record once",
          "A spray record updates stock, the spray diary and traceability together.",
          "sprout"
        ],
        [
          "Works in the field",
          "Record with no signal and sync when you are back in range.",
          "smartphone"
        ],
        [
          "Ready for audits",
          "Certification checklists fill from the records you already keep.",
          "clipboard-check"
        ]
      ],
      "archived": [{"date": "2026-12-12", "reason": "Feature graphics redrawn bigger with context (user 12/12: AgriCore graphics small and sparse): paddock map behind the phone, a hold card with dates, a clipboard checklist, weighbridge tickets into the contract and an invoice draft. Scenes acy*; restore by copying back.", "from": {"page.features[].visual": ["scene:acxField", "scene:acxWithhold", "scene:acxAudit", "scene:acxTrade"]}},
           
          {"date": "2026-12-10", "reason": "Added a places photo section (photo placeholders) after the opening section", "page.order": ["statement", "features", "ai", "principles", "pricing", "faq"]},{"date": "2026-12-10", "reason": "Page refined (user 12/10): top two sections not convincing, every graphic a stack of cards, AI minis too wordy. Statement is now the record-once picture, the stages journey is removed, features 7 to 4 with new pictures, AI minis simplified. Restore by copying back.", "from": {"page.order": ["statement", "journey", "features", "ai", "principles", "pricing", "faq"], "page.statement": {"title": "Built for farms and agribusiness.", "text": "Start from a preset for your kind of farm in Australia or Malaysia, in English, Malay or Chinese.", "items": [["beef", "Graziers"], ["wheat", "Broadacre farms"], ["leaf", "Malaysian estates"], ["truck", "Aggregators"], ["building-2", "Agribusiness"]]}, "page.journey": {"type": "stages", "title": "From the paddock to the invoice.", "text": "One record moves through the whole system, so nothing is typed twice.", "steps": [{"t": "Set up", "d": "Paddocks, blocks, crops and mobs, set up from a preset for your farm.", "out": "Block 7", "outSub": "Wheat, 24 ha"}, {"t": "Record", "d": "Spray, feed and treatment records, by voice or tap, in the field.", "out": "36 L", "outSub": "Glyphosate used"}, {"t": "Get audit ready", "d": "Withholding dates and checklists fill from the records you keep.", "out": "11 of 12", "outSub": "Checklist items"}, {"t": "Sell", "d": "Contracts with buyers, and weighbridge tickets against each one.", "out": "79.60 t", "outSub": "Delivered"}, {"t": "Get paid", "d": "Invoices drafted from deliveries, for your team to approve.", "out": "A$28,019", "outSub": "Invoice draft"}]}, "page.features": [{"title": "Record once, updated everywhere", "text": "A spray record is saved once. Stock, the spray diary, traceability and block costs all update from it.", "points": ["Stock taken off as you record", "The spray diary ready for audits", "Costs and traceability by block"], "visual": "scene:acRecord", "still": true}, {"title": "Works in the field, with or without signal", "text": "Record on your phone in the paddock. Say what you did and AgriCore drafts the record for you to check. It syncs when you are back in range.", "points": ["Works offline on your phone", "Voice notes become draft records", "You check the draft before it is saved"], "visual": "scene:acField", "still": true}, {"title": "Livestock and withholding periods", "text": "Treatments are recorded against each mob, with the withholding and export slaughter interval dates worked out for you. A sale booked inside them is held for you to check.", "points": ["Mobs, paddocks and treatments", "Withholding dates from each record", "Sale bookings checked against them"], "visual": "scene:acStock", "still": true}, {"title": "Checklists that fill from your records", "text": "Switch on the certification checklists you use, such as LPA, Freshcare, GLOBALG.A.P. or MSPO. Items fill from the records you already keep, and gaps are shown before the audit.", "points": ["Checklists written as our own summaries", "Gaps shown before the audit", "Designed to support your certifier's review"], "visual": "scene:acAudit", "still": true}, {"title": "Contracts, weighbridge and invoices", "text": "Contracts with buyers sit next to the weighbridge tickets delivered against them. Invoices are drafted from the deliveries for your team to approve.", "points": ["Tonnes delivered against each contract", "Invoices drafted from deliveries", "Designed to support MyInvois in Malaysia"], "visual": "scene:acTrade", "still": true}, {"title": "Every agent is a switch", "text": "Each agent is switched on or off, with how far it may go: suggest, draft for approval, act after approval or act within limits. Try one in shadow mode first, and set a monthly cost cap for each.", "points": ["A level for each agent", "Shadow mode logs and sends nothing", "A monthly cost cap and an audit log"], "visual": "scene:acAgents", "still": true}], "page.ai": {"type": "minis", "title": "Agents that draft, while you decide.", "text": "Each agent has its own switch and level. Four of them at work:", "items": [["Crop advisory", "Turns what you saw in a block into a note for your agronomist to check.", "acMiniAdvice"], ["Market intelligence", "Sums up the week's prices for the crops you grow.", "acMiniMarket"], ["Document processing", "Reads dockets and invoices into records, matched to your orders.", "acMiniDocs"], ["Audit check", "Flags a withholding period or a missing record before it matters.", "acMiniCheck"]]}}}],
        "page": {
        "order": ["statement", "places", "features", "ai", "principles", "pricing", "faq"],
        "places": {
          "title": "Recorded where the work happens.",
          "text": "In the paddock, the yards and the shed.",
          "items": [
            {
              "chip": "In the paddock",
              "brief": "A farmer standing in a green paddock at golden hour, checking a phone, cattle grazing in the background",
              "src": "assets/crm/agricore-1.jpg"
            },
            {
              "chip": "In the yards",
              "brief": "Cattle moving through timber stock yards, a worker in a wide-brim hat guiding them, dust in the light",
              "src": "assets/crm/agricore-2.jpg"
            },
            {
              "chip": "At the shed",
              "brief": "A produce packing shed with crates being loaded onto a small truck, two workers, open roller door",
              "src": "assets/crm/agricore-3.jpg"
            }
          ]
        },
        "statement": {
            "type": "hub",
            "title": "Record it once. The whole farm keeps up.",
            "text": "AgriCore joins the farm records, audits, sales and money that farms usually keep across three or four tools.",
            "say": [
              "mic",
              "\"Sprayed Block 7, 1.5 litres a hectare.\""
            ],
            "center": [
              "sprout",
              "Spray record",
              "Block 7 · saved once"
            ],
            "outs": [
              [
                "package",
                "Stock",
                "36 L taken off"
              ],
              [
                "clipboard-check",
                "Spray diary",
                "Entry added"
              ],
              [
                "calendar-check",
                "Withholding",
                "Harvest from 16 Dec"
              ],
              [
                "coins",
                "Block costs",
                "Updated"
              ]
            ],
            "foot": "Presets for graziers, broadacre farms, Malaysian estates, aggregators and agribusiness. In English, Malay or Chinese."
          },
        
        "features": [
            {
              "title": "Works in the field, with or without signal",
              "text": "Say what you did in the paddock. AgriCore drafts the record on your phone, and it syncs when you are back in range.",
              "points": [
                "Works offline on your phone",
                "Voice notes become draft records",
                "You check the draft before it is saved"
              ],
              "visual": "scene:acyField",
              "still": true
            },
            {
              "title": "Withholding periods, worked out for you",
              "text": "Treatments and sprays set their own withholding dates. A sale or harvest booked inside them is held for you to check.",
              "points": [
                "Dates from each treatment record",
                "Sales checked against them",
                "Livestock and crops alike"
              ],
              "visual": "scene:acyWithhold",
              "still": true
            },
            {
              "title": "Audit checklists that fill themselves",
              "text": "Switch on the checklists you use, such as LPA, Freshcare, GLOBALG.A.P. or MSPO. Items fill from your records and gaps show before the audit.",
              "points": [
                "Filled from the records you keep",
                "Gaps shown before the audit",
                "Designed to support your certifier's review"
              ],
              "visual": "scene:acyAudit",
              "still": true
            },
            {
              "title": "From the weighbridge to the invoice",
              "text": "Each load is weighed against its contract, and the invoice is drafted from the deliveries for your team to approve.",
              "points": [
                "Tonnes delivered against each contract",
                "Invoices drafted from deliveries",
                "Designed to support MyInvois in Malaysia"
              ],
              "visual": "scene:acyTrade",
              "still": true
            }
          ],
        "ai": {
            "type": "minis",
            "title": "Agents that draft, while you decide.",
            "text": "Each agent has its own switch, level and monthly cost cap. Four of them at work:",
            "items": [
              [
                "Crop advisory",
                "Field notes become a note for your agronomist.",
                "acxMiniAdvice"
              ],
              [
                "Market intelligence",
                "A weekly price summary for your crops.",
                "acxMiniMarket"
              ],
              [
                "Document processing",
                "Dockets read and matched to your orders.",
                "acxMiniDocs"
              ],
              [
                "Audit check",
                "Withholding and missing records flagged early.",
                "acxMiniCheck"
              ]
            ]
          },
        "principles": {
          "type": "rules",
          "title": "Rules AgriCore always keeps.",
          "items": [
            [
              "users",
              "Your team decides.",
              "Agents draft records, advice and messages. Nothing is saved or sent past the level you set."
            ],
            [
              "clipboard-check",
              "Checklists help, certifiers decide.",
              "Checklists are our own summaries of each standard. Your certifier and the scheme's own rules come first."
            ],
            [
              "sprout",
              "Advice is a draft.",
              "Crop and market advice is drafted for your agronomist or manager to check, never applied on its own."
            ]
          ]
        },
        "faq": [
          [
            "Does AgriCore certify my farm?",
            "No. Checklists for schemes such as LPA, Freshcare, GLOBALG.A.P. and MSPO are our own summaries, designed to support your audit. Your certifier makes the decision."
          ],
          [
            "Does it work without signal?",
            "Yes. Records are made on your phone in the field and sync when you are back in range."
          ],
          [
            "Which countries and languages does it support?",
            "It is built for farms and agribusiness in Australia and Malaysia, in English, Malay and Chinese."
          ],
          [
            "Does it connect to our other systems?",
            "Connections are set up for each organisation with the Formee team."
          ],
          [
            "Can I switch the AI off?",
            "Yes. Every agent has its own switch, level and monthly cost cap, and can run in shadow mode first."
          ],
          [
            "How can I try it?",
            "Request a demo and the Formee team will walk you through it."
          ]
        ],
        "plans": {
          "source": "AgriCore CRM Pricing Benchmark.docx (December 2026) ch.4, per organisation a month with set users: Standard A$89 (A$890/yr, 3 users), Pro A$299 (A$2,990/yr, 10 users, 'the plan to sell'), Enterprise from A$1,190 (A$11,900/yr, 25 users); annual = 2 months free; extra users a month Standard A$15 / RM25, Pro A$25 / RM39, Enterprise A$29 / RM49. Malaysia RM149 / 549 / from 2,490 a month (RM1,490 / 5,490 / 24,900 a year), not shown. The document itself says 'Validate with buyers before publishing'. Code has no prices. 12/10: folder price used (A$, per organisation). Annual monthly-equivalent rounded: A$74 / A$249. No trial in the document, so buy has no trial (pay now). Pro marked Popular (rule: second plan).",
          "toggle": true,
          "saveLabel": "2 months free",
          "sub": "Priced per organisation, with users included.",
          "foot": "Prices in Australian dollars per organisation a month, before GST. Extra users A$15 (Standard), A$25 (Pro) or A$29 (Enterprise) a month. Annual billing gives 2 months free. Indicative prices from the product documents.",
          "items": [
            {
              "name": "Standard",
              "lead": "3 users included.",
              "m": 89,
              "a": 74,
              "cur": "A$",
              "unit": "/organisation a month",
              "note": "Extra users A$15 a month.",
              "cta": "demo",
              "buy": "standard"
            },
            {
              "name": "Pro",
              "rec": true,
              "lead": "10 users included.",
              "m": 299,
              "a": 249,
              "cur": "A$",
              "unit": "/organisation a month",
              "note": "Extra users A$25 a month.",
              "cta": "demo",
              "buy": "pro"
            },
            {
              "name": "Enterprise",
              "lead": "25 users included.",
              "pre": "From",
              "m": 1190,
              "a": 992,
              "cur": "A$",
              "unit": "/organisation a month",
              "note": "Billed from A$11,900 a year on Annual. Quoted for your organisation.",
              "cta": "contact"
            }
          ],
          "buy": {
            "trialDays": 0,
            "cur": "A$",
            "items": [
              {
                "key": "standard",
                "name": "Standard",
                "month": 89,
                "year": 890
              },
              {
                "key": "pro",
                "name": "Pro",
                "month": 299,
                "year": 2990
              }
            ]
          }
        }
      }
    },
    {
      "slug": "autopulse",
      "name": "AutoPulse",
      "app": "https://automotive-dev.formee.com",
      "short": "AutoPulse",
      "parent": "ai-crm",
      "ind": "Automotive",
      "icon": "car",
      "summary": "One CRM for car sales, service and parts, with messaging built in.",
      "from": "From $49 a month",
      "rowScene": "vhRecord",
      "scene": "vhRecord",
      "desc": "AutoPulse keeps leads, test drives, stock, finance paperwork and workshop bookings on one customer record. AI drafts replies, listings and follow-ups, and managers approve discounts, prices and anything outside the limits they set.",
      "highlights": [
        [
          "Sales to service",
          "Every enquiry, deal and service visit on one customer record.",
          "car"
        ],
        [
          "Messages first",
          "Reply where your customers already message you.",
          "message-circle"
        ],
        [
          "Approvals you set",
          "Discounts, trade-in values and price changes follow your approval rules.",
          "shield-check"
        ]
      ],
      "archived": [{"date": "2026-12-14", "reason": "Stock feature picture: the yard grid became a yard photo with one car card on it (user 12/14 asked for a car photo in one feature). Restore by setting visual back and removing photo and photoBrief.", "page.features.2.visual": "scene:vhLot"}, {"date": "2026-12-10", "reason": "Signoff journey (4 cards with a line, two checks and a role each) had too much text (user 12/10). Replaced by the baton picture: agents draft, people approve. Restore by copying back.", "from": {"page.journey": {"type": "signoff", "title": "Who signs off each step of a sale.", "text": "Agents do the drafting. The people you choose approve what costs money.", "steps": [{"t": "Enquiry", "d": "A reply drafted for every message.", "checks": ["Customer record made", "Test drive offered"], "who": "Sales executive"}, {"t": "Deal", "d": "Price, discount and trade-in agreed.", "checks": ["Discount inside your limit", "Trade-in value checked"], "who": "Branch manager"}, {"t": "Finance", "d": "The paperwork pack for the bank.", "checks": ["Every document in the pack", "Customer details masked"], "who": "Finance officer"}, {"t": "Handover", "d": "The car, the papers and the keys.", "checks": ["Transfer papers ready", "First service booked"], "who": "Sales manager"}]}}}],
      "page": {
        "order": [
          "statement",
          "journey",
          "features",
          "ai",
          "principles",
          "pricing",
          "faq"
        ],
        "statement": {
          "title": "Built for car dealers and workshops.",
          "text": "Starting in Malaysia, for one showroom or a whole group.",
          "items": [
            [
              "car",
              "Dealers"
            ],
            [
              "building-2",
              "Dealer groups"
            ],
            [
              "ship",
              "Importers"
            ],
            [
              "wrench",
              "Independent workshops"
            ]
          ]
        },
        "journey": {
          "type": "baton",
          "title": "Who signs off each step of a sale.",
          "text": "Agents draft. The people you choose approve.",
          "lanes": [
            "Agents draft",
            "People approve"
          ],
          "steps": [
            {
              "t": "Enquiry",
              "icon": "message-square",
              "draft": "A reply to every message",
              "prev": [["languages", "In the customer's language"], ["user", "Customer record made"]],
              "who": "Sales executive",
              "ok": "Test drive offered"
            },
            {
              "t": "Deal",
              "icon": "handshake",
              "draft": "Price and trade-in offer",
              "prev": [["receipt", "Price inside your rules"], ["car", "Trade-in value checked"]],
              "who": "Branch manager",
              "ok": "Discount inside your limit"
            },
            {
              "t": "Finance",
              "icon": "landmark",
              "draft": "The pack for the bank",
              "prev": [["file-check", "Paperwork pack built"], ["eye-off", "Customer details masked"]],
              "who": "Finance officer",
              "ok": "Every document in"
            },
            {
              "t": "Handover",
              "icon": "key-round",
              "draft": "Transfer papers",
              "prev": [["key-round", "The car, papers and keys"], ["wrench", "First service date suggested"]],
              "who": "Sales manager",
              "ok": "First service booked"
            }
          ]
        },
        "features": [
          {
            "title": "One record from sale to service",
            "text": "Enquiries, test drives, the deal and every service visit sit on one customer record, so sales and the workshop see the same history.",
            "points": [
              "Sales and service on one record",
              "The whole history at a glance",
              "No copying between teams"
            ],
            "visual": "scene:vh3Record",
            "still": true
          },
          {
            "title": "Messages first, with replies drafted",
            "text": "Messages, email, calls and web enquiries land in one thread. AI drafts the reply and your team sends it.",
            "points": [
              "Every channel in one thread",
              "A reply drafted for each message",
              "Your team sends it"
            ],
            "visual": "scene:vh3Chat",
            "still": true
          },
          {
            "title": "Stock that does not sit too long",
            "text": "New, used, reconditioned and consignment cars in one yard view, coloured by how long they have been in stock. Cars at 30, 60 and 90 days are flagged for a price review.",
            "points": [
              "Every car and how long it has waited",
              "Flags at 30, 60 and 90 days",
              "Price changes inside your range"
            ],
            "visual": "scene:vhYard",
            "photo": "assets/crm/autopulse-feat-yard.jpg",
            "photoBrief": "Photo: a dealer's used-car yard, rows of cars in daylight",
            "still": true
          },
          {
            "title": "Approval limits you set",
            "text": "Set who approves discounts, trade-in values, refunds and price changes, by amount and by branch. Anything over a limit goes to the next person.",
            "points": [
              "Limits by amount and branch",
              "The right person approves",
              "Every approval logged"
            ],
            "visual": "scene:vh3Limit",
            "still": true
          },
          {
            "title": "Finance paperwork in one pack",
            "text": "The documents a hire-purchase application needs are gathered in one pack for each deal, with anything missing shown before it goes to the bank.",
            "points": [
              "One pack for each deal",
              "Missing documents shown",
              "ID numbers masked"
            ],
            "visual": "scene:vh3Fin",
            "still": true
          },
          {
            "title": "Service that comes back",
            "text": "Workshop bookings, jobs and parts sit with the customer. When a car nears its next service, a reminder is drafted for your team.",
            "points": [
              "Bookings, jobs and parts",
              "Reminders before the service is due",
              "Sent by your team"
            ],
            "visual": "scene:vh3Svc",
            "still": true
          }
        ],
        "ai": {
          "type": "day",
          "phone": "agents",
          "title": "A Saturday with the agents.",
          "text": "Agents draft, check and remind. Anything outside your limits waits for a person.",
          "start": 8,
          "end": 20,
          "tracks": [
            {
              "name": "Messages",
              "sub": "Replies and follow-ups",
              "icon": "message-circle",
              "items": [
                [
                  8,
                  11,
                  "14 replies drafted",
                  "Sent by sales",
                  "kids"
                ],
                [
                  11,
                  13,
                  "A discount question",
                  "Waiting for you",
                  "bot"
                ],
                [
                  13,
                  17,
                  "3 test drives booked",
                  "",
                  "kids"
                ],
                [
                  17,
                  20,
                  "Follow-ups",
                  "For Monday",
                  "report"
                ]
              ]
            },
            {
              "name": "Listings",
              "sub": "Merchandising and pricing",
              "icon": "car",
              "items": [
                [
                  8,
                  10,
                  "Photos checked",
                  "2 to retake",
                  "report"
                ],
                [
                  10,
                  14,
                  "4 listings drafted",
                  "3 languages",
                  "kids"
                ],
                [
                  14,
                  17,
                  "A price change",
                  "Waiting for you",
                  "bot"
                ],
                [
                  17,
                  20,
                  "60-day stock list",
                  "",
                  "report"
                ]
              ]
            },
            {
              "name": "Service",
              "sub": "Reminders and bookings",
              "icon": "wrench",
              "items": [
                [
                  8,
                  12,
                  "Reminders drafted",
                  "Cars near service",
                  "kids"
                ],
                [
                  12,
                  16,
                  "5 bookings",
                  "",
                  "kids"
                ],
                [
                  16,
                  20,
                  "Parts to order",
                  "For Monday",
                  "report"
                ]
              ]
            }
          ],
          "notes": [
            [
              "shield-check",
              "Levels for each agent",
              "Approve first, or act inside the limits you set."
            ],
            [
              "languages",
              "Your customers' languages",
              "Listings and replies drafted in the languages you choose."
            ],
            [
              "file-text",
              "Everything logged",
              "Every agent action and every approval is in the audit log."
            ]
          ]
        },
        "principles": {
          "type": "rules",
          "title": "Rules AutoPulse always keeps.",
          "items": [
            [
              "coins",
              "People approve the money.",
              "Discounts, trade-in values, refunds and price changes follow the approval rules you set."
            ],
            [
              "lock",
              "ID numbers stay masked.",
              "Customer ID numbers are encrypted for each dealer and masked on screen."
            ],
            [
              "send",
              "Drafts are checked first.",
              "Agents draft replies and listings. Nothing goes outside the limits you set."
            ]
          ]
        },
        "faq": [
          [
            "Is AutoPulse part of Pulse?",
            "No. AutoPulse is an AI CRM edition for car dealers and workshops. It is a different product from Pulse, Formee's social content tool."
          ],
          [
            "Does it connect to banks, transfer and inspection services?",
            "AutoPulse is designed to support Malaysian paperwork such as hire-purchase packs, ownership transfer and inspections. Connections are set up for each dealer with the Formee team."
          ],
          [
            "Can the AI change prices on its own?",
            "Only inside the range you set. Anything outside it waits for the person your approval rules name."
          ],
          [
            "Can a dealer group run many branches?",
            "Yes. Each branch has its own limits and team, and groups and importers can run it under their own brand."
          ],
          [
            "Can I switch the AI off?",
            "Yes. Each agent has its own switch and level."
          ],
          [
            "How can I try it?",
            "Add it to your cart to start a 14-day free trial, or request a demo and the Formee team will walk you through it."
          ]
        ],
        "plans": {
          "toggle": true,
          "source": "12/10: no prices in the AutoPulse folder (Stakeholder Deck gives only the shape: Starter, Growth and Enterprise public plans, base fee + per user + per branch, AI credits and messages included with overage, reseller price list; US$7, 150, 399 in the docs are competitor prices). Summary 2-37 suggests the 12/07 CEO email CRM launch prices as a placeholder: Starter US$49, Growth US$99 a month, 20% annual ($39 / $79), Enterprise Talk to Our Team, 14-day trial. Plan names from the folder (no Scale). Needs CEO confirmation. 12/14: Scale added to match the other launch-price editions, CEO to confirm.",
          "sub": "Launch prices while AutoPulse's own pricing is set.",
          "foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter.",
          "items": [
            {
              "name": "Starter",
              "lead": "For independent workshops and small showrooms.",
              "m": 49,
              "a": 39,
              "buy": "starter"
            },
            {
              "name": "Growth",
              "lead": "For busy dealers.",
              "m": 99,
              "a": 79,
              "buy": "growth",
              "rec": true
            },
            {
              "name": "Scale",
              "lead": "For larger operations.",
              "m": 199,
              "a": 159,
              "buy": "scale"
            },
            {
              "name": "Enterprise",
              "lead": "For dealer groups and importers.",
              "price": "Custom",
              "cta": "contact",
              "note": "Planned with the Formee team."
            }
          ],
          "buy": {
            "trialDays": 14,
            "source": "12/07 CEO email CRM launch prices (placeholder for AutoPulse); yearly = annual price x 12",
            "items": [
              {
                "key": "starter",
                "name": "Starter",
                "month": 49,
                "year": 468
              },
              {
                "key": "growth",
                "name": "Growth",
                "month": 99,
                "year": 948

              },
              {
                "key": "scale",
                "name": "Scale",
                "month": 199,
                "year": 1908
              }
            ]
          }
        }
      }
    },
    {
      "slug": "tessera",
      "app": "https://itcrm-dev.203-129-28-124.sslip.io/app/",
      "appName": "Tessera",
      "name": "Tessera IT CRM",
      "faqName": "Tessera IT CRM",
      "short": "IT services",
      "parent": "ai-crm",
      "ind": "IT services",
      "icon": "server",
      "summary": "Sell, deliver and bill IT services from one system, built for MSPs.",
      "from": "From $19 per user a month, billed yearly",
      "rowScene": "txWon",
      "scene": "txWon",
      "desc": "Tessera keeps deals, tickets, SLAs, time, contracts and invoices on one client record. AI agents draft outreach, replies, proposals and reports, and a person approves anything that leaves the company.",
      "highlights": [
        [
          "Lead to invoice",
          "A won deal becomes the agreement, the tickets and the recurring bill.",
          "workflow"
        ],
        [
          "Approval first",
          "Every email, message and document an agent drafts waits for a person.",
          "shield-check"
        ],
        [
          "Switch features per client",
          "Turn modules on or off for each tenant without losing data.",
          "toggle-right"
        ]
      ],
      "archived": [{"date": "2026-12-10", "reason": "Tessera refresh (user 12/10: the page looked empty, graphics too sparse). Statement pills replaced by the mosaic picture; feature pictures tx* replaced by denser tx2* screens. Old scenes stay in scenes.js. Restore by copying back.", "from": {"page.statement": {"title": "Built for managed service providers.", "text": "For IT teams of 10 to 100 technicians, starting in Malaysia, Singapore and Australia.", "items": [["server", "MSPs"], ["laptop", "IT service companies"], ["network", "Systems integrators"], ["handshake", "Reseller partners"]]}, "page.features[].visual": ["scene:txWon", "scene:txSla", "scene:txDispatch", "scene:txBill", "scene:txApprove", "scene:txSwitch"]}}],
      "page": {
        "filmLabel": "Tessera IT CRM",
        "order": [
          "statement",
          "journey",
          "features",
          "ai",
          "pricing",
          "faq"
        ],
        "statement": {
          "type": "mosaic",
          "title": "Built for managed service providers.",
          "text": "For MSPs, IT service companies, systems integrators and reseller partners with 10 to 100 technicians.",
          "center": [
            "HD",
            "Harbour Dental",
            "Managed IT · 42 seats",
            [
              "Sold, delivered and billed here",
              "Every agent draft waits for a person"
            ]
          ],
          "tiles": [
            [
              "workflow",
              "Pipeline",
              "Renewal in March"
            ],
            [
              "file-text",
              "Quote",
              "Q-1042 accepted"
            ],
            [
              "file-pen-line",
              "Agreement",
              "Gold · 4h response"
            ],
            [
              "ticket",
              "Tickets",
              "3 open · 1 near breach",
              72
            ],
            [
              "clock",
              "Time",
              "18.5 h this month",
              62
            ],
            [
              "monitor",
              "Assets",
              "42 laptops · 2 servers"
            ],
            [
              "receipt",
              "Invoice",
              "December drafted"
            ],
            [
              "chart-column",
              "Report",
              "Monthly report drafted"
            ]
          ],
          "tones": ["blue", "teal", "green", "purple", "orange", "teal", "pink", "blue"],
          "foot": "One client record across sales, service desk, projects, billing and assets. Example client and figures."
        },
        "journey": {
          "type": "phases",
          "numbered": true,
          "title": "From first call to monthly bill, on one record.",
          "text": "Agents draft the work at each step. Your team approves before anything leaves the company.",
          "steps": [
            {
              "t": "Sell",
              "icon": "briefcase",
              "d": "Leads, outreach and the quote.",
              "items": [
                "Outreach email",
                "Follow-up",
                "Quote"
              ],
              "gate": "Won"
            },
            {
              "t": "Agree",
              "icon": "file-pen-line",
              "d": "The contract and the service levels.",
              "items": [
                "Proposal",
                "Service agreement"
              ],
              "gate": "Signed"
            },
            {
              "t": "Deliver",
              "icon": "ticket",
              "d": "Tickets, projects and time.",
              "items": [
                "Ticket reply",
                "Visit times",
                "Time entries"
              ],
              "gate": "Resolved"
            },
            {
              "t": "Bill",
              "icon": "receipt",
              "d": "The recurring invoice and the report.",
              "items": [
                "Monthly invoice",
                "Client report"
              ],
              "gate": "Sent"
            }
          ]
        },
        "features": [
          {
            "title": "A won deal starts the work",
            "text": "When a deal is won, it becomes the service agreement, the tickets and the recurring bill on the same client record. Nothing is typed in twice.",
            "points": [
              "Deal, agreement and bill on one record",
              "Quotes and contracts from the pipeline",
              "No copying between teams"
            ],
            "visual": "scene:tx2Won",
            "still": true
          },
          {
            "title": "A service desk that watches the clock",
            "text": "Every ticket carries its SLA. The desk sees how much time is left on each one, and the ones close to breaching come first.",
            "points": [
              "SLA timers on every ticket",
              "Close-to-breach tickets first",
              "Replies drafted for the desk"
            ],
            "visual": "scene:tx2Sla",
            "still": true
          },
          {
            "title": "Dispatch on one board",
            "text": "Technicians' days sit side by side, so a new ticket goes to the person with a free slot. Time logged on the job goes straight to billing.",
            "points": [
              "Every technician's day at a glance",
              "New work into free slots",
              "Time logged on the job"
            ],
            "visual": "scene:tx2Disp",
            "still": true
          },
          {
            "title": "Recurring billing from the agreement",
            "text": "Each agreement bills every month on its own. Extra time logged by the team is added to that month's invoice for a person to check.",
            "points": [
              "Monthly invoices from each agreement",
              "Extra time added to the invoice",
              "Checked before it is sent"
            ],
            "visual": "scene:tx2Bill",
            "still": true
          },
          {
            "title": "One approval inbox",
            "text": "Every email, message, call list and document an agent drafts lands in one inbox. The approval rule is locked on and cannot be switched off.",
            "points": [
              "All agent drafts in one place",
              "Approval locked on",
              "Calls and documents always need a person"
            ],
            "visual": "scene:tx2Appr",
            "still": true
          },
          {
            "title": "Features switched per client",
            "text": "Turn modules on or off for each client company. A module switched off is hidden, not deleted, and every change is logged with a reason.",
            "points": [
              "Modules on or off per client",
              "Data kept when hidden",
              "Every change logged"
            ],
            "visual": "scene:tx2Sw",
            "still": true
          }
        ],
        "ai": {
          "type": "feed",
          "title": "A day with the agents.",
          "text": "Each agent is off until you switch it on. Everything they draft waits in the approval inbox.",
          "items": [
            [
              "8:30 am",
              "Lead generation",
              "12 companies that match your best clients, ready to review.",
              "Waiting for you",
              "search"
            ],
            [
              "9:10 am",
              "Email",
              "A follow-up drafted for each open quote.",
              "Waiting for you",
              "mail"
            ],
            [
              "10:40 am",
              "Scheduling",
              "Site visits proposed around each technician's day.",
              "Waiting for you",
              "calendar-clock"
            ],
            [
              "1:15 pm",
              "Negotiation",
              "A counter-offer drafted inside the discount you set.",
              "Always a person",
              "coins"
            ],
            [
              "3:30 pm",
              "Documents",
              "A service agreement drafted from the won quote.",
              "Always a person",
              "file-pen-line"
            ],
            [
              "5:00 pm",
              "Reporting",
              "Monthly client reports drafted from tickets and time.",
              "Waiting for you",
              "chart-column"
            ]
          ]
        },
        "faq": [
          [
            "Is Tessera part of Pulse?",
            "No. Tessera IT CRM is an AI CRM edition for IT service companies. It is a different product from Pulse, Formee's social content tool. Tessera is a working name."
          ],
          [
            "Does it connect to accounting and remote monitoring tools?",
            "Tessera is designed to support accounting and remote monitoring connections. They are set up for each company with the Formee team."
          ],
          [
            "Can the approval step be switched off?",
            "No. The approval rule is locked on. An admin can allow narrow auto-send rules with a daily limit for up to 90 days, but calls, counter-offers and documents always wait for a person."
          ],
          [
            "Can a reseller run it for its clients?",
            "Yes. Partners get a console for their client companies, a support mode that shows a banner and is logged, and their own branding."
          ],
          [
            "Can I switch the AI off?",
            "Yes. All eight agents start switched off, and each has its own switch. Each agent also has a monthly AI credit cap and stops when it is reached, instead of adding extra charges. Starter has no AI assistant."
          ],
          [
            "How can I try it?",
            "Request a demo and the Formee team will walk you through it, or add a plan to your cart."
          ]
        ],
        "plans": {
          "toggle": true,
          "saveLabel": "Save about 17%",
          "source": "12/10: two price sets in the Tessera folder. Concept Design 6.1 and Stakeholder Deck slide 11: per user a month billed yearly $15 / 39 / 69 / from 109 (monthly $19 / 49 / 85), credits per tenant. Price Benchmark Summary and Price Benchmark.xlsx (Archive.zip, written later, pricing-only document): per user a month billed yearly $19 / 49 / 89 / from 139, monthly $23 / 59 / 107 / from 167, minimum 3 / 3 / 5 / 25 users, credits per user 300 / 600 / 1,000. Price Benchmark used (summary 2-38). Both say 'proposed, validate with 10-15 design partners'. No trial in the documents. Needs CEO confirmation.",
          "sub": "Priced per user. Proposed prices from the product documents.",
          "foot": "Prices in US dollars per user per month, before tax. Annual billing saves about 17%. Proposed prices from the product documents, to be confirmed.",
          "items": [
            {
              "name": "Starter",
              "lead": "CRM and service desk, no AI assistant. Minimum 3 users.",
              "m": 23,
              "a": 19,
              "unit": "/user",
              "buy": "starter"
            },
            {
              "name": "Growth",
              "lead": "4 AI agents and 300 credits per user. Minimum 3 users.",
              "m": 59,
              "a": 49,
              "unit": "/user",
              "buy": "growth",
              "rec": true
            },
            {
              "name": "Scale",
              "lead": "All 8 AI agents and 600 credits per user. Minimum 5 users.",
              "m": 107,
              "a": 89,
              "unit": "/user",
              "buy": "scale"
            },
            {
              "name": "Enterprise",
              "lead": "8 AI agents and 1,000 credits per user. From 25 users.",
              "pre": "From",
              "m": 167,
              "a": 139,
              "unit": "/user",
              "note": "Billed from $1,668 a user a year on Annual.",
              "cta": "contact"
            }
          ],
          "buy": {
            "trialDays": 0,
            "source": "Price Benchmark Summary (Tessera, 9 Dec 2026): per user, monthly or yearly (annual = 12 x the annual monthly price), minimum users per plan",
            "items": [
              {
                "key": "starter",
                "name": "Starter",
                "month": 23,
                "year": 228,
                "qty": {
                  "one": "user",
                  "many": "users",
                  "min": 3
                }
              },
              {
                "key": "growth",
                "name": "Growth",
                "month": 59,
                "year": 588,
                "qty": {
                  "one": "user",
                  "many": "users",
                  "min": 3
                }
              },
              {
                "key": "scale",
                "name": "Scale",
                "month": 107,
                "year": 1068,
                "qty": {
                  "one": "user",
                  "many": "users",
                  "min": 5
                }
              }
            ]
          }
        }
      }
    },
    {
      "slug": "legalcrm",
      "app": "https://legal-dev.formee.com",
      "appName": "LegalCRM",
      "name": "LegalCRM",
      "short": "Legal",
      "parent": "ai-crm",
      "ind": "Legal",
      "icon": "scale",
      "summary": "Win, run and bill legal work in one system, built for Malaysian law firms.",
      "from": "From $49 a month",
      "rowScene": "lwConflict",
      "scene": "lwConflict",
      "desc": "LegalCRM keeps intake, conflict checks, matters, documents, time, invoices and the clients' account in one place, in English, Bahasa Malaysia and Chinese. AI agents draft replies, deadlines and invoices with sources, and a lawyer approves anything that reaches a client or moves money.",
      "highlights": [
        [
          "Intake to invoice",
          "A new enquiry becomes a conflict-checked matter, then time and a draft bill.",
          "workflow"
        ],
        [
          "Lawyer approves",
          "Client messages, invoices and money movements always wait for a person.",
          "shield-check"
        ],
        [
          "Three languages",
          "Work and reply in English, Bahasa Malaysia or Chinese.",
          "languages"
        ]
      ],
      "archived": [
        {"date": "2026-12-10", "reason": "LegalCRM review: pill statement to five role desks, modes journey to baton, conflict scene v2, switches feature and rules added", "from": {"order": ["statement", "journey", "features", "ai", "pricing", "faq"], "statement": {"title": "Built for Malaysian law firms.", "text": "One system for everyone in the firm, and a portal for its clients.", "items": [["scale", "Partners"], ["briefcase", "Associates"], ["folder-open", "Legal clerks"], ["calculator", "Accounts"], ["globe", "Clients (portal)"]]}, "journey": {"type": "modes", "title": "Agents prepare. A lawyer decides.", "text": "Agents work at any hour, drafting and checking. Anything that reaches a client or moves money waits for a lawyer.", "switchAt": 1, "switchLabel": "A lawyer approves before anything leaves", "segments": [{"t": "Agents prepare", "sub": "Drafts and checks, at any hour", "tone": "base", "steps": [["Enquiry", "A message at 11 pm gets a reply drafted in Bahasa Malaysia."], ["Conflict check", "Every name is checked against your clients and other parties."], ["Deadlines", "Dates are pulled from a court order, with reminders set."]]}, {"t": "Lawyer decides", "sub": "People approve and send", "tone": "live", "steps": [["Reply", "The reply goes out once a lawyer approves it."], ["Invoice", "A partner approves the bill before the client sees it."], ["Money", "Clients' account payments move only with approval."]]}]}, "feature0_visual": "scene:lwConflict"}}
      ],
      "page": {
          "order": [
            "statement",
            "journey",
            "features",
            "principles",
            "ai",
            "pricing",
            "faq"
          ],
          "statement": {
            "type": "desk",
            "phone": "slide",
            "title": "Built for Malaysian law firms.",
            "text": "One matter, five people. Each one sees the work that is theirs, in English, Bahasa Malaysia or Chinese.",
            "matter": [
              "folder-open",
              "Matter 2027/0142 · Shop lease dispute",
              "Civil suit · High Court"
            ],
            "desks": [
              {
                "who": "Puan Aisyah",
                "role": "Partner",
                "av": "amber",
                "ini": "PA",
                "lang": "EN",
                "head": "Waiting for you",
                "items": [
                  [
                    "receipt",
                    "INV-0318",
                    "Approve"
                  ],
                  [
                    "gavel",
                    "Defence date",
                    "Confirm"
                  ],
                  [
                    "message-square",
                    "Client reply",
                    "Approve"
                  ]
                ]
              },
              {
                "who": "Mr Tan",
                "role": "Associate",
                "av": "blue",
                "ini": "MT",
                "lang": "EN",
                "head": "Drafts from agents",
                "items": [
                  [
                    "file-pen-line",
                    "Defence, first draft",
                    ""
                  ],
                  [
                    "book-open",
                    "2 earlier matters cited",
                    ""
                  ],
                  [
                    "clock",
                    "1.5 h suggested",
                    ""
                  ]
                ]
              },
              {
                "who": "Encik Hafiz",
                "role": "Legal clerk",
                "av": "mint",
                "ini": "EH",
                "lang": "BM",
                "head": "Tugasan hari ini",
                "items": [
                  [
                    "folder-open",
                    "Ikatan dokumen",
                    ""
                  ],
                  [
                    "calendar",
                    "Sebutan kes, 3 Jun",
                    ""
                  ],
                  [
                    "bell",
                    "Peringatan 7 hari",
                    ""
                  ]
                ]
              },
              {
                "who": "Ms Lim",
                "role": "Accounts",
                "av": "rose",
                "ini": "ML",
                "lang": "中文",
                "head": "客户账户",
                "items": [
                  [
                    "landmark",
                    "余额 RM 5,000.00",
                    ""
                  ],
                  [
                    "undo-2",
                    "冲销 +300.00",
                    ""
                  ],
                  [
                    "circle-check",
                    "对账完成",
                    ""
                  ]
                ]
              },
              {
                "who": "Tan Wei Ming",
                "role": "Client · portal",
                "av": "amber",
                "ini": "TW",
                "lang": "BM",
                "head": "Perkara anda",
                "items": [
                  [
                    "file-text",
                    "2 dokumen baharu",
                    ""
                  ],
                  [
                    "receipt",
                    "Invois RM 1,296.00",
                    ""
                  ],
                  [
                    "calendar",
                    "Tarikh mahkamah",
                    ""
                  ]
                ]
              }
            ],
            "foot": "Names, dates and amounts are examples. Each person's screen follows their role and language."
          },
          "journey": {
            "type": "baton",
            "title": "Agents prepare. A lawyer decides.",
            "text": "Agents draft at any hour. Anything that reaches a client or moves money waits for a person.",
            "lanes": [
              "Agents draft",
              "People approve"
            ],
            "steps": [
              {
                "t": "Enquiry",
                "icon": "message-square",
                "draft": "A reply in Bahasa Malaysia at 11 pm",
                "who": "Associate",
                "ok": "Consultation booked"
              },
              {
                "t": "Conflict check",
                "icon": "user-check",
                "draft": "Every party checked, one possible match",
                "who": "Partner",
                "ok": "Matter opened"
              },
              {
                "t": "Court order",
                "icon": "gavel",
                "draft": "Three deadlines and their reminders",
                "who": "Litigation partner",
                "ok": "Dates confirmed"
              },
              {
                "t": "Invoice",
                "icon": "receipt",
                "draft": "Time entries to a bill with SST",
                "who": "Partner",
                "ok": "Sent to the client portal"
              },
              {
                "t": "Payout",
                "icon": "landmark",
                "draft": "A payment from the clients' account",
                "who": "Accounts",
                "ok": "Paid within the balance"
              }
            ]
          },
          "features": [
            {
              "title": "Intake and conflict checks",
              "text": "A new enquiry becomes a record, and every name is checked against your clients and other parties. Names written in a different order are matched too, and a lawyer decides.",
              "points": [
                "Every name checked at intake",
                "Name order and spelling differences matched",
                "A person clears each possible match"
              ],
              "visual": "scene:lwConflict2",
              "still": true
            },
            {
              "title": "A court deadline calendar",
              "text": "Dates from a court order go on the matter's calendar, with reminders 7, 3 and 1 day before. Computed dates are marked for a partner to confirm.",
              "points": [
                "Deadlines on each matter",
                "Reminders 7, 3 and 1 day before",
                "Computed dates confirmed by a partner"
              ],
              "visual": "scene:lwCourt",
              "still": true
            },
            {
              "title": "From time to invoice",
              "text": "Emails, calls and documents suggest time entries. They become a draft invoice with SST, and nothing goes to the client until a partner approves it.",
              "points": [
                "Time entries suggested from your work",
                "SST added to the draft",
                "A partner approves every invoice"
              ],
              "visual": "scene:lwInvoice",
              "still": true
            },
            {
              "title": "The clients' account",
              "text": "Client money is kept in its own ledger. A payout larger than the balance is blocked, and a mistake is put right with a reversing entry, never an edit.",
              "points": [
                "Client money in its own ledger",
                "The balance cannot go below zero",
                "Corrections as reversing entries"
              ],
              "visual": "scene:lwTrust",
              "still": true
            },
            {
              "title": "A client portal in three languages",
              "text": "Clients follow their matter, read documents and see invoices in English, Bahasa Malaysia or Chinese. Your team can work in the same three languages.",
              "points": [
                "English, Bahasa Malaysia and Chinese",
                "Matter updates and documents",
                "Invoices in one place"
              ],
              "visual": "scene:lwPortal",
              "still": true
            },
            {
              "title": "Switch on what your firm uses",
              "text": "Every module and every agent has its own switch for your firm, and a change is checked against what depends on it. PDPA tools keep consent and purpose records for each client.",
              "points": [
                "Modules and agents switched on or off",
                "Dependencies checked before a change",
                "Consent, purpose and export records"
              ],
              "visual": "scene:lwSwitch",
              "still": true
            }
          ],
          "ai": {
            "type": "ask",
            "title": "Cite or stay silent.",
            "text": "Every answer shows the records it comes from. A citation that cannot be checked is dropped, not shown. Answers are drafts for a lawyer to read.",
            "label": "Ask LegalCRM",
            "who": "Associate · firm knowledge base",
            "q": "How did we handle late rent on a shop lease before?",
            "a": "Two earlier matters dealt with it. In both, a letter of demand went out first and gave the tenant 14 days to pay.",
            "sources": [
              "Letter of demand, 2024 lease matter",
              "Knowledge base · Leases"
            ],
            "dropped": [
              "A 2019 case citation",
              "Not verified, dropped"
            ],
            "side": [
              [
                "file-search",
                "Document review",
                "Marks clauses and dates in a document for a lawyer to read."
              ],
              [
                "file-pen-line",
                "Drafting",
                "Drafts letters and agreements, marked as drafts until a lawyer approves."
              ],
              [
                "book-open",
                "Knowledge base",
                "Answers from your firm's own precedents and notes."
              ],
              [
                "receipt",
                "Billing",
                "Suggests time entries and invoice drafts for a partner to approve."
              ]
            ]
          },
          "faq": [
            [
              "Does LegalCRM give legal advice?",
              "No. Agents prepare drafts for your lawyers. A lawyer approves anything that reaches a client, and nothing is sent to a client as advice on its own."
            ],
            [
              "Are court deadlines calculated for us?",
              "LegalCRM is designed to support deadline rules and public holidays for Malaysian courts. Each computed date is marked for your firm's partner to confirm before anyone relies on it."
            ],
            [
              "Which languages does it use?",
              "English, Bahasa Malaysia and Chinese, for your team's screens, the client portal and drafted replies."
            ],
            [
              "Can we switch modules off?",
              "Yes. Each module and each agent has its own switch for your firm. A module switched off leaves the menu."
            ],
            [
              "Does it connect to email, messaging, payments and e-filing?",
              "These connections are set up for each firm with the Formee team."
            ],
            [
              "Where is our data hosted?",
              "The hosting region is decided with the Formee team when your firm is set up."
            ]
          ],
          "plans": {
            "toggle": true,
            "saveLabel": "Save 20%",
            "source": "No folder price (legal.zip docs and code have no prices or plan names). 12/07 CEO email CRM launch price, Starter and Growth only as in the summary table. CEO to confirm. 12/14: Scale added to match the other launch-price editions, CEO to confirm.",
            "sub": "Launch prices while LegalCRM's own pricing is set.",
            "foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter.",
            "items": [
              {
                "name": "Starter",
                "lead": "For small firms and sole practitioners.",
                "m": 49,
                "a": 39,
                "buy": "starter"
              },
              {
                "name": "Growth",
                "lead": "For growing multi-practice firms.",
                "m": 99,
                "a": 79,
                "buy": "growth",
                "rec": true
              },
              {
                "name": "Scale",
                "lead": "For larger operations.",
                "m": 199,
                "a": 159,
                "buy": "scale"
              },
              {
                "name": "Enterprise",
                "lead": "For firm groups with several offices.",
                "price": "Custom",
                "cta": "contact",
                "note": "Planned with the Formee team."
              }
            ],
            "buy": {
              "trialDays": 14,
              "source": "12/07 CEO email CRM launch prices (placeholder for LegalCRM, no folder price); yearly = annual price x 12",
              "items": [
                {
                  "key": "starter",
                  "name": "Starter",
                  "month": 49,
                  "year": 468
                },
                {
                  "key": "growth",
                  "name": "Growth",
                  "month": 99,
                  "year": 948

                },
                {
                  "key": "scale",
                  "name": "Scale",
                  "month": 199,
                  "year": 1908
                }
              ]
            }
          },
          "principles": {
            "type": "rules",
            "title": "Rules LegalCRM always keeps.",
            "items": [
              [
                "scale",
                "No advice without a lawyer.",
                "Agents draft. A lawyer approves anything a client reads."
              ],
              [
                "gavel",
                "No court date without a partner.",
                "A date worked out from a court order stays marked until a partner confirms it."
              ],
              [
                "landmark",
                "No payout beyond the balance.",
                "The clients' account cannot go below zero, and a mistake is reversed, never edited."
              ]
            ]
          }
        }
    },
    {
      "slug": "marine-crm",
      "app": "https://marineandaquatic-dev.formee.com/",
      "name": "Marine and Aquatic CRM",
      "short": "Marine CRM",
      "parent": "ai-crm",
      "ind": "Marine and aquatic",
      "icon": "anchor",
      "summary": "One CRM for marinas, boatyards, charters, dive centres and aquaculture.",
      "from": "From $49 a month",
      "rowScene": "mrBerth",
      "scene": "mrBerth",
      "desc": "Marine and Aquatic CRM keeps customers and their vessels on one record, with berth bookings, service work, sales, charters and invoices in the same place. AI drafts quotes, replies and follow-ups, and a person approves anything that reaches a client.",
      "highlights": [
        [
          "Built around the vessel",
          "Berths, service, charters and invoices link to each boat and its owner.",
          "anchor"
        ],
        [
          "Turn on what you run",
          "Switch features on or off for a marina, a dive centre or a fish farm.",
          "toggle-right"
        ],
        [
          "Approval first",
          "Every email, message, call and offer an agent drafts waits for a person.",
          "shield-check"
        ]
      ],
      "archived": [{"date": "2026-12-10", "reason": "Statement pills replaced by the preset picture (user 12/10: review the whole Marine page). Restore by copying back.", "from": {"page.statement": {"title": "Built for businesses on the water.", "text": "Start from a preset for your kind of business, then switch on only what you run.", "items": [["anchor", "Marinas and harbours"], ["wrench", "Boatyards and dealers"], ["sailboat", "Charter and rental"], ["waves", "Dive centres"], ["fish", "Aquariums"], ["fish-symbol", "Aquaculture"]]}}}],
      "page": {
        "order": [
          "statement",
          "journey",
          "features",
          "ai",
          "pricing",
          "faq"
        ],
        "statement": {
          "type": "preset",
          "title": "Built for businesses on the water.",
          "text": "Start from a preset for your kind of business, then switch on only what you run.",
          "pickLabel": "Your kind of business",
          "presets": [
            [
              "anchor",
              "Marina and harbour"
            ],
            [
              "wrench",
              "Boatyard and dealer"
            ],
            [
              "sailboat",
              "Charter and rental"
            ],
            [
              "waves",
              "Dive centre"
            ],
            [
              "fish",
              "Aquarium"
            ],
            [
              "fish-symbol",
              "Aquaculture"
            ]
          ],
          "sel": 0,
          "modsLabel": "Switched on by this preset",
          "mods": [
            [
              "map",
              "Berths and marina map",
              true
            ],
            [
              "wrench",
              "Service and boatyard",
              true
            ],
            [
              "receipt",
              "Billing and payments",
              true
            ],
            [
              "message-circle",
              "Messages and owner portal",
              true
            ],
            [
              "sailboat",
              "Charters and rentals",
              false
            ],
            [
              "waves",
              "Dive and water centre",
              false
            ],
            [
              "fish",
              "Aquarium tickets",
              false
            ],
            [
              "fish-symbol",
              "Aquaculture batches",
              false
            ]
          ],
          "foot": "Every feature has its own switch. A feature switched off is hidden, and the change is logged."
        },
        "journey": {
          "type": "flow",
          "title": "From first enquiry to invoice, around one boat.",
          "text": "Agents draft along the way. A person approves anything that reaches the owner.",
          "steps": [
            [
              "Enquiry",
              "A boat owner asks about a berth. An agent drafts the reply."
            ],
            [
              "Vessel",
              "The boat's length, beam and draft go on the owner's record."
            ],
            [
              "Berth",
              "Only berths that fit the boat and are free on those dates are offered."
            ],
            [
              "Approve",
              "A person approves the offer before it goes out."
            ],
            [
              "Agreement",
              "The berth agreement and a gate pass follow the booking."
            ],
            [
              "Invoice",
              "Berth and service are invoiced to the owner, with a reminder drafted if late."
            ]
          ]
        },
        "features": [
          {
            "title": "Built around the vessel",
            "text": "Each customer's boats sit on their record with length, beam and draft. Berth bookings, service work, charters and invoices link to the boat and its owner.",
            "points": [
              "Length, beam and draft on every boat",
              "Berths, service and invoices linked",
              "One record for each owner"
            ],
            "visual": "scene:mrVessel",
            "still": true
          },
          {
            "title": "Berths that fit",
            "text": "Berths are matched to the boat's size, and a berth already booked for those dates cannot be booked twice. The marina map shows what is free.",
            "points": [
              "Matched to length, beam and draft",
              "No double bookings",
              "A map of your marina"
            ],
            "visual": "scene:mrBerth",
            "still": true
          },
          {
            "title": "Service and haul-out",
            "text": "Work orders follow a boat from haul-out to launch, with parts drawn from your stock. The owner's record shows what was done.",
            "points": [
              "A work order for each job",
              "Haul-out and launch planned",
              "Parts from your stock"
            ],
            "visual": "scene:mrYard",
            "still": true
          },
          {
            "title": "Charters, dives and tickets",
            "text": "Book charters, dive trips, courses and timed aquarium entry. Waivers and medical forms stay with each booking, where only the right staff can open them.",
            "points": [
              "Charters, dive trips and courses",
              "Timed tickets for aquariums",
              "Waivers kept as restricted documents"
            ],
            "visual": "scene:mrDive",
            "still": true
          },
          {
            "title": "Approval first",
            "text": "Every email, message, call and offer an agent drafts waits for a person. An approval expires after 72 hours and runs once, and consent, your price floor and the messaging reply window are checked again when it sends.",
            "points": [
              "Nothing reaches a client unapproved",
              "Approvals expire after 72 hours",
              "Checked again when it sends"
            ],
            "visual": "scene:mrApprove",
            "still": true
          }
        ],
        "ai": {
          "type": "feed",
          "title": "Agents draft. Your team decides.",
          "text": "Each agent is off until you switch it on, and every AI feature has a rule-based fallback. Anything for a client waits in the approval inbox.",
          "items": [
            [
              "7:40 am",
              "Booking concierge",
              "A reply to an overnight berth enquiry, with two berths that fit.",
              "Waiting for you",
              "anchor"
            ],
            [
              "9:15 am",
              "Messaging",
              "An answer to a charter question, sent only inside the reply window.",
              "Waiting for you",
              "message-circle"
            ],
            [
              "11:50 am",
              "Voice",
              "A missed call summarised, with a call-back drafted.",
              "Waiting for you",
              "phone"
            ],
            [
              "2:20 pm",
              "Negotiation",
              "A counter-offer on a boat sale, inside the price floor you set.",
              "Always a person",
              "coins"
            ],
            [
              "4:45 pm",
              "Collections",
              "Reminders drafted for two invoices past due.",
              "Waiting for you",
              "receipt"
            ],
            [
              "5:30 pm",
              "Operations monitor",
              "Work orders running late, flagged for the yard manager.",
              "Internal only",
              "wrench"
            ]
          ]
        },
        "faq": [
          [
            "Can we switch off what we don't run?",
            "Yes. Every feature has its own switch for your business. A feature switched off leaves the menu, and each change is recorded."
          ],
          [
            "Can we switch the AI off?",
            "Yes. Each AI feature has a rule-based fallback, so your automations keep running without it. Agents stay off until you switch them on."
          ],
          [
            "Does it cover swimming pools or swim schools?",
            "No. Dive centres are covered, with courses, trips, gear and waivers. Pools and swim lessons are not part of Marine and Aquatic CRM."
          ],
          [
            "Does it connect to payments, messaging, weather and e-signing?",
            "These connections are set up for each business with the Formee team."
          ],
          [
            "How is personal data handled?",
            "Marine and Aquatic CRM is designed to support data export and deletion requests. Consent and quiet hours are kept for each channel, and waivers and medical forms are restricted documents."
          ],
          [
            "Where is our data hosted?",
            "The hosting region is decided with the Formee team when your business is set up."
          ]
        ],
        "plans": {
          "toggle": true,
          "saveLabel": "Save 20%",
          "source": "No folder price (marine_and_aquatic.zip docs and code have no prices or plan names). 12/07 CEO email CRM launch price, Starter and Growth as in the summary table. CEO to confirm. 12/14: Scale added to match the other launch-price editions, CEO to confirm.",
          "sub": "Launch prices while Marine and Aquatic CRM's own pricing is set.",
          "foot": "Prices in US dollars per month, before tax. Annual billing saves 20%. Launch prices, reviewed after the first quarter.",
          "items": [
            {
              "name": "Starter",
              "lead": "For a single marina, yard or dive centre.",
              "m": 49,
              "a": 39,
              "buy": "starter"
            },
            {
              "name": "Growth",
              "lead": "For busy operators running several services.",
              "m": 99,
              "a": 79,
              "buy": "growth",
              "rec": true
            },
            {
              "name": "Scale",
              "lead": "For larger operations.",
              "m": 199,
              "a": 159,
              "buy": "scale"
            },
            {
              "name": "Enterprise",
              "lead": "For groups with several sites.",
              "price": "Custom",
              "cta": "contact",
              "note": "Planned with the Formee team."
            }
          ],
          "buy": {
            "trialDays": 14,
            "source": "12/07 CEO email CRM launch prices (placeholder for Marine and Aquatic CRM, no folder price); yearly = annual price x 12",
            "items": [
              {
                "key": "starter",
                "name": "Starter",
                "month": 49,
                "year": 468
              },
              {
                "key": "growth",
                "name": "Growth",
                "month": 99,
                "year": 948

              },
              {
                "key": "scale",
                "name": "Scale",
                "month": 199,
                "year": 1908
              }
            ]
          }
        }
      }
    },
    {
      "slug": "sports-crm",
      "app": "https://bigbrother-dev.formee.com/login",
      "name": "Sports CRM",
      "short": "Sports CRM",
      "parent": "ai-crm",
      "ind": "Sports clubs",
      "icon": "trophy",
      "summary": "Members, sponsors and revenue for clubs, academies, leagues and venues.",
      "from": "Free for up to 150 members",
      "rowScene": "scSponsor",
      "scene": "scSponsor",
      "desc": "Sports CRM keeps members, families, teams, fixtures, venue hire, invoices and sponsor deals on one record. AI drafts renewals, reminders and proposals, and a person approves every message before it goes out.",
      "highlights": [
        [
          "Sponsors in one place",
          "Track sponsor assets, deliverables and renewals next to every deal.",
          "handshake"
        ],
        [
          "Approval before sending",
          "Every email, message and quote an agent drafts waits for a person.",
          "shield-check"
        ],
        [
          "Safe for youth sport",
          "Messages to minors copy a guardian, and photos need consent.",
          "users"
        ]
      ],
      "archived": [
          {"date": "2026-12-10", "reason": "Added a places photo section (photo placeholders) after the opening section", "page.order": ["statement", "journey", "features", "ai", "pricing", "faq"]},
          {"date": "2026-12-14", "reason": "Statement chip removed to match Figma 660:68203 (five chips). Restore by adding it back after Academies and coaching.", "page.statement.items": [["network", "Leagues and federations"]]}
        ],
        "page": {
        "order": ["statement", "places", "journey", "features", "ai", "pricing", "faq"],
        "places": {
          "title": "Built for game day and every day around it.",
          "text": "Training nights, match days and the clubhouse.",
          "items": [
            {
              "chip": "Training night",
              "brief": "Junior football training under floodlights, a coach with a whistle, kids in bibs doing a passing drill",
              "src": "assets/crm/sports-crm-place-training.jpg"
            },
            {
              "chip": "Game day",
              "brief": "A community club match day seen from the sideline, families on the grass bank, players in plain kits",
              "src": "assets/crm/sports-crm-place-gameday.jpg"
            },
            {
              "chip": "Clubhouse",
              "brief": "Volunteers at a clubhouse registration table, a parent signing up a child, team photos on the wall behind",
              "src": "assets/crm/sports-crm-place-clubhouse.jpg"
            }
          ]
        },
        "statement": {
          "title": "Built for every kind of sports organisation.",
          "text": "Each club, academy or venue switches on only the modules it runs.",
          "items": [
            [
              "users",
              "Grassroots clubs"
            ],
            [
              "graduation-cap",
              "Academies and coaching"
            ],
            [
              "building-2",
              "Venues and facilities"
            ],
            [
              "trophy",
              "Pro and semi-pro teams"
            ],
            [
              "store",
              "Sports businesses"
            ]
          ]
        },
        "journey": {
          "type": "season",
          "title": "One club, one season.",
          "text": "Agents draft along the way. A person approves anything that reaches a member, a parent or a sponsor.",
          "months": [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec"
          ],
          "phases": [
            {
              "t": "Registration",
              "from": 1,
              "to": 2,
              "icon": "user-plus",
              "d": "Families sign up and pay. Each junior is linked to a guardian.",
              "agent": "Reminders drafted"
            },
            {
              "t": "Teams and fixtures",
              "from": 3,
              "to": 3,
              "icon": "calendar",
              "d": "Rosters are set and fixtures are built around free pitches.",
              "agent": "Fixture list proposed"
            },
            {
              "t": "Match days",
              "from": 4,
              "to": 9,
              "icon": "flag",
              "d": "Teams, parents and coaches get each week's times and venues.",
              "agent": "Fee reminders drafted"
            },
            {
              "t": "End of season",
              "from": 10,
              "to": 11,
              "icon": "trophy",
              "d": "Sponsors get a report on what was delivered. Kit comes back to stock.",
              "agent": "Sponsor report drafted"
            },
            {
              "t": "Renewals",
              "from": 12,
              "to": 12,
              "icon": "handshake",
              "d": "Members and sponsors are asked back for next season.",
              "agent": "Renewal offers drafted"
            }
          ],
          "runs": [
            [
              "building-2",
              "Venue hire",
              1,
              12
            ],
            [
              "handshake",
              "Sponsor deliverables",
              3,
              10
            ],
            [
              "receipt",
              "Fees and instalments",
              2,
              9
            ]
          ]
        },
        "features": [
          {
            "title": "Members and families on one record",
            "text": "Each member sits with their household, so a parent sees every child's team, membership and fees in one place. Juniors are always linked to a guardian.",
            "points": [
              "Families linked to each member",
              "Teams and rosters on the record",
              "Fees and payments in view"
            ],
            "visual": "scene:scFamily",
            "still": true
          },
          {
            "title": "Fixtures and venue hire without clashes",
            "text": "Fixtures are built around the pitches and courts you have, next to the slots you hire out. A booking that clashes is flagged before it is saved, and families can follow fixtures in their own calendar.",
            "points": [
              "Fixtures built around free slots",
              "Venue hire on the same grid",
              "A calendar feed for families"
            ],
            "visual": "scene:scFixtures",
            "still": true
          },
          {
            "title": "Sponsors and what you promised them",
            "text": "Each sponsor deal lists the assets it bought, from a shirt sleeve to a pitch-side board, and tracks every deliverable through the season. The renewal date sits on the same deal.",
            "points": [
              "Assets and value on each deal",
              "Deliverables tracked all season",
              "Renewals on the deal"
            ],
            "visual": "scene:scSponsor",
            "still": true
          },
          {
            "title": "Safe for youth sport",
            "text": "A message to a member under 18 copies their guardian before it goes out. A photo cannot be posted while someone in it has no photo consent on record.",
            "points": [
              "Guardians copied on messages to minors",
              "Photo consent checked before posting",
              "Ages worked out from date of birth"
            ],
            "visual": "scene:scGuardian",
            "still": true
          },
          {
            "title": "Fees, instalments and reminders",
            "text": "Split a season fee into instalments. When one is overdue, an agent drafts the reminder, and it waits in the approval inbox until a person sends it.",
            "points": [
              "Instalment plans for season fees",
              "Overdue reminders drafted for you",
              "Refunds recorded on the invoice"
            ],
            "visual": "scene:scFees",
            "still": true
          }
        ],
        "ai": {
          "type": "minis",
          "title": "AI that shows its working.",
          "text": "Every result is labelled AI or Rules, with a confidence and a reason. Below 0.6 confidence, rules take over, and one switch turns AI off for the whole organisation.",
          "items": [
            [
              "Members at risk of leaving",
              "A churn score for each member, with the reasons behind it.",
              "scMiniChurn"
            ],
            [
              "AI or Rules, always labelled",
              "Low-confidence results fall back to rules, and say so.",
              "scMiniRules"
            ],
            [
              "Clauses from sponsor contracts",
              "Term, exclusivity and notice dates pulled from the contract.",
              "scMiniClause"
            ],
            [
              "Teams matched by kit colour",
              "Match photos are matched to a team by the colours of the kit.",
              "scMiniKit"
            ]
          ]
        },
        "faq": [
          [
            "How is Sports CRM different from Primeform and Sportsman?",
            "Sports CRM runs the business side of sport: members, fees, fixtures, venue hire and sponsors. Primeform tracks player load and helps coaches pick squads, and Sportsman is the on-site robotics and camera system for venues. Sports CRM has no training load, injury records or on-site equipment."
          ],
          [
            "Can we switch the AI off?",
            "Yes. Each AI feature can run as AI, as rules or be switched off, and one switch turns AI off for the whole organisation. Every result shows whether AI or rules produced it."
          ],
          [
            "Does anything go out without a person?",
            "No. Every email, message, quote and call an agent drafts waits in the approval inbox until a person approves it."
          ],
          [
            "How are juniors protected?",
            "Ages are worked out from each member's date of birth. A message to a member under 18 copies their guardian, and a photo cannot be posted while someone in it has no photo consent on record."
          ],
          [
            "Does it connect to payments, messaging and calendars?",
            "Families can follow fixtures through a calendar feed. Payment and messaging connections are set up for each organisation with the Formee team."
          ],
          [
            "How is personal data handled?",
            "Sports CRM is designed to support data access and deletion requests and retention periods. Its audit log shows whether a record has been changed."
          ]
        ],
        "plans": {
          "source": "Sports CRM docs (sports.zip, 12/10): 02_Sports_CRM_Concept_Design.docx ch.10 and 04_Sports_CRM_Stakeholder_Deck.pptx slide 10, 'Indicative price': Starter free up to 150 members, income from payment fees (fee rate not in the docs) / Pro $99 to $299 a month (what sets the price inside the range is not in the docs) / Enterprise annual contract. No annual billing or discount in the docs, so no toggle. Not sold online yet: Request a demo, no buy block. CEO to confirm (Zubair has final say, per the concept design).",
          "sub": "Indicative prices from the Sports CRM plans, to be confirmed with the Formee team.",
          "foot": "Prices in US dollars, before tax. Indicative prices, to be confirmed.",
          "items": [
            {
              "name": "Starter",
              "lead": "For grassroots clubs.",
              "price": "Free",
              "unit": "",
              "note": "Payment fees apply.",
              "cta": "demo",
              "checks": [
                "Up to 150 members",
                "No monthly fee"
              ]
            },
            {
              "name": "Pro",
              "lead": "For academies, venues and club sales teams.",
              "price": "$99 to $299",
              "unit": "/month",
              "note": "Price set within the range with the Formee team.",
              "cta": "demo",
              "rec": true,
              "checks": [
                "Sponsorship and contracts",
                "Messaging and equipment inventory",
                "All AI features and most agents"
              ]
            },
            {
              "name": "Enterprise",
              "lead": "For leagues, federations and larger organisations.",
              "price": "Custom",
              "note": "Annual contract.",
              "cta": "contact",
              "checks": [
                "Voice and sponsor fulfilment agents",
                "Retention policies",
                "Single sign-on and a service agreement"
              ]
            }
          ]
        }
      }
    },
    {
      "slug": "pulse-ledger",
      "name": "Pulse Ledger",
      "app": "https://accountingandfinance-dev.formee.com/login",
      "short": "Pulse Ledger",
      "parent": "ai-crm",
      "ind": "Accounting",
      "icon": "book-open-check",
      "shortNote": "Summary 2-35 suggests the short-name chip 'Accounting'; on this site short renders as the product name (breadcrumb, View button, FAQ title, film label), so it stays Pulse Ledger (12/10).",
      "from": "From A$33 per company a month",
      "rowScene": "pldMatch",
      "scene": "pldPractice",
      "summary": "Cloud accounting with a built-in CRM for Australian and Malaysian businesses.",
      "desc": "Pulse Ledger keeps the books, invoices, bank reconciliation, GST, SST and e-invoicing in one place, with the sales pipeline on the same customer record. AI suggests matches and categories with a reason, and people approve before anything is posted or paid.",
      "highlights": [
        [
          "Built for Australia and Malaysia",
          "Designed to support GST and BAS, SST, MyInvois and Peppol in one product.",
          "receipt"
        ],
        [
          "Books and clients together",
          "Pipeline, quotes, invoices and payments on the same contact.",
          "users"
        ],
        [
          "AI that shows its working",
          "Every suggestion comes with a confidence score and a reason.",
          "sparkles"
        ]
      ],
      "archived": [{"date": "2026-12-10", "reason": "Placement: was a standalone product in Sales and Marketing and in the mega menu Across industries. Moved into the AI CRM editions as the 19th (user decision; summary 2-35 calls it a Pulse CRM family edition). Restore by moving the object back to the Sales and Marketing products and adding pulse-ledger to site.js ACROSS.", "from": {"business": "sales-marketing", "ACROSS": true}}, {"date": "2026-12-10", "reason": "Statement pills replaced by the Australia and Malaysia picture (user 12/10). Restore by copying back.", "from": {"page.statement": {"title": "Your books and your clients, in one place.", "text": "Pulse Ledger is cloud accounting with a CRM built in, for small businesses and accounting practices in Australia and Malaysia. AI prepares matches, drafts and reminders, and a person approves anything that is posted, paid or lodged.", "items": [["book-open-check", "Double-entry books and invoices"], ["landmark", "Bank feeds and reconciliation"], ["receipt-text", "GST and BAS, SST"], ["send", "MyInvois and Peppol e-invoicing"], ["banknote", "Australian and Malaysian payroll"], ["users", "Pipeline and client records"]]}}}],
      "page": {
        "order": [
          "statement",
          "journey",
          "features",
          "ai",
          "principles",
          "pricing",
          "faq"
        ],
        "statement": {
          "type": "twin",
          "title": "Australian and Malaysian books, in one place.",
          "text": "Cloud accounting with a CRM built in, for small businesses and accounting practices. AI prepares matches, drafts and reminders, and a person approves anything that is posted, paid or lodged.",
          "cols": [
            [
              "AU",
              "Australia"
            ],
            [
              "MY",
              "Malaysia"
            ]
          ],
          "rows": [
            [
              "receipt-text",
              "Tax returns",
              [
                "GST and BAS",
                "SST"
              ]
            ],
            [
              "send",
              "E-invoicing",
              [
                "Peppol",
                "MyInvois"
              ]
            ],
            [
              "banknote",
              "Payroll",
              [
                "Single Touch Payroll",
                "EPF, SOCSO, EIS and PCB"
              ]
            ],
            [
              "map-pin",
              "Data kept in",
              [
                "Australia",
                "Malaysia"
              ]
            ]
          ],
          "spine": "One ledger, one CRM, and one login for every client company",
          "foot": "Designed to support each country's tax, payroll and e-invoicing rules."
        },
        "journey": {
          "type": "close",
          "title": "One month-end close, day by day.",
          "text": "An example July close for one company. Tinted steps are prepared by agents, dark ones are done by a person, and the right column shows who approves each one.",
          "textM": "An example July close for one company. Tinted steps are prepared by agents, dark ones are done by a person, and each one names who approves it.",
          "months": [["July", 1], ["August", 6]],
          "days": ["27", "28", "29", "30", "31", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
          "periodEnd": 5,
          "endLabel": "Period ends",
          "steps": [
            { "t": "Bank feeds in", "d": "Bank lines arrive each day.", "icon": "landmark", "from": 1, "to": 14, "bar": "Every day" },
            { "t": "Pay run", "d": "July wages.", "icon": "banknote", "from": 2, "to": 2, "ai": true, "who": ["DR", "Owner", "approves the pay run", "blue"] },
            { "t": "Reconcile", "d": "Bank lines matched to invoices and bills.", "icon": "link", "from": 6, "to": 8, "ai": true, "bar": "Matches suggested", "who": ["AH", "Bookkeeper", "approves each match", "amber"] },
            { "t": "Review suggestions", "d": "Categories and receipts checked.", "icon": "sparkles", "from": 8, "to": 9, "ai": true, "bar": "Categories", "who": ["AH", "Bookkeeper", "accepts or changes", "amber"] },
            { "t": "Lock July", "d": "The period is closed to changes.", "icon": "lock", "from": 10, "to": 10, "who": ["ML", "Accountant", "locks the period", "teal"] },
            { "t": "GST or SST return", "d": "Figures prepared from the books.", "icon": "receipt-text", "from": 11, "to": 12, "ai": true, "bar": "Prepared", "who": ["ML", "Accountant", "reviews and signs off", "teal"] },
            { "t": "Lodge", "d": "Submitted by a person, never by AI.", "icon": "send", "from": 14, "to": 14, "who": ["ML", "Accountant", "lodges the return", "teal"] }
          ]
        },
        "features": [
          {
            "title": "Reconcile with a reason",
            "text": "Bank lines come in through bank feeds. An agent suggests the match with a confidence score and a one-line reason, and a person approves it.",
            "points": [
              "Matched to invoices, bills and receipts",
              "A confidence score and a plain-English reason",
              "Nothing is posted until someone approves"
            ],
            "visual": "scene:pldMatch",
            "still": true
          },
          {
            "title": "Tax returns ready for sign-off",
            "text": "GST and BAS in Australia and SST in Malaysia are prepared from the books in one tax centre. A person reviews the figures and lodges.",
            "points": [
              "Every return and its deadline in one list",
              "Prepared from the posted books",
              "AI never lodges a return"
            ],
            "visual": "scene:pldReturn",
            "still": true
          },
          {
            "title": "E-invoices with their status",
            "text": "Pulse Ledger is designed to support MyInvois e-invoicing in Malaysia and Peppol in Australia. Each invoice shows where it is, from approved to validated.",
            "points": [
              "Designed to support MyInvois and Peppol",
              "Status kept on the invoice",
              "Sent only after approval"
            ],
            "visual": "scene:pldEinvoice",
            "still": true
          },
          {
            "title": "Every client company at a glance",
            "text": "Accounting practices manage all their client companies with one login. One console shows where each client's close stands.",
            "points": [
              "One login for every client company",
              "Items to reconcile, missing receipts and next deadline",
              "Australian and Malaysian clients side by side"
            ],
            "visual": "scene:pldPractice",
            "still": true
          },
          {
            "title": "Clients and books on one record",
            "text": "The sales pipeline, conversations, quotes, invoices and payments sit on the same contact, so sales and accounts see the same customer.",
            "points": [
              "Pipeline from lead to won",
              "Quotes and unpaid invoices on the contact",
              "Payment reminders drafted for approval"
            ],
            "visual": "scene:pldContact",
            "still": true
          }
        ],
        "ai": {
          "type": "ask",
          "title": "Ask the books in plain English.",
          "text": "Search the whole ledger with a question. Answers point to the records they came from.",
          "label": "Ask Pulse Ledger",
          "who": "Harbour Creative · July",
          "q": "Which clients still owe us from June?",
          "a": "Three clients owe A$4,180 from June invoices. Reyes Plumbing owes the most: A$2,200 over two invoices, one of them 5 days overdue. Reminder drafts are ready for you to review.",
          "sources": ["Receivables · June", "INV-1042", "INV-1051"],
          "side": [
            ["gauge", "A confidence score and a reason", "Every match, category and draft says how sure the agent is and why."],
            ["user-check", "Drafts, never actions", "Agents do not post entries, calculate tax or pay, lodge returns, send money or change permissions."],
            ["toggle-right", "Each agent can be switched off", "Turn any agent off for a company and that work stays manual."]
          ]
        },
        "principles": {
          "type": "rules",
          "title": "Rules the books always keep.",
          "items": [
            ["scale", "Debits always equal credits.", "An entry that does not balance cannot be posted."],
            ["undo-2", "Posted entries are reversed, not edited.", "A mistake is fixed with a reversing entry, so the history stays."],
            ["lock", "Locked periods stay locked.", "Once a period is closed nothing changes inside it, and numbers never skip."]
          ]
        },
        "faq": [
          [
            "Is Pulse Ledger part of Pulse?",
            "No. Pulse Ledger is a different product from Pulse, Formee's social content tool. The two share only part of the name."
          ],
          [
            "What is different for Australia and Malaysia?",
            "Each company is set up for its country. Australian companies get GST and BAS, Single Touch Payroll and Peppol e-invoicing. Malaysian companies get SST, MyInvois e-invoicing and statutory payroll with EPF, SOCSO, EIS and PCB. Pulse Ledger is designed to support these schemes; check returns with your tax adviser before you lodge."
          ],
          [
            "Can an accounting practice manage many clients?",
            "Yes. A practice works across all its client companies with one login. The practice console shows each client's close status, items to reconcile, missing receipts and next deadline, and each client's books stay separate."
          ],
          [
            "Does the AI post, pay or lodge anything?",
            "No. Agents suggest matches, categories and drafts, each with a confidence score and a reason. A person approves anything that is posted, paid or lodged, and each agent can be switched off."
          ],
          [
            "Where is my data kept?",
            "Australian companies are hosted in Australia and Malaysian companies in Malaysia. The location is set when the company is created."
          ],
          [
            "How much does it cost, and can I buy it today?",
            "Plans are proposed per company a month with users included, from A$33. Pulse Ledger is not sold online yet, so request a demo and the Formee team will walk you through it."
          ]
        ],
        "plans": {
          "toggle": true,
          "saveLabel": "2 months free",
          "source": "Pulse Ledger folder (zips shared 12/09, summary 2-35): Financial and Accounting CRM - Price Benchmark (8 Dec 2026) ch.9 'Recommended pricing', per company a month, users included: Starter A$33 / Growth A$75 / Practice A$99 / Group A$459; Malaysia RM69 / RM159 / RM269 / RM949. Add-ons: extra user A$12 / RM20, extra entity A$99 / RM199, payroll employee A$5 (Growth 2, Practice 5, Group 25 included), Engage pack (lead, messaging and voice agents) A$49 / RM129 a month, included in Group, channel costs passed through. Annual prepaid = 2 months free (A$27.50 / 62.50 / 82.50 / 382.50 a month; 12/14: shown rounded to whole dollars A$28 / 63 / 83 / 383 like Primeform, not sold online so no billed amount changes). Agent counts per plan (5 / 11 / 14 / 17) are internal and not shown. The doc says 'Proposed prices are not yet in the product'; the code only has demo cost-plus prices (not used). Tax inclusion is not stated in the summary, so not shown. Not sold online (cart is in US dollars): Request a demo, no buy block. Shown in A$; RM only here. CEO to confirm name, prices and currency (12/10).",
          "sub": "One price per company a month, with users included. Proposed prices in Australian dollars.",
          "foot": "Engage pack: lead, messaging and voice agents for A$49 a month, included in Group. Prices in Australian dollars per company a month. Annual billing is two months free. Proposed prices, to be confirmed.",
          "items": [
            {
              "name": "Starter",
              "lead": "For one business getting started.",
              "m": 33,
              "a": 28,
              "cur": "A$",
              "note": "Billed A$330 a year on Annual.",
              "cta": "demo",
              "checks": ["1 user", "1 entity"]
            },
            {
              "name": "Growth",
              "lead": "For a small team that runs payroll.",
              "m": 75,
              "a": 63,
              "cur": "A$",
              "note": "Billed A$750 a year on Annual.",
              "rec": true,
              "cta": "demo",
              "checks": ["3 users", "Payroll for 2 employees"]
            },
            {
              "name": "Practice",
              "lead": "For a larger team.",
              "m": 99,
              "a": 83,
              "cur": "A$",
              "note": "Billed A$990 a year on Annual.",
              "cta": "demo",
              "checks": ["5 users", "Payroll for 5 employees"]
            },
            {
              "name": "Group",
              "lead": "For groups with more than one entity.",
              "m": 459,
              "a": 383,
              "cur": "A$",
              "note": "Billed A$4,590 a year on Annual.",
              "cta": "demo",
              "checks": ["10 users", "3 entities", "Payroll for 25 employees", "Engage pack included"]
            }
          ]
        }
      },
      "pricingSource": "Price Benchmark proposal (summary 2-35), see page.plans.source. Not in the cart: shown with Request a demo, 12/10."
    }
  ];
  // Tool order inside each industry (12/15, user): the main products first (HR Module; Pulse, then BlueGen), every other tool A to Z,
  // the AI CRM hub card last. Every list that reads b.products follows (industry pages, home explorer, menus, All products, cart,
  // pricing within its own rules).
  // Education keeps its own order (12/15, user): SMS, LMS, Lumina, then Course Design and Marking last (its EduPulse edition card follows).
  const FEATURED = ['hr-module', 'pulse', 'bluegen'];
  const FIXED = { education: ['sms', 'lms', 'lumina-for-kids', 'course-design', 'grading'] };
  const rank = p => { const i = FEATURED.indexOf(p.slug); return i >= 0 ? i : p.slug === 'ai-crm' ? FEATURED.length + 1 : FEATURED.length; };
  BUSINESSES.forEach(b => { const fx = FIXED[b.id]; b.products.sort(fx ? (x, y) => fx.indexOf(x.slug) - fx.indexOf(y.slug)
    : (x, y) => rank(x) - rank(y) || x.name.localeCompare(y.name, 'en', { sensitivity: 'base' })); });
  const findTool = slug => { for (const b of BUSINESSES) { const p = b.products.find(x => x.slug === slug); if (p) return [b, p]; }
    const ed = CRM_EDITIONS.find(x => x.slug === slug); if (ed) return [BUSINESSES.find(b => b.id === 'sales-marketing'), ed];
    return []; };
  // 12/10 (user): every AI CRM edition with a page counts as its own tool, the AI CRM card itself does not (home explorer and
  // Products page list the editions, not one AI CRM card). Was 23 (AI CRM as one), now 22 + 12 = 34.
  { const eds = CRM_EDITIONS.filter(e => e.page).length; if (eds && BUSINESSES.some(b => b.products.some(p => p.slug === 'ai-crm'))) TOOLS += eds - 1; }
  return { PULSE_URL, BUSINESSES, PRICING, FAQ, PRICING_FAQ, PRICING_FAQ_LAUNCH, TOOLS, findTool, CRM_EDITIONS };
})();
