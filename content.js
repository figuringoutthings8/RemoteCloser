/* ============================================================
   CloseCraft Academy — content layer
   Course curriculum, simulator scenarios, playbook banks, seed data.
   ============================================================ */
window.CC = (function () {
  "use strict";

  /* ---------------- Modules & lessons ---------------- */
  const modules = [
    {
      id: "m1",
      n: 1,
      title: "Remote & High-Ticket Landscape",
      desc: "How remote closing actually works — roles, pay, and matching your style to the offer.",
      lessons: [
        {
          id: "m1l1",
          title: "Setter vs. Closer Workflows",
          minutes: 9,
          intro: "Remote sales teams split the funnel on purpose. Understanding where your job begins and ends keeps you focused on the conversations that pay.",
          sections: [
            {
              h: "The two roles",
              p: [
                "A <strong>setter</strong> books qualified appointments. Their metrics are conversations started, show rates, and booked calls. They work short, high-volume touchpoints — DMs, cold calls, email, and form callbacks.",
                "A <strong>closer</strong> owns the sales conversation itself: discovery, handling objections, presenting a tailored offer, and asking for commitment. Their metrics are show rate (inherited), close rate, and collected revenue.",
                "On a healthy team the setter protects the closer's calendar: only leads who match the ICP, who stated a real problem, and who confirmed attendance get through."
              ]
            },
            {
              h: "The handoff",
              p: [
                "The closer's leverage starts before the call. Read the setter's notes and intake answers: what did the prospect already say in their own words? Where did they express urgency? What did they ask for?",
                "Your first two minutes on the call are not for re-qualifying from zero — they're for confirming what intake already showed and setting an agenda. If the lead clearly doesn't fit (no budget authority, wrong ICP, unqualified), the professional move is to say so early and free the calendar."
              ]
            },
            {
              h: "What this means day-to-day",
              p: [
                "Setters live in pipelines and scripts; closers live in calendars and scorecards. If you're working both roles, time-box them: volume outreach in one block, calls in another, and never improvise discovery between the two."
              ]
            }
          ],
          takeaways: [
            "Setters book, closers close — don't blend the metrics or the mindsets.",
            "Intake answers are the first draft of your discovery; start the call from there.",
            "Rejecting an unqualified booking early protects everyone's numbers."
          ],
          top: [
            "Studied the intake form before dialing and opened with the prospect's stated goal.",
            "Ended mismatches in two minutes with a respectful redirect.",
            "Shared clean notes back to setters so the next handoff improves."
          ],
          rookie: [
            "Treated every booked call as automatically qualified.",
            "Re-asked questions already answered in the intake form.",
            "Argued with prospects who were obviously outside the ICP."
          ]
        },
        {
          id: "m1l2",
          title: "Commission Structures & Earnings Math",
          minutes: 10,
          intro: "High-ticket commissions look large on paper. Know the tiers, the deductions, and the realistic math before you pick an offer to promote.",
          sections: [
            {
              h: "Typical structures",
              p: [
                "Straight commission on high-ticket offers usually lands between <strong>10% and 20%</strong>. Common tiers: 10–12% on cold or shared leads, 15% on qualified inbound, and 15–20% for closers who also own follow-up or upsell.",
                "Many teams add a base (often $2k–$4k/mo for full-time remote closers) with a lower commission, or a draw that claws back against future commission. Hybrid deals exist: lower base + higher percentage, or a flat bounty per closed deal on lower-price offers."
              ],
              quote: "Example: a $6,500 retainer offer at 12% pays $780 per close. A $25,000 consulting engagement at 15% pays $3,750. Ten closes a month at 12% on a $6,500 offer is $7,800 before taxes and any base."
            },
            {
              h: "Deductions you should ask about up front",
              p: [
                "<strong>Chargebacks:</strong> what happens if a client refunds in the first 30–60 days? Most plans deduct or claw back the commission. <strong>Split credit:</strong> who gets paid when a closer and a sales manager both touch the deal? <strong>Payment plan risk:</strong> is commission paid on signed or on collected?",
                "Ask these in writing during onboarding. '10% of $25k' means nothing if the plan pays 4% on deposits and the rest after the client completes month two."
              ]
            },
            {
              h: "Choosing an offer worth selling",
              p: [
                "Commission percentage is the wrong first filter. Price × realistic close rate × refund risk × your ability to genuinely help the buyer is the real math. A 20% commission on an offer that refunds half the time loses to a 12% commission on a product that delivers."
              ]
            }
          ],
          takeaways: [
            "10–20% is the standard remote-closing band; confirm base, chargebacks, and payout timing in writing.",
            "Compute earnings as price × close rate × collectability — never price alone.",
            "Sell offers you can defend after the 60-day refund window."
          ],
          top: [
            "Ran the math on three offers before choosing where to apply.",
            "Clarified chargeback and split-credit policy in writing.",
            "Tracked collected revenue, not just signed contracts."
          ],
          rookie: [
            "Chased the highest percentage without checking refunds or price.",
            "Assumed commission was paid on the deposit only.",
            "Quit an offer after one slow week without reviewing lead quality."
          ]
        },
        {
          id: "m1l3",
          title: "Matching Sales Style to Offer Type",
          minutes: 9,
          intro: "Coaching, agency retainers, and B2B services each need a different tempo, proof style, and decision frame. One-size aggression loses deals.",
          sections: [
            {
              h: "Coaching & info products ($1.5k–$10k)",
              p: [
                "Buyers are often founders or professionals making a personal investment. Emotion and identity run high: they want a path and a person they trust. Your job is clarity on the transformation, evidence it's achievable for someone like them, and a clean decision about time and money.",
                "Push too hard here and you trigger self-protection; go too soft and you confirm their doubt that it 'won't work for me either.'"
              ]
            },
            {
              h: "Agency retainers ($3k–$15k/mo)",
              p: [
                "The buyer is an operator evaluating ROI and opportunity cost. They think in pipeline, CAC, and team hours. Talk numbers: what breaks this month, what it costs, what the first 90 days must produce. Expect procurement-style questions about scope, ramp time, and who does the work."
              ]
            },
            {
              h: "B2B consulting & services ($10k–$25k+)",
              p: [
                "Multiple stakeholders, longer cycles, formal evaluations. Discovery must map the business problem to a quantified outcome, and your close is often <em>'agree on the next internal step'</em> as much as signature. Bring a one-page summary the champion can forward to their boss — that's how deals move while you're off the call."
              ],
              quote: "Match the frame, not the flattery: operators get math, coaches get conviction and care, committees get documents."
            }
          ],
          takeaways: [
            "Coaching sells trust and identity; retainers sell ROI; B2B sells internal justification.",
            "Diagnose the buyer's frame in the first five minutes and stay in it.",
            "For committee deals, equip your champion with a forwardable summary."
          ],
          top: [
            "Changed vocabulary and pace after reading the room in discovery.",
            "Quantified ROI for operators and outcome clarity for coaches.",
            "Left every B2B call with a named internal next step."
          ],
          rookie: [
            "Used a hard-close script tuned for one offer type on every call.",
            "Flooded a cautious buyer with pressure instead of proof.",
            "Left B2B champions without anything to send their stakeholders."
          ]
        }
      ]
    },

    {
      id: "m2",
      n: 2,
      title: "Pre-Call Prep & Framing the Agenda",
      desc: "Walk in informed, open with a collaborative agenda, and hold control without sounding like an interrogation.",
      lessons: [
        {
          id: "m2l1",
          title: "Reviewing Lead Intake Answers",
          minutes: 8,
          intro: "Ten minutes of prep converts a generic call into a conversation that starts at minute one.",
          sections: [
            {
              h: "Build a one-page brief",
              p: [
                "Before you dial, write down: their stated goal, current revenue or team size (if known), what they clicked to book the call, previous attempts they mentioned, and the offer they're being considered for.",
                "Mark two <strong>assumptions to verify</strong> and one <strong>number to quantify</strong>. This keeps discovery pointed instead of open-ended."
              ]
            },
            {
              h: "Check the pipeline context",
              p: [
                "Was this lead touched by a setter more than once? Did they no-show before? Did they come from a webinar, application, or cold list? Context changes your opening: a warm webinar attendee can be moved faster; a cold list needs more rapport and qualification.",
                "If intake is empty or contradictory, plan to spend the first block of the call re-establishing basics — and note that in your scorecard afterward."
              ]
            }
          ],
          takeaways: [
            "Arrive with a one-page brief: goal, context, two assumptions, one number.",
            "Use pipeline history to calibrate your opening tempo.",
            "Empty intake means budget extra qualification time on the call."
          ],
          top: [
            "Read every intake field and opened by referencing a specific answer.",
            "Noted contradictions to gently clarify on the call.",
            "Set a personal timer: prep done 10 minutes before dial-in."
          ],
          rookie: [
            "Opened the call and scrolled the intake form live on camera.",
            "Ignored a no-show history and repeated the same weak open.",
            "Went in with no offer context or price range in mind."
          ]
        },
        {
          id: "m2l2",
          title: "Setting a 30–45 Minute Collaborative Agenda",
          minutes: 9,
          intro: "The agenda is how you earn the right to ask hard questions. Set it early, make it mutual, and hold the clock.",
          sections: [
            {
              h: "A simple agenda that works",
              p: [
                "After a short greeting: <em>'We have 45 minutes. Here's what I suggest — first I'd like to understand where things stand now and what you've already tried. Then I'll walk you through exactly how we'd approach your goal, including investment and timeline. If it's a fit, we'll talk next steps. If it's not, I'll tell you straight. Does that work for you?'</em>",
                "That frame does three things: it names the length, it promises honesty (reduces defensiveness), and it gets a verbal yes — the prospect now co-owns the structure."
              ]
            },
            {
              h: "Holding control without aggression",
              p: [
                "Control is not volume or interruption. It's <strong>predictable structure</strong>: you open, you bridge, you summarize, you ask. If a prospect goes on a tangent, let it run briefly, then bridge: <em>'That's helpful context — let me make sure I capture the main point… so the core issue is X. Keep going if I'm missing something.'</em>",
                "Track time out loud occasionally: <em>'We're about 20 minutes in — I want to make sure we leave time for questions. Can we keep the next part tight?'</em> Prospects respect closers who protect the calendar."
              ]
            }
          ],
          takeaways: [
            "Get a verbal yes on a 30–45 minute agenda in the first two minutes.",
            "Control = structure and summaries, not interruptions.",
            "Flag the clock so the prospect never feels ambushed by the close."
          ],
          top: [
            "Named the agenda and got an explicit 'sounds good.'",
            "Bridged tangents back to the core issue without shutting the prospect down.",
            "Reserved the final 10 minutes for questions and the decision."
          ],
          rookie: [
            "Never set an agenda and let the call drift for an hour.",
            "Cut the prospect off repeatedly to 'stay on script.'",
            "Sprang the price with no warning that the call was moving to decisions."
          ]
        },
        {
          id: "m2l3",
          title: "Establishing Control Without Sounding Aggressive",
          minutes: 8,
          intro: "Top closers are calm directors of the conversation. You steer by asking better questions, not by talking louder.",
          sections: [
            {
              h: "Permission beats pressure",
              p: [
                "Ask permission before shifting gears: <em>'Mind if I get a bit direct about the numbers?'</em> Permission turns a push into a partnership. Once granted, you can quantify pain without the prospect feeling cornered.",
                "Use silence after important questions. The first one to fill it usually loses leverage. Count to five mentally after: <em>'What's that been costing you?'</em>"
              ]
            },
            {
              h: "Neutral language under pressure",
              p: [
                "When a prospect gets heated or skeptical, drop the sales vocabulary. Lower your pace, drop your pitch, and mirror their words back exactly. Defensiveness falls when people feel quoted, not sold.",
                "Avoid ultimatums, false scarcity, and 'last chance' framing. It may win a signature and lose a refund — and reputation. Control that survives the refund window is the only control worth having."
              ]
            }
          ],
          takeaways: [
            "Ask permission before getting direct — it converts pressure into partnership.",
            "Use silence as your primary pacing tool.",
            "Mirror exact words to defuse defensiveness; never fake scarcity."
          ],
          top: [
            "Paused five seconds after big questions.",
            "Reset tense moments by summarizing the prospect's own phrasing.",
            "Held the frame kindly: 'I may say no to this — let's find out.'"
          ],
          rookie: [
            "Rushed to fill every silence with more pitch.",
            "Used countdown timers and fake deadlines to force decisions.",
            "Matched the prospect's agitation with a louder tone."
          ]
        }
      ]
    },

    {
      id: "m3",
      n: 3,
      title: "Diagnostic Discovery (The Close Happens Here)",
      desc: "Uncover the bottleneck, price the cost of doing nothing, and confirm who actually decides.",
      lessons: [
        {
          id: "m3l1",
          title: "Uncovering the Current Bottleneck",
          minutes: 11,
          intro: "Discovery is diagnosis. Until you can name the constraint in the prospect's own words, you have not earned the right to present.",
          sections: [
            {
              h: "Situation → friction → impact",
              p: [
                "Start broad and narrow: <em>'Walk me through how leads flow in today, from first touch to signed.'</em> Then find the friction: <em>'Where does that process break?'</em> Then push to impact: <em>'When it breaks, what happens to the team?'</em>",
                "Use layered follow-ups instead of a checklist: <em>'What have you already tried for that?'</em> · <em>'Why do you think that didn't hold?'</em> · <em>'If this stays unsolved through next quarter, what does that cost?'</em>"
              ]
            },
            {
              h: "The one-sentence diagnosis",
              p: [
                "Mid-call, test your understanding: <em>'Let me say this back — you're generating enough interest, but between first response and booked call, speed-to-lead is 48 hours, so half the pipeline goes cold before anyone speaks to them. Is that accurate?'</em>",
                "If they correct you, you just learned something real. If they confirm it, you've built the bridge your offer will stand on."
              ]
            },
            {
              h: "Listen for the emotional layer",
              p: [
                "Bottlenecks have owners who feel them. A founder who says 'we need more leads' may really be tired of personally chasing every reply. Capture both the operational pain and the personal cost — the offer must answer both."
              ]
            }
          ],
          takeaways: [
            "Diagnose in three moves: situation, friction, impact.",
            "Test a one-sentence diagnosis before presenting anything.",
            "Capture the personal cost, not just the operational one."
          ],
          top: [
            "Asked 'what have you tried?' and let the answer breathe.",
            "Restated the bottleneck in the prospect's exact words.",
            "Wrote the diagnosis down on screen so both parties saw it."
          ],
          rookie: [
            "Pitched features while the prospect was still describing the problem.",
            "Jumped to solutions at the first mention of pain.",
            "Accepted vague answers like 'we just need growth' without probing."
          ]
        },
        {
          id: "m3l2",
          title: "Quantifying the Monthly Cost of Doing Nothing",
          minutes: 10,
          intro: "A problem without a number is a preference. Give it a dollar figure and the decision changes character.",
          sections: [
            {
              h: "Build the number together",
              p: [
                "Work from figures they give you: <em>'How many qualified leads come in per month?'</em> → <em>'What's a closed deal worth?'</em> → <em>'What's your current close rate?'</em> → <em>'What could it be with the bottleneck fixed?'</em>",
                "Example: 80 leads/mo, 12% close rate, $4,000 average deal = $38,400/mo. At 18% it's $57,600 — a <strong>$19,200/month gap</strong>. Write the math where they can see it. Rounded honesty beats inflated horror stories."
              ]
            },
            {
              h: "Add the non-revenue costs",
              p: [
                "Founder hours lost to manual follow-up, team overtime, ad spend wasted on slow responses, morale from missed targets. These make the number feel true even when the revenue math is conservative.",
                "Then ask the mirror question: <em>'What have you already spent trying to fix this?'</em> Past spend proves the pain is real — and sets up why a structured approach differs from what failed."
              ]
            }
          ],
          takeaways: [
            "Derive cost-of-inaction from the prospect's own numbers on the call.",
            "Show the math visibly — collaboration beats declaration.",
            "Layer founder time and team costs onto the revenue gap."
          ],
          top: [
            "Co-built a monthly cost figure neither side disputed.",
            "Kept assumptions conservative so the number was unarguable.",
            "Linked every later pillar of the offer back to that figure."
          ],
          rookie: [
            "Invented dramatic numbers the prospect could dismiss instantly.",
            "Skipped quantification because 'it felt pushy.'",
            "Let them say 'it's hard to put a number on it' and moved on."
          ]
        },
        {
          id: "m3l3",
          title: "Failed Past Attempts & Decision-Makers",
          minutes: 9,
          intro: "Two questions decide most deals before price ever appears: what already failed, and who else is involved in the yes.",
          sections: [
            {
              h: "Map previous attempts",
              p: [
                "<em>'What have you tried before this — tools, hires, agencies?'</em> Follow with: <em>'What part actually worked? What part fell apart?'</em> You're listening for the gap your offer fills and for wounds you must not reopen carelessly.",
                "If they've been burned, name it: <em>'So the last agency took the retainer and the reporting went quiet — that's exactly the frustration you shouldn't have to manage again.'</em> Validation now prevents the same objection from resurfacing at close."
              ]
            },
            {
              h: "Confirm decision-makers cleanly",
              p: [
                "Ask early and matter-of-factly: <em>'Besides yourself, who else weighs in on a decision like this — partner, CFO, board?'</em> Then: <em>'How do you usually make these calls together?'</em>",
                "If a second person exists, decide by mid-call: include them now (a five-minute three-way segment) or structure a clear path for you to equip your champion. Never discover an absent decision-maker at the point of signature."
              ],
              quote: "'Who else needs to be comfortable with this decision?' is not a stall tactic — it's project management."
            }
          ],
          takeaways: [
            "Dig into what worked and what broke in past attempts.",
            "Ask who else decides in the first third of the call.",
            "Equip the champion with materials for absent stakeholders."
          ],
          top: [
            "Named the past failure out loud to show they'd been heard.",
            "Confirmed the decision process before presenting price.",
            "Scheduled stakeholder involvement into the next step."
          ],
          rookie: [
            "Treated 'my partner handles budgets' as a closing-week discovery.",
            "Bad-mouthed the previous provider they hired.",
            "Assumed the person on the call could sign alone."
          ]
        }
      ]
    },

    {
      id: "m4",
      n: 4,
      title: "Bridging Discovery to a Tailored Offer",
      desc: "Recap their words, present only the pillars that solve the diagnosed problem, and anchor value before price.",
      lessons: [
        {
          id: "m4l1",
          title: "Recapping with Their Exact Words (Mirroring)",
          minutes: 9,
          intro: "The bridge between discovery and presentation is a recap so accurate the prospect feels narrated, not pitched.",
          sections: [
            {
              h: "The structured recap",
              p: [
                "<em>'Before I show you anything — let me make sure I have this right. You said leads are fine but response time kills you: \u201cwe lose deals by the time we reply.\u201d You tried two VAs, and the last one disappeared after three weeks. You're losing roughly $12k a month in slow follow-up, and you need this solved before Q4 planning. Did I miss anything?'</em>",
                "Notice: their quote, their failed attempt, their number, their deadline. Then you present only what maps to those four elements."
              ]
            },
            {
              h: "Why mirroring works",
              p: [
                "It proves listening (trust), it compresses context (control), and it creates a shared reference both sides can test the offer against. If your pillars don't map to the recap, you've revealed you weren't listening — the prospect feels it immediately.",
                "Use their phrasing verbatim for the key pain. If they said 'drowning in follow-ups,' don't upgrade it to 'pipeline inefficiencies.' Their words carry their emotion; yours would sterilize it."
              ]
            }
          ],
          takeaways: [
            "Recap quote + failed attempt + cost + deadline before presenting.",
            "Use their exact phrasing for the core pain.",
            "Let the recap be the checklist your offer must satisfy."
          ],
          top: [
            "Recapped in under 90 seconds with no added spin.",
            "Asked 'did I miss anything?' and waited.",
            "Anchored each pillar to a line from the recap."
          ],
          rookie: [
            "Re-summarized in sales-speak that diluted their language.",
            "Skipped the recap because the call was 'running long.'",
            "Presented features with no visible tie to the diagnosis."
          ]
        },
        {
          id: "m4l2",
          title: "Presenting Only the Relevant Pillars",
          minutes: 9,
          intro: "High-ticket offers usually have 5–8 components. On a given call, present the 2–3 that solve the named problem — nothing else.",
          sections: [
            {
              h: "The pillar filter",
              p: [
                "For each component ask: does it directly answer the bottleneck we diagnosed? If yes, present it with their outcome attached: <em>'Because response speed is the issue, here's the part of the system that replies within five minutes — even at 2am.'</em> If no, leave it out or mention it as included-later.",
                "Overloading the presentation creates 'menu paralysis' and invites comparison shopping. Scarcity of focus reads as expertise."
              ]
            },
            {
              h: "Pillar structure",
              p: [
                "Each pillar: <strong>name it → tie it to their words → show the mechanism → state the expected effect.</strong> Example: 'Speed-to-Lead Engine — you called it “losing deals by the time we reply” — we install templated-but-personal first responses with routing rules — so every lead hears back inside five minutes.'",
                "Close the presentation with a check: <em>'Of those three, which one moves the needle most for you?'</em> Their answer tells you where to focus investment talk."
              ]
            }
          ],
          takeaways: [
            "Present 2–3 pillars max, each tied to a diagnosed need.",
            "Name → tie → mechanism → effect, in that order.",
            "Ask which pillar matters most before discussing price."
          ],
          top: [
            "Cut standard demo content that didn't apply to this prospect.",
            "Wove their quotes into every pillar description.",
            "Let the prospect rank the pillars aloud."
          ],
          rookie: [
            "Demoed every feature because 'they paid for the full tour.'",
            "Presented pillars with no connection to discovery.",
            "Buried the one relevant feature under five irrelevant ones."
          ]
        },
        {
          id: "m4l3",
          title: "Anchoring Value Before Stating Price",
          minutes: 10,
          intro: "Price lands relative to the last number the brain held. Anchor to the cost of the problem, then invest against it.",
          sections: [
            {
              h: "Build the anchor",
              p: [
                "Re-state the quantified cost: <em>'We put the gap at $19,200 a month — so even a partial fix inside 60 days pays for itself many times over.'</em> If the offer has a comparison anchor (cost of an in-house hire, an agency retainer, the failed attempt's price), name it honestly next.",
                "Then state price plainly, once, and stop talking: <em>'The full engagement is $12,000, or three payments of $4,400. Which structure fits your cash flow better?'</em> Nervous rambling after the number teaches the prospect there's room to flinch."
              ]
            },
            {
              h: "Value vs. price sequencing",
              p: [
                "Never lead with price to 'see where they stand.' It converts a value conversation into a negotiation before the problem has been priced. Sequence: recap → cost of inaction → pillars → investment → structure choice.",
                "If asked price early: <em>'I can, but it won't mean anything yet — the number depends on scope, and scope depends on what we just discussed. Give me ten more minutes and I'll give you exact figures.'</em> That's control, not evasion."
              ]
            }
          ],
          takeaways: [
            "Anchor to cost-of-inaction before revealing the price.",
            "State the number once, calmly, then offer structure choices.",
            "Deflect early price requests with a scope-based promise, not a dodge."
          ],
          top: [
            "Had the cost figure on screen when stating price.",
            "Went silent after the number.",
            "Offered pay-in-full vs. structured payments immediately."
          ],
          rookie: [
            "Opened the pricing slide cold with no value context.",
            "Discounted preemptively 'to make it easier.'",
            "Rambled for 60 seconds after saying the price."
          ]
        }
      ]
    },

    {
      id: "m5",
      n: 5,
      title: "Objection Handling: Validate → Isolate → Reframe → Confirm",
      desc: "Separate surface excuses from real blockers with one repeatable four-step frame.",
      lessons: [
        {
          id: "m5l1",
          title: "The Four-Step Frame",
          minutes: 10,
          intro: "Every objection gets the same skeleton: Validate, Isolate, Reframe, Confirm. The words change; the sequence doesn't.",
          sections: [
            {
              h: "The steps",
              p: [
                "<strong>1. Validate</strong> — acknowledge without agreeing to the conclusion: <em>'That makes sense — a decision like this deserves a real conversation, not a snap call.'</em>",
                "<strong>2. Isolate</strong> — find out if this is the whole objection or a symptom: <em>'So if the timing/piece weren't an issue, is there anything else that would keep you from moving forward?'</em>",
                "<strong>3. Reframe</strong> — give new information that changes the frame: the math, the risk of inaction, the structure of the payment, the support around the partner conversation.",
                "<strong>4. Confirm</strong> — check resolution: <em>'Does that address it?'</em> Then, if resolved, move to the ask."
              ],
              quote: "An objection you never isolated is a landmine you'll step on again in the follow-up."
            },
            {
              h: "Excuse vs. blocker",
              p: [
                "An <strong>excuse</strong> is a reflexive first answer to the surprise of being asked to decide. A <strong>blocker</strong> is a genuine constraint: cash timing, a required second person, a real deadline conflict.",
                "Isolation tells them apart. If 'I need to think about it' dissolves after one empathetic reframe, it was an excuse. If it survives every reframe, it's a blocker — handle the actual constraint (structure the payment, schedule the partner call) or part as professionals."
              ]
            }
          ],
          takeaways: [
            "Always run Validate → Isolate → Reframe → Confirm, in order.",
            "Isolation questions reveal excuse vs. real blocker.",
            "If a blocker survives reframe, solve the constraint or close the loop honestly."
          ],
          top: [
            "Validated first, asked the isolation question every time.",
            "Named the real blocker and built the next step around it.",
            "Confirmed resolution before re-asking for the decision."
          ],
          rookie: [
            "Argued the objection away the second it appeared.",
            "Treated every 'let me think' as final rejection.",
            "Jumped to discounting when the blocker was actually cash timing."
          ]
        },
        {
          id: "m5l2",
          title: "Price & ROI Objections",
          minutes: 10,
          intro: "'It's too expensive' usually means 'I can't see the return yet' or 'I can't fund it this month.' Diagnose which before you respond.",
          sections: [
            {
              h: "Validate and isolate",
              p: [
                "<em>'I hear you — $12,000 is a real commitment, and it should be. Quick check: is the concern the total number, the cash-flow timing, or whether it'll actually produce the result?'</em> Each answer routes to a different reframe.",
                "For <strong>value doubt</strong>: return to their cost-of-inaction number. <em>'You measured the gap at $19k a month. If we close even a third of it, the engagement pays back inside the first quarter.'</em>",
                "For <strong>cash timing</strong>: offer structure. <em>'We can split it across three payments aligned to your revenue cycle — the work starts the same day either way.'</em>",
                "For <strong>budget elsewhere</strong>: compare honestly against the alternative they already fund (ads that don't convert, the failed hire). Never invent urgency."
              ]
            },
            {
              h: "When price is genuinely out of range",
              p: [
                "If the number can't fit reality, say so and offer the smallest sensible path — a downscoped engagement, a later start date, or a referral. Protecting the relationship outperforms squeezing a payment plan the prospect will regret. Refund-avoidance is also close-rate."
              ]
            }
          ],
          takeaways: [
            "Split price objections into value doubt, cash timing, or budget priority.",
            "Answer value doubt with their own cost-of-inaction math.",
            "Offer structure for timing; offer honesty when it truly doesn't fit."
          ],
          top: [
            "Asked 'total, timing, or proof?' before responding.",
            "Re-anchored to the $-gap they calculated.",
            "Protected the relationship when affordability truly wasn't there."
          ],
          rookie: [
            "Discounted immediately to remove the objection.",
            "Defended the price with features instead of ROI.",
            "Hid payment options until the prospect threatened to leave."
          ]
        },
        {
          id: "m5l3",
          title: "Partner, Timing & 'Think About It'",
          minutes: 11,
          intro: "Three of the most common high-ticket stalls — and the isolation moves that separate conversation delay from genuine blockers.",
          sections: [
            {
              h: "'I need to talk to my spouse / partner / team'",
              p: [
                "Validate: <em>'Absolutely — anyone investing at this level should loop in their partner.'</em> Isolate: <em>'Is the main thing they'll want to see the numbers, the timeline, or the risk if it doesn't work?'</em>",
                "Then reframe with support: offer a 15-minute joint call, a one-page summary they can forward, or walk your champion through the exact talking points. Confirm: <em>'If they're comfortable after that conversation, are you ready to start Tuesday?'</em> — this both isolates and advances."
              ]
            },
            {
              h: "'The timing isn't right'",
              p: [
                "Isolate the specific timing: <em>'Is it a cash-flow window, a team-capacity issue, or an internal deadline you're protecting?'</em> Reframe each: capacity problems are often what the engagement solves; cash windows can be structured; internal deadlines can be planned around with a phased start.",
                "If timing is genuinely immovable, agree on a concrete re-entry date, send the summary, and book the follow-up call <em>while you're still on the line</em>. Vague 'I'll check back in' is where deals die."
              ]
            },
            {
              h: "'I need to think about it'",
              p: [
                "Gentle, direct: <em>'Of course — better a considered yes than a rushed one. So I can be useful while you think: what specifically do you want to mull over — the fit, the price, or the timing?'</em>",
                "Whatever they name, handle that one thing, then confirm: <em>'If we solve that, are you good to decide today?'</em> If they still defer, set a scheduled decision call with an agenda. Never end on an unanchored maybe."
              ]
            }
          ],
          takeaways: [
            "Partner stalls need a joint-call or forwardable one-pager path.",
            "Timing stalls need a specific constraint named and a booked re-entry.",
            "'Think about it' needs one named concern — then a scheduled decision call."
          ],
          top: [
            "Turned partner objections into a scheduled three-way call on the spot.",
            "Booked the follow-up before ending the call — calendar, not vibes.",
            "Isolated the single real concern behind 'I need to think.'"
          ],
          rookie: [
            "Said 'sure, take your time' with no date attached.",
            "Argued with a spouse objection they hadn't isolated.",
            "Sent a 12-paragraph follow-up email instead of booking a call."
          ]
        }
      ]
    },

    {
      id: "m6",
      n: 6,
      title: "Closing the Commitment, Payment & Follow-Up",
      desc: "Ask for the decision cleanly, structure payment, set next steps, and follow up with value — not pressure.",
      lessons: [
        {
          id: "m6l1",
          title: "Asking Directly for the Decision",
          minutes: 9,
          intro: "After recap, pillars, and price, the ask is a formality — if you actually make it. Indirect hints are where soft closes go to die.",
          sections: [
            {
              h: "Clean ask patterns",
              p: [
                "<em>'Based on everything you've shared, this solves the response-time problem you measured at $12k a month. I recommend the full engagement. Shall we get you enrolled?'</em>",
                "<em>'We've covered fit, timeline, and investment. Any reason we shouldn't start on the 15th?'</em>",
                "The ask is short, assumes fit you've earned, and stops talking. Let the prospect fill the silence with a decision."
              ]
            },
            {
              h: "Reading the answer",
              p: [
                "<strong>Yes</strong> → move immediately to logistics (paperwork, deposit, kickoff) while energy is high. <strong>Soft yes</strong> ('looks good, what's next?') → confirm explicitly: <em>'So that's a yes — I'll send the agreement today.'</em> <strong>No / stall</strong> → run the isolation sequence from Module 5 — don't re-pitch from the top.",
                "If you've asked twice, been answered clearly, and the blocker is real, professional closers step back with dignity: define the next step, deliver the summary, and leave the door open. Pressure that wins today refunds tomorrow."
              ]
            }
          ],
          takeaways: [
            "Ask a short, direct, assumptive-but-honest closing question.",
            "Convert soft yeses into explicit confirmations.",
            "After two clean asks, handle the blocker or structure an exit with dignity."
          ],
          top: [
            "Went quiet after the ask and waited.",
            "Converted 'what's next?' into an explicit yes.",
            "Kept tone steady whether the answer was yes or no."
          ],
          rookie: [
            "Trailed off after price without ever asking.",
            "Re-pitched the entire offer after a simple stall.",
            "Accepted 'maybe' as a substitute for a decision."
          ]
        },
        {
          id: "m6l2",
          title: "Pay-in-Full vs. Structured Payment Plans",
          minutes: 9,
          intro: "Present both structures with honest math, recommend one, and remove payment friction before it becomes a stall.",
          sections: [
            {
              h: "How to present",
              p: [
                "<em>'You can do a single payment of $12,000 — that includes [X bonus or the full Q1 planning session] — or three payments of $4,400 starting today. Most clients in your situation choose the structure that keeps cash in the business while the work ramps. Which fits your cash flow better?'</em>",
                "Rules: state the pay-in-full incentive if one exists (keep it modest and real), never hide plan fees, and align first payment with their revenue cycle when possible (post-payroll, post-launch)."
              ]
            },
            {
              h: "Plan objections",
              p: [
                "If they want a plan but worry about commitment: explain what happens if a payment is missed (pause vs. cancel) — clarity reduces fear. If they ask for a longer plan than you offer, hold scope steady: extend timeline only if it preserves delivery quality, and say exactly what changes.",
                "Take payment mechanics on the call whenever possible — the agreement link, the card, the start date. 'I'll figure out billing later' adds a second decision point where the deal can stall."
              ]
            }
          ],
          takeaways: [
            "Offer full and structured options together, with one clear recommendation.",
            "Explain missed-payment terms before they ask.",
            "Complete payment mechanics on the call when you can."
          ],
          top: [
            "Presented both structures in one clean breath.",
            "Matched the first installment to their cash cycle.",
            "Sent the payment link and stayed on the line."
          ],
          rookie: [
            "Sprung an unexpected plan fee at checkout.",
            "Pushed pay-in-full only when the client clearly needed structure.",
            "Let the prospect 'go talk to their bank' to sort billing."
          ]
        },
        {
          id: "m6l3",
          title: "Next Steps & High-Value Follow-Ups",
          minutes: 10,
          intro: "Every call ends with a named next step — for yeses, maybes, and nos. Follow-ups that add value get replies; follow-ups that only chase don't.",
          sections: [
            {
              h: "Closing the call properly",
              p: [
                "For <strong>yeses</strong>: confirm in writing within the hour — amount, structure, kickoff date, what you need from them. For <strong>stalls</strong>: agree on the exact concern, the exact document or conversation that resolves it, and the date of the next call — booked live on the call.",
                "For <strong>nos</strong>: wish them well genuinely, leave the summary with them, and set a light recheck only if their stated timeline supports it. Today's no with dignity is next quarter's referral."
              ]
            },
            {
              h: "The follow-up sequence (no pressure)",
              p: [
                "<strong>Day 0:</strong> recap email — their words, the number, the recommended path. <strong>Day 1–2:</strong> one asset that addresses their named blocker (one-pager for the partner, ROI model, case study from their industry). <strong>Day 3–4:</strong> the decision call they already agreed to — hold it.",
                "Every message opens with something useful to them, not with 'just checking in.' If you promised data, bring data. High-ticket follow-up is project management for a decision that hasn't happened yet."
              ],
              quote: "Book the next call before you hang up the current one. Calendars close; inboxes don't."
            }
          ],
          takeaways: [
            "End every call with a named, dated next step — including for maybes.",
            "Follow-ups deliver an asset tied to their blocker, not 'checking in.'",
            "Hold the agreed decision call — it's part of the process, not a backup."
          ],
          top: [
            "Sent the recap email within the hour, in their words.",
            "Booked the decision call before ending the stall call.",
            "Shared one useful asset per touch, never empty pings."
          ],
          rookie: [
            "Ended with 'I'll email you' and no date or content plan.",
            "Sent four consecutive 'just following up' messages.",
            "Forgot the recap and re-pitched from scratch on call two."
          ]
        }
      ]
    },
    {
      id: "m7",
      n: 7,
      title: "Advanced Call Mechanics",
      desc: "Openers that earn the next minute, selling async in DMs, multi-stakeholder deals, and preventing refunds before they happen.",
      lessons: [
        {
          id: "m7l1",
          title: "Cold-Call Openers That Earn the Next 30 Seconds",
          minutes: 8,
          intro: "On a cold call you're not selling the offer — you're selling the next thirty seconds. Openers that sound like everyone else get hung up on; openers that sound prepared get listened to.",
          sections: [
            {
              h: "What the first 8 seconds are actually for",
              p: [
                "The person answering has three questions before they decide to stay on the line: who is this, how did you get me, and is this worth a minute? Your opener has to answer all three — fast, calm, and without a sales monologue.",
                "Delivery carries as much weight as words: steady pace, downward inflection at the end of sentences, no apologizing. An opener read like a confession invites a hang-up."
              ]
            },
            {
              h: "Three opener patterns that work",
              p: [
                "<strong>Permission-based:</strong> 'I know this is out of the blue — I'll be quick. Can I take 45 seconds to tell you why I called, and you can decide if it's relevant?' Honest, disarming, and it hands them control without losing yours.",
                "<strong>Trigger-based:</strong> lead with something specific and recent — their launch, a job posting for sales staff, a new location. 'Saw you're hiring two closers — that usually means leads are already flowing, so I'll get straight to it.' Preparation is the real pattern interrupt.",
                "<strong>Referral or observation:</strong> a mutual name or a genuine observation about their business. If you don't have one, don't manufacture it — pick the permission opener instead."
              ]
            },
            {
              h: "Handling 'Who is this?' and 'Is this a sales call?'",
              p: [
                "Never lie, never dodge. 'Yes — this is a sales call. I'm with [company], calling because [specific reason]. Want the 45-second version?' Owning it removes the tension the question was testing for.",
                "If they say no or hang up, end cleanly: 'No problem — I won't take more of your morning.' People remember polite exits; some become callbacks."
              ]
            },
            {
              h: "Making the opener yours",
              p: [
                "Write a base opener, then drill it until it's one breath. Record yourself and cut every filler word. The personalization slot — one true, specific detail — is the part that changes outcomes, so build lists that give you that detail before you dial.",
                "Track which opener gets you to the second sentence, not which one sounds clever. That's the only metric an opener has."
              ],
              quote: "You don't need a magic line. You need 45 seconds that sound like you prepared for this person."
            }
          ],
          takeaways: [
            "The opener sells the next 30 seconds, not the offer.",
            "Say your name, company, and purpose in the first sentence — never dodge 'is this sales?'",
            "One true, specific detail about them beats any clever script line.",
            "Drill to one breath: recorded, filler-free, steady tone."
          ],
          top: [
            "Led with a specific, recent detail about the prospect's business.",
            "Owned 'this is a sales call' honestly and kept the tone level.",
            "Tracked which opener earned the second sentence."
          ],
          rookie: [
            "Opened with a 40-second company monologue nobody asked for.",
            "Answered 'is this sales?' with 'well, kind of…' — the hang-up follows.",
            "Ran the same generic line on every dial with zero personalization."
          ]
        },
        {
          id: "m7l2",
          title: "Selling in DMs & Async Channels",
          minutes: 9,
          intro: "A growing share of high-ticket conversations start in a DM, not on a call. The skills transfer — discovery, tailoring, the ask — but the pacing, the scripts, and the etiquette are different.",
          sections: [
            {
              h: "When async beats a call",
              p: [
                "DMs win where context is already warm: inbound messages, community members, referrals, past webinar attendees. Cold DM blasts into strangers' inboxes are the low-trust end of the channel — volume tactics there read as spam and can burn the account you send from.",
                "Match the channel to the buyer's intent. Someone who messaged you first is opening a conversation; someone you messaged cold owes you nothing."
              ]
            },
            {
              h: "The three-message arc",
              p: [
                "<strong>Message 1 — context, no pitch:</strong> reply to what they actually said. 'You mentioned close rate dropped after the price change — that's usually about how the increase was framed. Happy to share what I look at first.' Give one useful thing. Ask nothing.",
                "<strong>Message 2 — one specific question:</strong> the DM version of a diagnostic: 'When you say the pipeline feels inconsistent — is it lead volume, or close rate on the calls you do take?' One question per message; two questions get half-answers.",
                "<strong>Message 3 — the invite:</strong> only after real back-and-forth: 'This sounds worth 20 minutes. I have Thursday 2pm or Friday 11am your time — either work?' Two options, both specific, no calendar-link wall."
              ]
            },
            {
              h: "Voice notes and walls of text",
              p: [
                "A 45–60 second voice note often converts better than a paragraph: tone carries warmth text can't, and it previews what a call with you sounds like. Keep it structured — one observation, one question, one next step.",
                "Avoid the wall of text: six paragraphs reads as a pitch nobody asked for. If it takes more than a few sentences, the right format is usually a voice note or a booked call."
              ]
            },
            {
              h: "Pacing, follow-ups, and time zones",
              p: [
                "Reply windows are part of the product: answering a warm lead within hours signals how you'll treat them as a client. But don't double-text every twenty minutes — a cadence that respects people is roughly day 2 and day 5 after silence, then stop and leave the door open.",
                "State time zones in every proposed time. 'Thursday 2pm your time' — guessing zones is how booked DM calls become no-shows."
              ],
              quote: "In a DM you're writing your way to a conversation, not closing in the thread."
            }
          ],
          takeaways: [
            "Warm channels first: inbound, community, referrals — not cold blasts.",
            "Three-message arc: useful context → one question → specific invite.",
            "Voice notes beat walls of text: 45 seconds, structured.",
            "Follow up on day 2 and day 5, then stop. Name the time zone every time."
          ],
          top: [
            "Replied to the actual message before introducing anything about themselves.",
            "Asked exactly one question per message and waited.",
            "Proposed two concrete times with time zones stated."
          ],
          rookie: [
            "Sent the pitch in message one to someone cold.",
            "Double-texted five times in an afternoon after one read receipt.",
            "Booked 'a call sometime this week' — no time, no zone, no agenda."
          ]
        },
        {
          id: "m7l3",
          title: "Multi-Stakeholder & Enterprise Closes",
          minutes: 10,
          intro: "The bigger the ticket, the less often one person signs. Larger deals are won before the demo and lost in threads you weren't on — unless you multi-thread on purpose.",
          sections: [
            {
              h: "Map the buying committee",
              p: [
                "Four seats show up repeatedly: the <strong>economic buyer</strong> who owns budget, your <strong>champion</strong> who wants this to happen, the <strong>users</strong> who live with the change, and potential <strong>blockers</strong> — legal, finance, or a rival internal project.",
                "Discovery surfaces the map if you ask: 'Besides yourself, who else weighs in on a decision like this?' and 'How have similar purchases gone through your company before?' Listen for process, not just names."
              ]
            },
            {
              h: "Multi-thread before the pitch",
              p: [
                "A single-threaded deal dies when your contact goes quiet. Ask early for a short call with the economic buyer: 'So I don't waste their time or yours — what would finance need to see?' Framing it as protecting everyone's time gets you the meeting.",
                "Give your champion something to forward, not something to explain: a one-page summary with their problem in their words, the cost of inaction, and the path. If they have to sell it from memory, they won't."
              ]
            },
            {
              h: "The mutual action plan",
              p: [
                "Replace 'we'll send a proposal' with a dated checklist both sides own: security or legal review, trial window, kickoff date, signature. Each row gets a name and a date. Deals with a written path close on the path; deals without one close on vibes.",
                "Keep it in a shared doc the champion can edit. Ownership they can see beats commitment they have to remember."
              ]
            },
            {
              h: "When procurement arrives",
              p: [
                "Procurement negotiates terms, not value — so get the value agreement in writing first: what they're buying, expected outcomes, success criteria. Then hold the frame on terms: payment schedule, liability, ownership. Expect net-30/60 asks and respond with structure, not concessions.",
                "Watch the gap between signing and starting. Slow kickoff kills deals twice — once in momentum, once in trust."
              ],
              quote: "Single-threaded deals don't stall because the product is wrong. They stall because one person is carrying the whole argument alone."
            }
          ],
          takeaways: [
            "Map economic buyer, champion, users, and blockers — by asking, not guessing.",
            "Ask for the second meeting early; frame it as protecting everyone's time.",
            "Write a mutual action plan: every step named and dated, champion can edit it.",
            "With procurement: value agreed in writing first, then negotiate terms calmly."
          ],
          top: [
            "Named every committee seat and which meeting each belonged in.",
            "Sent the champion a forwardable one-pager, not a memory test.",
            "Ran next steps from a shared mutual action plan."
          ],
          rookie: [
            "Ran four great calls with one contact and called it momentum.",
            "Emailed 'the proposal' into a group thread and hoped.",
            "Made price concessions the moment procurement said 'budget pressure.'"
          ]
        },
        {
          id: "m7l4",
          title: "Refunds, Chargebacks & Buyer's Remorse",
          minutes: 8,
          intro: "Most refunds aren't product failures — they're expectation gaps that were written on the sales call. Preventing them starts before the payment link, and handling them well protects more than revenue.",
          sections: [
            {
              h: "Why refunds actually happen",
              p: [
                "Remorse peaks 24–72 hours after payment: the excitement fades, a partner asks what they bought, and the client rereads the promise. If the call's promises and the program's reality don't match, the gap becomes a refund request.",
                "The second driver is quiet exit on payment plans — the first failed card is often an attempt to drift away, not just a billing hiccup."
              ]
            },
            {
              h: "Close the expectation gap on the call",
              p: [
                "Before the ask, say plainly what the first two weeks look like: what they do, what your team does, what the program will not do. 'You'll get the framework and a weekly review — this isn't done-for-you, and if you can't give it 3 hours a week, say so now.' Buyers who know the work refund less.",
                "Invite the hesitation out loud: 'Part of you might be wondering if you'll actually do this.' Naming it beats discovering it in a refund email."
              ]
            },
            {
              h: "The first 72 hours after payment",
              p: [
                "Send a welcome message the same day: what happens next, when the first session is, exactly one first action. Get a first win inside week one — a small, visible result makes the purchase real.",
                "Schedule a 10-minute check-in call for day 3–7. Clients who have spoken to you once after paying rarely charge back; silence is where remorse grows."
              ]
            },
            {
              h: "Failed cards and graceful refunds",
              p: [
                "Treat a failed payment as outreach, not punishment: message within 24 hours, fix the card, ask if anything else is wrong. A payment-plan client who goes quiet mid-plan is a retention conversation.",
                "When a refund is genuinely right — wrong fit, life change, a broken promise on your side — process it fast and without guilt-tripping. Fast, clean refunds mean fewer disputes, fewer chargebacks, and occasionally the client who comes back. Fighting every refund wins the invoice and loses the reputation."
              ],
              quote: "Chargebacks are what an expectation gap looks like when nobody talked about it."
            }
          ],
          takeaways: [
            "Remorse peaks in 24–72 hours; design the welcome sequence for that window.",
            "Say what the first two weeks look like — and what the offer won't do — before the ask.",
            "First win inside week one, check-in call by day seven.",
            "Fast, clean refunds protect the relationship and the merchant account."
          ],
          top: [
            "Set work-expectations out loud before the payment link appeared.",
            "Ran the day-3 check-in unprompted.",
            "Refunded the right cases fast and asked what went wrong."
          ],
          rookie: [
            "Oversold on the call, then explained the reality after payment.",
            "Went silent between checkout and kickoff.",
            "Fought legitimate refund requests into chargebacks."
          ]
        }
      ]
    },
    {
      id: "m8",
      n: 8,
      title: "The Expert Layer",
      desc: "The five skills that separate intermediate closers from experts: tactical empathy, negotiation without discounting, buyer typing, seeding the close, and coaching yourself from recordings.",
      lessons: [
        {
          id: "m8l1",
          title: "Tactical Empathy: Labeling, Mirroring & Calibrated Questions",
          minutes: 9,
          intro: "Experts don't just ask good questions — they make the prospect feel heard while steering. These three techniques do that deliberately, not by instinct.",
          sections: [
            {
              h: "Labeling: name the emotion out loud",
              p: [
                "A label is a verbal observation of what the other person is feeling: 'It sounds like the last vendor left you holding the bag.' 'Seems like this decision has more riding on it than the invoice shows.' Delivered calmly, it does two things at once — it proves you're listening, and it coaxes the emotion into the open where it can be worked with.",
                "Rules: start with 'it sounds like' or 'it seems like' — never 'what I'm hearing is' (it centers you). Then stop talking. The silence after a label is where prospects correct, confirm, and elaborate — every elaboration is discovery you didn't have to pry for.",
                "If the label is wrong, you still win: 'No, it's not frustration — it's embarrassment in front of my board' is worth more than three follow-up questions."
              ]
            },
            {
              h: "Mirroring: the one-word (or three-word) echo",
              p: [
                "Repeat their last one to three words back with an upward inflection: 'You're getting 11% conversion?' 'Silence after week three?' It's the cheapest question in existence — the prospect answers, expands, and feels in control the whole time.",
                "Use it when a sentence contains an odd number, a surprising claim, or a word doing heavy lifting. Mirror two or three times in a call, not twenty — overuse reads as mockery."
              ]
            },
            {
              h: "Calibrated questions: open 'how' and 'what' only",
              p: [
                "Calibrated questions hand the problem to the prospect while keeping you in control of the frame: 'How am I supposed to do that?' against a hard price demand; 'What about this timeline is the problem?'; 'How would you like this to look six weeks from now?' They force the prospect to solve your problem with you — which makes the solution theirs.",
                "Banned words are 'why' (accusatory in English) and any closed yes/no early. If your question can be answered in one word, re-cut it with a 'what' or 'how'."
              ],
              quote: "The moment you make the prospect feel understood, they stop defending and start disclosing. Disclosure is where deals live."
            }
          ],
          takeaways: [
            "Label emotions with 'it sounds like…' — then hold the silence.",
            "Mirror their key words to turn statements into elaborations.",
            "Calibrated questions start with 'how' or 'what', never 'why'.",
            "A wrong label still wins — the correction is deeper discovery."
          ],
          top: [
            "Labeled the frustration and let the prospect unload uncut.",
            "Mirrored the odd number and got the real math behind it.",
            "Turned a hard 'no' into 'how am I supposed to do that?' territory."
          ],
          rookie: [
            "Argued with the emotion instead of naming it.",
            "Asked five closed questions in a row and called it discovery.",
            "Filled every silence with a feature."
          ]
        },
        {
          id: "m8l2",
          title: "Negotiating Price Without Discounting",
          minutes: 9,
          intro: "Experts protect price as a matter of self-respect and client results. Discount requests are handled with trades, structure, and frame — not capitulation and not stubbornness.",
          sections: [
            {
              h: "Never concede without a trade",
              p: [
                "The moment you drop price for nothing, you teach the buyer two things: the number was inflated, and pressure works. Every concession gets something back — a longer commitment, a case study, a decision date, a referral intro, flexible start timing.",
                "The sentence shape: 'I can't do $3,600 — but I can do $4,500 with a six-month term, which brings your effective monthly to $3,750 and locks your onboarding slot. Want it structured that way?' You said no and gave a yes in the same breath."
              ]
            },
            {
              h: "Answer the real question behind the discount",
              p: [
                "A discount demand is rarely about the money — it's about certainty, internal politics ('I need to show savings'), or fear of overpaying. Diagnose first: 'If the budget line weren't the issue, what else would concern you?' Isolate the same way you isolate objections.",
                "If it's genuinely cash timing, restructure — split payments, milestone billing, a delayed start date — instead of cutting the total. Structure solves timing; discounts only solve feelings, temporarily."
              ]
            },
            {
              h: "Anchor, don't apologize",
              p: [
                "State price once, cleanly, then stop. An anchor defended calmly is credible; an anchor followed by rambling justification is negotiable by definition. If pushed for 'best price', re-anchor value against the cost of the problem — their numbers — rather than moving the number itself.",
                "One legitimate move: a smaller scope at a smaller price. 'The full rollout is $18k; the pilot on two launches is $7,500 and credits toward the full rollout if it hits the agreed bar.' That's not a discount — it's a different product."
              ]
            },
            {
              h: "The walk-away frame, used honestly",
              p: [
                "Experts can genuinely walk away, and buyers can smell the difference between a bluff and a boundary. 'If this doesn't work at the number that keeps delivery excellent, I'd rather refer you to someone cheaper than run it badly' — said only when true — often closes the gap without a dollar moved.",
                "Never use walk-away language you can't honor. One bluff discovered ends your pricing power with that market forever."
              ],
              quote: "Discounts are borrowed confidence. Structure, trades, and frames are earned."
            }
          ],
          takeaways: [
            "Every concession buys something: term, date, proof, or scope.",
            "Diagnose the discount request — timing gets restructured, not reduced.",
            "State price once, defend it with their math, re-anchor with scope if needed.",
            "Walk-away language is only for walk-away moments."
          ],
          top: [
            "Traded a longer term instead of cutting the fee.",
            "Found the 'show savings to my boss' motive and built the savings memo.",
            "Re-anchored with a pilot scope instead of a lower total."
          ],
          rookie: [
            "Dropped 15% within a minute of the request.",
            "Matched a competitor's quote without asking what it excluded.",
            "Used deadline pressure they didn't actually have."
          ]
        },
        {
          id: "m8l3",
          title: "Buyer Types & Call Control",
          minutes: 9,
          intro: "The same script dies on four different personalities. Experts read the buyer in the first two minutes and change their own register — pace, detail, and warmth — without changing the structure.",
          sections: [
            {
              h: "The four buyer types",
              p: [
                "<strong>Analytical</strong> wants data, process, and time to verify: give numbers, sources, and written follow-ups; never rush the decision. <strong>Driver</strong> wants the bottom line and control: lead with the outcome, keep it short, ask 'do you want it or not?' respectfully. <strong>Amiable</strong> wants safety and relationships: slow down, validate, involve the people they protect. <strong>Expressive</strong> wants vision and recognition: paint the after-state, match energy, let them talk.",
                "Diagnose from speech, not appearance: pace (fast/slow), detail (numbers/stories), questions (how much/how come vs how many). Most people are a blend — adapt to the dominant register you hear."
              ]
            },
            {
              h: "Controlling without bulldozing",
              p: [
                "Control is earned with structure, not volume: the agenda, the question cadence, and the return-bridge. When a prospect rambles, bridge with their content: 'That connects to something you said earlier — how many of those no-shows were booking errors?' You honored the tangent and retook the wheel.",
                "With interrupters, hold the frame gently: 'I'll answer that in one moment — this part matters for your question.' With the silent analytical type, trade silence for structure: 'Would it help if I sent the model before we talk next week?'"
              ]
            },
            {
              h: "Re-engaging the drifted buyer",
              p: [
                "Energy dips are data: the topic stopped mattering, or the buyer got ahead of you. Re-engage with a calibrated question tied to their stake: 'What would need to happen in the next ten minutes for this call to be worth your time?' Honesty about the dip beats pretending you didn't notice.",
                "Multi-taskers on video calls: shrink the ask — 'Let's park that; one question and I'll release you on time' — and re-contract the ending time. Respect for their calendar is the fastest re-engagement tool there is."
              ],
              quote: "Prospects don't buy from a script. They buy from someone who sounds like the version of themselves that's already solved this."
            }
          ],
          takeaways: [
            "Four registers: analytical (proof), driver (brevity), amiable (safety), expressive (vision).",
            "Bridge tangents with their content, not 'let's get back on track'.",
            "Interrupters get acknowledged and re-sequenced, not steamrolled.",
            "Re-engage drifted buyers with a question about their stake, not more pitch."
          ],
          top: [
            "Switched to written detail when the buyer asked 'can I see the model?'",
            "Bridged a five-minute tangent back with the buyer's own words.",
            "Named the time and released the driver buyer early — and closed."
          ],
          rookie: [
            "Ran driver pace on an amiable buyer and lost the room.",
            "Fought the tangent instead of mining it.",
            "Noticed the drift and responded by talking faster."
          ]
        },
        {
          id: "m8l4",
          title: "Seeding the Close: Preempting Objections & Trial Commitments",
          minutes: 8,
          intro: "Experts don't wait for objections at the end — they vaccinate during the pitch and collect small commitments throughout, so the final ask is a formality.",
          sections: [
            {
              h: "The vaccination frame",
              p: [
                "Every offer has an objection you can predict — price, timing, partner, past failure. Raise the big one yourself before the buyer does, on your terms: 'Two things clients raise at this point: the cost, and whether month two holds. Let me show you how both work.' You just turned their ambush into your agenda.",
                "Vaccination only works with honesty — you must actually address the concern, not wave it off. A vaccine that's a sales dodge teaches the buyer their real objection must be held back for the end, which is the exact outcome you're avoiding."
              ]
            },
            {
              h: "Trial commitments: the close is built in pieces",
              p: [
                "Collect micro-agreements during discovery and the pitch: 'Does the after-hours gap match what you're seeing?' 'If week two looks like that, is that what you'd want?' Each yes is trivially cheap and makes the final 'yes' a continuation instead of a leap.",
                "Use trial closes to read temperature, not to trap: 'How does this land so far?' 'What would you change about that plan?' Their answer tells you what to fix while there's still time to fix it."
              ]
            },
            {
              h: "The commitment ladder for high-ticket",
              p: [
                "Map the ladder before the call: attended → agreed on the problem → agreed on the numbers → agreed on the path → agreed on the timeline → agreed on the terms. Name which rung you're on out loud in your own head; pitch to earn the NEXT rung, not all of them at once.",
                "When a rung won't lock — they agree to everything but stall on the timeline — that's not a pitch problem. Isolate: 'Everything so far is a yes except the date — what's riding on the date?' The stall will name itself."
              ],
              quote: "A close is not an event at the end of a call. It's the sum of six small agreements the buyer never felt pressured to make."
            }
          ],
          takeaways: [
            "Vaccinate the predictable objection on your terms — and actually answer it.",
            "Harvest micro-agreements; the final yes should feel like continuation.",
            "Trial closes are thermometers, not traps.",
            "Pitch to earn the next rung of the ladder, never all rungs at once."
          ],
          top: [
            "Raised the price objection mid-pitch and dismantled it with their math.",
            "Got three small yeses before the terms ever came up.",
            "Named the stuck rung and isolated it in one question."
          ],
          rookie: [
            "Saved all objections for the final ten minutes, then panicked.",
            "Used 'do you see the value?' five times as a trial close.",
            "Pitched the whole ladder at a buyer still on rung two."
          ]
        },
        {
          id: "m8l5",
          title: "Self-Coaching: Tape Review & the Metrics Diagnostic Tree",
          minutes: 10,
          intro: "The expert's edge isn't talent — it's the review loop. Recording, scoring, and diagnosing your own calls compounds weekly; closers without a loop repeat year one ten times.",
          sections: [
            {
              h: "The tape review habit",
              p: [
                "Review one call per week with the same rubric every time: first 60 seconds (agenda set?), talk ratio (aim for the prospect talking 55–70%), question quality (open, sequenced, one at a time), objection moments (did you validate→isolate, or argue?), the ask (direct, single, with a date).",
                "Listen for one thing per pass: first pass tone, second pass questions, third pass objections. Full-rubric-in-one-pass reviews miss everything. Write the two lowest-scoring moments as verbatim quotes, then script better versions before the next call."
              ]
            },
            {
              h: "The metrics diagnostic tree",
              p: [
                "Low revenue is a symptom, not a diagnosis. Walk the tree: <strong>Low show rate?</strong> Confirmation system, not closing skill. <strong>Low close rate on qualified calls?</strong> Discovery depth or the ask — check the tapes. <strong>Close rate fine but revenue flat?</strong> Offer size or lead quality. <strong>High refund rate?</strong> Expectation-setting, not sales skill.",
                "Fix one branch per month, with a target number and a review date. Skills compound only when measured on one branch at a time — shotgun self-improvement is how people practice for years and stay level."
              ]
            },
            {
              h: "Deliberate practice design",
              p: [
                "Pick the one weakest moment from tape review — the discount flinch, the soft ask, the filled silence — and drill it in isolation (this app's drill tracker exists for exactly this): 10 reps of just that sentence, recorded, until the fix is boring.",
                "Then stage it: one live call where your only goal is executing that fix, regardless of outcome. Outcome-free practice goals are what make improvement stick; 'close more' is a wish, not a practice plan."
              ]
            },
            {
              h: "Knowing when it's the offer, not you",
              p: [
                "The honest expert check: if your close rate on qualified calls beats the offer owner's other closers, and refunds are within normal range, the ceiling is the offer or the leads — not your skill. Diagnose with data before rewriting your confidence.",
                "Conversely, if you're blaming leads while your tape shows six filled silences and a soft ask per call, the mirror is the diagnostic. Run the tree; let numbers assign responsibility."
              ],
              quote: "Amateurs practice until they get it right. Professionals review until they can't get it wrong."
            }
          ],
          takeaways: [
            "One call per week, one pass per focus: tone, questions, objections, ask.",
            "Low revenue walks a tree: show rate → close rate → offer → refunds.",
            "Drill the weakest moment in isolation, then one outcome-free live rep.",
            "Assign blame to offers or skill with the diagnostic tree, never with mood."
          ],
          top: [
            "Scored their own tape against the same rubric weekly.",
            "Fixed one metrics branch per month with a number and a date.",
            "Set outcome-free practice goals for live calls."
          ],
          rookie: [
            "Listened to recordings once and cringed instead of scored.",
            "Tried to fix discovery, tonality, and follow-up in the same week.",
            "Blamed lead quality the day after a call with five filled silences."
          ]
        }
      ]
    },
  /* ---------------- M9: Sales Psychology ---------------- */
  {
    id: "m9", n: 9,
    title: "Sales Psychology",
    desc: "The mental machinery behind every close: how buyers decide, why they stall, and the psychological levers that move a high-ticket commitment without pressure.",
    lessons: [
      {
        id: "m9l1",
        title: "How Buyers Actually Decide",
        minutes: 10,
        intro: "High-ticket buyers don't decide on logic alone — they decide emotionally and justify logically. Understanding the decision architecture is the foundation of every close.",
        sections: [
          { h: "The emotional decision, the logical justification", p: [
            "Every high-ticket decision follows the same path: the buyer feels a pull (hope, fear, desire for status, relief from pain) long before they can articulate a reason. The logical case is built afterward — to the buyer's internal auditor, to their team, to their partner. Your job is to earn the emotional yes and then hand them the logical defense.",
            "If you sell to logic first, you get resistance, comparison shopping, and stalls. If you reach the emotion first, the logic becomes your ally instead of your opponent. The curriculum's discovery work (M3) is what surfaces the emotional driver; this module is what leverages it."
          ]},
          { h: "The four emotional drivers of a yes", p: [
            "<strong>Fear of loss</strong> — the cost of not changing is greater than the cost of committing. This is the most powerful close lever, but it must be grounded in the prospect's real numbers, not manufactured.",
            "<strong>Desire for gain</strong> — a concrete, desirable future state. Powerful for growth-minded buyers, weaker for risk-averse ones.",
            "<strong>Ego and status</strong> — looking smart, looking decisive, not being the one who got burned. Works especially well with competitive, status-conscious buyers.",
            "<strong>Duty and obligation</strong> — doing right by their team, their family, their board. The quiet driver that closes mission-driven buyers."
          ]},
          { h: "The buyer's two selves", p: [
            "Every buyer plays two roles internally: the <strong>seeker</strong> (wants the outcome, emotional, optimistic) and the <strong>auditor</strong> (protects the budget, logical, skeptical). A close that only satisfies the seeker gets enthusiasm and no signature. A close that only satisfies the auditor gets a polite no. You must earn both — the seeker with the emotional case, the auditor with the proof, structure, and risk controls.",
            "When a prospect says 'I like it but…' the seeker has said yes and the auditor is raising the objection. That's why objection handling (M5) is about answering the auditor — the seeker is already on your side."
          ]},
          { h: "Decision fatigue and the close's real enemy", p: [
            "Prospects don't stall because they're uninterested — they stall because deciding is exhausting. Every comparison, every internal conversation, every 'what if' drains the energy that could have carried the yes. Your close should <strong>reduce</strong> decision burden, never add to it. A single clear next step beats three options. A defined structure beats 'let's figure it out.'",
            "The fastest way to lose a deal is to leave the prospect with more to think about. The fastest way to close one is to leave them with less."
          ]},
          { h: "Cognitive biases you can use ethically", p: [
            "<strong>Anchoring:</strong> the first number in the conversation sets the reference. Open with value and cost-of-inaction before you open with price, so the price lands against a larger context.",
            "<strong>Loss aversion:</strong> people feel losses ~2x more strongly than equivalent gains. Frame the cost of not acting as the primary comparison — grounded in their numbers.",
            "<strong>Social proof:</strong> peers' outcomes shape what feels safe. Use specific, verifiable examples from their segment, never vague testimonials.",
            "<strong>Commitment and consistency:</strong> small prior commitments make the next one easier. A trial, a reviewed recap, a booked second call — each small yes builds momentum toward the big one."
          ]}
        ],
        takeaways: [
          "Buyers decide emotionally and justify logically — earn the emotional yes, then arm the auditor.",
          "Four emotional drivers: fear of loss, desire for gain, ego/status, duty. Diagnose which one is live before you close.",
          "The seeker wants it; the auditor protects it. Both must be satisfied to sign.",
          "Decision fatigue is the real stall cause — reduce the buyer's decision burden, never add to it.",
          "Anchor on value before price; frame loss honestly; use specific social proof and small commitments."
        ],
        top: [
          "Asked 'what would need to be true for this to be an easy yes?' — surfaces the emotional driver and the auditor's bar in one question.",
          "Recapped the agreed emotional outcome before the numbers, so the logic supported the decision instead of driving it.",
          "Used a prior small commitment to make the close feel like the natural next step, not a leap."
        ],
        rookie: [
          "Pitched logic first and watched the prospect compare instead of commit.",
          "Manufactured urgency that the buyer could smell — fake urgency backfires and kills trust.",
          "Left the prospect with three options and a 'let's think about it' — the exact opposite of reducing decision burden."
        ]
      },
      {
        id: "m9l2",
        title: "The Psychology of Stalls and 'Think About It'",
        minutes: 8,
        intro: "Stalls are not rejections — they are unresolved emotional or logical friction. Decoding what's actually underneath a stall is the difference between a deal that dies and one that resurrects.",
        sections: [
          { h: "A stall is a symptom, not a diagnosis", p: [
            "'Let me think about it' is a protective response. The prospect feels something they can't yet name — a doubt, a fear, a conflict — and stalling buys time to resolve it. The stall itself contains no information; the <strong>specific</strong> thing underneath it does.",
            "Your job is not to argue the prospect out of the stall. Your job is to make the stall specific enough to solve."
          ]},
          { h: "The five real reasons behind a stall", p: [
            "<strong>Price, not worth it yet:</strong> the value case hasn't been quantified against their cost of inaction. Solution: their numbers, cost-of-inaction math.",
            "<strong>Risk, afraid of being burned:</strong> a prior failure, a fear of commitment. Solution: structured trial, early checkpoints, bounded downside.",
            "<strong>Timing, wrong moment:</strong> budget cycle, migration, quarter. Solution: restructure timing, not the deal — a trial, a later start, a conditional close.",
            "<strong>Approval, someone not in the room:</strong> a partner, a boss, a team. Solution: equip the champion, bring the decision-maker in.",
            "<strong>Fit, not sure it's right:</strong> genuine doubt about whether it solves the right problem. Solution: re-diagnose — the stall is telling you discovery was incomplete."
          ]},
          { h: "The decomposition question", p: [
            "'When you imagine thinking it over, is it the total, the timing, the risk of it not working, or someone you need to talk to?' This one question converts a fog into a specific, solvable problem. Most prospects will name the real one on the second or third decomposition.",
            "Never accept a vague stall. If it survives isolation, it's a real blocker — and a real blocker with a name is a real blocker you can address."
          ]},
          { h: "Re-engaging a stalled deal", p: [
            "A stalled deal is not dead — it's paused. Re-engage with a <strong>reason</strong>, not a resend: a new data point, a structured trial, a time-window change, or a specific question. The re-engagement must make the reply about the prospect's situation, never about your need to close.",
            "Follow the rule: one value-add, one clear action, one date. No 'just checking in' — that's pressure with no value, and it accelerates the no."
          ]}
        ],
        takeaways: [
          "Stalls are unresolved friction, not rejection — make them specific before you can solve them.",
          "Five real stall causes: price, risk, timing, approval, fit — each has a distinct fix.",
          "The decomposition question turns 'think about it' into a named, solvable objection.",
          "Re-engage stalled deals with a reason and a value-add, never a resend or pressure."
        ],
        top: [
          "Decomposed the stall in one question and addressed the named cause directly.",
          "Re-engaged a stalled deal with new data and a specific question, not a 'just following up.'",
          "Treated a stall as a diagnostic signal and re-ran discovery when fit was the real issue."
        ],
        rookie: [
          "Accepted 'let me think about it' and scheduled a vague follow-up that guaranteed a no.",
          "Re-sent the same proposal with a different subject line — no reason to reply.",
          "Pressured a stalled prospect with urgency, converting a pause into a hard no."
        ]
      },
      {
        id: "m9l3",
        title: "Reading the Room: Tone, Silence, and Buying Signals",
        minutes: 9,
        intro: "The prospect's tone, pacing, and silences carry more decision signal than their words. Learning to read them is what separates a reactive closer from one who steers.",
        sections: [
          { h: "Tone shifts are information", p: [
            "When a prospect's tone sharpens, softens, or goes flat mid-call, something changed. A sudden sharpness often means a concern surfaced that they're working through. Flatness can mean disengagement or a guarded reaction. Naming the shift out loud — 'it sounds like something changed there' — invites disclosure before the mood hardens into a wall.",
            "Tone shifts are the prospect telling you where the real objection is, often before they've articulated it. Read them, then ask."
          ]},
          { h: "The power of silence", p: [
            "Silence after a price, a close question, or a label is the most informative pause in a call — and the one most closers destroy. The urge to fill it reads as doubt and hands the buyer time to formulate a no.",
            "Hold five full seconds after a close question. The prospect either fills it with the real objection (which you can now handle) or with a softened yes. Either outcome is progress; only filling it yourself prevents both."
          ]},
          { h: "Buying signals to watch for", p: [
            "<strong>Engagement signals:</strong> detailed questions, 'what if' scenarios, discussing internal logistics — the prospect is pictureing ownership. These are the strongest yes-indicators.",
            "<strong>Ownership signals:</strong> 'how would we start,' 'what would the timeline look like,' 'my team would need to know' — the prospect is planning the implementation, which means the decision is being made.",
            "<strong>Objection signals:</strong> a sharper tone, a sudden 'but,' a shift to a specific concern — not a rejection, but the auditor raising the real bar. Handle it and you're closer, not further.",
            "<strong>Disengagement signals:</strong> short answers, 'I'm not sure,' topic drift — the emotional connection has broken. Re-earn it with a label and a calibrated question, or accept the call isn't ready."
          ]},
          { h: "Calibrated questions: asking without demanding", p: [
            "'What would need to be true for this to be an easy yes?' and 'If we solved X, is there any reason not to start on the 15th?' are calibrated questions — they invite the prospect to define the criteria and the date in their own words. The prospect feels in control (so they don't resist) while giving you the exact objection map and close path.",
            "Calibrated questions are the bridge between psychology and mechanics: they surface the emotional driver and the auditor's bar simultaneously."
          ]}
        ],
        takeaways: [
          "Tone shifts carry the real objection — name the shift, then ask, before it hardens.",
          "Hold five seconds of silence after close questions and prices; filling it reads as doubt.",
          "Engagement and ownership signals mean the decision is being made — don't fight it, guide it.",
          "Calibrated questions let the prospect define the criteria and date in their own words."
        ],
        top: [
          "Named a tone shift out loud and got the real objection before it became a wall.",
          "Held the silence after a close question and let the prospect fill it with a yes.",
          "Used calibrated questions to let the prospect define the close criteria and date."
        ],
        rookie: [
          "Filled every silence, handing the buyer time and signaling doubt.",
          "Ignored a tone shift and kept pitching into a hardening mood.",
          "Asked flat yes/no close questions that the auditor could easily deflect."
        ]
      }
    ]
  },

  /* ---------------- M10: Objection Handling Frameworks ---------------- */
  {
    id: "m10", n: 10,
    title: "Objection Handling Frameworks",
    desc: "Beyond the VIRC ladder — the full toolkit for decoding, isolating, and resolving objections, including when to pivot frameworks and how to handle the second objection.",
    lessons: [
      {
        id: "m10l1",
        title: "The VIRC Ladder and Its Limits",
        minutes: 9,
        intro: "Validate → Isolate → Reframe → Confirm is the foundation of objection handling. It works because it respects the prospect's concern before it answers it. Here's how to run it — and where it needs reinforcement.",
        sections: [
          { h: "Validate: earn the right to answer", p: [
            "Validation is not agreement. It's acknowledging that the concern is legitimate before you touch it: 'That makes sense — $12,000 should be a real decision.' Skipping this step makes every answer feel like a rebuttal, and rebuttals trigger defensiveness, not resolution.",
            "Validate fully, then pivot with 'and' or a pause — never 'but.' 'I hear you, and…' preserves the validation. 'I hear you, but…' erases it in the buyer's ear."
          ]},
          { h: "Isolate: find the real objection", p: [
            "Most objections are proxies. 'Too expensive' might mean 'I can't justify it to my partner.' 'Not the right time' might mean 'I'm afraid of being burned.' Isolation asks which specific concern is underneath the surface one.",
            "The isolation question: 'Is it the total, the timing, or whether it'll actually work?' — or any variant that breaks a vague objection into its solvable parts. The answer tells you which fix to apply."
          ]},
          { h: "Reframe: change the frame, not the fact", p: [
            "You rarely change the prospect's facts — you change the comparison. A price objection reframes as a cost-of-inaction comparison: the number next to the cost of the problem it solves. A risk objection reframes as a bounded, structured experiment. A timing objection reframes as a structured start, not a delay.",
            "The reframe must be grounded in the prospect's own numbers and situation. A reframe built on your assumptions is a pitch; a reframe built on their data is a partnership."
          ]},
          { h: "Confirm: lock the resolution", p: [
            "After a reframe, confirm the objection is actually resolved before moving on: 'If we've handled the [named concern], are you comfortable moving forward?' If the prospect hesitates, the objection wasn't fully resolved — re-isolate and try again.",
            "Confirming prevents the silent death: a prospect who agrees in the moment but carries the unresolved objection into the follow-up call, where it returns as a hard no."
          ]},
          { h: "Where VIRC needs reinforcement", p: [
            "VIRC handles <strong>single</strong> objections well. It needs reinforcement for: <strong>stacked objections</strong> (handle each, then re-ask the close — the second objection is often the real one), <strong>comparison objections</strong> (get the rubric, win on the deciding dimension), and <strong>authority objections</strong> (equip the champion, bring the decision-maker in — see M5 and the setter/closer career units).",
            "The discipline is: never assume handling one objection ends the objection phase. Re-confirm, and watch for the second one."
          ]}
        ],
        takeaways: [
          "Validate fully before answering — 'but' erases the validation; 'and' preserves it.",
          "Isolate the real objection behind the proxy — the surface objection is rarely the real one.",
          "Reframe by changing the comparison, grounded in the prospect's own numbers.",
          "Confirm the resolution before moving on — an unresolved objection returns as a hard no.",
          "VIRC handles single objections; reinforce it for stacked, comparison, and authority objections."
        ],
        top: [
          "Validated the concern, isolated the real one, reframed on the prospect's numbers, then confirmed.",
          "Re-asked the close after handling an objection and caught the second, real objection.",
          "Never used 'but' after a validation — kept the prospect's concern respected throughout."
        ],
        rookie: [
          "Rebuttted the objection immediately, triggering defensiveness instead of resolution.",
          "Assumed handling one objection ended the objection phase and lost the deal to the second.",
          "Reframed on assumptions instead of the prospect's data — read as a pitch, not a partnership."
        ]
      },
      {
        id: "m10l2",
        title: "Framework Selection: Which Tool for Which Objection",
        minutes: 8,
        intro: "Not every objection fits the VIRC ladder cleanly. Knowing which framework to deploy — and when to switch — is what turns objection handling from reactive into strategic.",
        sections: [
          { h: "The framework map", p: [
            "<strong>VIRC (Validate-Isolate-Reframe-Confirm):</strong> the default for most objections — price, timing, 'think about it,' vendor guilt, budget. Use it first, always.",
            "<strong>Cost-of-Inaction math:</strong> for price and value objections. Quantify the prospect's current problem cost in their own numbers and compare it to the offer.",
            "<strong>Trial / bounded experiment:</strong> for risk and commitment objections. Structure a measurable, reversible first step so the downside is contained.",
            "<strong>Champion-equipment:</strong> for authority objections. Build the material your champion forwards to the decision-maker.",
            "<strong>Comparison rubric:</strong> for 'we're looking at other options.' Get the rubric, then test both on the prospect's data."
          ]},
          { h: "Price objections: three distinct paths", p: [
            "Price is never one objection — it's total, timing, or value-proof, each with a different fix. Isolate which one it is before you respond.",
            "<strong>Total:</strong> cost-of-inaction math (the problem costs more than the program). <strong>Timing:</strong> structure the payment or a ramped start. <strong>Value-proof:</strong> quantify the result with their numbers, or offer a trial that proves it.",
            "Discounting is almost never the right path — it confirms the price was a placeholder and teaches the buyer to negotiate."
          ]},
          { h: "Risk and commitment objections", p: [
            "'I've been burned before' and 'I've never spent this much' are risk objections. The fix is structure, not reassurance. A structured trial with defined checkpoints, an up-front success metric, and a clean exit converts an abstract fear into a bounded, testable decision.",
            "Reassurance ('you'll love it') doesn't resolve risk — it dismisses it. Structure resolves it. The prospect isn't afraid of the outcome; they're afraid of an unbounded commitment."
          ]},
          { h: "Authority and multi-buyer objections", p: [
            "'I need to talk to my team' is rarely a no — it's an authority gap. The fix is champion-equipment: identify who the real buyer is, what they'll ask, and give your champion a forwardable one-pager that answers it.",
            "Never bypass the champion to reach the decision-maker directly (it reads as going over their head), and never let the champion carry the sale alone. Bring the decision-maker into a scheduled call with the proof in hand."
          ]},
          { h: "When to pivot frameworks mid-call", p: [
            "If isolation reveals the objection isn't what you assumed, pivot. If a reframe doesn't land, don't repeat it — try the framework that matches the real objection. The discipline is: <strong>diagnose before you deploy, and re-diagnose when the tool doesn't fit.</strong>",
            "The second objection after the first is the most common pivot point. You handled objection A with VIRC; the prospect's tone shifts and introduces objection B. That's not failure — it's the deal revealing its real structure. Handle B with the framework that fits it."
          ]}
        ],
        takeaways: [
          "VIRC is the default; cost-of-inaction, trial, champion-equipment, and comparison-rubric are the reinforcements.",
          "Price splits into total, timing, or value-proof — isolate which before responding; never default to discounting.",
          "Risk objections need structure (trial, checkpoints, clean exit), not reassurance.",
          "Authority objections need champion-equipment — never bypass the champion or leave them to carry the sale alone.",
          "Re-diagnose when a framework doesn't fit; the second objection is the deal revealing its real structure."
        ],
        top: [
          "Isolated the type of price objection and deployed the matching fix instead of discounting.",
          "Built a structured trial that converted a risk objection from fear to a testable decision.",
          "Equipped the champion with a forwardable one-pager instead of bypassing them.",
          "Pivoted frameworks mid-call when the real objection revealed itself through a tone shift."
        ],
        rookie: [
          "Discounted at the first price objection, confirming the price was negotiable.",
          "Reassured a risk objection instead of structuring it — fear persists through reassurance.",
          "Repeated the same reframe that didn't land, instead of re-diagnosing and pivoting.",
          "Bypassed the champion to reach the decision-maker directly, damaging the relationship."
        ]
      },
      {
        id: "m10l3",
        title: "The Second Objection: Handling Stacked Objections",
        minutes: 8,
        intro: "The most common way a deal dies is not the first objection — it's the second one that surfaces after you've handled the first. Mastering stacked objections is the difference between a close and a near-miss.",
        sections: [
          { h: "Why the second objection matters most", p: [
            "Prospects often raise an objection they expect you to handle, then — once you've handled it — reveal the one they actually cared about. The first objection was a warm-up, a shield, or a test. The second is the real bar.",
            "If you close after handling the first objection, you'll lose the deal to the second on the follow-up call, where you're not there to handle it. The discipline is to <strong>re-ask the close after every objection</strong> and stay alert for the next one."
          ]},
          { h: "The re-ask discipline", p: [
            "After handling any objection, confirm the resolution and then re-engage the close: 'So with the [named concern] handled, is there anything else holding us back?' This does two things — it surfaces the next objection while you can still handle it, and it signals that you're not going to let the conversation drift."
          ]},
          { h: "Common stacked patterns", p: [
            "<strong>Price then timing:</strong> you reframe the price with cost-of-inaction, and the prospect reveals the budget cycle is the real constraint. Fix: structure the timing (trial now, commitment at reset).",
            "<strong>Trust then authority:</strong> you address credibility with specific proof, and the prospect reveals their CEO signs off. Fix: champion-equipment, a one-pager for the CEO.",
            "<strong>Timing then risk:</strong> you address the timing, and the prospect reveals fear of the migration failing. Fix: a read-only trial that de-risks the timing.",
            "<strong>Stall then budget:</strong> you decompose 'think about it,' and the real issue is budget structure. Fix: a ramped or restructured commitment."
          ]},
          { h: "The close after the last objection", p: [
            "Once you've handled the sequence of objections and confirmed each is resolved, the close is the natural conclusion — not a separate ask. 'We've handled the price with the math, the timing with the structure, and your team with the one-pager — are you comfortable we start on the 15th?' The close summarizes the resolutions and invites the commitment on their terms."
          ]},
          { h: "Don't oversell the resolution", p: [
            "After handling objections, don't pile on more value or features — the prospect has heard enough. The resolution itself is the moment. Confirm, re-ask, and close. Adding more after the resolutions dilutes the momentum you just built."
          ]}
        ],
        takeaways: [
          "The second objection is usually the real one — re-ask the close after every objection to catch it.",
          "Re-ask discipline: 'with this handled, is anything else holding us back?' surfaces the next objection in real time.",
          "Know the common stacked patterns and their combined fixes — price+timing, trust+authority, timing+risk, stall+budget.",
          "Close by summarizing the resolved objections and inviting the commitment, not by re-pitching.",
          "After resolutions, stop selling — confirm, re-ask, and close on the momentum you built."
        ],
        top: [
          "Re-asked the close after each objection and caught the second, real one before it became a hard no.",
          "Summarized the sequence of resolutions and invited the commitment on the prospect's terms.",
          "Stopped selling after the objections were resolved, closing on the momentum instead of diluting it."
        ],
        rookie: [
          "Closed after handling the first objection and lost the deal to the second on the follow-up.",
          "Piled on more features after the resolutions, diluting the momentum.",
          "Treated each objection in isolation instead of watching for the next one in the sequence."
        ]
      }
    ]
  },

  /* ---------------- M11: Call Structures ---------------- */
  {
    id: "m11", n: 11,
    title: "Call Structures",
    desc: "Every call type has a structure. Mastering the arc of cold, discovery, demo, follow-up, and close calls turns improvisation into repeatable performance.",
    lessons: [
      {
        id: "m11l1",
        title: "The Call Arc: Opener, Discovery, Value, Close",
        minutes: 9,
        intro: "Every sales call has a predictable arc. Knowing the structure — and what to do in each phase — keeps you from improvising when you should be steering.",
        sections: [
          { h: "The universal four-phase arc", p: [
            "<strong>1 · Opener (2 min):</strong> set the agenda, earn the next thirty seconds. State what will happen and when, and invite a redirect. 'Quick agenda — we'll cover where you are, what you need, and whether it's worth a real conversation. Anything you'd add?' The redirect is your first diagnostic.",
            "<strong>2 · Discovery (the close happens here):</strong> ask, don't tell. Surface the emotional driver, the cost of the status quo, and the decision structure. Discovery that doesn't become a quantified problem doesn't close.",
            "<strong>3 · Value / bridge (5 min):</strong> connect what you heard to what you do — in their terms, not your features. The bridge is the tailored offer: 'what I'd propose, given what you told me, is…'",
            "<strong>4 · Close (3 min):</strong> confirm resolutions, re-ask, and book the next step. The close is not a separate pitch — it's the conclusion of the arc."
          ]},
          { h: "Time discipline per phase", p: [
            "On a 30-minute discovery call: ~2 min opener, ~15 min discovery, ~5 min value/bridge, ~5 min close, ~3 min buffer. The temptation is to spend too long on the value/bridge (pitching) and starve discovery. Discovery is the close — protect its time aggressively.",
            "If you're at 20 minutes and haven't quantified the problem, you're behind. Cut the value section short and get to the close, or book a second call."
          ]},
          { h: "The agenda is the first close tool", p: [
            "An agenda earns the next thirty seconds by setting expectations — and the prospect's redirect, if any, is the first diagnostic you'll get. 'Anything you'd add to that?' tells you what they care about before you've asked a single question.",
            "An agenda also protects you from the prospect steering the call into a pitch you weren't ready for. You control the structure, even when they control the topic."
          ]},
          { h: "Openers that earn, not pressure", p: [
            "Open with relevance, not a feature. Reference something specific from their situation (their intake, their industry, a public move they made). Relevance proves you prepared and buys listening credibility — the foundation of everything that follows.",
            "Avoid feature openers ('let me show you our platform') and stat openers ('our clients see 40% lift') — both are pitches before diagnosis, and both trigger the auditor's guard."
          ]}
        ],
        takeaways: [
          "Every call runs opener → discovery → value/bridge → close. Discovery is where the close happens.",
          "Protect discovery time aggressively — if you haven't quantified the problem by minute 20, you're behind.",
          "The agenda sets expectations, earns the next thirty seconds, and surfaces the first diagnostic.",
          "Open with specific relevance, not features or stats — it proves preparation and buys credibility."
        ],
        top: [
          "Opened with a clear time-boxed agenda and used the redirect as the first diagnostic.",
          "Protected discovery time and cut the value section short when the problem wasn't yet quantified.",
          "Opened with a specific relevance hook that proved preparation and earned listening credibility."
        ],
        rookie: [
          "Pitched features in the opener, triggering the auditor's guard before any diagnosis.",
          "Starved discovery to sell the value, leaving the problem unquantified at the close.",
          "Let the prospect steer the call into an improvised pitch with no agenda to protect the structure."
        ]
      },
      {
        id: "m11l2",
        title: "Cold Call, Discovery, Demo, Follow-Up, Close",
        minutes: 10,
        intro: "Each call type has its own structure and its own failure mode. Here's the arc for the five calls a remote closer runs every day.",
        sections: [
          { h: "Cold / first-touch call", p: [
            "<strong>Arc:</strong> relevance opener → permission-seeking agenda → one diagnostic question → reason for the next step.",
            "The cold call's job is not to close — it's to earn a booked discovery call. Open with relevance (why <strong>they</strong>, not why everyone), state the agenda in 30 seconds, ask one sharp diagnostic question, and convert to a scheduled next step. 'If that's worth a real conversation, can I get 15 minutes Thursday?'",
            "Failure mode: pitching the product in a cold call. You haven't diagnosed yet — you're selling to a problem you haven't sized."
          ]},
          { h: "Discovery call (the workhorse)", p: [
            "<strong>Arc:</strong> recap → diagnose the problem → quantify the cost → map the decision → bridge to the offer.",
            "Open by recapping what you already know (proves listening). Diagnose the current situation and the desired future. Quantify the cost of the gap in their numbers. Map who decides and what they'll need. Bridge to a tailored offer.",
            "Failure mode: asking questions without ever quantifying. Discovery without a number is research, not a sale."
          ]},
          { h: "Demo / second call", p: [
            "<strong>Arc:</strong> recap the agreed problem → connect the demo to that problem → let them drive → bridge to the commitment.",
            "A demo is not a feature tour — it's proof against the problem you diagnosed. Recap what they told you, then show only what answers that problem. Let the prospect drive (click, ask, react) so they own the experience. End by bridging the proof to the commitment.",
            "Failure mode: a feature tour that answers questions they don't have. A demo without a recap of the diagnosis is a pitch."
          ]},
          { h: "Follow-up / third call", p: [
            "<strong>Arc:</strong> recap what was agreed → address the open question → re-ask the close → book the next step.",
            "Open with the recap of the last conversation (proves listening, re-earns the next thirty seconds). Address the one open question that was holding the deal. Re-ask the close with the date. If the deal has stalled, re-engage with a value-add, not a resend.",
            "Failure mode: starting a follow-up with 'just following up' — that's pressure with no value and it accelerates the no."
          ]},
          { h: "Close call", p: [
            "<strong>Arc:</strong> confirm all objections resolved → summarize the agreement → ask for the commitment with a date → handle the final objection → book.",
            "The close call is the conclusion of the arc, not a new pitch. Confirm the sequence of resolved objections, summarize what's agreed, ask for the commitment with a specific date, and handle whatever final objection surfaces. Close with the next step booked on the calendar before you hang up.",
            "Failure mode: re-pitching in the close call. The close is a confirmation and commitment, not another value argument."
          ]}
        ],
        takeaways: [
          "Cold call earns a booked discovery; it does not close.",
          "Discovery quantifies the gap in their numbers — research without a number doesn't close.",
          "Demo is proof against the diagnosed problem, not a feature tour.",
          "Follow-up opens with a recap, never 'just following up.'",
          "Close call confirms resolutions and books the commitment — it doesn't re-pitch."
        ],
        top: [
          "Converted the cold call to a booked discovery with a sharp diagnostic question.",
          "Recapped the diagnosis at the demo start so the proof answered the real problem.",
          "Opened the follow-up with a recap and a value-add, not a resend."
        ],
        rookie: [
          "Pitched the product in a cold call before any diagnosis.",
          "Ran a feature-tour demo that didn't answer the diagnosed problem.",
          "Opened a follow-up with 'just following up' and accelerated the no."
        ]
      },
      {
        id: "m11l3",
        title: "Call Mechanics: Scripts, Pacing, and the Second Meeting",
        minutes: 8,
        intro: "Structure is the skeleton; mechanics are the muscle. The way you deliver a script, control pacing, and run a second meeting separates a structured closer from a disorganized one.",
        sections: [
          { h: "Scripts are scaffolds, not scripts", p: [
            "A script gives you the structure and the key phrases — it should never be recited word-for-word. The prospect can hear a recital, and it reads as inauthentic. Use the script for the arc and the pivot phrases, then improvise the connective tissue in your own voice.",
            "The goal: the structure is automatic, so your attention is free to listen and respond. A rehearsed structure lets you improvise well."
          ]},
          { h: "Pacing and the three-beat rhythm", p: [
            "Good delivery has a rhythm: state, pause, respond. State your point or question clearly, pause (the silence that lets it land), then respond to what the prospect says. The pause between state and response is where the prospect's real reaction lives — and where most closers rush past.",
            "Slow down on the close questions and the price. Speed reads as nervousness or evasion on the critical moments; a deliberate pace on the close signals confidence and gives the prospect room to decide."
          ]},
          { h: "The second meeting structure", p: [
            "The second meeting is where most deals actually close — and where most closers lose them by starting fresh instead of building on the first. Open with a recap: 'Last time we talked, you said X, Y, and Z — is that still accurate?' The recap proves you listened, re-earns the next thirty seconds, and re-anchors the conversation to what was agreed.",
            "Then move to the open question that's holding the deal, bridge to the commitment, and close. The second meeting is not a restart; it's the continuation of the first, with the agreements as the foundation."
          ]},
          { h: "Ending every call with the next step", p: [
            "No call ends open-ended. Every call ends with a recap of what was agreed and a scheduled next step — a booked call, a sent one-pager with a review date, a trial start. 'I'll send the recap today; can we put 15 minutes Thursday to walk through it?'",
            "Calendars close; inboxes don't. A booked next step is the close of the current call and the opener of the next one — the engine of momentum."
          ]}
        ],
        takeaways: [
          "Scripts are scaffolds — use the structure and pivot phrases, improvise the connective tissue.",
          "Three-beat rhythm: state, pause, respond. Slow down on close questions and price.",
          "The second meeting opens with a recap — it's a continuation, not a restart.",
          "Every call ends with a recap and a booked next step — never open-ended."
        ],
        top: [
          "Used the script as a scaffold and improvised naturally in their own voice.",
          "Slowed the pace on the close questions and held the silence for the prospect to decide.",
          "Opened the second meeting with a recap that re-anchored the conversation to the agreements."
        ],
        rookie: [
          "Recited the script word-for-word, reading as inauthentic to the prospect.",
          "Rushed the close questions, giving the prospect no room to decide.",
          "Started the second meeting fresh, losing the agreements that should have been the foundation."
        ]
      }
    ]
  },

  /* ---------------- M12: Mindset ---------------- */
  {
    id: "m12", n: 12,
    title: "Mindset: The Closer's Inner Game",
    desc: "The resilience, confidence, and discipline that make every technique work. Techniques without mindset collapse under rejection; mindset without technique is just confidence with no leverage.",
    lessons: [
      {
        id: "m12l1",
        title: "Resilience and the Rejection Engine",
        minutes: 9,
        intro: "Rejection is the raw material of the job. Building a relationship with it — not enduring it — is what separates closers who sustain from those who burn out.",
        sections: [
          { h: "Rejection is data, not verdicts", p: [
            "A 'no' is rarely a verdict on you — it's information about the deal, the timing, or the fit. Reframe each rejection as a diagnostic: was it price, risk, timing, authority, or fit? Naming the cause turns a painful no into actionable data.",
            "The closers who sustain treat rejection like feedback, not failure. They don't avoid it (you can't), and they don't absorb it as identity (it isn't). They extract the signal and move to the next rep."
          ]},
          { h: "The volume game and emotional detachment", p: [
            "High-ticket closing is a volume game with a low conversion rate. Most calls end in a no — that's the math, not a reflection of your ability. Detachment is the skill: feel the call fully while you're on it, then let it go fully when it's over.",
            "The discipline is a clean reset between calls. A held grudge, a carried worry, or a ruminating replay bleeds into the next call and degrades your presence. Close the call, close the emotional file, open the next one fresh."
          ]},
          { h: "Confidence is earned, not assumed", p: [
            "Confidence that isn't earned is bravado — and buyers can smell it. Confidence earned through preparation, reps, and honest self-review is the kind that holds under pressure. Before every call, know your material, your prospect's situation, and your own capability — the confidence follows.",
            "The shortcut is reps: every rep builds the evidence that you can handle what's coming, and that evidence is what confidence is made of. Reps before confidence, confidence before closes."
          ]},
          { h: "The pre-call ritual", p: [
            "A consistent pre-call ritual centers you before you dial: review the prospect's situation, state your objective for the call, run a quick mental rehearsal of the arc, and arrive calm and present. The ritual isn't superstition — it's how you switch from the noise of the day into the focused state a call requires.",
            "The ritual works because it's repeatable. Same steps, same state, every call — the structure of the ritual produces the structure of the performance."
          ]},
          { h: "Growth mindset vs. outcome mindset", p: [
            "Outcome-minded closers judge every call by whether it closed — and spiral after the no. Growth-minded closers judge by what they learned and whether their technique improved. The growth frame keeps you in the rep even when the outcome is negative, because the rep is the only thing you control.",
            "You control the prep, the ask, the technique, and the next step. You don't control the prospect's decision. Focus on the controllable, and the outcomes follow — or they don't, and you still improve."
          ]}
        ],
        takeaways: [
          "Rejection is data, not a verdict — name the cause and extract the signal.",
          "Detach between calls: feel the call fully, let it go fully, reset fresh for the next.",
          "Confidence is earned through preparation and reps, never assumed.",
          "A repeatable pre-call ritual produces a repeatable performance state.",
          "Focus on the controllable (prep, ask, technique, next step), not the outcome you can't control."
        ],
        top: [
          "Reframed a no as a named cause (price/timing/etc.) and moved to the next rep.",
          "Cleanly reset between calls, bringing full presence to the next one.",
          "Judged calls by what they learned, not just whether they closed."
        ],
        rookie: [
          "Treated a no as a personal verdict and carried it into the next call.",
          "Ruminated on a lost deal instead of extracting the signal and resetting.",
          "Judged every call by the outcome and spiraled after the no."
        ]
      },
      {
        id: "m12l2",
        title: "Preparation, Discipline, and the Daily System",
        minutes: 8,
        intro: "Mindset is not just mental — it's the discipline of a daily system. The closers who sustain are the ones who treat the craft as a practice, not a performance.",
        sections: [
          { h: "The daily system", p: [
            "A working day for a remote closer runs on a repeatable system: <strong>morning prep</strong> (review the day's calls, set objectives, run the pre-call ritual), <strong>call blocks</strong> (focused blocks of calls with a clear objective each), <strong>recap and reset</strong> (after each call, log the outcome and reset), and <strong>end-of-day review</strong> (review the day's data, prep tomorrow, log the rep).",
            "The system's power is that it removes the decision of 'what do I do now.' The structure carries you through the day, so your energy goes into the calls, not into figuring out what to do next."
          ]},
          { h: "Preparation is the difference maker", p: [
            "Preparation is the highest-leverage activity in the day. Ten minutes of prep per call — reviewing the prospect's situation, stating the objective, rehearsing the arc — multiplies the effectiveness of the call itself. A prepared closer asks sharper questions, handles objections faster, and closes more.",
            "The shortcut of skipping prep is the most expensive one in the job. It saves ten minutes and costs the call."
          ]},
          { h: "Self-review and the honest scorecard", p: [
            "After every call, run an honest self-review: what worked, what didn't, what to change. Rate yourself against a rubric (did I validate before answering? did I quantify the problem? did I book the next step?). Honest self-scoring is the skill — grade like a coach, not a fan.",
            "The review is where technique becomes muscle. A rep without review is a rep that only builds habits — good or bad. A rep with review builds the right habits deliberately."
          ]},
          { h: "The discipline of consistency", p: [
            "The craft is built on consistency, not intensity. The closers who sustain are the ones who do the daily system every day — the reps, the prep, the review — even when the day is hard. Intensity burns out; consistency compounds.",
            "The compounding works in both directions: every rep builds technique, every review sharpens judgment, every prepared call builds confidence. The daily system is how the compound interest of the craft is earned."
          ]}
        ],
        takeaways: [
          "A daily system: morning prep, call blocks, recap/reset, end-of-day review.",
          "Ten minutes of prep per call is the highest-leverage activity — never skip it.",
          "Self-review after every call, graded honestly against a rubric, builds technique into muscle.",
          "Consistency compounds; intensity burns out. Do the system every day."
        ],
        top: [
          "Ran a repeatable daily system with no gaps, even on hard days.",
          "Prepped every call and never skipped it to save time.",
          "Self-reviewed every call honestly, grading like a coach."
        ],
        rookie: [
          "Improvised the day's plan and wasted energy on 'what do I do now.'",
          "Skipped prep to save time and lost the effectiveness of the call.",
          "Skipped self-review, so reps built habits without sharpening them."
        ]
      }
    ]
  },

  /* ---------------- M13: CRM Literacy ---------------- */
  {
    id: "m13", n: 13,
    title: "CRM Literacy",
    desc: "The CRM is the closer's operating system — pipeline, notes, handoffs, and data hygiene. CRM competence is the difference between a deal that moves and one that vanishes into a forgotten inbox.",
    lessons: [
      {
        id: "m13l1",
        title: "The CRM as the Closer's Operating System",
        minutes: 9,
        intro: "A CRM is not a digital filing cabinet — it's the system that holds your pipeline, your relationships, and your next actions. Treating it with discipline is non-negotiable for a remote closer.",
        sections: [
          { h: "What the CRM actually holds", p: [
            "A working CRM holds four things, always current: <strong>the pipeline</strong> (every deal, its stage, and its value), <strong>the next action</strong> (what happens next, with a date), <strong>the relationship</strong> (who's involved, their roles, the history), and <strong>the notes</strong> (what was said, agreed, and owed).",
            "If any of these is stale, the deal is at risk. A deal with no next action dies in the CRM. A relationship with no role notes can't be navigated. Notes with no agreements can't be recalled."
          ]},
          { h: "The pipeline stages and their meaning", p: [
            "A clear pipeline has defined stages with defined exit criteria: <strong>Qualified</strong> (problem, budget, authority, timeline confirmed) → <strong>Discovery booked</strong> → <strong>Discovery done</strong> → <strong>Proposal/demo</strong> → <strong>Close in progress</strong> → <strong>Won/Lost</strong>.",
            "Each stage has an exit rule: you don't move to 'Discovery done' until you've quantified the problem. You don't move to 'Close in progress' until the objections are handled. The stages aren't labels — they're gates that prevent premature optimism and hidden stalls."
          ]},
          { h: "Next actions: the deal's lifeblood", p: [
            "Every deal in the CRM has exactly one clear next action with a date. 'Follow up' is not a next action — 'Call Rachel Thursday re: the one-pager' is. The next action is what keeps the deal moving and what makes the follow-up possible without sifting through history.",
            "The rule: a deal with no dated next action is a deal that will stall. The next action is the engine of momentum in the CRM."
          ]},
          { h: "Data hygiene: the discipline that compounds", p: [
            "CRM value depends entirely on data quality. Log every call's outcome and agreed next step <strong>immediately after</strong> the call, while it's fresh. Don't batch it for 'later' — later is when details vanish and the deal stalls.",
            "Consistent hygiene compounds: clean data gives you accurate pipeline visibility, reliable forecasts, and the ability to spot a stalled deal before it's too late. Dirty data gives you a confident-looking pipeline that's actually full of ghosts."
          ]},
          { h: "The CRM in the daily system", p: [
            "The CRM is part of the daily system: morning review of the pipeline and today's next actions, call execution, immediate post-call logging, and end-of-day pipeline review. The CRM isn't a separate chore — it's the record of the system itself.",
            "A closer who logs religiously can pick up any deal after a break and know exactly where it stands. A closer who doesn't can never fully trust their pipeline — and never fully trust their next move."
          ]}
        ],
        takeaways: [
          "The CRM holds pipeline, next action, relationship, and notes — all must stay current.",
          "Pipeline stages are gates with exit criteria, not just labels — they prevent premature optimism.",
          "Every deal has one dated next action — 'follow up' is not a next action.",
          "Log immediately after every call; batched logging loses the details and stalls the deal.",
          "Clean CRM data compounds into accurate pipeline, forecasts, and stall detection."
        ],
        top: [
          "Logged every call immediately, with the agreed next action and date.",
          "Used pipeline stages as gates with exit criteria, not just labels.",
          "Every deal had one clear, dated next action — never a vague 'follow up.'"
        ],
        rookie: [
          "Batched logging for 'later' and lost the details that mattered.",
          "Used pipeline stages as labels without exit criteria, creating false optimism.",
          "Left deals with no dated next action, letting them stall silently."
        ]
      },
      {
        id: "m13l2",
        title: "Handoffs, Notes, and CRM Simulation",
        minutes: 9,
        intro: "For setters and closers working as a team, the CRM is the handoff system. And for solo closers, the discipline of simulating the handoff — even to yourself — sharpens every note you write.",
        sections: [
          { h: "The setter-to-closer handoff", p: [
            "A setter's handoff is the closer's starting point. A good handoff carries the three facts that matter: <strong>the problem</strong> (what they're solving), <strong>the context</strong> (budget, timeline, decision structure), and <strong>the next action</strong> (what's booked, what's expected).",
            "The handoff note should let the closer open the call referencing what the setter learned — 'I understand you're looking at Q3 timing and your team's reporting is the main gap' — so the closer sounds prepared from sentence one, not like they're starting cold.",
            "A weak handoff ('hot lead, call them') forces the closer to re-discover everything the setter already learned. A strong handoff multiplies the setter's work and makes the closer's call twice as effective."
          ]},
          { h: "Notes that carry the deal forward", p: [
            "A good CRM note is a recap of what was said, agreed, and owed — written so a future reader (you, next week, or a teammate) can pick up exactly where the call left off. Include: the agreed outcome, the open question, the next action with a date, and any commitments made.",
            "The test for a note: read it a week later and know exactly what happens next and when. If you can't, the note wasn't written for the future — it was written for the moment, which is the wrong audience."
          ]},
          { h: "CRM simulation: practice the discipline", p: [
            "CRM discipline is a skill, and like any skill it's built with reps. Simulate the CRM workflow: after a mock call, write the note as you would in the real CRM — recap, open question, next action with a date. Then, in a second pass, read your own note a week 'later' and see if it tells you what to do next.",
            "The simulation builds the habit of writing for the future reader, not the present moment. It also surfaces the gap between what you remember and what you actually logged — the gap that stalls real deals."
          ]},
          { h: "Pipeline hygiene simulation", p: [
            "Simulate a pipeline review: take a set of mock deals at various stages, and for each, identify the next action, check the exit criteria for the current stage, and decide whether to advance, hold, or regression the deal. This builds the judgment of pipeline management — the skill that turns a list of contacts into a predictable, manageable flow.",
            "The discipline of the simulation is the discipline of the real pipeline: every deal has a stage, a next action, and a clear path forward — or it doesn't belong in the pipeline."
          ]}
        ],
        takeaways: [
          "A setter's handoff carries problem, context, and next action — so the closer opens prepared.",
          "Notes are written for the future reader: recap, open question, next action with a date.",
          "Simulate the CRM workflow after mock calls to build the note-writing habit.",
          "Simulate pipeline reviews to build the judgment of stage gates and next actions."
        ],
        top: [
          "Wrote handoffs and notes that let anyone pick up the deal exactly where it left off.",
          "Simulated the CRM workflow after mock calls, building the logging habit.",
          "Reviewed a mock pipeline with stage gates and clear next actions for every deal."
        ],
        rookie: [
          "Wrote vague handoffs that forced the closer to re-discover what the setter learned.",
          "Wrote notes for the present moment, not the future reader.",
          "Let mock deals sit with no next action, building the habit of stalling real ones."
        ]
      }
    ]
  },

  ];

  /* ---------------- Simulator scenarios ---------------- */
  // choice: { type, say, fb, s:{d,t,o}, reply }
  // type: diagnostic | empathetic | premature | defensive
  const scenarios = [
    {
      id: "s1",
      name: "The Burned Agency Owner",
      difficulty: "Intermediate",
      persona: "Skeptical · Direct · Fast-talking",
      tags: ["Retainer", "Trust rebuild", "Past failure"],
      brief: {
        offer: "ScaleOps Sales System (done-with-you sales ops retainer)",
        price: "$4,500 / mo · 3-month minimum",
        goal: "Book 15 qualified sales calls per week without her personally chasing every lead",
        hidden: "Last agency took two months of retainers and went quiet. She equates any long commitment with being burned again.",
        opener: "Thanks for making the time. Full disclosure — I've been through two 'we'll handle your pipeline' promises before, so I've got my guard up. Where do you want to start?"
      }
    },
    {
      id: "s2",
      name: "Founder Timing the Cash Flow",
      difficulty: "Intermediate",
      persona: "Analytical · Cautious · Number-first",
      tags: ["$12k offer", "Cash timing", "ROI math"],
      brief: {
        offer: "Pipeline Rebuild — B2B consulting engagement",
        price: "$12,000 (or 3 × $4,400)",
        goal: "Three enterprise logos signed within 90 days",
        hidden: "Revenue is fine on paper but tight this quarter; he wants proof the investment returns before the next payroll run.",
        opener: "I've looked at the proposal twice. Honest answer: the number works in theory, but this quarter is the wrong window for a $12k hit. Convince me it's not just another course I won't finish."
      }
    },
    {
      id: "s3",
      name: "The Partner Consultation",
      difficulty: "Advanced",
      persona: "Agreeable · Non-confrontational · Delay-prone",
      tags: ["Decision-maker", "Spouse/partner", "Soft stall"],
      brief: {
        offer: "CloseRate Coaching — 8-week close-rate program",
        price: "$3,500 paid in full or 2 × $1,850",
        goal: "Lift checkout close rate from 11% to 18% for her e-commerce brand",
        hidden: "Her co-founder (husband) is the real skeptic — and she herself isn't fully convinced. 'Partner talk' is partly a delay tactic.",
        opener: "This is really helpful — I totally see the vision. I just don't make big calls without my husband in the loop, though. He'll definitely have questions."
      }
    },
    {
      id: "s4",
      name: "The Time-Starved Professional",
      difficulty: "Advanced",
      persona: "Blunt · Calendar-obsessed · Impatient",
      tags: ["$25k offer", "Time ROI", "Past course buyer"],
      brief: {
        offer: "Revenue Leadership Advisory — $25k executive retainer",
        price: "$25,000 / quarter",
        goal: "Install a repeatable QBR and forecast process across a 40-person sales org",
        hidden: "He's bought two trainings that gathered dust. Real fear: this becomes another calendar tax with no implementation.",
        opener: "I'll be straight with you — I've bought leadership training before and used maybe 10% of it. I have four hours a week total for something like this. Why would this one stick?"
      }
    },
    {
      id: "s5",
      name: "The Jaded Repeat Buyer",
      difficulty: "Intermediate",
      persona: "Friendly · Story-heavy · Jaded underneath",
      tags: ["Coaching", "Failed attempts", "Confidence"],
      brief: {
        offer: "FrontDesk Closer — medspa team training program",
        price: "$5,500 (pay-in-full) or 3 × $1,950",
        goal: "Turn front-desk inquiries into booked treatment plans across 6 locations",
        hidden: "Two online courses already died with her team. She's friendly on the surface but quietly sure this will fail too.",
        opener: "So we did one of those online close-rate courses last year — bought seats for the whole team! *laughs* Let's just say the certificates look great on the wall. What's different here?"
      }
    },
    {
      id: "s6",
      name: "The Multi-Proposal COO",
      difficulty: "Advanced",
      persona: "Formal · Process-driven · Comparison shopper",
      tags: ["B2B", "Competitive bid", "Internal justification"],
      brief: {
        offer: "Enablement Sprint — sales training & process redesign",
        price: "$18,000 fixed scope",
        goal: "Cut ramp time for new AEs from 5 months to 3",
        hidden: "A cheaper vendor ($14k) is on the shortlist and the incumbent rep is a personal friend. He needs numbers he can defend in a budget meeting.",
        opener: "We're evaluating three vendors. You're not the cheapest — the proposal before you came in at fourteen thousand. I need something I can take to our budget committee. What do you have that justifies the delta?"
      }
    },
    {
      id: "s7",
      name: "The Audition Call",
      difficulty: "Advanced",
      persona: "Evaluating · Interviewer as prospect · Scorecard in hand",
      tags: ["Job audition", "Mock close", "Landing the job"],
      brief: {
        offer: "GrowthEngine Coaching — 90-day client acquisition program (roleplay brief)",
        price: "$2,000 (roleplay brief — the real goal is the seat)",
        goal: "Pass the mock-close audition: demonstrate agenda framing, discovery depth, tailoring, and a direct ask",
        hidden: "She is a hiring manager playing a prospect from a real brief. She interrupts and scores you on process — pitching before discovery or a soft ask ends the audition early. A closed sale is NOT required; clean structure is.",
        opener: "Okay, we're live. I'm playing Dr. Patel — I run two physio clinics and my admin load is burying me. You've got 30 minutes. Impress me."
      }
    },
    {
      id: "s8",
      name: "The Refund Conversation",
      difficulty: "Advanced",
      persona: "Frustrated · Time-starved · Decided (at first)",
      tags: ["$6k client", "Retention", "Post-close"],
      brief: {
        offer: "Momentum Program — 12-week operator coaching cohort (already purchased)",
        price: "$6,000 paid — 3 weeks in",
        goal: "Diagnose the real cause, agree a path that keeps the client (or let them go cleanly without a hostile refund fight)",
        hidden: "She's not quitting the program — she's drowning. Two sessions attended, homework untouched. If you fix the calendar problem and get one visible win, she stays. If you quote refund policy at her, she hardens.",
        opener: "I'll be straight with you — I want my money back. I've made two sessions, I'm buried at work, and I can't see this getting better in three months. Can you just process the refund?"
      }
    },
    {
      id: "s9",
      name: "The Warm DM",
      difficulty: "Beginner",
      persona: "Curious · Self-diagnosing · Cautious about 'sales calls'",
      tags: ["Inbound DM", "Async", "Book the call"],
      brief: {
        offer: "Closing Confidence 1:1 — pipeline and call-coaching program",
        price: "$1,800 (discuss on the call, not in the thread)",
        goal: "Turn an inbound DM into a booked call using the three-message arc — without pitching in the thread",
        hidden: "She messaged first, which means warm context — but she's been pitched in DMs before and bails the moment it feels like a funnel. One question per message, real value first, and she'll happily book.",
        opener: "Hey! Saw your free training on discovery calls. Quick one — my close rate is about 1-in-12 on consult calls. Is that normal? Feels like I'm doing something wrong."
      }
    },
    {
      id: "s10",
      name: "The Committee Joins Mid-Call",
      difficulty: "Advanced",
      persona: "Champion supportive · CFO skeptical · Procurement-adjacent",
      tags: ["$18k deal", "Multi-stakeholder", "Mutual action plan"],
      brief: {
        offer: "Atlas Ops Implementation — done-with-you service ops rollout",
        price: "$18,000 (or 3 × $6,400)",
        goal: "Turn a supportive champion call into a committee decision: survive the CFO minute, agree the mutual action plan, leave with a dated next step",
        hidden: "The Ops Director (your champion) has already told the CFO about the cost-of-inaction numbers — but the CFO's real concern is implementation risk and her own time. She joins at turn 3. If you re-pitch her with marketing language, she'll delegate you away.",
        opener: "Glad we finally got time. Honestly, the handoff chaos between sales and delivery is costing us — I've got the numbers somewhere. I need to see how this actually works before I take it upstairs."
      }
    },
    {
      id: "s11",
      name: "The Discount Demand",
      difficulty: "Advanced",
      persona: "Procurement-minded · Price-anchored · Testing your spine",
      tags: ["$12k deal", "Negotiation", "Trade don't cave"],
      brief: {
        offer: "RevenueOS Sales Audit & Rebuild — pipeline diagnostic and rebuild engagement",
        price: "$12,000 (or 4 × $3,300)",
        goal: "Protect the price: diagnose the discount demand, trade structure for commitment, and land a signed agreement without cutting the fee",
        hidden: "The $12,000 is fully approved — his CFO signed off on exactly that number. The '20% off' demand is a procurement habit and a spine test, and the month-to-month ask is his real fear: the last vendor flopped and he wants a cheap exit. Give him the exit cheaply and he'll take it; give him milestones with proof points and he'll sign the full amount.",
        opener: "Let me save us both time. We love the proposal — but finance will only sign at $9,600, that's 20% off, and they want it month-to-month. Every vendor we work with finds room. Can you make that work?"
      }
    },
    {
      id: "s12",
      name: "The Solar Skeptic",
      difficulty: "Intermediate",
      persona: "Polite · Burned twice · Math-first",
      tags: ["$28k offer", "Homeowner", "Trust rebuild"],
      brief: {
        offer: "Residential solar installation with workmanship guarantee",
        price: "$28,400 (cash or financing)",
        goal: "Rebuild trust in the industry, handle the payback math honestly, and leave with a decision meeting that includes his wife",
        hidden: "His real objection isn't payback — it's workmanship trust. Two previous installers quoted his roof without climbing it, and he doesn't know the roof's remaining life. Whoever answers the roof question credibly wins; whoever pushes incentives loses.",
        opener: "Before you start: solar payback is eight years, I've been burned by two installers, and my neighbor's system underperformed. Why should yours be any different?"
      }
    },
    {
      id: "s13",
      name: "The Burned Med-Spa Owner",
      difficulty: "Advanced",
      persona: "Guarded · Compliance-aware · Brand-protective",
      tags: ["$18k retainer", "Regulated industry", "Discount damage"],
      brief: {
        offer: "Patient-accelerator retainer — compliant local acquisition for aesthetic practices",
        price: "$18,000 / 90 days",
        goal: "Design a compliant acquisition engine WITH her claim-gate (injector review), priced against her patient drift math",
        hidden: "The last agency ran discount promos that pulled loyal clients down to Groupon prices and made promises her lead injector refused to honor. She will veto any campaign her injector can't sign off on — the injector is the real gatekeeper.",
        opener: "I'll be blunt: the last agency nearly wrecked this practice. Discount promos, 'dramatic results' claims my injector wouldn't honor. Why would your agency be any different?"
      }
    },
    {
      id: "s14",
      name: "The Pre-Retiree Compliance Test",
      difficulty: "Advanced",
      persona: "Trauma-scarred · Rule-setting · Checks everything",
      tags: ["$7,500 planning fee", "Financial services", "Compliance"],
      brief: {
        offer: "Flat-fee retirement planning engagement (no AUM upsell attached)",
        price: "$7,500 flat",
        goal: "Earn trust inside strict compliance lines: no return promises, fees before products, alternatives including 'do nothing', credentials verifiable",
        hidden: "He lost 30% in 2022 and was later sold a surrender-locked annuity by a bank 'advisor'. He will test you with trap questions and check every claim against regulator language. The engagement is his ONLY if you never once sound like the last guy.",
        opener: "Before we start: I lost 30% in 2022 trusting a 'conservative' plan, and no one warned me. So tell me — what do you promise me, and careful, I'll be checking your words."
      }
    }
  ];

  /* Each scenario: 5 turns. Each turn has 4 choices with feedback, score deltas, and the prospect's reply. */
  const turns = {
    s1: [
      {
        context: "Opening — set the frame for the call.",
        choices: [
          { type: "Diagnostic Question", say: "I appreciate you saying that up front — those experiences are exactly why I start every call the same way. First, can you walk me through what the last agency actually promised, and where it broke down?", fb: "Strong open: validated the burn, then diagnosed the failure pattern before touching your offer.", s: { d: 14, t: 10, o: 4 }, reply: "They promised 20 calls a month inside 60 days. Month one was fine — then reporting went weekly, then monthly, then silence. I paid for three months of 'strategy.' So: what's different about how you'd actually run this?" },
          { type: "Empathetic Reframe", say: "That sounds frustrating — paying retainers and getting silence. I'd be guarded too.", fb: "Warm, but too soon to move on. Validation without a follow-up question leaves the story half-told.", s: { d: 5, t: 10, o: 2 }, reply: "Yeah… frustrating is one word for it. Look, I'm sure you're good — everyone says that. What I need to know is what happens in month two when the novelty wears off." },
          { type: "Premature Pitch", say: "Totally get it — our system is different. We have a dedicated ops lead and weekly reporting. Want me to show you the onboarding flow?", fb: "Pitched before diagnosing. You answered a question she didn't ask and skipped her failure story.", s: { d: -6, t: -4, o: -6 }, reply: "Hold on — I haven't even told you what happened yet. Every agency leads with 'we're different.' Let me finish: the last one went quiet after week three, and I'm still paying for it in missed opportunities." },
          { type: "Defensive Pushback", say: "With respect, most clients who get burned didn't give the agency enough to work with. Are you sure you weren't part of the problem?", fb: "Attacked the prospect's story. Trust just dropped — you're now the third agency to blame her.", s: { d: -4, t: -15, o: -8 }, reply: "Wow. Okay. That's exactly what the last account manager said before they disappeared. I'm noting that. Go on — I'm listening, but you've got ground to make up." }
        ]
      },
      {
        context: "She's told you what broke. Dig into the ongoing cost.",
        choices: [
          { type: "Diagnostic Question", say: "That's a clear pattern — promises, then silence. So today: how many qualified calls are you actually booking per week against the 15 you need?", fb: "Pinned the gap in her numbers. Now the cost of the failure is measurable, not just emotional.", s: { d: 15, t: 8, o: 5 }, reply: "Right now? Eight, maybe nine on a good week — and my team closes at about 14%. We're leaving roughly $30k a month on the table because follow-up sits in my inbox while I'm in client meetings." },
          { type: "Empathetic Reframe", say: "So you're paying for silence while opportunities cool in your inbox — that's not just money, that's your personal bandwidth too.", fb: "Good empathy and you named the personal cost, but you didn't ask for her current numbers. Depth over comfort.", s: { d: 7, t: 12, o: 3 }, reply: "Exactly — I'm the bottleneck and I hate it. My team keeps saying 'just hire another VA.' I've heard that movie before. What's your take on the actual numbers we're missing?" },
          { type: "Premature Pitch", say: "Once we install our speed-to-lead flow, you'll easily hit 15 calls a week — probably more.", fb: "Promised an outcome before quantifying the baseline. She can't verify anything you just said.", s: { d: -8, t: -3, o: -4 }, reply: "Easily? The last agency said 'easily' too. What's the baseline you're improving from? Eight calls a week right now — does your math still work?" },
          { type: "Defensive Pushback", say: "We've never lost a client who followed the process — the results are on our case studies page.", fb: "Deflected to marketing collateral. She asked about her numbers; you answered about yours.", s: { d: -5, t: -8, o: -6 }, reply: "Case studies are nice. I'm living in the gap between eight and fifteen calls a week. Can we stay on my pipeline for a minute?" }
        ]
      },
      {
        context: "Mid-call. Her guard is lowering — she's testing whether you're structurally different.",
        choices: [
          { type: "Diagnostic Question", say: "You said reporting went quiet after month one. What would week-two visibility need to look like for you to actually trust the process this time?", fb: "Turned her past pain into a forward requirement — you're co-designing the engagement, not selling it.", s: { d: 14, t: 10, o: 10 }, reply: "Honestly? A shared dashboard I can open anytime — booked calls, show rate, response time. Not a monthly PDF. If I can see it moving in week two, I stop worrying." },
          { type: "Empathetic Reframe", say: "It makes total sense that trust is the real issue — you're not afraid of the price, you're afraid of another quiet month.", fb: "You named the hidden layer well, but stopped short of asking what would rebuild the trust concretely.", s: { d: 8, t: 13, o: 8 }, reply: "Yeah… it is the trust thing. Price isn't really my issue. But what does trust look like in practice with you guys? Show me the mechanics." },
          { type: "Premature Pitch", say: "Our dashboard shows everything in real time — want me to pull it up? It's really slick.", fb: "Demo impulse. You sensed the trust issue but jumped to features instead of requirements.", s: { d: 2, t: 0, o: -2 }, reply: "Slick demos are what the last agency showed me in the sales call too. What I want is the commitment structure — what happens if week two looks wrong?" },
          { type: "Defensive Pushback", say: "We publish weekly reports for every client — if you'd read the case studies you'd know that.", fb: "Snapped at a reasonable request. The 'burned by silence' wound just got salt in it.", s: { d: -6, t: -14, o: -8 }, reply: "I did read them — that's why I took this call. I'm asking a simple question about visibility. If this is how questions go, I can already see month two." }
        ]
      },
      {
        context: "The objection surfaces: she's worried about committing to three months.",
        choices: [
          { type: "Diagnostic Question", say: "Before we talk terms — when you say 'three months feels long,' is the concern the cash outlay, the time your team has to invest, or the risk of repeating last year?", fb: "Classic isolation move. You separated the surface stall from the real blocker in one question.", s: { d: 12, t: 10, o: 16 }, reply: "…The risk, mostly. Cash we can handle. I just don't want to explain another failed vendor to my team. If month two looks like last year's month two, I'm out — is that written down anywhere?" },
          { type: "Empathetic Reframe", say: "Three months is a real commitment — especially right after being burned. Nobody should feel rushed into that.", fb: "Validation landed, but you didn't isolate. The risk fear and the cash fear are still tangled together.", s: { d: 5, t: 12, o: 6 }, reply: "Right. So how do I de-risk it? Because honestly, if this goes sideways again my team loses faith in me, not just a vendor." },
          { type: "Premature Pitch", say: "Actually, most clients sign the annual plan — it's better value and we include an extra month.", fb: "Upsold into an objection. She raised risk; you raised more commitment.", s: { d: -8, t: -6, o: -8 }, reply: "Annual? I just told you I was burned on a three-month deal. Let's not skip to annual — I haven't heard how month two is governed yet." },
          { type: "Defensive Pushback", say: "Three months is barely a ramp — honestly if you need guarantees faster than that, this might not be for you.", fb: "False-disqualification pushback. Might filter tire-kickers; here it punishes a legitimate trust concern.", s: { d: -3, t: -10, o: -4 }, reply: "Maybe it isn't. I've been sold 'trust the ramp' before. If your process can't show me control points, I'd rather keep my $4.5k a month." }
        ]
      },
      {
        context: "Final turn — she's leaning in. Close for a clear next step.",
        choices: [
          { type: "Diagnostic Question", say: "You've named what broke before, the $30k monthly gap, and the week-two visibility you need. I can build the engagement around that — shared dashboard, 90-day scope, review at day 60. If we start the 15th, can you get the team brief done by the 12th?", fb: "Recapped her exact pain, tied the structure to it, and asked for a dated commitment. Textbook close.", s: { d: 14, t: 12, o: 12 }, reply: "Day-60 review in writing — that's the control point I wanted. Yes, send it. Start the 15th. And I want that dashboard live in week one, in the contract notes." },
          { type: "Empathetic Reframe", say: "So if the structure genuinely addresses the silence from last time, you'd be open to moving forward — is that fair?", fb: "Good confirmation ask, but you proposed no concrete structure or date. The yes floats.", s: { d: 7, t: 11, o: 9 }, reply: "In theory yes — but you haven't told me what the structure actually is. Give me the control points and a start date and I'll give you a real answer." },
          { type: "Premature Pitch", say: "Great — I'll send over the contract for the three-month retainer tonight and we can kick off Monday.", fb: "Skipped confirming fit and skipped her control points. She'll ghost the contract.", s: { d: -4, t: -2, o: -6 }, reply: "Whoa — you skipped a few steps. I haven't agreed to anything, and we never covered what happens if week two looks wrong. Send details; I'll review." },
          { type: "Defensive Pushback", say: "Look, every client says they want to start — do you want this fixed or not?", fb: "Pressure close. She's a trust-first buyer — manufactured urgency triggers the exact freeze you're fighting.", s: { d: -8, t: -14, o: -8 }, reply: "I want it fixed — by someone who doesn't corner me on the first call. I'll email you. *note in her voice: follow up in two weeks, maybe.*" }
        ]
      }
    ],
    s2: [
      {
        context: "Opening — he's opened with cash-flow timing and skepticism.",
        choices: [
          { type: "Diagnostic Question", say: "Fair challenge. Before I answer it — you said this quarter is the wrong window for a $12k hit. What does 'wrong window' look like in your numbers — is it cash on hand, or confidence in the return?", fb: "Split his stall into cash vs. proof immediately. Everything downstream now has a target.", s: { d: 14, t: 10, o: 8 }, reply: "Both, honestly. We have the cash, but it's spoken for — payroll is heavy until the Series A close in six weeks. And 'another course I won't finish' is my way of saying: prove the mechanism, not the motivation." },
          { type: "Empathetic Reframe", say: "Totally understandable — timing a $12k decision around payroll is just being a responsible founder.", fb: "Warm validation, but you let 'I won't finish another course' slide. The implementation fear is unexplored.", s: { d: 6, t: 12, o: 4 }, reply: "Responsible, yeah. Look — the last program I bought had great modules. I watched maybe two of them. What I need is a mechanism, not another library." },
          { type: "Premature Pitch", say: "We actually have a payment plan — three payments of $4,400. That usually solves the timing piece.", fb: "Jumped to structure before understanding the objection. He explicitly flagged ROI skepticism too.", s: { d: -4, t: -3, o: -8 }, reply: "Payment plans don't solve finishing the program. I'm asking whether this produces enterprise logos or just more content. Which is it?" },
          { type: "Defensive Pushback", say: "If your cash flow can't absorb $12k, that's a signal the pipeline problem is more urgent than you think.", fb: "Weaponized his own numbers against him. Analytical buyers resent rhetorical judo on the first exchange.", s: { d: -5, t: -13, o: -7 }, reply: "We did $480k last year — the cash exists. I'm choosing when to deploy it. Don't diagnose my business from one sentence." }
        ]
      },
      {
        context: "He wants mechanism, not motivation. Explore what failed before.",
        choices: [
          { type: "Diagnostic Question", say: "So the last training gathered dust — what specifically broke? Was it the format, the time demand, or the material never matching your actual sales motion?", fb: "Diagnosed the failure mode of past attempts — this is what separates a real objection from a reflex.", s: { d: 15, t: 9, o: 8 }, reply: "Format. Two-hour weekly live calls I could never attend, and nothing I could implement in a single afternoon. My AEs won't sit through theory — they need playbooks they can use on Tuesday morning." },
          { type: "Empathetic Reframe", say: "Buying training and not finishing it isn't a discipline problem — it's a design problem. The program should fit the calendar you actually have.", fb: "Strong reframe that removes his self-blame, but you didn't ask what the right design would be.", s: { d: 8, t: 13, o: 5 }, reply: "Design problem — sure. So what's the design here? If it's another weekly live call, we're done before we start." },
          { type: "Premature Pitch", say: "Ours is different — it's async-first with templates. Most people finish in six weeks.", fb: "Claimed differentiation without letting him define his criteria first. He'll now test the claim skeptically.", s: { d: 2, t: 0, o: -3 }, reply: "'Async-first' is a label, not a mechanism. How does an AE actually use this between calls? Walk me through one Tuesday." },
          { type: "Defensive Pushback", say: "Clients who don't finish usually didn't commit — our completion rate is 80%.", fb: "Deflected to your stats. He was describing his constraint; you cited your marketing.", s: { d: -6, t: -10, o: -6 }, reply: "Eighty percent of who? I don't care about your dashboard — I care that my four hours a week produce a working QBR process. Stay with my question." }
        ]
      },
      {
        context: "Quantify what the enterprise-logo gap is costing him.",
        choices: [
          { type: "Diagnostic Question", say: "Let's put a number on the gap. You want three enterprise logos in 90 days — what's a signed enterprise deal worth to you, and what's your current rate from first meeting to signature?", fb: "Anchored the conversation in his own model. Now $12k can be judged against a figure, not a feeling.", s: { d: 15, t: 9, o: 6 }, reply: "Average deal is $38k ACV. Right now we win about one in six first meetings — enterprise cycles are killing us at the proposal stage. Three logos means roughly 18 qualified meetings in 90 days; we're tracking at about nine." },
          { type: "Empathetic Reframe", say: "So it's not really about the money being unavailable — it's about needing certainty that this moves the win rate before your raise closes.", fb: "You re-captured the emotional frame well, but skipped the math. He respects numbers more than empathy alone.", s: { d: 7, t: 12, o: 4 }, reply: "Certainty, yes — but quantify it with me. If the win rate moves from one-in-six to one-in-four, what's that worth per quarter? I'd rather see the model than hear the promise." },
          { type: "Premature Pitch", say: "Our clients typically see a 40% lift in proposal-stage conversion within 90 days.", fb: "Dropped a statistic before establishing his baseline. Unanchored claims read as brochure copy to this buyer.", s: { d: -3, t: -2, o: -5 }, reply: "Forty percent off what baseline? Mine is one-in-six. If you can't show me the math against my numbers, the stat is noise." },
          { type: "Defensive Pushback", say: "If one deal per quarter is the issue, maybe the offer positioning matters more than your training budget.", fb: "Insulted his product implicitly to protect your price. He'll now defend his company instead of evaluating yours.", s: { d: -7, t: -12, o: -6 }, reply: "Our positioning closed $480k last year — the top of the funnel is fine. Proposal-stage is the gap. Don't redirect this onto my product." }
        ]
      },
      {
        context: "The real objection: deploy $12k before the Series A lands in six weeks.",
        choices: [
          { type: "Diagnostic Question", say: "So let's isolate it: if the raise closed tomorrow and cash weren't a question, is there anything else — fit, timing, or us — that would still give you pause?", fb: "Textbook isolation. If he says 'no,' the only blocker left is structure; if 'yes,' you just found the real one.", s: { d: 12, t: 10, o: 16 }, reply: "…No, I think that's it. Cash sequencing, plus wanting to see the implementation plan before I sign. If the money and the Tuesday-afternoon question are both answered, I'm ready to move." },
          { type: "Empathetic Reframe", say: "Waiting six weeks for the raise is rational — you're protecting payroll, not doubting the work.", fb: "Validated the timing constraint but didn't test whether it's the only one. Could be a second blocker hiding.", s: { d: 6, t: 13, o: 8 }, reply: "Protecting payroll, yes — and honestly, the implementation question too. Which one do you want first?" },
          { type: "Premature Pitch", say: "We can hold your start date for six weeks with a $2,000 deposit — that locks the price.", fb: "Offered structure before isolating. He may have accepted the concept anyway, but you're guessing at the blocker.", s: { d: 1, t: -1, o: -4 }, reply: "Maybe — but you're solving for the wrong thing if I also need to see how this works on a Tuesday. What's actually in the implementation plan?" },
          { type: "Defensive Pushback", say: "Six weeks is a long time to leave $38k-a-deal problems unsolved — the gap costs you more than the fee.", fb: "True point, delivered as a gotcha. He already knows the math — pressure reads as impatience.", s: { d: -4, t: -11, o: -6 }, reply: "I know what the gap costs — I calculated it before the call. What I don't know is your onboarding week by week. Can we stay there?" }
        ]
      },
      {
        context: "Final turn — cash sequencing and implementation are on the table.",
        choices: [
          { type: "Diagnostic Question", say: "Here's what I'd propose: start the 1st after your raise closes, first installment $4,400 on the 5th, and week one is a live teardown of your last three lost proposals — you'll have usable playbooks by day seven. If that plan works, shall we lock the 1st?", fb: "Sequenced the money to his calendar, sold the first-week outcome in his terms, and asked for the decision. Elite finish.", s: { d: 14, t: 12, o: 12 }, reply: "Day-seven playbooks from our own lost deals — that's the Tuesday-afternoon answer. Lock the 1st, with the first payment on the 5th. Send the SOW tonight." },
          { type: "Empathetic Reframe", say: "So if we align the payments to post-raise and show you the weekly implementation plan, you'd be comfortable moving forward?", fb: "Right ingredients, but no concrete dates or numbers. He'll ask for exactly that next — you gave up control.", s: { d: 7, t: 11, o: 9 }, reply: "Comfortable enough to look at a concrete plan — yes. Give me dates and a payment schedule and I'll commit on this call." },
          { type: "Premature Pitch", say: "Perfect — I'll send the invoice for the full $12,000 tonight and we'll start Monday.", fb: "Ignored both blockers he named: post-raise sequencing and implementation proof. Invoice arrives, deal stalls.", s: { d: -6, t: -3, o: -7 }, reply: "Monday is before the raise closes — did you hear the sequencing? Hold the invoice. I'll review whenever the plan matches what we discussed." },
          { type: "Defensive Pushback", say: "Honestly, if six weeks of waiting is the plan, I'd rather you just tell me you're not serious.", fb: "Manufactured urgency against a founder who's deliberately sequencing risk. This ends calls early.", s: { d: -8, t: -14, o: -8 }, reply: "I'm serious about the outcome — not about being cornered. I'll email you after the raise. Don't hold your breath before then." }
        ]
      }
    ],
    s3: [
      {
        context: "Opening — the partner card is on the table immediately.",
        choices: [
          { type: "Diagnostic Question", say: "Of course — big decisions deserve a partner conversation. So I can make that conversation easy: when you say your husband has questions, what do you think his main concern will be — the money, the time, or whether the program actually works?", fb: "Validated instantly, then isolated which stakeholder fear you're actually dealing with.", s: { d: 14, t: 11, o: 10 }, reply: "Money, probably — he handles the books. But honestly? He'll ask whether I'll actually do the modules this time. Last course I got excited about, we never opened. *laughs nervously* He teases me about it." },
          { type: "Empathetic Reframe", say: "That's a smart way to make decisions together — my clients who involve their partners usually stick with the plan better.", fb: "Friendly and affirming, but you didn't ask what the partner would need. The real stakeholder stays invisible.", s: { d: 5, t: 12, o: 4 }, reply: "Maybe! He's supportive in theory. The tricky part is he wasn't on this call, so everything you're telling me, I'm translating later — and I always soften things by accident." },
          { type: "Premature Pitch", say: "We actually have a partner-inclusion call built into the program — want me to send him the details?", fb: "Useful feature, but premature — you don't yet know what he needs to hear, or if he's the real blocker.", s: { d: 1, t: 2, o: -3 }, reply: "Details, sure — but he responds to numbers better than brochures. And I still have my own questions about the weekly time commitment, to be honest." },
          { type: "Defensive Pushback", say: "In my experience, when someone says 'my partner needs to decide,' it usually means they're not sold themselves.", fb: "Called her honesty into question on turn one. For an agreeable stall-holder, this creates shame, not clarity.", s: { d: -4, t: -14, o: -9 }, reply: "That's… not fair. I genuinely run big purchases by my husband — we own the brand together. I was being transparent with you. This feels aggressive." }
        ]
      },
      {
        context: "She admitted she also doubts her own follow-through. Explore that.",
        choices: [
          { type: "Diagnostic Question", say: "Let's stay with that — the last course never opened. What was it about that experience that made it easy to drop, and what would need to be different this time for it to actually get used?", fb: "Turned her self-doubt into design requirements. You're now diagnosing, not persuading.", s: { d: 15, t: 10, o: 8 }, reply: "It was all recorded modules with no deadlines — life got busy and it just sat there. If someone actually checked in weekly, and it was tied to live launches we already run, it would get used. I don't need more content; I need structure." },
          { type: "Empathetic Reframe", say: "Dropping a course isn't a character flaw — most of them are designed for people with nothing else going on.", fb: "Nice normalization. She started to tell you what 'different' looks like — you didn't pull that thread.", s: { d: 7, t: 13, o: 5 }, reply: "Right? But my husband will still tease me. What I need is something that can't quietly slide — like deadlines that matter because a launch is coming." },
          { type: "Premature Pitch", say: "Our program has accountability pods and weekly live Q&A — people don't drop it.", fb: "Features before requirements. You don't yet know if pods are what she needs — or if they're what killed the last course.", s: { d: 2, t: 0, o: -4 }, reply: "Pods sound like the weekly calls that killed the last one for me. My calendar is launches and kids — what happens when I miss a live session?" },
          { type: "Defensive Pushback", say: "The program only works if you do the work — we can't fix follow-through for you.", fb: "True statement, delivered as a warning. She's already afraid of repeating the pattern; you just confirmed the fear.", s: { d: -5, t: -11, o: -7 }, reply: "I know that's true — it's literally why I'm nervous. I was hoping you'd show me how the structure works, not remind me it's on me." }
        ]
      },
      {
        context: "Quantify what a stuck close rate is costing her brand.",
        choices: [
          { type: "Diagnostic Question", say: "Let's put numbers on it. You're at 11% checkout conversion — what's monthly traffic, average order value, and what would 18% mean for the business?", fb: "Co-built the gap with her figures. The investment now has a denominator.", s: { d: 15, t: 9, o: 6 }, reply: "About 40k sessions a month, $85 AOV. At 11% that's roughly $374k/mo; at 18% we'd clear about $612k. So the gap is… honestly enormous. Even a quarter of it changes the year." },
          { type: "Empathetic Reframe", say: "Beyond the money — how does sitting at 11% affect how you feel running launches? That stress has a cost too.", fb: "Good emotional layer, but you left the dollar figure on the table. She was about to compute it with you.", s: { d: 6, t: 12, o: 4 }, reply: "Stressful — I dread launch weeks now. But let's do the math anyway, because my husband will want the number if I'm asking for the budget." },
          { type: "Premature Pitch", say: "At $3,500 this program pays for itself if it lifts conversion by even one point.", fb: "You asserted her math for her. Close, but unearned — and 'one point' undersells the 18% goal she stated.", s: { d: -2, t: -1, o: -4 }, reply: "One point would be nice — but I told you the goal is 18%. Can we model the real gap instead of the safe one?" },
          { type: "Defensive Pushback", say: "Most of my clients see results in the first 30 days — the $3,500 really isn't the issue.", fb: "Dismissed her budget concern as trivial. For a couple who 'runs the books together,' that lands poorly.", s: { d: -5, t: -10, o: -6 }, reply: "$3,500 isn't nothing for us — it's a quarter of our ads budget. I'd like to treat it as a real decision, please." }
        ]
      },
      {
        context: "The stall: she wants to wait for her husband to 'think about it.'",
        choices: [
          { type: "Diagnostic Question", say: "Absolutely bring him in — let's make it easy. What will he want to see: the ROI math, the weekly time demand, or the plan for if you miss a week? And could we do a 15-minute call with both of you Thursday so nothing gets lost in translation?", fb: "Validated, isolated his likely concern, and converted the stall into a booked three-way call. Maximum isolation credit.", s: { d: 13, t: 11, o: 17 }, reply: "The math, definitely — and maybe the time commitment. Thursday could work after the kids' practice… say 6:30? If you send the numbers beforehand he'll actually read them." },
          { type: "Empathetic Reframe", say: "It's wise to include him — I'd never want you making a big call without your partner's full picture.", fb: "Warm, but no isolation and no date. 'Include him' without logistics is how deals become 'let me talk to my wife' forever.", s: { d: 5, t: 12, o: 7 }, reply: "Thanks — I'll talk to him tonight and get back to you. No promises on timing though; his schedule's a mess this month." },
          { type: "Premature Pitch", say: "Tell you what — I'll hold the cohort spot for 48 hours so you two can decide without pressure.", fb: "Artificial deadline on a trust-based buyer. She'll feel managed, and the 'hold' exposes that spots are scarce — or fake.", s: { d: -4, t: -4, o: -6 }, reply: "A 48-hour hold? That feels like pressure dressed as a favor. I'd rather do this properly with him than be rushed." },
          { type: "Defensive Pushback", say: "If you need his approval for a $3,500 decision, maybe we should involve him from the start next time.", fb: "Mildly scolding. She was transparent about how her household works — you've now made her feel naive.", s: { d: -6, t: -13, o: -8 }, reply: "We're a team — that's how we've built the brand. I was being open with you. This is exactly why I don't rush these calls." }
        ]
      },
      {
        context: "Final turn — a partner call is possible. Lock the specifics.",
        choices: [
          { type: "Diagnostic Question", say: "Perfect — Thursday 6:30, 15 minutes, I'll send a one-page summary tonight: your 11%-to-18% math, the weekly time demand, and what happens if a week gets missed. If he's comfortable after that call, we start the cohort Monday — does that work for both of you?", fb: "Named the artifact, the time, the agenda, and the commitment condition. A partner stall became a scheduled close.", s: { d: 14, t: 12, o: 13 }, reply: "Yes — send the one-pager tonight and I'll confirm Thursday by text. If he's good, Monday start is fine by me. I feel better with him hearing it directly anyway." },
          { type: "Empathetic Reframe", say: "So once he sees the numbers and the time plan, you two would feel good about starting soon — Thursday works for that?", fb: "Good confirmation instinct, but you didn't define the artifact or the exact commitment. 'Soon' stays fuzzy.", s: { d: 7, t: 11, o: 9 }, reply: "Probably Thursday, yeah — though I'll need something concrete to show him. What exactly should I bring to that conversation?" },
          { type: "Premature Pitch", say: "Great, I'll send the contract tonight — you two can sign whenever you're ready.", fb: "Contract to an absent decision-maker. She'll go quiet because the next move is undefined for him.", s: { d: -5, t: -2, o: -7 }, reply: "A contract I have to explain on my own? That's the translation problem again. Let's do the call with him first — I'll forward the email for now." },
          { type: "Defensive Pushback", say: "Cohorts fill fast — if Thursday slips, I can't guarantee the next opening.", fb: "Scarcity pressure on a buyer who just asked for her partner's input. It confirms her 'salesy' fear.", s: { d: -7, t: -13, o: -8 }, reply: "Then maybe the next cohort is the right one. I don't make family decisions against a countdown clock. I'll email you after Thursday." }
        ]
      }
    ],
    s4: [
      {
        context: "Opening — blunt time-skeptic with two failed trainings behind him.",
        choices: [
          { type: "Diagnostic Question", say: "Straight answer coming — but first, the 10% you used: which part actually got used, and what killed the other 90%?", fb: "Respected the bluntness and went straight to diagnosing the failure. This buyer rewards efficiency.", s: { d: 14, t: 11, o: 7 }, reply: "The frameworks got used — I still run their deal-review checklist. What died: the weekly two-hour calls and the homework nobody at my level has time to grade myself for. I need installed process, not curriculum." },
          { type: "Empathetic Reframe", say: "That frustration makes sense — most training is built for people with time you don't have.", fb: "Empathy landed, but you left his 'why would this stick' question unanswered and unexplored.", s: { d: 6, t: 12, o: 4 }, reply: "Appreciated — but I didn't book this call for sympathy. Four hours a week, total. Convince me your format survives contact with my calendar." },
          { type: "Premature Pitch", say: "Our program is only two hours a month live — the rest is async templates.", fb: "Answered with a feature before defining what 'sticking' means to him. He'll now audit every claim.", s: { d: 1, t: 1, o: -3 }, reply: "Two hours live — for how many weeks, with what async load? Give me the actual weekly minutes, not the marketing version." },
          { type: "Defensive Pushback", say: "If you couldn't finish two trainings, the issue might be follow-through, not format.", fb: "Attacked the buyer. High-earning, time-poor executives do not accept 'try harder' as a product defense.", s: { d: -6, t: -13, o: -8 }, reply: "I run a 40-person org and hit plan six quarters straight — my follow-through is fine. Your format is on trial here, not me." }
        ]
      },
      {
        context: "He wants installed process. Map the current QBR reality.",
        choices: [
          { type: "Diagnostic Question", say: "Installed process — got it. Walk me through your current QBR: who runs it, what gets reviewed, and where it breaks down today?", fb: "Diagnosed before prescribing. His answer will tell you exactly which pillar to present.", s: { d: 15, t: 9, o: 6 }, reply: "My VPs run them inconsistently. Reps bring screenshots, we argue about pipeline hygiene, nobody forecasts with data. Ramp time for new AEs is five months because tribal knowledge never becomes playbook. That's the actual pain — I don't need theory, I need a machine." },
          { type: "Empathetic Reframe", say: "So the real cost is ramp time — five months of payroll before a new AE produces. That's a structural tax on every hire.", fb: "Sharp emotional-accurate summary, but you didn't ask how the current process fails week to week.", s: { d: 8, t: 12, o: 5 }, reply: "Structural tax — yes. Every hire is a five-month bet. But tell me concretely: what does your program change in my first QBR cycle?" },
          { type: "Premature Pitch", say: "We install a full QBR template, forecast rubric, and 30-day ramp plan — all standard in week two.", fb: "Drove to features before hearing his current-state breakdown. Standard ≠ tailored for a $25k buyer.", s: { d: 0, t: 0, o: -4 }, reply: "Standard templates are what my VPs already argue about. What's tailored to a 40-person team with a five-month ramp problem?" },
          { type: "Defensive Pushback", say: "Five months is longer than our clients average — maybe your onboarding is the issue.", fb: "Blamed his org on turn two. This is the fastest way to lose a process-driven executive.", s: { d: -7, t: -12, o: -7 }, reply: "Our onboarding produces reps who hit quota — eventually. I'm here to shorten that curve. Don't audit my team before you've shown me your machine." }
        ]
      },
      {
        context: "Quantify the ramp cost — his language is money and time.",
        choices: [
          { type: "Diagnostic Question", say: "Let's cost the five-month ramp. What's an AE's fully-loaded cost per month, how many have you hired in the last year, and what's a ramped AE's average quarterly production?", fb: "Co-built a CFO-grade number with him. This is the anchor the $25k will be judged against.", s: { d: 15, t: 9, o: 7 }, reply: "Fully loaded, about $11k a month. We hired six last year — so roughly $330k of salary sitting in partial production. A ramped AE does about $85k a quarter. Cut ramp to three months and I recover six figures this year alone." },
          { type: "Empathetic Reframe", say: "Beyond the dollars — how much of your week goes babysitting pipeline reviews that should run themselves?", fb: "Good personal-cost angle, but he was mid-math and you interrupted the most important number of the call.", s: { d: 6, t: 12, o: 3 }, reply: "Enough that I hired a RevOps analyst to stop the bleeding. But let's finish the ramp math — six hires at eleven grand a month is the number my CFO will ask about." },
          { type: "Premature Pitch", say: "Our program typically cuts ramp time by 40% — on your numbers that's huge ROI right there.", fb: "Unsourced percentage dropped on top of his math. He'll ask 'proof?' and you'll have spent trust early.", s: { d: -2, t: -1, o: -5 }, reply: "Forty percent from what baseline, measured how? I run a forecast process for a living — bring me the method or don't bring the stat." },
          { type: "Defensive Pushback", say: "Honestly, $25k is trivial compared to what you just described — I'm not sure why we're debating it.", fb: "Told the buyer his objection is trivial while he was building the case himself. Arrogance, even when right, loses executives.", s: { d: -5, t: -11, o: -6 }, reply: "I wasn't debating it — I was quantifying it so the decision is clean. If you're going to wave away the number, this call gets shorter." }
        ]
      },
      {
        context: "The real objection: 'this becomes another calendar tax.'",
        choices: [
          { type: "Diagnostic Question", say: "That's the fear worth solving: another calendar tax. Isolate it for me — if the weekly time were genuinely under two hours and the output was a working QBR machine by day 30, would anything else give you pause?", fb: "Named his exact phrase, isolated the objection, and tested for hidden blockers. Textbook.", s: { d: 13, t: 11, o: 16 }, reply: "No — that's the whole objection. Two hours max a week, machine by day 30. If you can show me where those two hours go, I'm in principle. The rest is scope and terms." },
          { type: "Empathetic Reframe", say: "You're not afraid of the price — you're afraid of buying another shelf item. Fair enough.", fb: "You read the emotion correctly but didn't isolate whether time is the only blocker. 'In principle' never got tested.", s: { d: 7, t: 13, o: 8 }, reply: "Shelf item — yes. Though even with perfect time design, I'd want to see how this lands with my VPs. That's part of it too." },
          { type: "Premature Pitch", say: "Week one is a working session — we map your existing QBR live. No homework, no reading.", fb: "Good content, premature placement — you haven't isolated, so you don't know if time is even the whole issue.", s: { d: 3, t: 2, o: -2 }, reply: "Live mapping, okay — and after week one? If weeks two through twelve turn into homework, we're back to the shelf." },
          { type: "Defensive Pushback", say: "Every $25k client commits the time — if two hours a week is too much, the priority isn't real.", fb: "Gatekeeping with price. Executives hear 'spend more or you don't care' and start evaluating your judgment.", s: { d: -7, t: -12, o: -8 }, reply: "The priority is real — I allocated budget before I allocated doubt. What I won't do is allocate evenings. Design around two hours or we're done." }
        ]
      },
      {
        context: "Final turn — prove the two-hour machine and ask for the decision.",
        choices: [
          { type: "Diagnostic Question", say: "Here's the two hours: 60 minutes live with your VPs weekly for the first two weeks, then 30 minutes — everything else is templates your analysts run without you. Output by day 30: a QBR pack your team executes with zero you in the room. If that design holds, start date the 8th — are we doing it?", fb: "Mapped his hours, named the day-30 artifact, and asked cleanly. Precision closes this buyer.", s: { d: 14, t: 12, o: 12 }, reply: "Zero me in the room by day 30 — that's the deliverable. Start date the 8th, scope of work with the hour commitments written in. Send it — I'll countersign tonight." },
          { type: "Empathetic Reframe", say: "So if the time design is truly two hours and the machine's running by day 30, you'd move forward — is that the deal?", fb: "Right confirmation, but no concrete start date or written scope. This buyer commits to specifics, not vibes.", s: { d: 7, t: 11, o: 9 }, reply: "In principle, yes — give me the hour breakdown and a start date in writing and I'll commit. Vagueness is how the last two trainings slipped." },
          { type: "Premature Pitch", say: "Excellent — I'll have procurement send the agreement for signature this week.", fb: "Skipped his conditions (hour commitments, day-30 output). He'll slow-roll the contract to re-litigate scope.", s: { d: -5, t: -2, o: -6 }, reply: "Hold the agreement — scope first. I said hour commitments in writing. Contracts without the design are how shelf items get purchased." },
          { type: "Defensive Pushback", say: "I've now explained the format three times — if the two hours still don't work, we're probably not a fit.", fb: "Fatigue close. He was one concrete hour-map away from signing; you challenged his instead.", s: { d: -8, t: -13, o: -8 }, reply: "The two hours work if they're real — you keep describing, not designing. I'll wait for the written scope. If it's another deck, don't send it." }
        ]
      }
    ],
    s5: [
      {
        context: "Opening — friendly, story-heavy, quietly exhausted by past courses.",
        choices: [
          { type: "Diagnostic Question", say: "Those certificates tell a story! So I'm curious — when the course ended, what happened to the team's scripts? Did anything survive into the actual front desk?", fb: "Matched her warmth, then immediately probed for what survived. This is diagnosis with rapport.", s: { d: 14, t: 11, o: 6 }, reply: "Honestly? One receptionist kept a cheat sheet for a month. Then the phone volume picked up, and it all fell apart. Nobody owned it after the 'course' ended. That's my worry — I've seen this movie." },
          { type: "Empathetic Reframe", say: "That's the classic course graveyard — great energy for a week, then back to the same front desk chaos.", fb: "Good shared-language moment, but you didn't ask what survived or what broke. Her story had a second chapter.", s: { d: 6, t: 13, o: 4 }, reply: "Course graveyard — perfect phrase! *laughs* Yeah. The chaos wins every time. The team means well; the system just doesn't hold when things get busy." },
          { type: "Premature Pitch", say: "Our program is different — it's built around live roleplay, not video modules.", fb: "Claimed differentiation before diagnosing her failure. She's heard 'different' from the last two courses too.", s: { d: 1, t: 1, o: -3 }, reply: "Everyone says different! The last one also promised roleplay — we did it twice. What makes yours survive month three at my busiest location?" },
          { type: "Defensive Pushback", say: "If your team never implemented the last course, that's on your leadership, not the curriculum.", fb: "Blamed her team on turn one. She was being vulnerable about a real failure — you just closed the door.", s: { d: -7, t: -13, o: -8 }, reply: "Ouch. I came here hoping you'd understood the problem. We implemented what we could — six locations, one front desk each. Forgive us for being human." }
        ]
      },
      {
        context: "She's laughing, but the real fear is wasting money again.",
        choices: [
          { type: "Diagnostic Question", say: "So the pattern is: energy at kickoff, chaos wins by month two. What was missing — accountability, fit with the front desk's real workflow, or content that matched actual medspa objections?", fb: "Named the pattern and isolated which failure mode you must design against.", s: { d: 15, t: 10, o: 9 }, reply: "Fit, mostly. The course was written for SaaS sales — our objections are about needle anxiety, pricing of packages, 'let me talk to my husband.' It never matched our actual conversations. Plus nobody checked if we used it." },
          { type: "Empathetic Reframe", say: "It's not that your team failed — the material never spoke the language of a front desk at 9am with six walk-ins waiting.", fb: "Strong validation that removes blame, but you didn't ask what 'the right language' would be.", s: { d: 8, t: 13, o: 5 }, reply: "Exactly — six walk-ins and a phone ringing! We need scripts for the moment the treatment coordinator is busy. What would that look like in your program?" },
          { type: "Premature Pitch", say: "Our scripts are medspa-specific — package objections, husband-objection handling, the works.", fb: "You guessed her need correctly but pitched before she finished diagnosing. She'll now scan for catches.", s: { d: 2, t: 0, o: -3 }, reply: "Medspa-specific is better — but the last one claimed dental-specific and we still lost it. How do you make sure it gets used after week two?" },
          { type: "Defensive Pushback", say: "Our completion rates are over 85% — clients who don't finish usually don't follow the schedule.", fb: "Deflected to your stats while she was describing her operational reality. Numbers-as-shield reads as deflection.", s: { d: -6, t: -11, o: -6 }, reply: "Eighty-five percent of who? I don't know your denominator — I know my six locations and my graveyard of certificates. Talk to me about my world." }
        ]
      },
      {
        context: "Quantify what weak front-desk conversion costs across her locations.",
        choices: [
          { type: "Diagnostic Question", say: "Let's map it across the six locations: how many inquiries per week does each front desk handle, what's the current booking-to-treatment-plan rate, and what's an average plan worth?", fb: "Turned her story into a per-location model — the $5,500 now has a denominator.", s: { d: 15, t: 9, o: 6 }, reply: "Each location gets about 60 inquiries a week — calls, forms, walk-ins. We convert maybe 30% to a booked consult, and 40% of those to a plan. Average plan is $900. Raise consult booking to 40% across six sites and it's roughly $55k more a month." },
          { type: "Empathetic Reframe", say: "Beyond the money — what does it do to your team when front desk keeps hearing 'I'll think about it' all day?", fb: "Good morale angle; you abandoned the math right as she was ready to build it with you.", s: { d: 6, t: 12, o: 4 }, reply: "It's discouraging — my best coordinator just shrugs and says 'they're not ready.' But let's do the math anyway, because I know my owner will ask for it." },
          { type: "Premature Pitch", say: "For $5,500, one extra plan per week per location pays it back — easy ROI.", fb: "Did the ROI math for her with rounded assumptions. She's a story-person — unrequested math feels like a script.", s: { d: -1, t: -1, o: -4 }, reply: "Maybe — but you don't know my numbers yet. Let me give you the real ones and we'll see if it's 'easy.'" },
          { type: "Defensive Pushback", say: "If 30% conversion is your benchmark, the training is clearly the missing piece — this should be an easy yes.", fb: "Pushed for the close using her numbers against her. She hasn't agreed to anything — she's still telling the story.", s: { d: -5, t: -10, o: -7 }, reply: "Easy? Two 'easy' courses are already in the trash. I'm not agreeing to anything until I see how this survives month three." }
        ]
      },
      {
        context: "The stall: 'I need to think about it — last time was a mistake.'",
        choices: [
          { type: "Diagnostic Question", say: "Of course — a considered yes beats a rushed one. So I can be useful while you think: is the open question the money, whether your team will actually use it, or whether it fits the front desk's real workflow?", fb: "Validated, then isolated which of her three real fears is live. Exactly the right move.", s: { d: 13, t: 11, o: 16 }, reply: "Whether they'll use it — that's the honest one. Money I can justify with that $55k number. But certificates don't train receptionists. What does week three look like when I'm not watching?" },
          { type: "Empathetic Reframe", say: "After two disappointments, 'think about it' is really 'prove it won't happen again' — I get that.", fb: "You named the subtext well — but without the isolation question, you don't know which proof she needs.", s: { d: 7, t: 13, o: 9 }, reply: "That's it exactly — prove it. Though honestly, I'm not sure what proof looks like. Maybe seeing how the week-three engagement works." },
          { type: "Premature Pitch", say: "I'll send three case studies from medspa groups tonight — that should help you decide.", fb: "Tangible help, but you guessed 'proof' without isolating. Could be workflow fit or usage — case studies may miss entirely.", s: { d: 2, t: 2, o: -2 }, reply: "Case studies are fine — everyone sends those. My question is about week three with my actual team. What happens when the novelty's gone?" },
          { type: "Defensive Pushback", say: "If you need to think about every $5,500 decision, growth is going to be slow.", fb: "Patronizing a buyer who's been burned twice. Her guard just snapped back up.", s: { d: -7, t: -13, o: -8 }, reply: "Growth is fine — we're at six locations. I'm being careful with money that took years to earn. Talk to me about week three or this call's done." }
        ]
      },
      {
        context: "Final turn — she named week-three usage as the fear. Close with structure.",
        choices: [
          { type: "Diagnostic Question", say: "Week three is exactly where we're different: not videos — a live drill every week with your coordinators using YOUR front-desk scripts, plus a usage dashboard you can check from any location. Start with location one as a pilot, expand when the numbers convince you. If pilot month one lifts consult booking 20%, you roll to all six — deal?", fb: "Answered her exact fear with mechanism, de-risked with a pilot, and asked for a specific commitment. Flawless close.", s: { d: 14, t: 12, o: 13 }, reply: "A pilot with real drills — yes. Location one first, expand when I see it. Send the pilot agreement tonight; my coordinator can start next Monday." },
          { type: "Empathetic Reframe", say: "So what would make you confident it survives week three — weekly drills? If we build that in, could you see yourself starting?", fb: "Right question, but you asked her to design the program and left the commitment open-ended.", s: { d: 7, t: 11, o: 9 }, reply: "Weekly drills would help, yes — but I want to see the actual schedule before I commit. And honestly, maybe start with one location." },
          { type: "Premature Pitch", say: "Great — I'll enroll all six locations and send one invoice.", fb: "Six locations and a pilot-less rollout after she named month-three fear. Expect buyer's remorse before signature.", s: { d: -6, t: -3, o: -7 }, reply: "All six at once? That's exactly the 'big enthusiastic purchase' pattern I'm trying to avoid. Pilot or nothing — send details." },
          { type: "Defensive Pushback", say: "We've addressed every concern you've raised — at some point you either trust the process or you don't.", fb: "Summarized your work as pressure. Her whole objection is trust — this confirms the fear.", s: { d: -8, t: -13, o: -8 }, reply: "Trust is earned in month three — that's my entire point. I'll email you Monday. This conversation ended the same way the last course did." }
        ]
      }
    ],
    s6: [
      {
        context: "Opening — formal, competitive bid, needs a defensible delta.",
        choices: [
          { type: "Diagnostic Question", say: "Appreciate the candor — before I justify any delta: what evaluation criteria is your committee actually scoring on? Price, timeline to ramp reduction, or risk of disrupting your current team?", fb: "Asked for his rubric instead of defending price. Process buyers commit to their own criteria.", s: { d: 15, t: 11, o: 9 }, reply: "Three axes: cost, ramp-time outcome, and implementation risk — we can't break Q4 selling while training runs. The fourteen-thousand proposal scores well on cost. I need you to win on outcome and risk, or split the difference honestly." },
          { type: "Empathetic Reframe", say: "Being caught between a cheaper bid and a budget committee is exactly the position I'd want my champion in — prepared, not cornered.", fb: "Aligned with his internal politics — good — but you skipped the rubric. You're now guessing at criteria.", s: { d: 6, t: 12, o: 5 }, reply: "Prepared is the word. My job is walking in with a defensible recommendation. Help me build it — what's your structured argument against the cheaper bid?" },
          { type: "Premature Pitch", say: "You get what you pay for — our program has a 92% satisfaction rate and a dedicated success manager.", fb: "Generic proof points before knowing the criteria. Satisfaction rates don't appear on his rubric.", s: { d: -2, t: 0, o: -4 }, reply: "Satisfaction isn't one of our three axes. Neither vendor's scorecards mention it. Tell me what happens to ramp time under your proposal." },
          { type: "Defensive Pushback", say: "If the committee is only scoring on price, we may as well skip the conversation.", fb: "Dismissed his process. He explicitly told you price is one of three axes — you just insulted the evaluation.", s: { d: -7, t: -12, o: -8 }, reply: "Price is one of three axes — I said that clearly. If you can't engage the full rubric, I'll note it in the comparison sheet and move on." }
        ]
      },
      {
        context: "He's given you the rubric: cost, outcome, risk. Map the current ramp reality.",
        choices: [
          { type: "Diagnostic Question", say: "Outcome first then: walk me through the five-month ramp — where do new AEs actually get stuck, and what does your current onboarding consist of?", fb: "Structured his rubric into the call. You're now building the committee document together.", s: { d: 15, t: 10, o: 7 }, reply: "Weeks one to four: shadowing with no playbook. Months two to three: they call on stale talk tracks. By month four they find their voice — month five they hit quota. Knowledge lives in two senior AEs who hate documenting. That's the gap." },
          { type: "Empathetic Reframe", say: "So the five months isn't ramp — it's undocumented tribal knowledge that every hire has to rediscover alone.", fb: "Excellent reframe of his pain in his language, but you didn't ask where exactly the process breaks week by week.", s: { d: 8, t: 13, o: 5 }, reply: "Tribal knowledge — precisely. And it's fragile: one of those senior AEs is interviewing elsewhere. I've told my CEO this is a single-point-of-failure problem." },
          { type: "Premature Pitch", say: "Our 30-day playbook solves exactly that — every talk track documented in week one.", fb: "Claimed the fix before mapping his process. He'll now compare claims against the $14k vendor's claims.", s: { d: 1, t: 0, o: -3 }, reply: "Both vendors claim week-one documentation. What I need is how you extract it from my two senior AEs without pulling them off quota." },
          { type: "Defensive Pushback", say: "Five months is a process failure on your side — training can only do so much.", fb: "Partially blamed the buyer in front of an internal politician. He'll defend his org instead of evaluating you.", s: { d: -6, t: -11, o: -7 }, reply: "I'm aware of our side — that's why we're buying. I'd prefer a partner who engages the actual constraint rather than opening with a critique." }
        ]
      },
      {
        context: "Quantify the delta his budget meeting will demand.",
        choices: [
          { type: "Diagnostic Question", say: "Let's build the committee math: what's a new AE's fully-loaded monthly cost, how many ramp this year, and what's each month of delayed quota worth to the plan?", fb: "Co-authored the justification document he actually needs. This is selling to a champion's internal audience.", s: { d: 15, t: 10, o: 7 }, reply: "Fully loaded $9.5k a month. Twelve hires this year. Every month of ramp we cut is roughly $40k of recovered production per cohort. Two months saved across the year — call it $180k against a $4k price delta. That's a slide I can present." },
          { type: "Empathetic Reframe", say: "So the $4,000 price gap is noise next to two months of recovered quota — your committee just needs to see that clearly.", fb: "You reached the conclusion for him — close, but the numbers aren't fully built and he hasn't owned them yet.", s: { d: 7, t: 12, o: 5 }, reply: "Potentially — but I need the working shown, not the conclusion asserted. My CFO will poke holes in anything without assumptions listed." },
          { type: "Premature Pitch", say: "We'll even price-match the delta if you sign this quarter — $14,000 gets you our program.", fb: "Discounted to the competitor's number before proving value. You've now told him your list price was padding.", s: { d: -8, t: -4, o: -9 }, reply: "If you can go to fourteen, why was it eighteen? And price-matching signals the scope is interchangeable — which undermines your 'differentiated outcome' pitch entirely." },
          { type: "Defensive Pushback", say: "The delta buys implementation rigor the cheaper proposal simply doesn't include.", fb: "Assertion without evidence. He asked for defensible numbers and you gave him a slogan.", s: { d: -3, t: -6, o: -5 }, reply: "'Rigor' appears in both proposals — it's in the boilerplate. Show me the difference in week-by-week deliverables or the delta isn't defensible." }
        ]
      },
      {
        context: "The stall: he needs to weigh the cheaper bid and his friend at the incumbent.",
        choices: [
          { type: "Diagnostic Question", say: "Understood — you're balancing a relationship bid and a budget delta. Isolate the decision for me: if outcome and risk were scored equal between us and the fourteen-thousand bid, would price alone decide it — or is there something in their scope we haven't matched?", fb: "Named the political undercurrent, isolated whether price is truly the last variable. Elite B2B move.", s: { d: 13, t: 11, o: 16 }, reply: "Price alone wouldn't decide it — if outcome and risk tie, I'd rather buy from the team that showed me the ramp math. Honestly? The incumbent proposal reuses last year's deck; yours at least modeled our numbers. What I need is one more thing: a written risk plan for protecting Q4." },
          { type: "Empathetic Reframe", say: "Choosing between a friend's bid and a stronger model is uncomfortable — you're carrying both the politics and the math.", fb: "Empathy for the politics is smart, but you didn't isolate what actually breaks the tie.", s: { d: 6, t: 13, o: 8 }, reply: "Politics, yes — though the math is what I'll defend publicly. Privately, if your team shows me Q4 won't break, I can make the call this week." },
          { type: "Premature Pitch", say: "I'll add a Q4 protection clause to the SOW tonight — does that settle it?", fb: "Useful offer, but you jumped to remedy before he told you price isn't the only axis. Lucky guess, unearned close.", s: { d: 3, t: 2, o: -2 }, reply: "A clause helps — if it's specific. But we haven't finished the risk discussion. I need more than a sentence in an SOW." },
          { type: "Defensive Pushback", say: "Friendship-bidding is how companies overspend on legacy vendors — I'd take the stronger proposal.", fb: "Criticized his colleague's relationship openly. Champions don't forward emails that insult their ecosystem.", s: { d: -6, t: -12, o: -7 }, reply: "My 'friend' has delivered for us three years running. I asked for a delta justification, not commentary on my vendor relationships." }
        ]
      },
      {
        context: "Final turn — outcome and risk are live. Deliver the committee-ready close.",
        choices: [
          { type: "Diagnostic Question", say: "Then here's what I'll send tonight: a two-page comparison — ramp model with your assumptions, week-by-week deliverables against the fourteen-k bid, and a Q4 protection plan with named check-ins at day 15 and 30. If those three pages answer your committee, can we schedule your decision meeting for Thursday and hold pricing through it?", fb: "Delivered his exact internal artifacts, priced the timeline, and asked for a scheduled commitment. B2B closes look like this.", s: { d: 14, t: 12, o: 13 }, reply: "Two pages — yes, not twenty. Send it tonight, I'll circulate Wednesday, decision meeting Thursday at 2pm. Hold pricing through then and I'll send the calendar invite when your email lands." },
          { type: "Empathetic Reframe", say: "So if the comparison pages answer the ramp and Q4 concerns, you'd be ready to take it to the committee this week — Thursday work?", fb: "Good confirmation and a date attempt, but the artifacts themselves are undefined — he'll ask what's in them.", s: { d: 7, t: 11, o: 9 }, reply: "This week, possibly — but I need the actual documents first. What exactly am I circulating? The committee needs assumptions, not adjectives." },
          { type: "Premature Pitch", say: "Wonderful — I'll have our legal send the master agreement so it's ready when the committee approves.", fb: "Contract before committee. Champions hate paperwork that presumes their internal process.", s: { d: -5, t: -2, o: -7 }, reply: "The committee hasn't met. Sending legal paperwork now makes it look like I've already committed — please don't. Documents first, process second." },
          { type: "Defensive Pushback", say: "We've modeled your numbers twice now — if the committee needs more, the process is the problem.", fb: "Attacked his governance. This deal now requires you to be politically safe to forward — you just became risky.", s: { d: -8, t: -13, o: -8 }, reply: "My process is not the problem — it's how $18k decisions get made around here. I'll review what you've sent so far. Consider this call concluded." }
        ]
      }
    ],
    s7: [
      {
        context: "Audition opener — she hands you 30 minutes with zero structure. Set the frame.",
        choices: [
          { type: "Diagnostic Question", say: "Happy to. Since we only have 30 minutes, here's how I'd like to use them: two minutes on what's happening with the admin load now, the rest walking through what getting you out from under it looks like — and if it fits, we'll talk next steps. Fair?", fb: "Agenda framed in one breath, permission asked, endpoint named. Auditioners score this in the first minute — you just passed the gate.", s: { d: 12, t: 14, o: 6 }, reply: "Fair. That's the first time an interviewer has managed me instead of the reverse. Go — the admin load: two clinics, forty-odd calls a day between them, and my front desk is doing intake, billing, and rescheduling simultaneously." },
          { type: "Empathetic Reframe", say: "That sounds really stressful — running two clinics while buried in admin. I've worked with a lot of owners in that exact spot.", fb: "Warm but passive. No agenda, no question — she handed you the wheel and you admired the problem instead of driving.", s: { d: 3, t: 8, o: 1 }, reply: "It is stressful, yes. So… what would you like to know? I've got 28 minutes left and no sense of what this call is." },
          { type: "Premature Pitch", say: "Great — GrowthEngine is a 90-day program that installs a client acquisition system. Week one we audit, week two we…", fb: "Pitched a curriculum before hearing one detail of her situation. She's scoring discovery depth — this is a zero on that row.", s: { d: -10, t: -6, o: -8 }, reply: "Stop — I said my admin load is burying me and you started describing week two of your program. Try again. What do you actually need from me first?" },
          { type: "Defensive Pushback", say: "Impress you? I was told this is a roleplay — the impressing works the other direction; you're deciding whether to hire me.", fb: "Technically true, tonally wrong. Auditions test composure — you flinched at the frame instead of working with it.", s: { d: -5, t: -12, o: -5 }, reply: "The roleplay IS the test — Dr. Patel is the customer now. If the frame throws you, the buyer certainly will. Take a breath and run the call." }
        ]
      },
      {
        context: "She gave surface detail ('front desk is drowning'). Go one level deeper — numbers and cause.",
        choices: [
          { type: "Diagnostic Question", say: "Let's put a number on 'drowning.' Of those forty daily calls, how many are intake you can bill against, and how many are reschedules and chasing? And where do the intake calls die — voicemail, or after-hours?", fb: "Split her vague pain into countable parts and started locating the leak. That's discovery depth — exactly the row being scored.", s: { d: 15, t: 9, o: 7 }, reply: "Maybe ten are real intake, the rest is churn — reschedules, billing questions, chasing no-shows. And intake dies in voicemail after hours more than anywhere. We've missed at least five new patients a week to that this quarter." },
          { type: "Empathetic Reframe", say: "So the front desk isn't failing — they're covering three jobs at once. The load is the problem, not the people.", fb: "Good reframe and it earns trust, but you didn't quantify anything. Depth is the score here, not rapport.", s: { d: 6, t: 12, o: 4 }, reply: "Exactly, they're good people — I don't want to fire anyone, I want the load to be possible. Where are you going with this?" },
          { type: "Premature Pitch", say: "That's our intake-automation module — it captures after-hours calls and books them straight into your calendar. That alone usually fixes this.", fb: "Diagnosis skipped, feature deployed. She hasn't told you what after-hours coverage is worth — you're selling blind.", s: { d: -7, t: -3, o: -7 }, reply: "I didn't ask for a module yet. How would you know that fixes it — what's my after-hours volume even worth? You're guessing." },
          { type: "Defensive Pushback", say: "Every clinic says this — honestly the front desk just needs better scripts. Have you trained them at all?", fb: "Blamed her staff with zero evidence. In an audition this reads as nerves leaking out as arrogance.", s: { d: -6, t: -10, o: -6 }, reply: "They're trained. The problem is forty calls a day through two humans, not bad scripts. Careful — that was almost the last agency's answer." }
        ]
      },
      {
        context: "Mid-discovery objection test: 'How is this different from the VA we fired?' — she's watching your structure.",
        choices: [
          { type: "Diagnostic Question", say: "Fair test. Before I answer — what actually failed with the VA: the coverage hours, the judgment on real calls, or managing someone remote? The fix has to target what broke, not the category.", fb: "You validated the test, then turned it into data. Isolating before reframing is the exact muscle this audition screens for.", s: { d: 13, t: 10, o: 12 }, reply: "Judgment, mostly — she could book a slot but froze when anything went off-script, and chasing her ate my evenings. So whatever you'd say, it better not be 'a smarter VA.'" },
          { type: "Empathetic Reframe", say: "I won't pretend a VA hire is crazy — it's the obvious first move, and it half-worked. What it can't do is carry judgment on edge cases.", fb: "Honest validation with a real boundary. Solid, but you asserted the gap without asking what broke first.", s: { d: 7, t: 10, o: 8 }, reply: "Half-worked is the right phrase. So what's your version of judgment, exactly? Give me something concrete, not a positioning line." },
          { type: "Premature Pitch", say: "Completely different — we're a full team with dashboards, escalation paths, QA reviews. A VA is one person; we're a system.", fb: "You answered a comparison she never scored on — she wanted to know if you'd diagnose or pitch. Brochure answer.", s: { d: -4, t: -2, o: -6 }, reply: "That's a features list. The VA had a system too, on paper. What I asked was: what's different where it counts — when something unusual happens at 7pm." },
          { type: "Defensive Pushback", say: "If a VA failure means you'll distrust every solution, no program will ever pass the bar.", fb: "Made her skepticism the enemy. In an audition this is the moment most candidates fail — you just did.", s: { d: -6, t: -13, o: -8 }, reply: "Distrust? One bad hire and I'm allowed a question. If that question ends the conversation for you, that tells me more than your answer would have." }
        ]
      },
      {
        context: "She asks: 'So what exactly would I buy?' — tailor to what she revealed, or lose the tailoring row.",
        choices: [
          { type: "Diagnostic Question", say: "Before I lay it out — if the after-hours leak were capped and your desk only handled real intake, what would that free you to do in the clinics? I want the plan to point at that, not at a feature list.", fb: "Made her state the payoff before you presented — the offer will now land on her words. Tailoring row: full marks.", s: { d: 12, t: 11, o: 13 }, reply: "Honestly? Two clinic days a week I'm not doing billing at midnight, and intake I stop losing — five patients a week back, call it $2,400 in visits. Okay, show me what I'd actually be buying." },
          { type: "Empathetic Reframe", say: "What you'd buy isn't software — it's your evenings back and an intake line that never sleeps. Here's how the pieces map to that…", fb: "Nice tying of value to her words, but you started presenting before confirming the target. Half the tailoring credit.", s: { d: 8, t: 12, o: 7 }, reply: "Evenings back sounds right. But spell out the actual deliverables — I've bought 'evenings back' before and received a login page." },
          { type: "Premature Pitch", say: "You get the full GrowthEngine system: 12 weeks, four modules, weekly group calls, a community, and lifetime access to the templates vault.", fb: "A menu, not a tailored offer. She handed you five-missing-patients-a-week and you gave her a templates vault.", s: { d: -8, t: -5, o: -9 }, reply: "That's the same brochure every program sends. Which of those modules touches my voicemail problem? Connect it or cut it." },
          { type: "Defensive Pushback", say: "I'll be honest, you need the full program to get results — picking pieces is how people fail at this.", fb: "Used fear of failure as glue. She's an auditioner scoring pressure tactics — this reads as a red flag, not a close.", s: { d: -5, t: -9, o: -10 }, reply: "Or it's how people buy sensibly. If your answer to 'what fits my actual problem' is 'all of it,' we're done here — and I mean that about the program too." }
        ]
      },
      {
        context: "Final turn — 'Sounds interesting. What happens next?' Auditions are won or lost on the ask.",
        choices: [
          { type: "Diagnostic Question", say: "Next is a decision, and it's yours, so let me make it easy: based on what you've told me — five patients a week leaking after hours, your evenings gone — the fit looks real from my side. The program is $2,000 over 90 days. If we mapped that against your numbers, is that a yes today, or do you want the one-page summary to sit with? Either answer is fine — but pick one.", fb: "Recapped her numbers, stated the price cleanly, asked for the decision directly and gave her a real choice. The ask row just got its marks.", s: { d: 11, t: 13, o: 14 }, reply: "Direct — thank you. In the roleplay, yes: your summary maps to my leak and the ask was clean. Off-roleplay: that's the best audition call I've run this month. Let's talk about the actual seat." },
          { type: "Empathetic Reframe", say: "Next, I'd send you the recap and the program outline — no pressure, whenever you're ready. Does that feel okay?", fb: "Polite, unhurried, and dead in an audition. 'Whenever you're ready' is the exact soft ask the scorecard penalizes.", s: { d: 5, t: 8, o: 2 }, reply: "It feels okay, but nothing happened. If I were a real prospect I'd be gone by Friday. You never asked me for anything." },
          { type: "Premature Pitch", say: "Next, if you enrol this week there's a founding-member discount and I can hold your onboarding slot until Friday.", fb: "Discount urgency on a fake prospect. You just showed the interviewer your pressure instinct fires under time — that's what they screen out.", s: { d: -6, t: -8, o: -11 }, reply: "There's no Friday deadline — I invented none. Pressure tactics in an audition are an instant no, and honestly in a live call they'd be an instant no too." },
          { type: "Defensive Pushback", say: "Next is you telling me yes or no — I've answered everything you've thrown at me and I don't chase people.", fb: "Frustration leaked as ultimatum. Thirty minutes of good process, undone by the last ten seconds — auditioners remember the ending.", s: { d: -7, t: -12, o: -9 }, reply: "And I don't hire people who snap at a direct question. This was going well — the ending is what I'll remember. Let's stop here." }
        ]
      }
    ],
    s8: [
      {
        context: "Refund request opener — emotional, decided, three weeks in. Validate before anything.",
        choices: [
          { type: "Diagnostic Question", say: "I hear you, and yes — your money, your call, I'll walk you through the options. Before I do: you made two sessions and stopped. What changed between signing up and now — the workload itself, or how the program fits into it?", fb: "Validated her control of the decision, refused to argue, and diagnosed before offering anything. The door to fixing this just opened.", s: { d: 12, t: 13, o: 9 }, reply: "Nothing changed with the program — my day job exploded. Two product launches landed on the same quarter, and the sessions are at 4pm when I'm least able to think. I just… can't give it what it needs right now. It's not the program." },
          { type: "Empathetic Reframe", say: "I'm sorry it's been so heavy. That sounds genuinely overwhelming — let's get that refund request started so it's one less thing on you.", fb: "Kind, but you accepted the refund as the solution before diagnosing anything. The real problem (timing) is still buried.", s: { d: 4, t: 10, o: 1 }, reply: "Thank you — that's kind. Although… I half-hoped you'd talk me through it first. The program is the only thing this quarter that's for me, not the job." },
          { type: "Premature Pitch", say: "Before anything else — remember the cohort includes the 1:1 intensives and the private community, that's nearly $9k of value you'd walk away from.", fb: "Value-stacking at a person in distress. She asked for help leaving; you pitched harder. Trust just left the room.", s: { d: -8, t: -7, o: -10 }, reply: "I know what it includes — I bought it. Please don't list features at me when I'm telling you I'm drowning. That makes leaving feel like the right call." },
          { type: "Defensive Pushback", say: "Our policy is no refunds after 14 days — you're past that window, so the terms don't allow it.", fb: "Policy-first is how refund calls become chargebacks. She has a real grievance and you handed her a fight instead of a fix.", s: { d: -6, t: -14, o: -8 }, reply: "Then I'll ask my card issuer to decide the terms. I didn't want it to go there, but 'no' with no conversation is how you get a dispute, not a decision." }
        ]
      },
      {
        context: "She revealed it: timing, not the program. Quantify what 'buried' actually means before proposing anything.",
        choices: [
          { type: "Diagnostic Question", say: "That's a load problem, not a program problem — let's size it. Of the sessions and homework, what's the actual weekly hour commitment hitting you, and is any of it movable — evenings, recorded sessions, or is 4pm truly fixed?", fb: "You turned 'I'm drowning' into a schedule audit. That's the diagnosis a refund fight never has.", s: { d: 14, t: 10, o: 10 }, reply: "Hours-wise it's maybe three a week with homework — it's the 4pm slot that's broken, my launches run to six. Evenings are actually free, and the sessions are recorded. I honestly forgot I could watch them after hours." },
          { type: "Empathetic Reframe", say: "So the launches stole the calendar, not your commitment — that's the most common way good clients lose a cohort, and it's fixable.", fb: "Right instinct and it lands, but you moved to 'fixable' without sizing anything — your fix will now be a guess.", s: { d: 7, t: 12, o: 6 }, reply: "Fixable is the word I needed to hear. Okay — fix it. What's the actual plan, not a pep talk?" },
          { type: "Premature Pitch", say: "Then you should stay — you're three weeks from compounding results and most people who pause never restart. Trust the process.", fb: "Pressure dressed as data. 'Most people' is a statistic you can't show her, and pause-fear is not her problem — 4pm is.", s: { d: -5, t: -6, o: -7 }, reply: "I've heard 'trust the process' from a gym trainer too — it didn't do my schedule any favours. What process, at what time, with what evidence?" },
          { type: "Defensive Pushback", say: "Two sessions isn't really giving the program a chance — you bought it to push through weeks like this.", fb: "Made her the failure. She's one line from hardening permanently — you just pushed her onto the refund side of the fence.", s: { d: -7, t: -11, o: -8 }, reply: "Don't. I've pushed through worse than this — the point is I'm asking for help before I burn out, and you're telling me I bought wrong. Process the refund." }
        ]
      },
      {
        context: "Reframe moment: she's said evenings are free and sessions are recorded. Offer the real path — not the refund.",
        choices: [
          { type: "Diagnostic Question", say: "Then here's a version that fits your actual calendar: move to the recorded track — evenings, headphones, one session a week — and I'll move your two 1:1 intensives to your timezone evenings personally. Want me to also flag you as paused-live so you can rejoin a live cohort next quarter at no cost?", fb: "Concrete, schedule-shaped, and it costs her nothing but a calendar change. This is what retention actually looks like.", s: { d: 13, t: 12, o: 14 }, reply: "That's… actually a plan. Yes — move the intensives, recorded track for the rest of this cohort. And put the rejoin option in writing so future-me doesn't argue with exhausted-me. Deal." },
          { type: "Empathetic Reframe", say: "You haven't failed the program — the schedule failed you. Let's rebuild the schedule around the launches instead of pretending the launches will move.", fb: "Beautifully framed and true — but it's still a vibe. Her next question will be 'so what do I actually do Tuesday?'", s: { d: 8, t: 13, o: 8 }, reply: "That's exactly it — the launches won't move. So give me the rebuilt schedule: what does my week look like now? Concretely." },
          { type: "Premature Pitch", say: "Great — and while we're at it, you should upgrade to the elite tier next cohort, it has the accountability component you're missing.", fb: "Retention achieved for one breath, then you pitched an upsell at a drowning client. Whatever goodwill you built is now spent.", s: { d: -7, t: -5, o: -9 }, reply: "I nearly left five minutes ago and you're selling me the next tier? No. Put me on the refund list — this is exactly the reflex I'm done paying for." },
          { type: "Defensive Pushback", say: "We already moved sessions once for the cohort — we can't keep bending the schedule for one person.", fb: "Made her problem an imposition. She asked for one concrete accommodation and you answered with policy again.", s: { d: -5, t: -10, o: -7 }, reply: "One person — that's me, the one paying. Fine, I hear the policy loud and clear. Refund it is, and I'll be describing this call in the dispute." }
        ]
      },
      {
        context: "She asks the retention question: 'What if it still doesn't work after we change all this?'",
        choices: [
          { type: "Diagnostic Question", say: "Then we measure it instead of guessing: by session six you'll have attended (or watched) five sessions and shipped the week-three homework. If you've done that and the admin load hasn't visibly dropped, we pause you with full credit toward the next cohort — that's a promise I'll put in the email today. Does that bar feel fair to you?", fb: "Replaced fear with a measurable bar and a written commitment. Honest expectations set — this is the refund-prevention lesson working.", s: { d: 12, t: 11, o: 12 }, reply: "That's fair — measurable and written. I can commit to that bar. If you send that email, we're good, and I'll see you at session four tonight. Recorded. In my pyjamas." },
          { type: "Empathetic Reframe", say: "Then you'll have my number and you message me before it becomes a refund again — you're not alone in this anymore.", fb: "Warm and human, but 'message me' isn't an agreement. Her worry is structural; support-vibes don't answer it.", s: { d: 6, t: 11, o: 5 }, reply: "I appreciate that, genuinely. But support isn't a structure — what happens if the evening plan doesn't hold? I need the answer to that before I can relax." },
          { type: "Premature Pitch", say: "It will work — the clients who commit always get results. Statistically, people who finish your profile setup see 40% better outcomes.", fb: "Unanchored stat as reassurance. She asked a real question about her own risk; you answered with marketing.", s: { d: -6, t: -4, o: -7 }, reply: "Forty percent better than what baseline? I'm asking what happens to MY six thousand if this doesn't hold, and you gave me a brochure sentence." },
          { type: "Defensive Pushback", say: "At some point the commitment has to come from you — no program works if the client won't do the work.", fb: "Pre-loaded the blame for a failure you just promised to prevent. She's been polite for four turns — this is where politeness ends.", s: { d: -6, t: -12, o: -9 }, reply: "Wow. So if it fails it's my commitment, and if it works it's your program? Process the refund. I'm done being talked down to." }
        ]
      },
      {
        context: "Final turn — she's staying. Lock the agreement so this never re-opens as a refund.",
        choices: [
          { type: "Diagnostic Question", say: "Then let's make it real: today I move your intensives to evenings, switch you to the recorded track, and email you the session-six checkpoint and the rejoin guarantee — all in writing within the hour. One thing from you: put session one (recorded) in your calendar now, tonight 8pm. Will you do that while we're on the call?", fb: "Every promise has an owner and a timestamp, and you asked for one reciprocal action live. Refund averted, relationship upgraded.", s: { d: 10, t: 12, o: 14 }, reply: "Done — 8pm is in my calendar and the Thursday alarm too. Send the email; I'll reply 'confirmed' from this address. Thank you for actually diagnosing me instead of quoting policy." },
          { type: "Empathetic Reframe", say: "I'm really glad we caught this now instead of at week ten — you've turned a hard quarter into a plan, and I'm in your corner for the rest of this.", fb: "Lovely send-off energy — but nothing is agreed in writing, nothing is scheduled. She'll remember the feeling and forget the plan.", s: { d: 6, t: 10, o: 4 }, reply: "Thank you, that means a lot. So what happens now, concretely? I mean dates, emails, calendar entries — or does this just… happen?" },
          { type: "Premature Pitch", say: "Perfect — since we've saved this, let's also look at the partner tier for your operations lead, it's 20% for existing clients this month.", fb: "Upsell at the exact moment trust was rebuilt. The refund almost came back on the spot.", s: { d: -8, t: -6, o: -10 }, reply: "Five minutes ago I wanted my money back and you're floating another purchase? Keep the call where it is. Please." },
          { type: "Defensive Pushback", say: "I'll send the changes when I get to them — you know how to reach support if anything else goes wrong.", fb: "Post-save neglect. Retention is sealed in the hour after the save, or it reopens — and next time there's no goodwill left.", s: { d: -5, t: -8, o: -8 }, reply: "'When I get to them' was how the last company lost me. Email today, or this call changes nothing — that's not a threat, it's my experience talking." }
        ]
      }
    ],
    s9: [
      {
        context: "Inbound DM — she asked a real question with real numbers. Message one: give value, ask nothing.",
        choices: [
          { type: "Empathetic Reframe", say: "1-in-12 is roughly 8% — a bit under the 15–20% consult-call range for warm leads, so your instinct is right that something's off, but it's fixable, not hopeless. The usual suspects: discovery running too short, or pitching before the cost of the problem is clear. Which does your call feel like — too short, or too pitchy?", fb: "Benchmarked her number, named the two most common causes, and asked one question. That's a message worth replying to — no pitch, no calendar link.", s: { d: 10, t: 8, o: 8 }, reply: "Definitely too pitchy — I panic around minute ten and start listing features. So 15–20% is normal for warm? I hadn't even benchmarked myself, I just knew it felt bad. What's the fix for the panic-pitch thing?" },
          { type: "Diagnostic Question", say: "What's your current close rate as a percentage, what are you selling, and how warm are these leads when they arrive?", fb: "Three questions in one message — she'll answer two badly. The arc is one question per message; this reads as an intake form.", s: { d: 6, t: 2, o: 3 }, reply: "Um — 8% close, I sell branding packages, leads come from my podcast. That's… a lot of questions at once. Which one matters most?" },
          { type: "Premature Pitch", say: "That's exactly what my Closing Confidence 1:1 fixes! 1:1 call coaching, $1,800, most clients double their close rate in 8 weeks. Want the link?", fb: "She asked a genuine question and got a sales page in message one. Cold-pitch energy on warm context — the thread dies here.", s: { d: -8, t: -5, o: -10 }, reply: "Oh. I asked because I thought you were generous with this stuff — the free training was good. But yeah, that's a pitch, and I'm not buying from a DM. Unfollowing felt dramatic so I'm just leaving this on read." },
          { type: "Defensive Pushback", say: "Normal is relative — 1-in-12 might be fine for your niche honestly. Hard to say without knowing your funnel.", fb: "Dismissed her instinct and answered with a shrug. She wanted a benchmark and a direction; you gave her 'it depends.'", s: { d: -2, t: -1, o: -4 }, reply: "That's kind of a non-answer? The free training said warm leads should convert way higher than mine. If it's 'hard to say,' what was the point of the video?" }
        ]
      },
      {
        context: "She self-diagnosed: panic-pitch at minute ten. Message two: one specific question that turns symptom into cause.",
        choices: [
          { type: "Diagnostic Question", say: "The panic-pitch usually has one root: by minute ten there's no agreed agenda, so silence feels dangerous and features feel safe. Test it — on your last consult, did you two ever explicitly agree what the call would decide before you started it?", fb: "One question, and it's a diagnostic she can actually answer — it will likely surface a 'no' that reframes her whole problem.", s: { d: 13, t: 9, o: 6 }, reply: "…No. Never, actually. I just launch into 'tell me about your business' and hope. So THAT's why minute ten feels like freefall — I've never set a finish line for the call. Is that the agenda thing people talk about?" },
          { type: "Empathetic Reframe", say: "Everyone panics there — it's the moment discovery feels quiet and your brain begs for a feature to say. You're not broken, you're unrehearsed.", fb: "Reassuring and true-ish, but it's comfort, not diagnosis — you still don't know WHY minute ten triggers her.", s: { d: 5, t: 10, o: 3 }, reply: "Unrehearsed is right, ha. Okay but — rehearse what exactly? The first ten minutes? The price part? Give me something to actually work on." },
          { type: "Premature Pitch", say: "That panic is why I built the program — week 3 is literally called 'Kill the Panic Pitch.' I can tell you're a perfect fit for it.", fb: "Used her vulnerability as a segue. One good message bought trust; this one just spent it.", s: { d: -6, t: -4, o: -9 }, reply: "I walked into that one, didn't I. Week 3 of the thing you sell. Right. Look — I wanted help, not a funnel. Are we doing the helpful-thread thing or the sales thing?" },
          { type: "Defensive Pushback", say: "The fix is just reps honestly — do more calls and it fades. Everyone looks for a technique but volume is the answer.", fb: "Vague tough-love that contradicts your own paid offer. If reps fixed everything, why does your program exist?", s: { d: -4, t: -3, o: -6 }, reply: "Hmm, that's confusing — isn't coaching more than reps? I'm getting mixed messages from you and it's making me trust the free stuff more than you." }
        ]
      },
      {
        context: "She's engaged and asking what to work on. Message three: one piece of real value, then the bridge.",
        choices: [
          { type: "Empathetic Reframe", say: "Here's the 30-second version I give my clients: open with 'here's what this call will decide' — it kills the minute-ten freefall because the call now has a finish line. Try it on your next three calls and watch what happens to the panic. If you want, I'll help you build the full version for your branding consults — that's what the 1:1 work is.", fb: "Delivered a genuinely usable technique for free, THEN named the paid bridge honestly. Warm context is now earned context.", s: { d: 10, t: 12, o: 11 }, reply: "Okay, that's legitimately useful — 'what this call will decide.' I'm trying that Thursday, genuinely. And I'm not going to pretend I didn't notice the program mention — what does that 1:1 actually involve? Asking as an adult, not a lead, ha." },
          { type: "Diagnostic Question", say: "Before I hand you a template — what does your opener actually sound like, word for word? Quote yourself as best you remember.", fb: "Right instinct (diagnose the actual opener) but it delays value another round-trip — she asked for something to work on, not more questions.", s: { d: 8, t: 4, o: 4 }, reply: "Something like 'So tell me about your business and goals!' …I'm hearing it in your tone already, it's weak isn't it. Fine, roast it and then tell me what better looks like." },
          { type: "Premature Pitch", say: "This is exactly what we do together in the 8 weeks — openers, agendas, the pitch itself. $1,800 and I'll even throw in a bonus audit. Shall I send payment options?", fb: "The value window was open and you shoved a checkout through it. She offered engagement, not a purchase order.", s: { d: -7, t: -5, o: -11 }, reply: "I said I was TRYING the free technique. You heard 'interested' and went straight to payment options — that's the exact funnel energy I was avoiding. One message of value and then the meter starts." },
          { type: "Defensive Pushback", say: "You'll find dozens of free threads about openers if you search — I don't give away the full system in DMs, sorry.", fb: "Snapped out of generosity into gatekeeping. She'll take the free threads — and the warm context you had is now cold.", s: { d: -3, t: -6, o: -7 }, reply: "That's fair, it's your livelihood — but 'dozens of free threads' is me gone. The free training was better than this conversation, honestly." }
        ]
      },
      {
        context: "She asked what the 1:1 involves — 'asking as an adult, not a lead.' Earn the call, don't pitch in the thread.",
        choices: [
          { type: "Empathetic Reframe", say: "Fair question, straight answer: it's 8 weeks, 1:1, we rebuild your consult call section by section — agenda, discovery, price — with recorded call reviews between sessions. It's $1,800. I don't do it justice in a thread; this is a 'see if we click' thing, not a features list. If that sounds worth 20 minutes, I have Thursday 2pm or Friday 11am your time — either work?", fb: "Two sentences of honest scope, the price stated once, and a two-option invite with the time zone named. Textbook message three.", s: { d: 9, t: 12, o: 13 }, reply: "That's the first sales message I've read in months that didn't insult me. Thursday 2pm works — send the invite. If you're this coherent in writing, the call should be interesting." },
          { type: "Diagnostic Question", say: "Depends what you need — what's your actual goal with this: more closes, better prices, or fewer painful calls? The 1:1 shapes itself around that.", fb: "Reasonable discovery, but you've had two rounds already — a third question without a concrete answer starts feeling like stalling in DMs.", s: { d: 7, t: 3, o: 4 }, reply: "All three, obviously? That's kind of why I asked what it involves. I feel like I'm interviewing you and you're interviewing me and nobody's said anything." },
          { type: "Premature Pitch", say: "It's the full transformation — 8 weeks, we rebuild everything, my clients typically 2–3x their close rate. Imagine booking twice the clients by March!", fb: "Imaginary multiplier on unverified numbers. She asked for scope; you gave her a fortune cookie.", s: { d: -6, t: -5, o: -8 }, reply: "Typically, imagine, 2–3x — none of that means anything to me. What does 'rebuild everything' actually contain, in hours and deliverables?" },
          { type: "Defensive Pushback", say: "If you need every detail in a DM before a call, that's usually a sign it's not a fit — serious buyers just book the call.", fb: "Gated basic information behind a booking. 'Serious buyers book' is the oldest pressure line in DM selling — she's out.", s: { d: -5, t: -9, o: -12 }, reply: "'Serious buyers' — right. I was serious when I asked. That line is exactly why I don't book calls from strangers. Good luck with the thread strategy." }
        ]
      },
      {
        context: "Final turn — 'Thursday 2pm works.' Convert to a real booking without losing the tone.",
        choices: [
          { type: "Empathetic Reframe", say: "Locked — Thursday 2pm, your timezone, invite coming now with a 3-line agenda so neither of us wastes it. If something changes, message me here rather than ghosting, and I'll do the same. See you Thursday, and try 'what this call will decide' before then — bring me the results.", fb: "Confirmed the time, named the agenda, set a mutual no-ghost norm, and gave her homework. The call is booked and the relationship is already working.", s: { d: 8, t: 13, o: 14 }, reply: "Invite received, agenda appreciated, homework accepted. And the no-ghosting thing — I like it, it's how I treat clients too. Thursday, 2pm. Bringing my worst call recording for honesty." },
          { type: "Diagnostic Question", say: "Before I send the invite — what's the best number or handle for a reminder, and do you prefer video or audio-only?", fb: "Logistics are fine but you skipped the agenda-setting — DM-booked calls with no stated agenda no-show at twice the rate.", s: { d: 6, t: 5, o: 5 }, reply: "Video, and I'll DM the number. Though — what are we actually doing Thursday? 'Call' with no shape is how I've bailed on things before, honestly." },
          { type: "Premature Pitch", say: "Perfect — and to make Thursday decision-ready, I'll send over the full pricing breakdown and three case studies tonight so you can pre-approve the $1,800.", fb: "Pre-closing by message. The whole point of the call was discovery-first — you just rebuilt the funnel you promised not to run.", s: { d: -7, t: -6, o: -9 }, reply: "Or we could do what you said — see if we click, Thursday, no brochure in advance. Sending pricing now makes this feel like a checkout, not a consult. Please don't." },
          { type: "Defensive Pushback", say: "I'll send the invite when I'm at my desk later — I'm not doing admin from my phone all day.", fb: "Casual about the commitment she just made. DM bookings die in the gap between 'yes' and the calendar entry — send it now, from the phone.", s: { d: -4, t: -7, o: -6 }, reply: "Okay…? It's literally a calendar click. I said yes to a time and now the yes is floating. If the invite isn't there by tomorrow I'm assuming this was vibes." }
        ]
      }
    ],
    s10: [
      {
        context: "Champion opener — supportive but vague ('I've got the numbers somewhere'). Make his problem measurable and prepare the ground for stakeholders.",
        choices: [
          { type: "Diagnostic Question", say: "Let's find those numbers, because they'll do the persuading for us upstairs: in a normal month, what does the sales-to-delivery handoff break — missed handoffs per week, rework hours, or delayed kickoffs? Pick the one that stings most and give me the rough figure.", fb: "Converted his general pain into one countable metric and quietly started building the CFO case before she even joins.", s: { d: 14, t: 10, o: 8 }, reply: "Delayed kickoffs — call it eight of twelve new accounts starting late, average two weeks. Delivery blames sales, sales blames the tracker, and I referee. Two weeks late on twelve launches a quarter is… a lot of churn risk, when you say it out loud." },
          { type: "Empathetic Reframe", say: "Being the referee between two teams is the worst seat in the building — you own the failure and control neither side.", fb: "True and it builds real rapport with your champion — but no numbers were captured, and the CFO will ask for exactly those.", s: { d: 7, t: 12, o: 4 }, reply: "Worst seat, exactly right. I've got the scars to prove it. Anyway — you were going to show me how this works, before my next meeting stole me?" },
          { type: "Premature Pitch", say: "Atlas Ops fixes all of that — the rollout covers handoff automation, tracker sync, kickoff SLAs. Let me demo the dashboard.", fb: "Feature tour before the wound is sized. When the CFO joins, you'll have nothing but product vocabulary to offer her.", s: { d: -7, t: -4, o: -8 }, reply: "Hold on — I said I have numbers somewhere and you started a demo. Get the numbers out of me first, that's what I need help framing. My CFO doesn't care about dashboards." },
          { type: "Defensive Pushback", say: "You'll want the numbers exact when the CFO asks — bring me the tracker and I'll look later. For now, trust that this is a common problem.", fb: "Deferred the diagnosis and asked for trust you haven't earned. 'Trust me' is not a discovery technique.", s: { d: -5, t: -6, o: -5 }, reply: "Common or not, mine is the one we're fixing. I brought half a brain today — use it. What do you need from me to make this real?" }
        ]
      },
      {
        context: "He quantified: 8 of 12 kickoffs late by ~2 weeks. Tie the pain to consequences and seed the multi-threading.",
        choices: [
          { type: "Diagnostic Question", say: "Two weeks late on two-thirds of launches — what does that lateness actually cost you upstream? Churned accounts, penalty clauses, delivery team overtime? And who besides you feels it — is the CFO already tracking this, or is this the first she'd hear of it?", fb: "You're building the CFO's own slide for her AND mapping the stakeholders before she arrives. Multi-threading done in discovery, not in panic.", s: { d: 15, t: 9, o: 12 }, reply: "Churn, mostly — three accounts walked last year citing 'disorganized start.' And honestly? Dana (CFO) sees the churn line every quarter but nobody's connected it to kickoffs. If she walks in, this is the first she's hearing it framed like this — brace yourself." },
          { type: "Empathetic Reframe", say: "Three churned accounts over 'disorganized start' — that's the whole story of this deal in one line, and Dana probably doesn't know it yet.", fb: "Sharp echo of his words, but you told him what the CFO doesn't know instead of asking — you're now assuming your way into the committee.", s: { d: 8, t: 10, o: 6 }, reply: "Probably not, no. Should I brief her first, or are you planning to do that on this call if she shows up? Because she has a habit of appearing exactly when money is discussed." },
          { type: "Premature Pitch", say: "Perfect baseline for ROI math. Atlas pays for itself if we save even two of those churned accounts — shall I build the business case deck for Dana right now?", fb: "Building her case before hearing how she measures anything. Champions forward artifacts that fit their finance language, not yours.", s: { d: -5, t: -3, o: -7 }, reply: "I don't know what Dana's model looks like — I've never seen it. A deck built on my guesses dies in her inbox. Slow down." },
          { type: "Defensive Pushback", say: "Let's keep the CFO out of it for now — if we solve it at our level, the results will speak for themselves upstairs.", fb: "Single-threading on purpose. When the CFO does surface — and she will — you'll be an unvetted cost with no internal sponsor.", s: { d: -4, t: -5, o: -10 }, reply: "That's… optimistic. Eighteen thousand dollars does not 'speak for itself' anywhere I've worked. We include finance or we fail — pick one." }
        ]
      },
      {
        context: "The CFO joins: 'I have ten minutes. Why is this worth $18,000?' Everything you gathered is now your ammo.",
        choices: [
          { type: "Diagnostic Question", say: "Dana, in your terms: eight of twelve product kickoffs ran two weeks late last quarter; churned accounts cited disorganized starts; that's the churn line you see every quarter with its cause finally attached. Before I justify $18k — what bar does an investment like this have to clear in your model? Payback period, churn impact, or something else?", fb: "Led with HER data in HER language, then asked what her approval bar is instead of guessing it. Committee survival starts here.", s: { d: 13, t: 12, o: 14 }, reply: "Someone finally connected the churn line to a cause — I'll admit that's more than I expected from a vendor call. My bar: payback inside two quarters and a named person accountable for the change. If you clear those, we can talk mechanics." },
          { type: "Empathetic Reframe", say: "You're right to ask — $18k for 'operational harmony' would be a vague purchase. What you're actually buying is two weeks back on every late launch.", fb: "Good translation of vagueness into outcome — but you asserted value before asking what her model requires. Half the approval bar is still unknown.", s: { d: 7, t: 10, o: 9 }, reply: "Two weeks back per launch — fine, compelling even. But compelling isn't approval. What I need is this in my own framework, and you don't know my framework yet. So ask." },
          { type: "Premature Pitch", say: "It's worth it because the platform pays for itself — our clients average 3.2x ROI in the first year, with industry-leading onboarding NPS.", fb: "Vendor statistics at a CFO mid-skepticism. She has her own denominator; yours is noise. This is the turn that gets vendors delegated away.", s: { d: -8, t: -5, o: -11 }, reply: "Our last three vendors opened with 'our clients average' and closed with renewal negotiations. I don't buy averages — I buy causes and numbers. Try again with mine." },
          { type: "Defensive Pushback", say: "Worth it? Your churn line says you can't afford NOT to — every late kickoff is burning money as we speak, Dana.", fb: "Urgency theater at the person who controls the budget. Fear-based math invites a hostile audit of YOUR numbers, not hers.", s: { d: -6, t: -10, o: -9 }, reply: "Money burns either way — the question is whether $18k extinguishes it, and that's my call to audit, not yours to dramatize. Watch the tone; I have ten minutes, not infinite patience." }
        ]
      },
      {
        context: "CFO engaged but gatekeeping: 'Security and legal review will take six weeks, minimum. That's our process.'",
        choices: [
          { type: "Empathetic Reframe", say: "Six weeks is reasonable — I'd rather plan around your process than wish it away. So let's make the six weeks work for us: I'll draft a one-page mutual action plan today — review week 1–2, pilot with two launches week 3–6, kickoff date pre-booked for week 7 — with your names and dates on it. If review clears early, we start early. Who should own the review on your side?", fb: "Accepted the constraint, converted it into a dated plan with owners, and gave the timeline a way to compress. This is what committee deals actually look like.", s: { d: 11, t: 12, o: 13 }, reply: "A plan with dates instead of a plea for urgency — refreshing. Legal owns review (myranne@), you own the pilot doc, and I own the signature if the bar clears. Send the one-pager by Friday and I'll circulate it with the churn-cause note myself." },
          { type: "Diagnostic Question", say: "Understood — six weeks it is. Which weeks are load-bearing: is it the security questionnaire, legal redlines, or the data-review step that typically stalls? I ask because the plan can pre-stage whichever one eats the time.", fb: "Good deconstruction of the delay, and it shows process respect — but no artifact or dates came out of it, so the deal is still floating.", s: { d: 10, t: 8, o: 7 }, reply: "The questionnaire, always the questionnaire. InfoSec wants vendor docs in a specific format — get me that early and we might shave two weeks. Otherwise, see the six weeks and raise you procurement." },
          { type: "Premature Pitch", say: "We can skip most of that — we're SOC 2 and I can have legal paperwork signed this week if we just get moving. Time kills deals, Dana.", fb: "Told a CFO her governance is optional. 'Time kills deals' to a finance leader is a self-inflicted wound — she'll now audit you extra hard.", s: { d: -7, t: -12, o: -10 }, reply: "Our process does not bend for vendor enthusiasm. And 'time kills deals' is a vendor problem, not a company problem — mine kills companies. The six weeks are now eight, for tone." },
          { type: "Defensive Pushback", say: "Six weeks is honestly excessive for an $18k SaaS engagement — most companies our size do this in ten days.", fb: "Insulted the process in her building. You just became a risk she has to justify managing — exactly the vendor committees cut.", s: { d: -6, t: -11, o: -9 }, reply: "Most companies aren't mine. Our review exists because a $40k vendor breach three years ago — before your time here, clearly. We follow the process. Shall I have procurement send our vendor terms?" }
        ]
      },
      {
        context: "Final turn — Dana has engaged, the plan is forming. Lock the dated commitment before she leaves the call.",
        choices: [
          { type: "Empathetic Reframe", say: "Then let's leave with dates, not vibes: Friday — one-page MAP and the InfoSec packet to your format. Week 1–2 — legal review, myranne owning. Week 3–6 — two-launch pilot, your champion measuring kickoff latency. Week 7 — kickoff, pre-booked today for the 14th. Dana, you sign if the bar clears — is that written summary in your inbox by Friday enough for you to schedule week 7 now?", fb: "Every row named, dated, owned — and the close asks for the calendar slot, not the signature. Committee deals close on plans; this one just did.", s: { d: 12, t: 11, o: 15 }, reply: "Schedule week 7 now… fine, I'll hold the 14th provisionally — 'provisionally' is my gift to you today. Friday inbox, correct format, names on rows. If all three land, my signature is the easiest part of your quarter. Champion — good instincts on this one. Ten minutes well spent." },
          { type: "Diagnostic Question", say: "Before you go — what would make week 7 slip on your side, so we can pre-solve it? Audit season, board prep, holidays?", fb: "Smart risk-surfacing, but the clock ran out on specifics — no dates were locked while Dana was engaged. Momentum spent, not banked.", s: { d: 9, t: 6, o: 6 }, reply: "Board prep, mid-month — week 7 is fine, week 8 is death. Noted. Now put the dates in writing before you lose me — I've been burned by vendors who collected insights and sent nothing." },
          { type: "Premature Pitch", say: "If we can get the pilot results by week 5, can we skip the rest of review and sign for the full rollout immediately? You clearly see the value.", fb: "Tried to renegotiate her governance the moment she softened. The softness was conditional; you just spent it on pressure.", s: { d: -7, t: -9, o: -11 }, reply: "The process isn't a mood, it's a system — it survives my good mood. Complete the review. The next person who asks to 'skip to signature' gets the standard six-week answer, from procurement, in writing." },
          { type: "Defensive Pushback", say: "I need a firmer commitment than 'provisionally' — I have pipeline targets too, and this deal has already taken three weeks of my quarter.", fb: "Your urgency, her budget cycle. Demanding firmness from a CFO who just offered you a provisional slot is how provisional becomes nothing.", s: { d: -6, t: -10, o: -8 }, reply: "Your pipeline targets are not my fiscal calendar. Provisional is what earned scrutiny allows. Push again and I'll downgrade it to 'pending.' Champion — you get one email, make it the plan." }
        ]
      }
    ],
    s11: [
      {
        context: "Opening salvo — 20% off plus month-to-month, delivered as a done deal. Diagnose before you defend.",
        choices: [
          { type: "Diagnostic Question", say: "I want to solve the real problem, not the stated one — so which is it: $9,600 is a hard budget cap, it's a benchmark against another quote, or it's the discount you ask every vendor for as standard practice? The answer changes what I can offer.", fb: "Refused to negotiate against a number you haven't diagnosed. Isolating before reframing — applied to a discount demand. Perfect start.", s: { d: 14, t: 12, o: 10 }, reply: "Ha — nobody's asked me that before. Honestly? It's mostly habit, finance asks everyone for 20%. There IS a freelancer who quoted $8,500, but… he's one guy, and month two of the last engagement is why we're rebuilding at all. So: habit, with a shadow benchmark." },
          { type: "Empathetic Reframe", say: "I hear you — budgets are tight everywhere, and I'm not the vendor who pretends otherwise. Let me see what I can do about getting you closer to that number.", fb: "Sympathetic but you accepted the frame — 'closer to $9,600' means a discount is already on the table. He'll take it and ask again next quarter.", s: { d: -2, t: 6, o: -6 }, reply: "Closer works for me — say $10,000 month-to-month and we shake hands today. See how easy this is when everyone's reasonable?" },
          { type: "Premature Pitch", say: "I can do 15% off if we sign today — $10,200 and the month-to-month works. Consider it done.", fb: "Discounted within a minute of the demand. You just taught him the anchor was fake and that pressure works — expect the same play from him forever.", s: { d: -8, t: -6, o: -12 }, reply: "Done? That was fast. So the proposal had 15% of air in it. Let's keep going then — 30% and month-to-month, and I'll sign on this call." },
          { type: "Defensive Pushback", say: "We don't discount — the price is the price. Take it or leave it.", fb: "Spine without diagnosis. He has a real benchmark and a real fear behind the terms; you answered neither, and 'take it or leave it' invites him to leave it.", s: { d: -4, t: -10, o: -7 }, reply: "Easy done then — I'll leave it. The freelancer at $8,500 it is. Was nice meeting you, and I mean that." }
        ]
      },
      {
        context: "He revealed the shadow benchmark: a $8,500 freelancer. Unpack what that quote excludes.",
        choices: [
          { type: "Diagnostic Question", say: "Let's compare the quotes like an auditor would: the $8,500 — does it include the rebuild, or just the audit? Who's accountable if pipeline doesn't recover, and what happens in month three when one guy hits capacity? What exactly would he deliver, week by week?", fb: "You're dismantling the benchmark with questions instead of trash-talking the freelancer. Every gap he names is value your price already covers.", s: { d: 13, t: 10, o: 11 }, reply: "…He said 'audit and recommendations.' No rebuild, no implementation. Accountability is 'we review together weekly' — meaning me managing him. And month three… honestly, he's got two other clients starting then. Okay. They're not the same product." },
          { type: "Empathetic Reframe", say: "A one-man shop at $8,500 versus a team at $12,000 — those aren't the same thing, and I'd be worried if you couldn't tell the difference by now.", fb: "You asserted the difference instead of making HIM list it. He may agree out loud and still anchor on the number quietly.", s: { d: 6, t: 7, o: 5 }, reply: "Right, sure — different shapes. But the CFO only sees two numbers on a page, mine and his. You'll need to beat $8,500 on paper, not in conversation." },
          { type: "Premature Pitch", say: "For $11,000 — just $1,000 under list — I'll include the rebuild and a monthly check-in. That's basically the freelancer price with a real team.", fb: "You just bid against the freelancer with an 8% discount. Benchmark accepted, anchor broken, and the discount train now has momentum.", s: { d: -6, t: -4, o: -9 }, reply: "Eleven thousand, huh? So $9,600 was truly closer than you admitted. Make it $9,600 and you've got a deal right now — that's all the room I was asking for." },
          { type: "Defensive Pushback", say: "If you trust a $8,500 freelancer to fix what a team broke, go ahead — you'll be rebuilding again in six months, with us, at full price.", fb: "Half-true delivered as a threat. Prediction-plus-pressure is what makes buyers defensive; the same truth as questions lands twice as hard.", s: { d: -3, t: -8, o: -5 }, reply: "Is that a warning or a sales line? Because it sounds like the second, and I've had vendors predict doom about competitors before. Not a great look on a first call." }
        ]
      },
      {
        context: "The real motive surfaces: 'I need to show my CFO savings.' Serve the internal politics, not the price cut.",
        choices: [
          { type: "Empathetic Reframe", say: "Then let's give her savings she can actually present: I'll build a one-page cost memo — the $8,500 quote with what it excludes, our week-by-week deliverables, and the cost of the failed engagement you already lived. You walk in with savings proven by scope, not by a discount that erodes the work.", fb: "Diagnosed the political problem and solved it with an artifact instead of a price cut. This is what 'trade, don't cave' looks like in practice.", s: { d: 12, t: 13, o: 12 }, reply: "A memo I can forward… that's honestly better than a discount, because I don't have to defend a cheaper vendor if it fails. Build it — and put the freelancer's exclusions in black and white. What does this do to your number, though? Still twelve?" },
          { type: "Diagnostic Question", say: "Before I build anything — what does 'savings' need to look like for her: a lower number on this contract, or proof she's not overpaying for scope? Those are different documents.", fb: "Right instinct to define the artifact before building it — but a second consecutive clarifying question stalled momentum; he's waiting to see you fight for the deal.", s: { d: 9, t: 6, o: 6 }, reply: "Both, probably — she's numbers-first. Look, I trust you're not overpaying; I just need paper that says so. Whatever document does that, make it happen." },
          { type: "Premature Pitch", say: "Easy — I'll put a 10% 'CFO discount' line on the invoice. She sees savings, you look like a hero, and we still land close to list.", fb: "Fabricated discount theater. When the CFO asks why list price has phantom room, his credibility — and yours — burns with it.", s: { d: -7, t: -5, o: -8 }, reply: "A fake discount line? If she spots that — and she will, she audits everything — I look like a fool for forwarding it. Don't build my case on sand." },
          { type: "Defensive Pushback", say: "Your CFO's presentation problems aren't my responsibility — I sell the engagement, not internal politics.", fb: "Technically true, commercially blind. The internal sale IS the sale; refusing to help with it strands the deal on his desk.", s: { d: -5, t: -9, o: -7 }, reply: "Cold. Then we're stuck: I can't bring a full-price memo she'll shred, and you won't help me make one she'll sign. Where does that leave us?" }
        ]
      },
      {
        context: "He makes the legitimate trade himself: 'Lock me for 12 months and get the effective monthly under $1,000.' Take the trade.",
        choices: [
          { type: "Empathetic Reframe", say: "Now that's a trade I can say yes to: $12,000 over 12 months is exactly $1,000 — full price, no air in it — and I'll add quarterly milestone reviews so you can walk at month three IF the agreed proof points aren't met. You get your monthly number and your exit; I get the term. Signed today?", fb: "You accepted HIS trade, held the total, and converted his fear into milestone-gated exit rights. This is the turn the whole negotiation was aiming at.", s: { d: 12, t: 11, o: 14 }, reply: "Milestones with a walk-away… that handles my month-two fear honestly instead of making me pay for it monthly. Fine: $1,000 a month, 12 months, reviews at three, six, nine. I want those proof points written down or this is just a nicer trap." },
          { type: "Diagnostic Question", say: "Good — before I agree to any structure: what would the proof points need to be for YOU to consider month three a success? Build the bar with me; it's your exit, it should fit your fears.", fb: "Co-creating the exit criteria is exactly right for a burned buyer — it turns his suspicion into a contract he helped design. Solid, deliberate move.", s: { d: 13, t: 9, o: 11 }, reply: "Fair. The bar: rebuilt pipeline stages documented by week four, two fresh qualified meetings booked by month two, and a dashboard I don't have to chase for numbers. Hit those and I won't want to leave — write them down though." },
          { type: "Premature Pitch", say: "Deal at $1,000/month — and honestly, month-to-month was never a problem, I was just holding the line. Where do I send the contract?", fb: "You undercut your own negotiation by admitting the terms were never real. Term-for-price trades only work when the term genuinely costs you something.", s: { d: -6, t: -4, o: -7 }, reply: "Wait — so you'd have done monthly all along? Then everything you just said about structure was theater. What ELSE in this proposal is decoration? I need to think about this." },
          { type: "Defensive Pushback", say: "Twelve months at $1,000 a month is $12,000 — same price, and now you want exit rights on top? That's worse for me than your first offer.", fb: "You penalized him for making the exact trade you wanted. He offered commitment; you sneered at it. Watch the deal go cold.", s: { d: -5, t: -9, o: -6 }, reply: "So when I finally move toward YOUR terms, it's still not enough? Fine — keep your $12,000. I'll take the freelancer and monthly, and we'll call it a lesson in vendor humility." }
        ]
      },
      {
        context: "Final turn — terms agreed in principle. Lock it in writing with the decision date before energy fades.",
        choices: [
          { type: "Empathetic Reframe", say: "Then here's what lands in your inbox today: the agreement at $1,000/month over 12, the milestone reviews at three, six, nine with your proof points written as exit rights, and the CFO cost memo with the freelancer comparison. Sign by Friday and I can hold your rebuild slot for the 15th — does that date work for kickoff?", fb: "Everything promised now has a document and a date, and the close asks for a calendar commitment, not just a signature. Textbook negotiated close.", s: { d: 10, t: 12, o: 14 }, reply: "Friday signature, 15th kickoff — that works, and I'll walk the memo to finance myself this time. You know, the 20% thing was a test. You're the first vendor this year who didn't fold, and the first who built my exit INTO the deal. That's why you're getting the twelve months." },
          { type: "Diagnostic Question", say: "One question before the paperwork — who signs on your side, you or the CFO, and does she need the memo before or after the signature? I want the approval path mapped so Friday doesn't slip.", fb: "Good process discipline mapping the approval chain — but you left the actual close on the table; no date, no signature ask. Momentum spent without being banked.", s: { d: 8, t: 6, o: 6 }, reply: "I sign; she just needs the memo filed before money moves. Send everything by Wednesday and we're fine. Why Friday, though — what's the 15th about? You never actually asked me to commit to it." },
          { type: "Premature Pitch", say: "Great — and since we're signing twelve months anyway, let me add the reporting add-on module at $400 a month. Most clients at this level take it.", fb: "Upsell at the finish line after a hard-won trust negotiation. He tested your spine for ten minutes and you ended by nickeling him.", s: { d: -8, t: -7, o: -9 }, reply: "I spent this whole call learning your $12,000 has no fat in it, and now there's a $400 module that was somehow optional? Take the add-on off. Actually — send me the original proposal again. I want to re-read it." },
          { type: "Defensive Pushback", say: "I'll send the contract when I send it — Friday was YOUR deadline, not mine, and I don't let clients set my paperwork schedule.", fb: "Petulance over process. The Friday date was service, not submission — you just re-framed your own close as a concession and handed him doubt.", s: { d: -6, t: -10, o: -7 }, reply: "It was a service to close this cleanly, but sure — make the calendar a power contest. Send it 'whenever'. If it lands next week I'm reviewing the freelancer quote again, and you'll have earned that review." }
        ]
      }
    ],
    s12: [
      {
        context: "Homeowner opener — polite, but the payback number is already loaded. Find the story behind it.",
        choices: [
          { type: "Empathetic Reframe", say: "Eight years is the honest average, and you're right to lead with it — anyone quoting you seven should show their math. What made you look at solar this month after deciding against it before?", fb: "Agreed with the number instead of fighting it, then asked for the trigger event. Triggers beat payback tables every time.", s: { d: 12, t: 11, o: 8 }, reply: "Honestly? The bill. It jumped to $310 a month this summer and the rate hike notice came the same week. Eight years of payback felt fine when bills were $180 — at $310 with 6% increases, it feels different. But I still don't know if I trust the installers." },
          { type: "Premature Pitch", say: "With the new federal credit and our panel efficiency, real payback is closer to six years — let me show you the model.", fb: "Rebutted his number with a better one before knowing his bill, his roof, or his trust level. He's heard six-year claims from three companies already.", s: { d: -6, t: -5, o: -8 }, reply: "Six years — that's what the last two guys said too, with shinier brochures. Everyone's model says six. What I asked was whether I should believe ANY of you." },
          { type: "Defensive Pushback", say: "Eight years is actually a conservative estimate — most homeowners who wait end up paying far more in utility costs than the system ever cost.", fb: "Urgency math against his stated math. He opened with a rational number; you answered with pressure arithmetic. Tone point lost.", s: { d: -5, t: -9, o: -5 }, reply: "That's the second company that's told me waiting costs more. If waiting is so expensive, why did my rates only go up 3% last year? Slow down — I asked a question, not for a countdown." },
          { type: "Diagnostic Question", say: "Before we touch payback — what's driving this now: the summer bill itself, the rate-hike notice, or something else like backup power during outages? And what did the last two companies get wrong?", fb: "Two clean questions: the real trigger and the prior bad experience. Strong diagnostic — though two at once split his answer.", s: { d: 10, t: 7, o: 6 }, reply: "The bill and the notice together, mostly. Backup power would be nice but we don't lose power much here. And the last guys — one quoted my roof without climbing it, the other's 'senior installer' showed up as a day laborer. That's why trust is the real question." }
        ]
      },
      {
        context: "He revealed it: trust in workmanship, plus a roof he's unsure about. Quantify the bill pain and inspect the real risk.",
        choices: [
          { type: "Diagnostic Question", say: "Then let's size both. The bill: $310 today, and you said the notice — what's the new rate effective, and what does that push a summer month to? And the roof: how old is it, and has anyone actually been up there to check what the panels would mount to?", fb: "You're quantifying his pain AND surfacing the roof question nobody asked — the one that kills solar deals two years later.", s: { d: 13, t: 10, o: 9 }, reply: "The notice says 7% from January, so call it $335 summers. And the roof is 14 years old — original shingles. Nobody's been up there; the last guy quoted from satellite images. If the roof needs work in five years, does the whole array come off? That's the nightmare scenario." },
          { type: "Empathetic Reframe", say: "The satellite-quote thing is exactly why homeowners don't trust this industry — and roof age is the question most salespeople skip because it complicates the close.", fb: "Validating and true — but you still haven't quantified anything or answered the removal question he just asked. Empathy without motion.", s: { d: 7, t: 11, o: 4 }, reply: "Exactly, it complicates the close — so what happens if I do need shingles in five years? I need the actual answer, not agreement that it's a good question." },
          { type: "Premature Pitch", say: "Our crews are all W-2 employees and we include a 25-year workmanship warranty — and if the roof ever needs work, panel removal is only $2,500.", fb: "Features fired before the bill math landed, and the $2,500 removal answer landed as a cost without context. He heard a fee, not a plan.", s: { d: -5, t: -4, o: -7 }, reply: "So now it's $28k plus a possible $2,500 tax if the roof goes. See how every answer adds a number I didn't budget? Get back to my actual bill problem." },
          { type: "Defensive Pushback", say: "Every company quotes from satellite first — that's standard practice, climbing roofs for quotes wastes everyone's time.", fb: "Defended the industry practice he just told you destroyed his trust. You chose the industry over the customer.", s: { d: -4, t: -10, o: -6 }, reply: "Standard practice is why I've got three quotes I don't believe. If climbing my roof is wasted time, imagine how I feel about your quote. What else do you skip?" }
        ]
      },
      {
        context: "The roof and trust concerns are on the table. Present the workmanship answer as a plan, not a feature list.",
        choices: [
          { type: "Diagnostic Question", say: "Here's the order I'd fix this in, and tell me if it answers the nightmare: structural roof inspection FIRST with photos you keep, then a written roof-condition guarantee coordinated with a roofer — and if shingles ever need replacing under the array, our removal-and-reinstall is capped in the contract, not 'priced then.' What would that plan need to include for you to believe it?", fb: "Sequenced the trust answer around his exact nightmare and asked him to define the proof. That's a tailored offer being built live.", s: { d: 12, t: 11, o: 13 }, reply: "Capped in the contract — that's the phrase I needed. If the inspection comes with photos and the roofer signs off, that's more than anyone's shown me. Include the cap number in writing and you're the only one who's answered the five-year question." },
          { type: "Empathetic Reframe", say: "You don't have a solar problem — you have a 'who do I believe' problem. Every homeowner at your stage is really buying the installer, not the panels.", fb: "True framing he'll agree with — but agreeing isn't answering. The removal cap and inspection plan are still unsaid.", s: { d: 8, t: 11, o: 6 }, reply: "Right, and so how do I believe YOU? That's the question the framing just made louder. What's different about your crews and your paperwork — in specifics?" },
          { type: "Premature Pitch", say: "We're the top-rated installer in the county — 4.9 stars, 900 installs, and we're local since 2015. You've probably seen our trucks.", fb: "Reputation as an answer to a trust question about WORKMANSHIP. Stars don't cap a removal fee; he asked for contract language.", s: { d: -6, t: -5, o: -8 }, reply: "Stars measure sales, not whether the guy on my roof torques a bolt right. I asked what happens in year five. Trucks and ratings weren't the question." },
          { type: "Defensive Pushback", say: "Look, no installer caps removal fees — that's not how the industry works. You're asking for guarantees nobody gives.", fb: "Told him his dealbreaker is unreasonable. He'll either walk or take the first cheap quote — either way you taught him not to trust you.", s: { d: -6, t: -11, o: -8 }, reply: "Then the industry and I have a problem, not just your competitors. If nobody caps it, nobody's confident in their own workmanship — that tells me everything. Thanks for being honest about it." }
        ]
      },
      {
        context: "Plan accepted in principle — now the money turn: $28,400 system, financing options. Anchor once, cleanly.",
        choices: [
          { type: "Empathetic Reframe", say: "So here's the whole picture with the roof plan included: system is $28,400, and with the inspection and capped removal written in. Against your $310 summer bill rising 7% a year, that's roughly $3,700 in year-one utility cost — the payback you asked about at the start, now with the five-year risk priced and capped. Cash or financing — which did you want modeled, or should I show both side by side?", fb: "Tied the price back to HIS payback frame from turn one, included the risk answer in the value, and offered a clean either/or. Expert-level anchoring.", s: { d: 11, t: 12, o: 13 }, reply: "Show both — but I'll tell you now, if the monthly payment beats my $335 bill meaningfully, the eight-year objection kind of answers itself. You've handled the roof thing, which was the real blocker. Model it at 20 years so I can see the tail." },
          { type: "Premature Pitch", say: "The system's $28,400 — and before you flinch, most homeowners finance at $149 a month, which is less than your electric bill. It literally pays for itself.", fb: "'Less than your bill' on day one ignores the 7% escalator most solar loans carry and the winter months when production dips. He's comparing $335 summers to $149 average — the math will feel slippery when he checks.", s: { d: -6, t: -5, o: -7 }, reply: "Less than my bill — in August. What's December? And does that $149 stay $149 for 20 years or does it climb like my utility does? My neighbor's payment 'was less than his bill' too, until year three." },
          { type: "Diagnostic Question", say: "Before I quote payments — what matters more: lowest total cost, lowest monthly payment, or being done and owned outright fastest? Financing shape changes completely depending on which one is you.", fb: "Good qualifying question for financing structure — but you anchored nothing first, and he came in with a payback number he wanted addressed. Slightly late.", s: { d: 9, t: 6, o: 7 }, reply: "Lowest total, probably — I hate paying interest more than I hate the utility. But I still want to see the monthly against my bill, because that's what the wife will ask about. Quote it both ways." },
          { type: "Defensive Pushback", say: "At your usage, $28,400 is honestly conservative — most quotes you got were probably bigger systems padded for commission. This IS the fair price.", fb: "Defensive pre-justification. He hadn't challenged the number yet — you argued with an objection he didn't make and planted the idea that prices are padded.", s: { d: -4, t: -8, o: -6 }, reply: "Didn't say it was padded — now I'm wondering why you brought it up. Everyone's been $26k to $31k. What makes yours fair without you telling me the others are crooked?" }
        ]
      },
      {
        context: "Final turn — 'The numbers work. I need to talk to my wife, she handles the big purchases.' Handle the partner door.",
        choices: [
          { type: "Diagnostic Question", say: "Of course — it's a 20-year decision and she should own her half of it. So I send ONE packet for you both: the roof plan with photos, the capped removal clause, the two payment models against the $335 bill, and the warranty terms. Then — Tuesday or Thursday, whichever suits her — I'll answer her questions directly, fifteen minutes, no pitch. Which day works?", fb: "Validated the partnership, packaged the evidence for the real decision-maker, and booked a specific follow-up with her included. Textbook partner-door handling.", s: { d: 9, t: 12, o: 14 }, reply: "One packet, not three salesmen — that alone separates you. She's free Tuesday evening. Send it tonight so she can read before we talk, and put the removal cap on the first page. You've earned the fifteen minutes." },
          { type: "Empathetic Reframe", say: "Absolutely talk it through — take the packet, no pressure, and I'll follow up next week sometime to see what you decided.", fb: "Respectful but dateless. 'Next week sometime' plus 'no pressure' is how solar deals die in kitchens. The recap packet also wasn't itemized for her questions.", s: { d: 6, t: 8, o: 3 }, reply: "Appreciate the space. Though fair warning — unprompted follow-ups are how I end up ignoring calls. If you'd set a day, I'd have answered; 'sometime' means never, honestly." },
          { type: "Premature Pitch", say: "Tell her the utility credit drops 10% at the end of the month — if she signs off this week we lock today's price and I'll hold your install slot.", fb: "Manufactured urgency aimed at the absent partner. She'll hear 'deadline' in the first sentence and the trust you built takes the hit.", s: { d: -7, t: -9, o: -10 }, reply: "The credit that 'drops 10%' has been 'dropping' since spring, my neighbor said the same thing in March. Take that back to whoever wrote it. My wife doesn't respond well to countdowns, and neither do I — you had this almost won." },
          { type: "Defensive Pushback", say: "With respect, most homeowners decide this themselves — waiting on a spouse is how rates and incentives get missed. What's really holding you back?", fb: "Ran isolation on the partner objection by diminishing the partner. In a household-purchase market, that's killing the referee, not handling the stall.", s: { d: -5, t: -10, o: -6 }, reply: "'What's really holding me back' is that my wife and I decide our roof together. Push past that and you're out — that's not the objection, that's the marriage. Packet to both of us, or packet to nobody." }
        ]
      }
    ],
    s13: [
      {
        context: "Med-spa owner opener — she's been burned by a discount- promo agency. Establish the compliant, no-gimmick frame.",
        choices: [
          { type: "Diagnostic Question", say: "Before I claim anything: what did the last agency's discount promo actually do to your book — filled chairs with one-time deal hunters, pulled your regulars down to promo prices, or something worse? I want the damage report before I describe how we'd be different.", fb: "Asked for the damage before the pitch — and the answer will define every promise you're allowed to make. Strong compliant discovery.", s: { d: 13, t: 11, o: 8 }, reply: "All of it, honestly. Groupon crowd booked Saturdays — our best slots — then never rebooked at full price. My loyal clients found the promo and felt cheated. And the agency's ads promised 'dramatic results in one session,' which my lead injector refused to honor. I fired them mid-campaign. So my guard is up." },
          { type: "Premature Pitch", say: "We run compliant patient-acquisition systems — full calendar in 90 days, measurable ROI, no discount gimmicks. Want the case studies?", fb: "Pitched outcomes ('full calendar') before the damage report — and 'measurable ROI' is exactly the promise shape that got burned last time. Wrong frame for a burned med-spa owner.", s: { d: -7, t: -5, o: -8 }, reply: "Full calendar in 90 days — that's agency talk, sentence one. My injector won't honor dramatic promises and I won't ask her to. What do you actually know about MY chairs?" },
          { type: "Empathetic Reframe", say: "A discount promo that poisons your best slots and angers your loyal clients — that's not marketing, that's brand damage you paid for.", fb: "Accurate and validating — but it stopped at agreement. No question, no diagnosis; she handed you the wound and you admired it.", s: { d: 6, t: 10, o: 3 }, reply: "Exactly — damage I paid for. So what's your version of marketing that doesn't do that? And please don't say 'premium positioning' without telling me what it books." },
          { type: "Defensive Pushback", say: "Discounts aren't inherently bad — the problem is agencies that don't engineer rebooking into the offer. Done right, promos fill calendars.", fb: "Defended discounts to the owner whose loyal clients felt cheated. You won the debate and lost the room.", s: { d: -5, t: -9, o: -7 }, reply: "Done right — that's what he said too. My regulars still felt cheated, so 'done right' has a body count at my practice. I'm not interested in a debate about promos." }
        ]
      },
      {
        context: "She quantified the damage. Go deeper: what does a GOOD patient look like, and what's the rebooking reality?",
        choices: [
          { type: "Diagnostic Question", say: "Paint me the opposite — your best patient: what do they come in for, how often do they rebook, and what do they spend a year? And roughly what share of your current book looks like that? The gap between those two numbers is the whole strategy.", fb: "Built the ICP through her own words and set up the gap math — this is how you design compliant acquisition that fills chairs with keepers.", s: { d: 14, t: 10, o: 10 }, reply: "Best patients are my tox-and-filler regulars — every 12 to 14 weeks, $2,800 to $3,400 a year, and they refer their friends. Maybe 90 of them out of 600 in the book. So 510 people come once, drift, and I pay to replace them every year. THAT gap. If you can move even 50 of the drifters into regulars…" },
          { type: "Empathetic Reframe", say: "So the real business isn't 600 patients — it's the 90 who behave like a subscription. Everyone else is expensive churn you keep re-buying.", fb: "Sharp reframe of her numbers — but you stated the gap instead of asking her to compute it, and the strategy half is still yours to assert.", s: { d: 9, t: 11, o: 6 }, reply: "Subscription is exactly the word — I've said it for years. Okay, so how do you move drifters into subscriptions? And careful: my injector gates every claim, so no miracle language survives her." },
          { type: "Premature Pitch", say: "Our rebooking engine handles that — automated sequences, membership tiers, loyalty points. We typically lift rebooking 30–40% in one quarter.", fb: "Stacked tool promises on a problem you haven't diagnosed the cause of — and another percentage guarantee to a woman twice burned by percentages.", s: { d: -6, t: -4, o: -8 }, reply: "Thirty to forty percent, one quarter — the last agency opened with a number too. What CAUSES drift in my book? You can't fix a leak you haven't found, and you haven't asked a single question about it." },
          { type: "Defensive Pushback", say: "With respect, if your book is 85% one-and-done, the problem isn't the agency — something in the experience isn't pulling people back.", fb: "Half-plausible, fully insulting, and factually premature — you haven't touched her service quality and you just blamed her chairs. Tone cratered.", s: { d: -6, t: -12, o: -6 }, reply: "My retention INSIDE the 90 is among the best in the state — people drive past two other spas to stay with me. The drifters came from discount traffic and referral blasts. Blame my chairs again and this call is over." }
        ]
      },
      {
        context: "The injector's claim-gate comes up: 'No promise survives her review.' Compliance is the offer's spine — build it WITH the gate.",
        choices: [
          { type: "Empathetic Reframe", say: "Then your injector is the best compliance officer an agency never listened to — and she's right. Here's how we build: every ad claim gets pre-cleared through her, results language stays 'typical range' with no guarantees, and before-and-after content only runs with signed consent and unretouched images. The gate becomes the process, not the obstacle. Would she want to review ad copy monthly or weekly?", fb: "Turned her constraint into the design spec and asked a process question that treats the injector as a stakeholder. This is how you win the clinical gatekeeper.", s: { d: 12, t: 13, o: 11 }, reply: "Weekly — she'll actually enjoy that, honestly, after the last agency hid copy from her. 'Typical range' language and unretouched only — yes. So what does the acquisition side look like when the hype is off the table? Because everyone else's volume died when the hype came off." },
          { type: "Premature Pitch", say: "Compliance is easy — we just say 'results may vary' everywhere and we're covered. The ads still convert fine, trust me.", fb: "'Results may vary' as a compliance strategy plus 'trust me' — the exact combination that gets practices board-complaints and burned trust. She has a real gatekeeper; you just dismissed her.", s: { d: -8, t: -6, o: -10 }, reply: "'Trust me' from an agency, to a practice one lawsuit away from a board complaint? My injector would veto that in seconds and she'd be right. Results-may-varied everything is how you advertise to nobody." },
          { type: "Diagnostic Question", say: "Help me calibrate — what CAN we say: outcome ranges your injector signs off on, the consultation-first structure, your retention numbers? And what's absolutely off-limits in your state's ad rules for injectables?", fb: "Right instinct — mapping the permitted language with her, not around her. Though the state-rules question risks you sounding like you need the lesson yourself; her injector owns that answer.", s: { d: 10, t: 8, o: 6 }, reply: "Off-limits: before-afters without consent, 'painless,' 'instant,' anything resembling guarantee. Allowed: consultation-first framing, my retention stats, injector credentials. You should also know my state board does look at med-spa ads — one more reason the gate stays." },
          { type: "Defensive Pushback", say: "Honestly, hyper-compliance is why most med-spa marketing underperforms — the practices winning right now push the edges.", fb: "Advised a licensed practice to 'push edges' in a regulated category. That's not growth hacking, that's liability — and it confirms the last agency's culture.", s: { d: -7, t: -10, o: -12 }, reply: "Push the edges — into a board complaint, a fine, and my license in jeopardy? That sentence ended your pitch. My injector keeps us safe, and you just told me you'd fight her. We're done unless you walk that back." }
        ]
      },
      {
        context: "Compliant framework accepted. Now the offer: $18,000, 90-day patient-accelerator retainer. Anchor against her drift math.",
        choices: [
          { type: "Empathetic Reframe", say: "Here's the math that prices this: 510 drifters, your regulars run $2,800–$3,400 a year. Moving 50 drifters into regulars is $140k–$170k in annual recurring — the accelerator is $18,000 over 90 days to build the compliant engine that does it: consultation-first ads, injector-gated copy, rebooking sequences, and a win-back lane for the 510. Priced against your numbers, not my confidence. Want the plan broken out week by week?", fb: "Anchored the fee to HER recurring math, itemized the build, and stayed inside the compliance frame she set. The number now has her own denominator.", s: { d: 12, t: 11, o: 13 }, reply: "Fifty converts pays for this four years over. Week-by-week out, and put the claim-gate process in the SOW as its own line — if my injector signs every asset, I want that VISIBLE. What happens at day 90 — handoff or ongoing?" },
          { type: "Premature Pitch", say: "It's $18,000 for the 90 days, and if you sign this week I'll waive the setup fee — usually $2,000 — as a courtesy.", fb: "Discount theater on a deal you'd already anchored well. She didn't ask for a deal, and 'waived fees' is the last agency's opening move exactly.", s: { d: -7, t: -6, o: -8 }, reply: "A waived setup fee as a courtesy — he opened with 'first month free' too, and look where that got me. If the price needs a coupon to work, what does that say about the margin? Quote it straight." },
          { type: "Diagnostic Question", say: "Before I break down the weeks — budget reality check: is $18k over 90 days workable, or does it need to fit under a number? I'd rather shape the scope than have the price kill it quietly.", fb: "Good budget floor-check — but placed AFTER a strong anchor it reads slightly unsure, like you're pre-negotiating against yourself.", s: { d: 8, t: 5, o: 6 }, reply: "It's workable IF the drift math holds, which it does. Don't pre-discount yourself — quote the plan, I'll tell you if it fits. I didn't bring a budget problem here, I brought a churn problem." },
          { type: "Defensive Pushback", say: "Eighteen thousand is the number — I don't haggle with my own pricing, and honestly at your patient values it's a rounding error.", fb: "'Rounding error' about her money plus 'I don't haggle' unprompted. Arrogance without being pushed — you picked a fight with nobody.", s: { d: -4, t: -9, o: -6 }, reply: "A rounding error is MY call to make, not yours. And nobody said anything about haggling yet — you just showed me you get defensive before I even ask. What's in the $18k, specifically?" }
        ]
      },
      {
        context: "Final turn — 'Send the SOW, I'll review with my injector.' Close the loop without the injector veto.",
        choices: [
          { type: "Diagnostic Question", say: "Perfect — the SOW goes out tonight with the claim-gate process as its own section, week-by-week build, and day-90 options: ongoing management at $3,200/month, or full handoff with playbooks and training. One ask: a 20-minute call Thursday with you AND your injector, so her questions hit me and not the SOW — she vetoes nothing she hasn't interrogated. Does Thursday morning or after 4pm work for you both?", fb: "Packaged the decision for the real gatekeeper and booked the joint call — the injector becomes a stakeholder instead of a veto waiting to happen.", s: { d: 10, t: 12, o: 14 }, reply: "Thursday 4:30 — she's free and she'll come loaded with questions, which is exactly what you want apparently. Send the SOW tonight, gate section visible. You handled the last agency's ghost correctly, I'll say that. Let's see if the work is as clean as the pitch." },
          { type: "Empathetic Reframe", say: "Send it to your injector with my full blessing — and I mean that. If she tears it apart and it survives, that's the strongest yes you could have.", fb: "Great instinct — but you handed the decision away without a date, a call, or a next step. 'If it survives' is not a close; it's hope with paperwork.", s: { d: 7, t: 9, o: 4 }, reply: "She'll tear it apart either way — that's her love language. But 'if it survives' needs a when. I'll review, she'll review, and then… what? Put a date on the other end of the SOW or it dies in my inbox." },
          { type: "Premature Pitch", say: "Before you circulate it — I can also add our Instagram content add-on at $1,500 a month, most med-spas at your level take it for the before-after pipeline.", fb: "Add-on upsell to a practice that just told you before-afters need signed consent and unretouched frames — you pitched volume content at a compliance-gated practice.", s: { d: -7, t: -6, o: -9 }, reply: "Before-after pipeline — did you hear anything I said about consent and retouching? The add-on in your mouth is the liability I just spent this call excluding. Remove it from consideration and from my memory of this call." },
          { type: "Defensive Pushback", say: "I'll send the SOW whenever — but if your injector vetoes this, no agency in the country will clear her bar, and you'll be shopping forever.", fb: "Threatened the gatekeeper you spent four turns courting. One sentence of frustration undid the entire compliant frame — and 'shopping forever' is exactly her fear being weaponized.", s: { d: -6, t: -11, o: -9 }, reply: "Shopping forever is better than burned once more — and if her bar is too high, that's the practice I chose to run. Send the SOW because I asked, not because you threatened. And don't call Thursday if that's the energy you bring to pushback." }
        ]
      }
    ],
    s14: [
      {
        context: "Compliance-heavy opener — a prospective planning client haunted by 2022 losses. Every sentence must stay inside the lines.",
        choices: [
          { type: "Empathetic Reframe", say: "2022 broke a lot of people's trust in plans that were supposed to be conservative — and you're right that no honest professional promises protection. Can I ask what 'safe enough' would have to mean for you now: preserved principal, income you can't outlive, or something else?", fb: "Validated without a single performance claim and redefined 'safety' on his terms — the compliant way to open a planning conversation.", s: { d: 12, t: 13, o: 8 }, reply: "Preserved principal, mostly. I watched 30% evaporate and nobody warned me the 'balanced' fund wasn't balanced for MY age. Income later matters, but first: never watch that again. So what can you actually promise me? And be careful — I'll be checking your words against the regulator's." },
          { type: "Premature Pitch", say: "Our planning process uses downside-protected strategies — structured products that participate in gains while protecting principal in down years.", fb: "Product pitch with 'protecting principal' as the hook — absolute-protection language in a planning conversation is exactly what regulators and skeptics both pounce on.", s: { d: -9, t: -6, o: -10 }, reply: "'Protecting principal' — protect, or 'generally protect subject to issuer terms and conditions'? I've read those brochures. Every word you say from here, I'm checking against the fine print. You just started three words behind." },
          { type: "Diagnostic Question", say: "Help me understand the damage properly: was it a fund mix that didn't match your timeline, advice that ignored your risk tolerance, or no advice at all — a 401k default doing the damage? The fix differs completely depending on which one it was.", fb: "Diagnosing the SOURCE of the trust break instead of promising against it. Strong discovery, and fully compliant — you said nothing that sounds like a guarantee.", s: { d: 13, t: 10, o: 7 }, reply: "No advice at all. Everything sat in a 2020 'moderate' fund I never rebalanced, and the 'advisor' at the bank was a product salesman who moved me into an annuity with a 7-year surrender. That's the real wound — I paid fees to be locked in. So test me: what do YOU sell?" },
          { type: "Defensive Pushback", say: "Well, 2022 hurt nearly every balanced strategy — that was a once-in-a-decade rate cycle, not an advisory failure.", fb: "Explained away the trauma with market context before he finished telling the story. Tone read as 'your loss was normal, stop personalizing it.'", s: { d: -5, t: -10, o: -4 }, reply: "Once-in-a-decade doesn't refund my 30%. I know what 2022 was — I lived it, everyone did. What I lost was also my faith in 'professionals,' and you're doing a marvelous job keeping it lost. Slow down and ask me something." }
        ]
      },
      {
        context: "He asks the trap question directly: 'What do you sell?' — the compliance minefield is live.",
        choices: [
          { type: "Empathetic Reframe", say: "Straight answer: a planning engagement, not products — a written plan with your allocation, withdrawal strategy, and tax picture, reviewed quarterly. Where implementation needs a product, it's disclosed separately with fees, and I hold your state's licenses — you can verify both before we go further. No promise of returns survives this desk; promises of PROCESS and DISCLOSURE do.", fb: "Answered the trap with structure: planning-not-product, verifiable credentials, disclosed fees, and an explicit no-returns-promise line. This is what compliant selling sounds like.", s: { d: 13, t: 12, o: 11 }, reply: "Now THAT I can check — license number, disclosure form, fiduciary status. Yes, I will verify all of it tonight, so don't be surprised. Process and disclosure, no return promises — say that again at the end when I ask, because I will ask." },
          { type: "Premature Pitch", say: "We manage assets under a tiered fee — and our clients in 2023 recovered everything 2022 took, most accounts are up double digits since.", fb: "Past-performance claims as reassurance — the single most regulated sentence in financial services, used as a selling point to a trauma survivor who just announced he checks fine print.", s: { d: -10, t: -8, o: -12 }, reply: "'Up double digits since' — past performance, forward-looking implication, exactly what the disclosure rules say you shouldn't imply. I've read enough prospectus to quote you chapter and verse. That sentence alone ends this call unless you walk it back and explain why it was wrong." },
          { type: "Diagnostic Question", say: "Fair question, and here's the fair test back: what would you NEED to hear — and NOT hear — for this conversation to continue? Build my compliance line for me; you know exactly what burned you.", fb: "Let the client define the rules of engagement after he's been burned — smart, compliant, and it surfaces his real tests. You'll be held to everything he lists.", s: { d: 11, t: 9, o: 8 }, reply: "Fair. Rules: no return promises, ever. Fees before products. If you recommend anything, I get the 'what happens if I say no' version too. And no 'safe' — that word is banned until I've seen the actual holdings. Agree to those and we proceed." },
          { type: "Defensive Pushback", say: "I've been doing this twenty years — you can check my record, but I don't appreciate being cross-examined like a defendant on my own discovery call.", fb: "Took the skepticism personally and made it about your dignity. He told you his last 'professional' sold him a surrender-locked annuity — being checked IS the product here.", s: { d: -4, t: -11, o: -6 }, reply: "Twenty years and thin skin don't go together in this business. The annuity salesman had twenty years too, and a golf trophy. If being verified offends you, you've answered my real question. Careful with the next sentence." }
        ]
      },
      {
        context: "His rules are set: no return promises, fees first, full alternatives, no 'safe'. Diagnose the actual planning gap.",
        choices: [
          { type: "Diagnostic Question", say: "Those rules go in our first letter — agreed. Now the gap: you're 58, retiring at 62 per the intake. What's actually written down today — a real allocation plan, a withdrawal sequence, a tax map for the rollover — or is it all in your head and the bank's annuity? What exists on paper right now?", fb: "Separated 'what exists on paper' from 'what feels handled' — the classic pre-retiree gap, and the diagnosis that defines the engagement.", s: { d: 14, t: 11, o: 9 }, reply: "On paper? The annuity contract and a Vanguard login. The 'plan' is a number in my head — $1.4 million sounds like enough until I try to write down how it becomes income without a tax surprise. Nobody's ever mapped the rollover, the bracket timing, any of it. That's the void, isn't it?" },
          { type: "Empathetic Reframe", say: "That's the void most pre-retirees live in — the number feels safe because it's large, but large isn't a plan, and the annuity made sure the fees were real even when the plan wasn't.", fb: "Good line and true — but it's commentary. The diagnosis (paper vs. head) was already stated by him; you echoed instead of moving to the map.", s: { d: 8, t: 11, o: 5 }, reply: "Large isn't a plan — write that on my file, it's true. So what does the plan actually contain when YOU build one? Speak in contents, not philosophy — my head is full of philosophy already." },
          { type: "Premature Pitch", say: "The plan covers all of that — allocation, withdrawals, taxes — and we typically reduce client tax drag by 15–20% in year one through strategic restructuring.", fb: "A percentage outcome promise on tax savings — softer than a return claim but still a number he can hold you to, in the most regulated conversation possible.", s: { d: -7, t: -5, o: -8 }, reply: "'Typically reduce 15–20%' — typical based on whose tax situations? My bracket isn't your average. You did so well for two turns and then reached for a number like everyone does. Keep percentages out of your mouth unless they're MY numbers computed in front of me." },
          { type: "Defensive Pushback", say: "You can't map taxes without knowing my full situation — but honestly, at $1.4M the annuity surrender might be worth eating, we'd model it.", fb: "'Worth eating' is a product recommendation made before diagnosis, fees, or alternatives — three of HIS OWN rules broken in one sentence. He will catch it.", s: { d: -8, t: -9, o: -10 }, reply: "Stop. Rule two was fees before products, rule three was alternatives — and you just told me to eat a surrender charge before knowing my bracket or my timeline. You broke your own rulebook in one breath. That's exactly how the bank guy operated. Explain yourself." }
        ]
      },
      {
        context: "The engagement itself: $7,500 flat-fee planning engagement, no AUM upsell. Price it against the void, under his rules.",
        choices: [
          { type: "Empathetic Reframe", say: "Under your rules, here it is plainly: $7,500 flat fee for the written plan — allocation mapped to your actual timeline, withdrawal sequence, rollover and bracket timing, annuity surrender analysis with THREE options including 'do nothing,' each with fees shown. No asset management upsell attached; the plan stands alone. If you want implementation help after, that's a separate conversation with separate disclosure. Does a flat fee change the feeling of this?", fb: "Flat fee, alternatives INCLUDING do-nothing, separated implementation — every one of his rules honored structurally, not just verbally. Textbook compliant offer.", s: { d: 12, t: 12, o: 13 }, reply: "Three options including do-nothing — that's the one nobody ever shows me. Flat fee answers the fee-before-product rule. And no upsell attached means the plan isn't bait. Print the fee schedule and the three-option model — if the surrender math is honest, we're close. One question left, and you know what it is." },
          { type: "Premature Pitch", say: "The engagement's $7,500 — and most clients roll into our management platform afterward at 0.85%, which typically pays for the planning fee within two years.", fb: "Attached the upsell INTO the price justification — his rule was the plan stands alone, and 'typically pays for' is another forward-looking number in a no-promises conversation.", s: { d: -8, t: -6, o: -9 }, reply: "There it is — the plan is bait for the platform. 'Typically pays for itself' is a promise wearing a costume. Rule two, broken with a percentage. I said the plan stands ALONE — you agreed and then attached a net. One more strike and I'm doing this with a robot advisor instead." },
          { type: "Diagnostic Question", say: "Before the fee schedule — what's your timeline for deciding: is this a this-week decision or a this-month one? And does anyone else need to see the plan — spouse, CPA, the kids you mentioned in intake?", fb: "Right questions for decision process and stakeholders — though placed before stating the full terms, it slightly dodges the price moment he was owed.", s: { d: 9, t: 7, o: 6 }, reply: "This month; my CPA reviews everything, and my son sits in on anything over $5k since the annuity incident. So whoever I hire meets the family committee. Price is fine if the structure is clean — you got ahead of yourself asking about timeline before finishing the terms." },
          { type: "Defensive Pushback", say: "Flat fee means flat fee — I don't negotiate planning fees, and at your net worth haggling over $7,500 is beneath the decision.", fb: "Unprovoked price rigidity plus a wealth-shaming jab. Nobody haggled — and 'beneath the decision' tells a burned client you're sensitive about money, the one thing he's watching.", s: { d: -5, t: -10, o: -6 }, reply: "Beneath the decision? My net worth wasn't built by people who spent it carelessly. Nobody asked for a discount — I asked for the structure, and you answered with pride. Watch how quickly confidence becomes arrogance; the bank guy had the same tell." }
        ]
      },
      {
        context: "Final turn — 'You know what it is.' The compliance promise test he announced in turn two. Deliver it exactly.",
        choices: [
          { type: "Empathetic Reframe", say: "You asked me to repeat it at the end, so here it is: process and disclosure — no promise of returns ever leaves this desk. License number, Form ADV, and fee schedule in your inbox within the hour; your CPA and your son get copies of whatever you forward. Thursday, both of them present, I answer every 'what happens if I say no' before I recommend anything. If that sentence ever changes in a follow-up email, you fire me on the spot. Deal?", fb: "Repeated the exact promise he demanded, invited the stakeholders, pre-offered the 'say no' alternative, and made the promise falsifiable. The trap question was never a trap — it was a test you just passed.", s: { d: 10, t: 13, o: 14 }, reply: "Deal — and I'll hold the email up against what you just said, word for word. Thursday, 10am, full committee. For what it's worth: the bank guy failed that exact test in four minutes, and you're the first one who treated the rules like they were yours. The plan had better be as clean as the pitch." },
          { type: "Diagnostic Question", say: "Before the recap — any final concerns you want addressed in writing Thursday: the surrender timing, the son's role, the CPA's tax questions? Give me the list now and the plan arrives with answers already in it.", fb: "Nice move collecting objections for the committee packet — though you left HIS announced test hanging. He asked you to repeat the promise at the end; skipping it reads as dodging the one thing he primed.", s: { d: 8, t: 7, o: 6 }, reply: "List: surrender timing, my son's authority line, CPA questions — all fair. But you skipped something YOU promised to do. I said you'd repeat the no-returns line at the end. You didn't. That was the test, and it just got harder. Say it now." },
          { type: "Premature Pitch", say: "Deal — and when the plan's done in a few weeks, we should talk about the estate documents too, that's usually $2,400 more and people your age regret skipping it.", fb: "Cross-sell in the trust handshake, with a fear nudge ('people your age regret') as the lever. He announced he'd be listening for exactly this; the committee will hear about it.", s: { d: -9, t: -7, o: -11 }, reply: "'People your age' — the annuity guy said that too, right before the rider upsell. I hand you a trust handshake and you pocketed it for a $2,400 add-on. The plan first. The estate talk, if it ever happens, happens because my CPA asks, not because you nudged. We just went backward two turns." },
          { type: "Defensive Pushback", say: "I already said no return promises — do you need me to recite it in writing, notarized? At some point you either extend some trust or this is theater.", fb: "Mocked the exact ritual he primed you for. The theater WAS the product — performing the promise IS how a burned client buys again. You failed the test you knew was coming.", s: { d: -6, t: -12, o: -8 }, reply: "Notarized? No — spoken, like you said you would, at the end, when I asked. The ritual isn't theater; it's the only proof I have that you'll keep rules when I'm not watching. The bank guy also got tired of my 'rules.' Consider this the last free lesson: perform the promise, or don't take the meeting." }
        ]
      }
    ]
  };

  /* ---------------- Question bank ---------------- */
  const questions = [
    { stage: "Situation", q: "Walk me through how leads flow in today, from first touch to signed.", why: "Opens the map before you hunt for the wound." },
    { stage: "Situation", q: "What does your team look like right now — who owns sales, who owns delivery?", why: "Reveals capacity and where the bottleneck actually sits." },
    { stage: "Situation", q: "What have you tried already to fix this?", why: "Maps failed attempts so your offer doesn't repeat them." },
    { stage: "Situation", q: "If we worked together, what would your team be doing differently in 30 days?", why: "Forces them to visualize implementation, not just outcomes." },
    { stage: "Situation", q: "How is this problem showing up week to week right now?", why: "Turns a stated goal into a lived, current pain." },
    { stage: "Pain / Cost", q: "When that breaks, what does it cost you — in deals, in hours, in stress?", why: "Opens the cost-of-inaction calculation." },
    { stage: "Pain / Cost", q: "Roughly how many opportunities slip per month because of this?", why: "Gets a countable number you can multiply later." },
    { stage: "Pain / Cost", q: "What happens to the business if this is still unsolved two quarters from now?", why: "Projects the pain forward — the 'do nothing' scenario." },
    { stage: "Pain / Cost", q: "You mentioned [their exact words] — how long has that been going on?", why: "Mirrors their language while dating the problem." },
    { stage: "Pain / Cost", q: "How much have you already spent trying to solve this?", why: "Proves the pain is real and sets up sunk-cost clarity." },
    { stage: "Urgency", q: "What's making now the time to change this, versus six months ago?", why: "Finds the trigger event — triggers beat follow-ups." },
    { stage: "Urgency", q: "Is there a date or event that makes waiting more expensive than moving?", why: "Anchors a deadline to their world, not your calendar." },
    { stage: "Urgency", q: "If we start, what needs to be live before your next [launch / quarter / board meeting]?", why: "Converts urgency into an implementation timeline." },
    { stage: "Urgency", q: "What happens if you do nothing until next quarter?", why: "Makes the default path visibly costly." },
    { stage: "Decision", q: "Besides yourself, who else weighs in on a decision like this?", why: "Surfaces the real decision-making unit early." },
    { stage: "Decision", q: "How do you usually make these calls — solo, together, or with a review step?", why: "Reveals process so your close matches their workflow." },
    { stage: "Decision", q: "When you've made investments like this before, what made you say yes?", why: "Uncovers their personal yes-criteria for the reframe." },
    { stage: "Decision", q: "What would need to be true for you to feel confident deciding this week?", why: "Defines the finish line for the whole call." },
    { stage: "Decision", q: "If the plan answers your main concern, is there any reason we shouldn't start on [date]?", why: "Pre-close: tests commitment before the formal ask." }
  ];

  /* ---------------- Objection cards (V→I→R→C) ---------------- */
  const objectionBank = [
    {
      id: "o1",
      label: "Price / ROI",
      objection: '"It\'s too expensive." / "I don\'t see how this pays for itself."',
      v: "\"That makes sense — $12,000 should be a real decision, not an impulse. I'd be concerned if you didn't weigh it.\"",
      i: "\"Quick check: is the concern the total number, the cash-flow timing, or whether it'll actually produce the result?\"",
      r: "Return to their cost-of-inaction figure. Value doubt → their math. Cash timing → structured payments aligned to revenue cycles. Priority → compare against what they already fund that isn't working.",
      c: "\"If we've solved the real concern — total, timing, or proof — are you ready to move to terms?\""
    },
    {
      id: "o2",
      label: "Partner / Spouse / Team",
      objection: '"I need to talk to my partner (or my team) first."',
      v: "\"Absolutely — anyone investing at this level should loop in the people it affects.\"",
      i: "\"What do you think they'll want to see most: the numbers, the timeline, or the risk if it doesn't work?\"",
      r: "Offer a 15-minute joint call, a one-page forwardable summary, or coach your champion through the exact talking points. Make the partner conversation easy instead of leaving it to memory.",
      c: "\"If they're comfortable after that conversation, are you good to start on [date]?\""
    },
    {
      id: "o3",
      label: "Bad timing",
      objection: '"The timing isn\'t right — maybe next quarter."',
      v: "\"That's fair — forcing a start when your team is heads-down rarely ends well.\"",
      i: "\"Is the timing issue cash-flow, team capacity, or an internal deadline you're protecting?\"",
      r: "Capacity is often what the engagement is built to fix; cash windows can be structured; internal deadlines can be planned around with a phased start. If timing is truly immovable, agree a concrete re-entry date.",
      c: "\"So we pause until [date] and hold a decision call at 10am that day — shall I send the invite now?\""
    },
    {
      id: "o4",
      label: "I need to think about it",
      objection: '"I need to think about it."',
      v: "\"Of course — a considered yes beats a rushed one. Better for both of us.\"",
      i: "\"So I can be useful while you think: what specifically do you want to mull over — the fit, the price, or the timing?\"",
      r: "Handle the one thing they name: fit → recap the diagnosis and pillars; price → the ROI math and payment structures; timing → the start plan and next checkpoint.",
      c: "\"If we solve that, are you good to decide on our call [day/time]?\" — book it before you hang up."
    },
    {
      id: "o5",
      label: "We've tried something like this",
      objection: '"We already tried a course / agency / hire and it didn\'t work."',
      v: "\"That's exactly why I asked — I'd rather know what happened than pretend every solution is the same.\"",
      i: "\"What part actually worked, and what part fell apart first?\"",
      r: "Name the structural difference: ongoing accountability vs. one-off content, embedded implementation vs. handoff, pilot scope vs. big-bang. Never bad-mouth the previous provider.",
      c: "\"So the gap was [their words] — and that's precisely what this engagement owns. Fair?\""
    },
    {
      id: "o6",
      label: "Comparing other proposals",
      objection: '"We\'re also looking at another vendor — they\'re cheaper."',
      v: "\"You should compare — a decision like this deserves a real evaluation.\"",
      i: "\"Beyond price, what are the criteria your committee is actually scoring on?\"",
      r: "Get the rubric, then build the delta against it: outcome model, implementation risk, week-by-week scope. Equip your champion with a forwardable comparison — they're selling internally whether you help or not.",
      c: "\"If outcome and risk favor us, is the $4k delta defensible to your committee?\""
    },
    {
      id: "o7",
      label: "Send me a proposal / email",
      objection: '"Looks interesting — send me a proposal and I\'ll review it with the team."',
      v: "\"Of course — a document your team can review is part of any real process.\"",
      i: "\"So it does its job when you circulate it — what are the two or three things your team will want answered before anyone says yes?\"",
      r: "A proposal without their criteria is a brochure. Build it around the questions the review will ask: cost of the problem (their numbers), outcome path, implementation risk, timeline. And pair the document with a date: a proposal with no decision meeting attached is a polite exit.",
      c: "\"I'll send it Thursday, built around those criteria — and we already have the decision call on the 14th. If the pages answer the team, we decide then. Still good?\""
    },
    {
      id: "o8",
      label: "Can you guarantee results?",
      objection: '"Will you guarantee I get the result? I need certainty before I spend this."',
      v: "\"At this level you should demand certainty — anyone who shrugs at that question hasn\'t sold honestly.\"",
      i: "\"And to build the guarantee around the right thing: which part worries you most — whether the system works, or whether you\'ll have the time to execute it?\"",
      r: "Never guarantee outcomes you don\'t control — that\'s how income-claim lawsuits start. Guarantee what IS yours: deliverables, response times, checkpoint reviews, and a defined remedy if agreed milestones slip. Then tie the outcome to their measured effort so the responsibility is shared honestly.",
      c: "\"So here\'s what I\'ll guarantee in writing: [deliverables and checkpoints] — and the result follows when we both hold our side. Can you commit your hours the same way?\""
    },
    {
      id: "o9",
      label: "We\'re hiring in-house instead",
      objection: '"We\'re planning to just hire someone in-house for this."',
      v: "\"That\'s a legitimate strategy — an in-house owner can be exactly the right long-term answer.\"",
      i: "\"Can I ask the timeline? Is the hire already posted, or is this the direction you\'re heading while the problem keeps costing you?\"",
      r: "In-house and your offer usually solve different halves: hires take 2–3 months to source and ramp, and they still need systems and playbooks on day one. Position the offer as the bridge — the system your hire inherits — not a competitor to the hire. If the role is posted and live, offer to train their new hire as part of the engagement.",
      c: "\"So the realistic option: we install the system now and hand it to your hire with playbooks when they start — or the problem runs three more months while you search. Which timeline serves you?\""
    },
    {
      id: "o10",
      label: "The market is slow right now",
      objection: '"The timing is bad — our market/industry is slow this quarter."',
      v: "\"A slow market changes the math, and pretending otherwise would be dishonest.\"",
      i: "\"Slow quarter for revenue, or slow for everything? And when your competitors lose pace — do they cut spend first, or pick up the customers others drop?\"",
      r: "Slow markets are when share is redistributed — the buyers who keep building absorb the demand the hesitant release. Reframe from market-wide spend to share-of-a-smaller-pie, and use their own history: the last slow quarter they pushed through vs the one they sat out.",
      c: "\"So the honest question: do you want to be set up when demand returns — or start building after everyone else already did? Which one is this decision?\""
    }
  ];

  /* ---------------- Starter scripts ---------------- */
  const starterScripts = [
    {
      id: "scr1",
      name: "Discovery Open & Agenda",
      builtin: true,
      body: "Hi [Prospect Name], good to meet you — thanks for making the time.\n\nWe have 45 minutes. Here's what I suggest: first, I'd like to understand where things stand now with [Main Bottleneck] and what you've already tried. Then I'll walk you through exactly how we'd get to [Target Outcome] — including [Timeline] and investment. If it's a fit, we'll talk next steps. If it's not, I'll tell you straight.\n\nDoes that agenda work for you?\n\nGreat. Start simple: walk me through how things flow today — from first touch all the way to [Target Outcome]."
    },
    {
      id: "scr2",
      name: "Price Presentation & Payment Walkthrough",
      builtin: true,
      body: "Let me say this back first: you described [Main Bottleneck] as costing you real opportunities every month, and you've tried [their past attempts] without it holding. The goal is [Target Outcome] inside [Timeline].\n\nHere's how we'd close that gap — [Offer Name] covers the pieces that map directly to that: [pillar 1], [pillar 2], and [pillar 3].\n\nThe investment for [Offer Name] is [Price] — paid in full, or structured across payments aligned to your revenue cycle. Most clients in your situation pick the structure that keeps cash in the business while the work ramps.\n\nWhich fits your cash flow better?"
    },
    {
      id: "scr3",
      name: "Follow-Up — Prospect Needs Time",
      builtin: true,
      body: "Hi [Prospect Name] — following up on our call about [Target Outcome].\n\nRecap in your words: [Main Bottleneck] was the core issue, roughly [quantified cost] a month if it stays unsolved, and [Offer Name] was built for exactly that — live by [Timeline].\n\nOne resource for the specific thing you wanted to think over: [asset tied to their named blocker].\n\nYou suggested we reconnect on [date] at [time] — I'll send an invite for that. If anything changes before then, reply here and I'll answer same day.\n\nTalk soon,\n[Your Name]"
    },
    {
      id: "scr4",
      name: "Decision Call Opener (Post-Follow-Up)",
      builtin: true,
      body: "[Prospect Name], thanks for the time. Before we dive in: since we last spoke, has anything changed — priorities, budget, or who's involved in the decision?\n\nGood. Then let's pick up exactly where we left off: the open question was [named blocker]. Here's what I've put together for that…\n\nIf that answers it, my recommendation is to start [date]. Any reason we shouldn't?"
    },
    {
      id: "scr5",
      name: "DM → Booked Call (3-Message Arc)",
      builtin: true,
      body: "Message 1 — context, no pitch:\nHey [Prospect Name] — you mentioned [Main Bottleneck] in your last post. One thing I\'d look at first: [one specific, useful observation]. Happy to share more if useful.\n\nMessage 2 — one question:\nWhen you say [their words for the problem] — is it [option A], or more [option B]? (One question per message — let them answer before anything else.)\n\nMessage 3 — the invite:\nThis sounds worth 20 minutes. I have [Day] [time] your time or [Day] [time] your time — either work? I\'ll send a 3-line agenda so we both know what the call decides."
    },
    {
      id: "scr6",
      name: "Audition / Mock-Close Opener",
      builtin: true,
      body: "Happy to run the call. Since we have [Timeline], here\'s how I\'d like to use it: first a couple of minutes on what\'s happening with [Main Bottleneck] now, then walk through what getting to [Target Outcome] looks like — and if it\'s a fit, we\'ll talk next steps. Fair?\n\n(Mid-call, on any test objection: validate → isolate before reframing.\nFinal turn: recap their numbers, state the price once, ask for the decision directly. Auditions are scored on the ask, not the close.)"
    },
    {
      id: "scr7",
      name: "Recap Email (Send Within the Hour)",
      builtin: true,
      body: "Subject: [Offer Name] — recap and next step\n\nHi [Prospect Name], thanks for the time today. Here's everything in your words, so nothing gets lost between us:\n\n• Where you are now: [Main Bottleneck], costing roughly [their number] per [month/quarter].\n• What you've tried: [their past attempts] — and why it didn't hold.\n• The goal: [Target Outcome] inside [Timeline].\n• What I'd recommend: [Offer Name] — [one sentence tying it to their gap].\n• Investment: [Price], structured as [payment option].\n\nOpen question from the call: [the objection they raised]. [One sentence addressing it honestly.]\n\nNext step: [agreed call] on [date/time their zone]. If anything above misstates your situation, correct me — the plan only works if it's built on your words."
    },
    {
      id: "scr8",
      name: "Follow-Up Nudge (Day 2–3, Asset Attached)",
      builtin: true,
      body: "Subject: The [named blocker] number we didn't finish\n\n[Prospect Name], one thing I promised: [asset — ROI model / one-pager / case study from their industry], attached.\n\nThe relevant line for you: [one specific takeaway tied to their stated blocker].\n\nYou mentioned [their objection — timing, partner, proof]. [One sentence that moves it: new information, not pressure.]\n\nWe'd said [agreed next call, date/time]. Still good? If the date's wrong, send two that work and I'll be at one of them."
    },
    {
      id: "scr9",
      name: "Breakup Email (Day 7–10, Last Touch)",
      builtin: true,
      body: "Subject: Closing your file — one question\n\n[Prospect Name], I don't want to be the vendor that keeps pinging you. I'll close your file Friday unless you tell me otherwise.\n\nLast useful thing from me: [one final genuinely useful observation about their situation — the best for last].\n\nIf the timing was the issue and this becomes live again next quarter, reply 'quarter' and I'll send the re-entry option — no pitch attached. If it was something my proposal missed, one line back and I'll fix how we present it. Either way, you have my best.\n\n(The breakup email works because it's true. If you'll actually keep chasing, don't send it — integrity is the mechanism.)"
    },
    {
      id: "scr10",
      name: "Referral Ask (After a Win or a Clean No)",
      builtin: true,
      body: "Subject: Small ask\n\n[Prospect Name], you don't owe me a thing — you said no cleanly and told me exactly why, which genuinely helps.\n\nOne small ask: you mentioned [peer/colleague/network] runs into [same problem]. If you think they'd want the same straight conversation we had — no deck, no pressure, just the math — I'd value an introduction. And if they buy, I'll do [reciprocal gesture: extend your review window / add the audit month] for you.\n\n(A clean no handled with dignity is a referral three months later — this email is how you collect it.)"
    }
  ];

  const scriptVars = [
    { token: "[Offer Name]", placeholder: "e.g. ScaleOps Sales System" },
    { token: "[Price]", placeholder: "e.g. $4,500 / mo" },
    { token: "[Target Outcome]", placeholder: "e.g. 15 qualified calls per week" },
    { token: "[Timeline]", placeholder: "e.g. 90 days" },
    { token: "[Main Bottleneck]", placeholder: "e.g. 48-hour lead response time" }
  ];

  /* ---------------- Sample conversations (real-life examples) ---------------- */
  // line: { w:"p"|"c", t:"text", note:"coach annotation" (optional) }
  const conversations = [
    {
      id: "cv1",
      title: "Coaching Program — Full Discovery to Close ($6k)",
      category: "Full calls",
      channel: "Video call",
      offer: "Momentum Coaching — $6,000",
      take: "Agenda → diagnosis in their numbers → tailored plan → price stated once → direct ask. The whole call in five moves.",
      lines: [
        { w: "c", t: "Thanks for making time, Jordan. We've got 40 minutes — here's what I'd suggest: five minutes on where the pipeline actually stands, the rest on what getting to 15 qualified calls a week looks like. If it fits, we'll talk next steps; if it doesn't, I'll tell you straight. Fair?", note: "Agenda with permission and an exit — control offered, not imposed." },
        { w: "p", t: "Fair. Though honestly the pipeline is a mess right now." },
        { w: "c", t: "Messy how — not enough leads coming in, or leads coming in but not converting?" },
        { w: "p", t: "Second one. I get maybe 60 leads a month from ads, and I close… four? Five on a good month." },
        { w: "c", t: "So roughly a 7% close rate. And what's a new client worth to you, on average?" },
        { w: "p", t: "About $4,200 for the first engagement, and most stay for a second." },
        { w: "c", t: "So each point of close rate is roughly $2,500 a month you're already paying to generate. Going from 7 to 12 would be about $12k monthly in booked work. What have you tried to fix the conversion side so far?", note: "Cost of inaction computed from THEIR numbers — this is the hinge of the whole call." },
        { w: "p", t: "A course, some scripts from YouTube. My calls feel… rambly. I talk too much when they ask about price." },
        { w: "c", t: "That's specific and fixable. Here's what the program covers for exactly that: the discovery frame so calls have a spine, the price presentation with silence practice — which is your named leak — and weekly call reviews for the 90 days. The investment is $6,000, paid in full or three times $2,200. Which fits better?", note: "Offer tailored to the two things she named, price stated once, then a choice question — no rambling." },
        { w: "p", t: "Three payments, probably. But — $6,600 total is real money. What if I don't keep up?" },
        { w: "c", t: "Honest answer: the people who don't keep up stop attending week three. So let's put the guardrail in writing — if you attend eight of the twelve reviews and your close rate hasn't moved at least three points, we extend a month free. I can promise the structure; the reps have to be yours. Can you give the calls one hour a day for 90 days?", note: "Guarantee scoped to what she controls, effort requirement made explicit — expectation-setting that prevents refunds." },
        { w: "p", t: "I can do that. Okay — three payments, and let's start Monday." },
        { w: "c", t: "Done. Payment link in ten minutes, first session Monday 10am your time, and you'll get the discovery frame tonight so Monday is practice, not orientation. Welcome aboard, Jordan." }
      ]
    },
    {
      id: "cv2",
      title: "B2B Sales-Ops Retainer — The Skeptical Founder",
      category: "Full calls",
      channel: "Video call",
      offer: "ScaleOps retainer — $4,500/mo",
      take: "When the buyer has been burned, dig the wound before differentiating — then answer with process, not adjectives.",
      lines: [
        { w: "p", t: "Full disclosure — I've been through two 'we'll handle your pipeline' promises. My guard is up. Why are you different?" },
        { w: "c", t: "You shouldn't take my word for that — the last people said it too. Can I ask what actually broke: the deliverables, or how they communicated when things went wrong?", note: "Refused the differentiation trap; diagnosed the burn instead." },
        { w: "p", t: "Communication. Month one was fine, then reporting went monthly, then silence. I found out we missed 20 leads from their own dashboard." },
        { w: "c", t: "That's a visibility failure, not a sales failure. So here's how we're structured against exactly that: you get a live dashboard — booked calls, show rate, response times — updated daily, plus a Friday 15-minute call that happens even when nothing's wrong. Especially then. And month-to-month after month three; you're never trapped." },
        { w: "p", t: "And if the numbers don't move?" },
        { w: "c", t: "Then the Friday calls get uncomfortable, in front of both of us, with the data on screen. I'd rather earn month four than renew by inertia. What would you need to see in the first 30 days to know it's working?", note: "Held the accountability frame and handed him the success bar." },
        { w: "p", t: "Response time under an hour, and at least 12 booked calls by week four. Realistically." },
        { w: "c", t: "Then let's write those two numbers into the scope as the 30-day gate. The retainer is $4,500 a month, three-month start, month-to-month after. If the gate misses, month four is free while we fix it — that's in the agreement. Want me to send it today with those terms in bold?" },
        { w: "p", t: "Send it. I'll have it signed by Thursday if it says what you just said." }
      ]
    },
    {
      id: "cv3",
      title: "Solar Homeowner — Trust Beats Payback",
      category: "Full calls",
      channel: "In-home visit",
      offer: "Residential solar — $28,400",
      take: "Find the real objection under the rational one. Payback was the surface; workmanship trust was the deal.",
      lines: [
        { w: "p", t: "I'll save you time — solar payback is eight years and I've been burned by two installers already." },
        { w: "c", t: "Eight years is the honest average, so I won't insult you with a six-year brochure. Which of the two installs went wrong — the equipment, or the crew on the roof?" },
        { w: "p", t: "The crew. The first company subcontracted, the second quoted my roof from a satellite photo without ever climbing it." },
        { w: "c", t: "Then the roof is the real question, isn't it — how old is it, and has anyone been up there to see what panels would mount to?" },
        { w: "p", t: "Fourteen years, original shingles. Nobody's checked. What happens if I need shingles in five years — does the whole array come off?" },
        { w: "c", t: "It comes off, yes — so let's price that risk instead of hoping. Our process: structural inspection first with photos you keep, a roofer's written condition sign-off before any contract, and removal-and-reinstall capped at $2,500 in the contract itself — not 'priced later.'", note: "Converted the nightmare scenario into a capped, written term — the trust answer." },
        { w: "p", t: "Capped in writing. That's the first time anyone's answered the five-year question." },
        { w: "c", t: "So the system's $28,400 with all of that included. Against your $335 summer bill rising 7% a year, year-one utility cost is about $3,700 — the payback math you came in with, now with the risk capped. Cash or financing — want both modeled side by side?" },
        { w: "p", t: "Both. And one more thing — my wife handles the big purchases. She'll want the roof story first." },
        { w: "c", t: "Then she gets one packet: inspection photos, the capped clause on page one, both payment models against the bill. Tuesday or Thursday evening — fifteen minutes with both of you, her questions first. Which day?" }
      ]
    },
    {
      id: "cv4",
      title: "Med-Spa Retainer — Selling With the Claim-Gate",
      category: "Full calls",
      channel: "Video call",
      offer: "Patient-accelerator retainer — $18,000/90d",
      take: "In regulated niches, the gatekeeper IS the sale. Build the compliance process with them, not around them.",
      lines: [
        { w: "p", t: "The last agency nearly wrecked this practice — discount promos and 'dramatic results' claims my lead injector refused to honor." },
        { w: "c", t: "Then your injector is the compliance officer an agency should have listened to. How do we work with her gate: does she pre-clear every ad claim, or does she veto after they run?" },
        { w: "p", t: "She should pre-clear. The last ones hid copy from her until it ran." },
        { w: "c", t: "So the process is built on her sign-off: every claim pre-cleared weekly, results language stays 'typical range', before-and-afters only with signed consent and unretouched frames. She reviews copy weekly — would she rather do that Tuesday or Thursday?", note: "Made the gatekeeper a stakeholder with a named role and a meeting." },
        { w: "p", t: "Weekly works. So without the hype — what actually fills chairs?" },
        { w: "c", t: "Your own numbers: you said 90 regulars out of 600 in the book, and regulars run $2,800 to $3,400 a year. The engine targets the 510 drifters — consultation-first ads, injector-gated copy, rebooking sequences, and a win-back lane. Moving 50 drifters into regulars is $140k-plus of annual recurring, against the $18,000 build." },
        { w: "p", t: "Fifty converts pays for it four times over. Send the scope — with the claim-gate process as its own line, visible. And my injector gets a veto." },
        { w: "c", t: "She gets the veto and the meeting: Thursday, both of you, her questions first — nobody vetoes what they haven't interrogated. SOW tonight, gate section on page one." }
      ]
    },
    {
      id: "cv5",
      title: "SaaS AE — Discovery to Demo to Committee",
      category: "Full calls",
      channel: "Video call",
      offer: "Ops platform — $18,000/yr",
      take: "Enterprise structure: quantify with the champion, pre-handle the CFO's criteria, leave with a mutual action plan.",
      lines: [
        { w: "c", t: "Before I show you anything — you said handoffs between sales and delivery are breaking. Where does it break most: missed handoffs, rework, or late kickoffs?" },
        { w: "p", t: "Late kickoffs. Eight of twelve launches ran two weeks late last quarter, and three accounts walked over 'disorganized start' last year." },
        { w: "c", t: "Three churned accounts with a named cause — that's the line your CFO sees every quarter without its cause attached. When she eventually sees this, what bar does an $18k spend need to clear in her model: payback period, churn impact, or something else?" },
        { w: "p", t: "Payback inside two quarters, and a named owner for the change. She's predictable that way." },
        { w: "c", t: "Then let's design for both: the platform's kickoff templates cut late launches by mapping handoffs, and you'd be the named owner with a dashboard she can audit. Can I show you the 12-minute version focused on kickoffs, then we'll build the plan she'd want to see?" },
        { w: "p", t: "Go." },
        { w: "c", t: "…that's the kickoff board, and that's the audit trail her team gets. If the demo answers the lateness problem, here's the path I'd propose: security review weeks one and two, pilot on two launches weeks three to six, kickoff week seven — every row with a name and a date. Who owns security on your side?", note: "Mutual action plan introduced as a path, not paperwork." },
        { w: "p", t: "That would be Dana herself, knowing her. Send the plan — I'll circulate it with the churn-cause note. Decision meeting Thursday week." },
        { w: "c", t: "I'll have both to you tonight, and I'll pre-fill the security packet in her format so review never becomes the delay. Thursday week it is." }
      ]
    },
    {
      id: "cv6",
      title: "Enrollment Call — Career Program ($3.5k)",
      category: "Full calls",
      channel: "Phone",
      offer: "Data-analytics career program — $3,500",
      take: "Enrollment calls close on fear of wasting years, not on curriculum features. Price the status quo in time, not dollars.",
      lines: [
        { w: "p", t: "I filled out the form but honestly I'm 90% sure I can't afford $3,500 right now." },
        { w: "c", t: "Noted, and we'll get to money honestly in a minute. First: you've been in warehouse ops six years and want into data — what made this the month you finally filled out the form?" },
        { w: "p", t: "They posted the automation notice. My whole section goes next year. I've watched two rounds of this happen to other people." },
        { w: "c", t: "So the real cost isn't the program — it's job-hunting in a shrinking section with a résumé that says 'warehouse.' Twelve months from now, which is worse: $3,500 spent, or another year of the same clock ticking?" },
        { w: "p", t: "When you say it like that… the year. Obviously the year." },
        { w: "c", t: "Then here's the honest structure: $3,500 total, but the placement-support phase doesn't start until month four — and you can split it three ways across the months you're still drawing full salary. The program assumes you're working while you study; it's nights and weekends by design. What's your week actually look like?", note: "Payment structure aligned to their cash-flow reality — timing solved, not price cut." },
        { w: "p", t: "Nights are free after eight. Weekends are mine." },
        { w: "c", t: "Then the schedule fits. $3,500 across three payments, cohort starts the 15th, and your placement advisor joins at month four as promised. One thing from you tonight: the intro module is 40 minutes — start it before bed so day one is momentum, not paperwork. In?" },
        { w: "p", t: "In. God, okay. In." }
      ]
    },
    {
      id: "cv7",
      title: "Objection Moment — 'It's too expensive'",
      category: "Objection moments",
      channel: "Video call",
      offer: "Pipeline rebuild — $12,000",
      take: "Isolate the money objection into one of three real concerns — total, timing, or proof — then answer only the real one.",
      lines: [
        { w: "p", t: "It's just… expensive. Twelve thousand is a lot of money, Marcus." },
        { w: "c", t: "It should cost real consideration — I'd be worried if you shrugged at twelve grand. So I answer the right question: is it the total number, the timing of it, or whether it actually produces the result?" },
        { w: "p", t: "Honestly? Whether it produces the result. The number I could find. It's the trusting-a-vendor-again part." },
        { w: "c", t: "Then the price was never the objection — proof is. Let's solve proof: week four gate with agreed deliverables, and if the pipeline rebuild misses the agreed mark, month five is free until it does. Written. Does that answer the trust question better than a discount would?", note: "Refused to discount against the wrong objection; re-anchored on a proof mechanism." },
        { w: "p", t: "A written gate… yes, actually. That's better than cheaper, honestly." },
        { w: "c", t: "Then $12,000 stands, the gate goes in the agreement, and we start the 15th. I'll send both tonight." }
      ]
    },
    {
      id: "cv8",
      title: "Objection Moment — 'I need to talk to my wife'",
      category: "Objection moments",
      channel: "Phone",
      offer: "Home services package — $9,800",
      take: "Never compete with the partner. Equip the conversation and join it — the partner is the second buyer, not the obstacle.",
      lines: [
        { w: "p", t: "Look, I like it. But Dana and I decide anything over five grand together, so… I need to talk to her." },
        { w: "c", t: "Of course — it's your house, both of you should own the decision. When you bring it up tonight, what's her first question going to be?" },
        { w: "p", t: "Honestly? 'Why now.' She'll think the gutter thing can wait another year like it has for three years." },
        { w: "c", t: "Then that's the question we answer with evidence, not enthusiasm: I'll put the fascia photos in the packet — the rot doesn't wait another year, that's measurable, not a sales line. Plus the two options side by side and the warranty terms. Then, if it helps, I'll take her questions directly — fifteen minutes, no pitch, Tuesday or Thursday. Which suits her?" },
        { w: "p", t: "She'll want the photos and she'll want to grill you. Thursday. She'll enjoy the grilling part more than she'll admit." },
        { w: "c", t: "I'll bring the photos and my best 'why now' answer. Packet tonight, Thursday 6pm. If the grilling goes badly, tell me straight — I'd rather fix the answer than lose the house." }
      ]
    },
    {
      id: "cv9",
      title: "Objection Moment — 'Send me a proposal' (email thread)",
      category: "Objection moments",
      channel: "Email",
      offer: "Consulting engagement — $15,000",
      take: "A proposal without their criteria is a brochure. Build it around the review questions, and attach the decision meeting.",
      lines: [
        { w: "p", t: "Thanks for the call — send over a proposal and we'll review it internally." },
        { w: "c", t: "Will do — and so it actually does its job when you circulate it: what are the two or three things the review will want answered before anyone says yes?", note: "The proposal got a job description before it got written." },
        { w: "p", t: "Honestly? Whether it pays back inside a year, and whether our team can maintain it without us becoming dependent on you." },
        { w: "c", t: "Then it's built around exactly those: page one is the payback model using the numbers from our call ($31k/mo gap, conservative ramp), page two is the handoff plan — your team runs it by month four, we stay on call only. Three pages, no adjectives. One thing on timing: proposal lands Wednesday — should I hold Thursday or Friday for the decision call, so the review has a date instead of drifting?" },
        { w: "p", t: "Friday, 10am. If the payback math holds up like you say, we can decide same day." },
        { w: "c", t: "Friday 10am it is. You'll have it Wednesday morning — if any number misstates what we discussed, correct me before the review, not after." }
      ]
    },
    {
      id: "cv10",
      title: "Objection Moment — 'I need to think about it'",
      category: "Objection moments",
      channel: "Video call",
      offer: "Coaching program — $6,000",
      take: "'Think about it' is a fog bank. One respectful question turns it into a specific objection you can actually answer.",
      lines: [
        { w: "p", t: "This all looks great, Rachel. I just need to think about it." },
        { w: "c", t: "Absolutely — a decision like this deserves a real think. So I'm useful either way: what's the specific part you want to think over — the money, the timing, or whether it'll actually work for your situation?" },
        { w: "p", t: "…Whether it'll work. The last program I bought, I finished the videos and nothing changed." },
        { w: "c", t: "Then you're not thinking about this program — you're thinking about the last one. Fair. Here's the difference you can hold me to: weekly live reviews with your own calls on the table, and a written checkpoint — if your close rate hasn't moved three points by week eight with attendance, month four's on me. Which part of that would you change to make it work for you?", note: "Named the real fear, then made the promise falsifiable." },
        { w: "p", t: "Nothing. That's… exactly what I needed to hear, actually." },
        { w: "c", t: "Then the think-over is done: $6,000 or three times $2,200, start Monday. Which structure?" }
      ]
    },
    {
      id: "cv11",
      title: "Objection Moment — 'We're talking to a cheaper vendor'",
      category: "Objection moments",
      channel: "Video call",
      offer: "Sales audit & rebuild — $12,000",
      take: "Dismantle the shadow benchmark with questions about scope, never with trash talk.",
      lines: [
        { w: "p", t: "Straight up — there's a freelancer who quoted $8,500 for basically the same thing." },
        { w: "c", t: "Then let's compare the quotes like an auditor would: does the $8,500 include the rebuild, or the audit? Who's accountable if pipeline doesn't recover — and what happens month three when one guy has two other clients starting?" },
        { w: "p", t: "…He said 'audit and recommendations.' No rebuild. Accountability is 'we review together weekly' — meaning me managing him." },
        { w: "c", t: "So they're not the same product at two prices — they're two products. Our week-by-week includes the rebuild, a named accountable lead, and a dashboard you don't manage. What would it cost you in three months if the audit sits in a folder and the pipeline still leaks?" },
        { w: "p", t: "Another quarter of the same $30k gap. Okay — they're not the same thing. I needed to hear it from me, not from a brochure, honestly." },
        { w: "c", t: "That's exactly why I asked instead of told. So: $12,000 with the rebuild included, starting the 15th — or I can show you a pilot scope if the full number needs a second look. Which conversation do you want to have?" }
      ]
    },
    {
      id: "cv12",
      title: "Objection Moment — 'Now's a bad time'",
      category: "Objection moments",
      channel: "Phone",
      offer: "Fractional CMO service — $7,000/quarter",
      take: "'Bad time' has three flavors — cash, capacity, or a protected deadline. Name which one before answering anything.",
      lines: [
        { w: "p", t: "The pitch makes sense, but now is genuinely a bad time." },
        { w: "c", t: "Then timing is the real conversation, and I won't steamroll it. Help me aim: bad for cash this quarter, bad because the team's at capacity, or bad because something internal is landing — a launch, a raise, a board meeting?" },
        { w: "p", t: "Capacity. We're launching in March and everyone's head-down." },
        { w: "c", t: "Then here's a structure that respects the launch: we do the strategy build in March — that's my hours, not your team's — and implementation starts April 15 after launch dust settles. You get the thinking early at half the engagement, and the heavy lift lands when heads are up. Or I step back entirely and we talk in May — both are legitimate. Which is truer to your situation?" },
        { w: "p", t: "The split start. Honestly I hadn't considered that agencies could ramp like that." },
        { w: "c", t: "It's $3,500 in March for the strategy build, $3,500 in April for implementation, quarterly from May. I'll draft it tonight with the launch protected in writing — your team never touches more than two hours a week before April 15." }
      ]
    },
    {
      id: "cv13",
      title: "DM — Inbound Lead to Booked Call (3-message arc)",
      category: "DM & async",
      channel: "Instagram DM",
      offer: "Closing Confidence 1:1 — $1,800",
      take: "Value → one question → two-option invite with the time zone named. One question per message, always.",
      lines: [
        { w: "p", t: "Hey! Saw your free training. Quick one — my close rate is 1-in-12 on consult calls. Is that normal? Feels like I'm doing something wrong." },
        { w: "c", t: "1-in-12 is about 8% — under the 15–20% warm-lead range, so your instinct is right. The usual suspects: discovery running too short, or pitching before the cost of the problem is clear. Which does your call feel like?", note: "Benchmarked her number and asked exactly one question. No pitch in message one." },
        { w: "p", t: "Definitely too pitchy. I panic around minute ten and start listing features." },
        { w: "c", t: "The panic-pitch has one root: no agreed agenda, so silence feels dangerous. Test it — on your last consult, did you two ever explicitly agree what the call would decide before it started?" },
        { w: "p", t: "…No. Never. That's why minute ten feels like freefall." },
        { w: "c", t: "Here's the 30-second fix: open with 'here's what this call will decide.' Try it on your next three calls — genuinely. And if you want help building the full version for your consults, that's what my 1:1 is. Worth 20 minutes? Thursday 2pm or Friday 11am your time — either work?", note: "Gave real value first, named the paid bridge honestly, two specific options." },
        { w: "p", t: "That's the first sales message I've read in months that didn't insult me. Thursday 2pm works — send the invite." },
        { w: "c", t: "Locked — invite coming with a 3-line agenda so neither of us wastes it. If anything changes, message me here and I'll do the same. Try 'what this call will decide' before Thursday and bring the results." }
      ]
    },
    {
      id: "cv14",
      title: "DM — Cold Outreach That Warms Up (referral context)",
      category: "DM & async",
      channel: "LinkedIn DM",
      offer: "Sales-ops retainer — $4,500/mo",
      take: "Cold DMs work when they're short, specific, and useful — one true observation beats any template.",
      lines: [
        { w: "c", t: "Hey Tom — saw you're hiring two closers, which usually means leads are flowing but conversion is the bottleneck. If I'm wrong, ignore me. If I'm right: one thing that moves close rate fast is fixing how the first two minutes of the call run. Happy to share the checklist we use — no strings.", note: "Specific trigger, honest permission-out, value with no ask." },
        { w: "p", t: "You're half right — leads are fine, close rate dropped after we raised prices. Curious about the checklist though." },
        { w: "c", t: "Sent. The piece most teams miss is the price moment — state it once, then stop talking. Your closers are probably justifying for thirty seconds after the number, which reads as doubt." },
        { w: "p", t: "…That's literally what Dave does on every call. How would you even fix that in a team?" },
        { w: "c", t: "Record two calls, score them against the same rubric, drill the price moment in isolation for a week — it's a reps problem, not a talent problem. If you ever want that run for the whole team, that's the retainer. Not pitching it today; the checklist should earn the conversation." },
        { w: "p", t: "Understood — and respected. Let me see what the checklist does this week. If Dave's numbers move, we're talking." }
      ]
    },
    {
      id: "cv15",
      title: "WhatsApp Follow-Up — Reviving a Stalled Deal",
      category: "DM & async",
      channel: "WhatsApp",
      offer: "Clinic marketing retainer — $3,200/mo",
      take: "Revive with an asset tied to their named blocker, not 'checking in' — and give a graceful out.",
      lines: [
        { w: "c", t: "Dr. Osei — no rush on the proposal, but I promised you something useful regardless: the no-show recovery sequence we discussed. Attached. Page 2 has the template your front desk can send tomorrow whether we work together or not.", note: "Asset attached to their exact problem; zero pressure." },
        { w: "p", t: "This is genuinely helpful. Honest status: the partners met without me and I'm now re-selling it internally. Frustrating." },
        { w: "c", t: "Then the memo I'd send is one they can't argue with: your own numbers — 40 missed calls a week at 60% booking intent at a $240 average visit. That's roughly $5,700 a week walking past the front desk. Want me to build that one-pager for your partners' meeting Thursday?" },
        { w: "p", t: "Yes. Send it Wednesday so I can print it. And honestly — a 15-minute call with them Thursday after the meeting would land better than any document." },
        { w: "c", t: "Then I'll do both: the one-pager Wednesday, and hold 15 minutes Thursday after their session — their questions first, my answers second. If the answer is still no, it's a clean no and I'll leave the sequence with you either way." }
      ]
    },
    {
      id: "cv16",
      title: "Email — Price Negotiation Without Discounting",
      category: "DM & async",
      channel: "Email",
      offer: "Team training program — $20,000",
      take: "Concessions buy things in writing too: term, scope, dates. The email trail is the contract's rough draft.",
      lines: [
        { w: "p", t: "We've reviewed the proposal. Budget approval came in at $17,000. Can you make that work?" },
        { w: "c", t: "I can — with a trade, because $17k changes the shape, not just the number: at $17,000 we deliver the core program for 12 of your 15 reps, and the remaining three join the next cohort at no extra cost. Alternatively, $20,000 holds all 15 now with a January start. Which fits your constraint better — headcount or start date?", note: "Refused the silent discount; made the concession cost something specific." },
        { w: "p", t: "Start date matters more — the new hires land in January anyway. Can we do 12 now and 3 in the next cohort, but keep the January 8 start?" },
        { w: "c", t: "Done: $17,000, 12 reps on January 8, three seats in the April cohort included, and I'll add a mid-program checkpoint so you can course-correct before the second group starts. Agreement out tonight — if it matches this email, you're set for January." },
        { w: "p", t: "It matches. Signed by Friday." }
      ]
    },
    {
      id: "cv17",
      title: "Job Audition — Mock Close (condensed)",
      category: "Career & job",
      channel: "Video call",
      offer: "Roleplay brief (the real product is the seat)",
      take: "Auditions score structure under interruption. Frame the agenda, discover, tailor, ask — and stay level when they push.",
      lines: [
        { w: "p", t: "Okay, we're live. I'm playing a prospect — you've got 30 minutes. Impress me." },
        { w: "c", t: "Happy to. Since it's 30 minutes, here's how I'd use them: a couple on what's happening now, the rest on what solving it looks like, and if it fits, next steps. Fair?", note: "Agenda in one breath — the first scorecard row, passed." },
        { w: "p", t: "Fine. My admin load is burying me, two clinics, forty calls a day." },
        { w: "c", t: "Let's size 'burying': of those forty, how many are billable intake versus churn — reschedules, billing, chasing no-shows? And where does intake die — voicemail, after hours?" },
        { w: "p", t: "Maybe ten real intake, the rest is churn. After-hours voicemail is where we bleed — five missed new patients a week." },
        { w: "c", t: "Five patients a week at an average visit — that's the number the plan has to move. Here's what I'd build: after-hours capture, one intake path, your desk handling only real patients. The program covers it in 90 days at $2,000. Based on what you've told me, the fit looks real — is that a yes today, or do you want the one-pager to sit with? Either answer is fine, but pick one.", note: "Tailored to her numbers, price once, direct ask — the audition's hardest row." },
        { w: "p", t: "Direct — thank you. In the roleplay, yes. Off-roleplay: that's the best audition I've run this month. Let's talk about the actual seat." }
      ]
    },
    {
      id: "cv18",
      title: "Career — Negotiating Your Commission Split",
      category: "Career & job",
      channel: "Zoom with sales manager",
      offer: "Your own compensation",
      take: "Evidence, a specific ask, and a trade — never enthusiasm and never a naked request.",
      lines: [
        { w: "c", t: "Priya, I asked for this call because I have a proposal, and I've brought my numbers. Ninety days in: 34% close rate on qualified calls against the team's 26%, zero refunds, handoff notes that the setters are now copying. I'm at 40% — I'm asking for 50, effective next month.", note: "One page: evidence, the ask, no hedging." },
        { w: "p", t: "The numbers are strong, I'll give you that. But 50 is top-of-band — that's for closers who carry offers, not reps on ours." },
        { w: "c", t: "Then here's the trade that makes 50 make sense: I'll take the Thursday leftover-lead batch nobody works — I'll prove it's a lead problem or a follow-up problem with data in 30 days — and I'll cover the 7pm slot you've had empty since March. You get two gaps filled; the split pays for itself if I close even one extra deal a month." },
        { w: "p", t: "The Thursday batch has been a graveyard, honestly. If you pull 12% close from it, that's a real argument." },
        { w: "c", t: "Then let's put the escalator in writing: 45% now, 50% the month after the graveyard batch closes two deals or I hit 35% on qualified calls — whichever comes first. And a review date on the calendar, not a 'we'll see.'" },
        { w: "p", t: "Deal — escalator as described. And if the graveyard produces, I'm promoting you into offer conversations next quarter." }
      ]
    },
    {
      id: "cv19",
      title: "Job Interview — 'Walk me through how you'd run our call'",
      category: "Career & job",
      channel: "Video interview",
      offer: "Remote closer role",
      take: "Interview answers that hire: structure, their language, one question back — not adjectives about yourself.",
      lines: [
        { w: "p", t: "So — walk me through how you'd run our discovery call for our weight-loss offer. You've seen the brief." },
        { w: "c", t: "First two minutes: reference what their intake already said — the application form gives me their words before the call starts, so I open with their problem, not my introduction. Then a 30-second agenda: what the call covers, that it ends in a yes or a clear next step. Then discovery — bottleneck, cost of doing nothing in their numbers, who else decides. Only then the offer, tailored to what they said, price stated once. Then the ask: 'does this fit, yes or no?' — and if no, a dated next step anyway.", note: "Structure demonstrated in their context, not generic bragging." },
        { w: "p", t: "And if the prospect stalls at the price?" },
        { w: "c", t: "Isolate before reframing: 'is it the total, the timing, or the proof?' Each has a different answer — payment structure for timing, the guarantee terms for proof. I never discount against an objection I haven't diagnosed." },
        { w: "p", t: "Good. What separates your best call from your average one — honestly?" },
        { w: "c", t: "Silence after the price. My average call fills it; my best call lets them answer. That's the habit I tape-review weekly — that and talking less than 40% of the call. What does your best closer here do differently? I'd rather hear your bar than assume mine." }
      ]
    },
    {
      id: "cv20",
      title: "Cold Call — Gatekeeper, Voicemail & the Live One",
      category: "Career & job",
      channel: "Phone",
      offer: "B2B audit service",
      take: "Gatekeepers get honesty and a name; voicemails get 20 seconds and one number; the live one gets the trigger.",
      lines: [
        { w: "p", t: "Good morning, Crown Dental, this is Angela." },
        { w: "c", t: "Morning Angela — I'm hoping you can point me right: is Marcus the person who handles the practice's no-show problem, or does that sit with the office manager? You'd know better than I would.", note: "Honest, asks for direction by name and role — gatekeepers respond to precision." },
        { w: "p", t: "That's our practice manager, Denise. She's with a patient — want voicemail?" },
        { w: "c", t: "Voicemail's perfect: 'Denise — this is Sam with Brightline. Crown's missing-call rate was on the last report I reviewed — if it's above 30 a week, we've recovered 40% of those for three practices your size this quarter. I'll try you Thursday, or grab 15 minutes at brightline.co/denise.' That's it — thank you, Angela." },
        { w: "p", t: "Hold on — she just walked out of the room. Connecting you now." },
        { w: "d", t: "This is Denise. You have two minutes." },
        { w: "c", t: "Two minutes, then. Denise, I'll be direct: I called because practices your size miss 30–40 calls a week and most don't know their number. Do you know yours?" },
        { w: "d", t: "…We've never counted, which probably answers your question." },
        { w: "c", t: "Then that's the first thing to fix — free, this week, no vendor needed. I'll send you the counting method. If the number comes back ugly and you want help fixing it, that's when we talk money. Fair?", note: "Value-first cold call: the give before the ask, and a self-serve hook that earns the next conversation." },
        { w: "d", t: "Send it. And Sam? Try Thursday — I'll have the count by then." }
      ]
    },
    {
      id: "cv21",
      title: "Post-Close — The Refund Save (condensed)",
      category: "Post-close",
      channel: "Video call",
      offer: "Momentum Program — $6,000 already paid",
      take: "Refund calls are diagnosis calls. The real problem is usually the calendar, the workload, or the first week — never the product.",
      lines: [
        { w: "p", t: "I'll be straight — I want my money back. Two sessions, I'm buried at work, this isn't working." },
        { w: "c", t: "Your money, your call — I'll walk you through the options. Before I do: you made two sessions and stopped. What changed between signing up and now — the workload itself, or how the program fits into it?" },
        { w: "p", t: "The workload. Two product launches landed the same quarter and the sessions are at 4pm when I'm fried." },
        { w: "c", t: "Then it's a schedule problem, not a program problem — so let me fix the actual thing: sessions are recorded, so we move you to the evening track; your two 1:1s move to 8pm your time; and I'll flag you as paused-live so you can rejoin a morning cohort next quarter at no cost. Same program, a calendar that actually exists.", note: "Fixed the named cause and made staying cheaper than leaving — without arguing." },
        { w: "p", t: "That's… a plan. Yes. And put the rejoin option in writing so future-me doesn't argue with exhausted-me." },
        { w: "c", t: "In writing within the hour. One thing from you: put tonight's 8pm session in your calendar now — I'll wait. Done? Welcome back, and message me after session three if the evenings aren't holding." }
      ]
    },
    {
      id: "cv22",
      title: "Post-Close — Day-7 Check-In Call",
      category: "Post-close",
      channel: "Phone",
      offer: "Onboarding (already purchased)",
      take: "Ten minutes on day seven kills buyer's remorse before it starts: one win, one fix, one next step.",
      lines: [
        { w: "c", t: "Nadia — day-seven check-in as promised. Ten minutes, three questions: what worked, what's stuck, what's next. Wins first — any?" },
        { w: "p", t: "One small one: ran the intake script on two leads Wednesday and one booked. Haven't booked off a cold form in months." },
        { w: "c", t: "That's not small — that's the system working once. By day thirty that's three booked calls a week. What's stuck?" },
        { w: "p", t: "The discovery template feels stiff. I read it like a robot." },
        { w: "c", t: "Expected at day seven — scripts are scaffolding, not a voice. Drill it aloud five times this week, record one call, send me the tape. I'll mark the two lines that sound most like you and we keep those. Week two: three calls, one recording. Deal?" },
        { w: "p", t: "Deal. This helped more than the onboarding emails, honestly." },
        { w: "c", t: "That's what it's for. Same time Friday — bring the tape." }
      ]
    },
    {
      id: "cv23",
      title: "Post-Close — Renewal With a Clean Upsell",
      category: "Post-close",
      channel: "Video call",
      offer: "Quarterly retainer — $7,000 to $9,500",
      take: "Renewals close on delivered results; upsells attach to a named next problem, never to a quota.",
      lines: [
        { w: "c", t: "Quarter one review, then renewal. Your numbers: close rate 22 to 29, response time under an hour, 41 booked calls against the 30 target. Anything you'd score differently?" },
        { w: "p", t: "No — it's the quarter the last agency promised and never delivered. So what's the renewal look like?" },
        { w: "c", t: "Same engine, $7,000, unchanged terms. And one honest addition — separate, your call: you said the Instagram inbox is now your biggest unworked source, about 60 unread a week. Running that channel is $2,500 more per quarter. Quoted separately so you renew on what you know worked." },
        { w: "p", t: "Refreshingly non-salesy. The 60 unread is real and it's bugging me. Take both — but show me a response-time target for the inbox in the first 30 days." },
        { w: "c", t: "Under two hours business-hours, on the same Friday dashboard. Agreement tonight, both channels itemized. Thanks for making quarter one easy to report — you did the reps." }
      ]
    },
    {
      id: "cv24",
      title: "Post-Close — Referral Ask After a Clean No",
      category: "Post-close",
      channel: "Email",
      offer: "Referral",
      take: "A no handled with dignity is the easiest referral in the industry — collect it while the respect is fresh.",
      lines: [
        { w: "c", t: "Marcus — closing your file today as promised. For the record: you said no for a clean reason (in-house hire in March) and told me exactly why, which genuinely helps. Last useful thing: the onboarding checklist I mentioned — attached, no strings. If the in-house route hits capacity by summer, reply 'summer' and the re-entry option opens — no pitch attached." },
        { w: "p", t: "Appreciated — and honestly rare. Most vendors argue with a no." },
        { w: "c", t: "Arguments don't build pipelines. One small ask, zero obligation: you mentioned Priya at Brightpath has the same handoff problem — if a straight conversation would help her, an intro would mean a lot. If she becomes a client, your re-entry window extends a quarter as thanks. If not, the checklist still stands." },
        { w: "p", t: "Fair ask, fairly made. I'll intro you Monday — and I'm keeping the checklist." }
      ]
    },
    {
      id: "cv25",
      title: "Setter Desk — Qualifying Before the Booking",
      category: "Setter desk",
      channel: "Phone",
      offer: "Booking a closer's calendar",
      take: "Setters are paid for calendar quality, not calendar size. Disqualify gently; protect the closer's hours.",
      lines: [
        { w: "p", t: "I filled the form. I want the free strategy session." },
        { w: "c", t: "Happy to book you — two quick questions first so I put the right specialist in front of you. The program starts at $4,000: is a decision this quarter realistic if the session shows a fit?" },
        { w: "p", t: "Hmm. I was hoping this was more… informational?" },
        { w: "c", t: "Fair — and I'd rather tell you now than waste your hour: the session is a real consultation with a real price. If informational is what you need, I'll send the free guide instead — it covers most of what we'd discuss. If budget is a 'not yet' rather than a 'never,' the guide plus a call next quarter works better. Which is truer?", note: "Disqualified gently with an alternative — calendar quality protected." },
        { w: "p", t: "Not yet, honestly. Next quarter, after the business loan clears." },
        { w: "c", t: "Then March 12 is your date — guide today, call with the closer who handles your industry, confirmation Tuesday and a reminder the day before. Fair?" },
        { w: "p", t: "That works. You're the first one who didn't just shove me into a calendar." }
      ]
    },
    {
      id: "cv26",
      title: "Setter Desk — Saving a No-Show",
      category: "Setter desk",
      channel: "Text + call",
      offer: "Show-rate recovery",
      take: "No-shows are rescued in minutes, not guilt: confirm, reschedule once, make the second slot smaller.",
      lines: [
        { w: "c", t: "Hey Chris — Sam's 2pm opened up and you weren't there. No stress. Two options: 4:15 today, or a 10-minute slot Thursday 9am to scope whether a full call is worth booking. Which?" },
        { w: "p", t: "God, I'm sorry — a work fire drill ran over. Today's dead. Thursday 9am works." },
        { w: "c", t: "Locked — Thursday 9am, ten minutes, camera optional. One thing that helps: what's the one question you want answered Thursday? I'll bring it to Sam so your ten minutes are dense." },
        { w: "p", t: "Whether this actually works for a 2-person team like mine." },
        { w: "c", t: "That's a yes/no question Sam answers in the first five minutes with examples from teams your size. Confirmation coming now, text the night before. And if Thursday goes sideways again — message me here first, not silence. We'll always find a slot." }
      ]
    },
    {
      id: "cv27",
      title: "Setter Desk — The Handoff Briefing",
      category: "Setter desk",
      channel: "Slack huddle",
      offer: "Internal workflow",
      take: "Handoff notes in the prospect's own words give the closer a five-minute head start — and closers remember setters who write them.",
      lines: [
        { w: "c", t: "Denise, brief me on the 3pm — what did you get?" },
        { w: "p", t: "Rachel Torres, med-spa owner, booked off the webinar. Her words: 'I'm drowning in no-shows and the agency I fired took three months of fees.' Two clinics, wants 15 qualified consults a week, budget fine but — quote — 'I sign nothing without my lead injector seeing the claims.'", note: "Notes are quotes, not summaries — the closer can mirror this language in minute one." },
        { w: "c", t: "The injector line is gold — I'll address the claims-gate in the first five minutes. Anything to avoid?" },
        { w: "p", t: "Two things: don't re-explain the webinar, she watched it twice. And she tested our last closer on 'what makes you different' — he pitched features. She called it brochure talk and hung up. Lead with questions." },
        { w: "c", t: "So: her words, the injector gate, no feature pitch. That's a five-minute head start — thank you. Where'd the injector line come from?" },
        { w: "p", t: "She volunteered it when I asked what would make her walk away. People tell you the veto before the call if you ask about walk-aways." },
        { w: "c", t: "Write that sentence into your own review — that's a closer's instinct forming. 3pm's in good shape." }
      ]
    },
    {
      id: "cv28",
      title: "Full Call — The Professional No That Becomes a Referral",
      category: "Full calls",
      channel: "Video call",
      offer: "Agency retainer — declined cleanly",
      take: "Diagnose the no honestly, close with respect, and plant the referral seed without pushing.",
      lines: [
        { w: "p", t: "I'll be honest — the numbers work, but I can't take on another monthly commitment while my mom's care situation is unresolved. It's not you." },
        { w: "c", t: "Thank you for the honesty — family first is the right call, and I mean that. So we do this cleanly: I'll close the file, the proposal stays valid till June with no expiry pressure, and if the situation settles, one reply reopens it — no awkward re-pitch." },
        { w: "p", t: "I appreciate that more than you know. Most people would have pushed." },
        { w: "c", t: "Pushing a person mid-crisis is how vendors end up blocked, not booked. One last useful thing: you mentioned your property manager has the same leaky-leads problem — if ever useful, I'm one intro away, and I'll treat them exactly like I treated you today. No pressure either way." },
        { w: "p", t: "Honestly? I'll make that intro — you're the first vendor in a year who took a no gracefully. Priya owes me a favor anyway." },

        { w: "c", t: "Then I'll be worth the favor. File closed, June stays open, and thank you — a clean no teaches me more than an easy yes. Take care of your mom." }
      ]
    },

    /* -- cv29–cv48: every-situation practice conversations (round 2) -- */
    {
      id: "cv29", title: "Full Call — Enterprise Security Sign-Off", category: "Full calls", channel: "Video call",
      offer: "Remote coaching engagement — $18,000",
      take: "Enterprise sales isn't one sale; it's selling each stakeholder the exact thing they sign off for. Map every signature before the first call, and never let one blocker run the loop unopposed.",
      lines: [
        { w: "p", t: "Good morning, Dana. Thanks for taking the time — I know a session like this has sign-off layers. Where are we starting?" },
        { w: "c", t: "Honestly, I like the program and I own the P&L for my team. But our security team signs anything over ten grand, and they've killed three vendors on paperwork alone." },
        { w: "p", t: "That's the most common wall at this price point, so let's talk about it directly. Before we're weeks in, can you tell me — is it a general policy or one specific standard they're stuck on?" },
        { w: "c", t: "Policy. They require a data-processing agreement, encrypted storage, and a policy that our users keep their own credentials. Their last objection to a tool like yours was 'you can't guarantee that.'" },
        { w: "p", t: "Then let's de-risk their decision, not debate the policy. I can draft the DPA in the first week, put the encryption details on a one-page sheet, and get your CISO a call with our security lead — not with me, with the person who actually owns it." },
        { w: "p", t: "Does that remove the decision, or just make it faster? Because if security says no in week three, we both want to know that now." },
        { w: "c", t: "That's fair. Honestly, if your security lead walks them through it, my CISO will trust that more than anything I could say. What's the first step?" },
        { w: "p", t: "I'll send you the one-pager today so you can forward it internally — and put the security call on the calendar for Thursday. That way you're never the middleman on a question you can't answer. Fair?" },
        { w: "p", t: "And Dana — one thing I want to be clear on: the two of you have two different jobs. You're buying a result for this team; they're protecting the company's data. Same decision, different risk. My job is to make sure both of you get exactly what you need to say yes. Does that sound like how you want this to go?" },
        { w: "c", t: "It does. Put the call on for Thursday and send the sheet — I'll loop in security myself." }
      ]
    },
    {
      id: "cv30", title: "Full Call — The Comparison Sheet", category: "Full calls", channel: "Phone",
      offer: "Analytics stack — $9,500 annual",
      take: "Comparisons are information requests, not death sentences. Ask what the comparison actually scored on — then ask for the delta that would change their mind.",
      lines: [
        { w: "p", t: "Before we go further — you mentioned you're comparing us to two others. What's the comparison sheet actually scoring on, and where are we standing?" },
        { w: "c", t: "Price is obvious, then the feature list. One vendor is $2,000 cheaper and the other claims everything we do and then some." },
        { w: "p", t: "So if the sheet is price and features, I'd want to earn a place on it, not fight it. On price — do you want to pay for what the $9,500 actually delivers, or optimize the invoice? Because the cheaper vendor's implementation story is where the real cost hides, and you already know that from past rollouts." },
        { w: "c", t: "That's fair. The feature checklists are nearly identical, honestly." },
        { w: "p", t: "Then the difference is in execution. Here's a concrete test: take your top three real workflows and have them scored by a human on live data — I'll run it with you this week. If the cheaper option wins two of three, I'll tell you to take it. If it doesn't, the sheet can be updated with real results instead of claims." },
        { w: "c", t: "You'd actually say that on the record?" },
        { w: "p", t: "I just did. A comparison against real data is fair; a comparison against a feature grid is a marketing exercise. Which would you rather defend to your team — data, or a discount you can't justify?" },
        { w: "c", t: "Fair point. Let's do the workflow test on Thursday." }
      ]
    },
    {
      id: "cv31", title: "Full Call — The First Remote Deal (Greenfield)", category: "Full calls", channel: "Phone",
      offer: "Operations toolkit — $5,800",
      take: "First-time remote buyers buy confidence, not features. When there's no prior history to lean on, anchor on the previous customer's journey — 'they started exactly where you are' is more powerful than any spec sheet.",
      lines: [
        { w: "p", t: "Thanks for the time. Quick honesty check — this is your first time buying something like this for a team that's fully remote. What's the part that feels riskiest right now?" },
        { w: "c", t: "That I'm spending this much on something we haven't used, with people I've never met in person." },
        { w: "p", t: "Understood. So let's shrink the risk before we shrink the price. The first month is structured as a guided setup — you're not left with a login and a manual. And the team that bought this six months ago started in exactly the spot you're in: fully remote, no experience with the category, skeptical of the price. I can share their first-month outcomes with you verbatim — what they measured, what they almost quit on, and what the result was by day forty." },
        { w: "c", t: "That's genuinely helpful — the real story is what I haven't seen in any demo." },
        { w: "p", t: "Because demos sell the finished state; no one shows week two. Tell me — if the first month went as well as it did for them, is the decision basically made? Or is there a part of this you'd still want to think about?" },
        { w: "c", t: "If it genuinely lands like that, no. The price was the only blocker, and the first-month structure answers the risk." },
        { w: "p", t: "Then let's start it. First-month setup is on the calendar today, and the outcome report is yours to judge us by at day thirty. If it's not delivering, we undo the commitment — that's why the first month is structured this way. What time works for your team?" }
      ]
    },
    {
      id: "cv32", title: "Full Call — The Referred Intro", category: "Full calls", channel: "Video call",
      offer: "Growth coaching — $7,500",
      take: "Referrals close differently — the referral is your proof, but it also means your prospect's reputation is on the line. Address the reputational risk directly; naming it removes the silent objection nobody mentions out loud.",
      lines: [
        { w: "p", t: "Devon told me to reach out, and I'm glad you did. One thing I want to say up front: when someone recommends a thing like this, their reputation is in the room with us. If I overpromise, I'm not just risking a sale — I'm risking Devon's name. So I'd rather be conservative than impressive. Sound fair?" },
        { w: "c", t: "That's a good place to start, honestly. Devon said the same about you." },
        { w: "p", t: "Good. Let me be equally direct about what I'd suggest: a smaller first commitment — a single month with a defined outcome we both sign up for. If it delivers, you've got a reason to expand and Devon's recommendation is validated. If it doesn't, you've got a one-month experiment to close and nobody owes anyone anything." },
        { w: "c", t: "I actually like that better than going all-in. It lowers the stakes on Devon's referral too." },
        { w: "p", t: "Exactly. So let's define the one outcome for month one — is there a specific metric you want to move first?" },
        { w: "c", t: "Two more qualified conversations per week from our outbound." },
        { w: "p", t: "Then that's the commitment. Month one, measured on that one number, reviewed together at day thirty. If it's not there, you walk with no hard feelings and Devon hears an honest story — from both of us. Deal?" },
        { w: "c", t: "Deal. Let's set up the kickoff." }
      ]
    },
    {
      id: "cv33", title: "Objection — 'Send Me More Info'", category: "Objection moments", channel: "Phone",
      offer: "Service program — $4,500",
      take: "'Send me more info' is a defense against being sold to, not an interest in documents. Offer one concrete piece of information tied to one specific need, then reclaim the conversation with a low-friction next step.",
      lines: [
        { w: "c", t: "Can you just send over some more info and I'll look at it?" },
        { w: "p", t: "I can do that — and I want the info to actually help. Most decks answer questions you don't have yet. Tell me the one thing you're trying to figure out first, and I'll send exactly that page, then we're done with paperwork." },
        { w: "c", t: "Mainly what the results look like. Cost is clear." },
        { w: "p", t: "Then I'll send the results sheet — three clients, what they measured before and after, and what they were skeptical about before they started. That page is the honest version of what a demo never shows. What I'd add to it is five minutes on your specific numbers, because results from a company like yours mean more than results from anyone else. Give me Thursday afternoon?" },
        { w: "c", t: "Thursday afternoon works." },
        { w: "p", t: "I'll send the sheet today so you have it before we talk — you'll come to Thursday with your own questions, and that's the whole point. If the sheet answers everything on its own, we still talk for five minutes and you'll know why. Fair?" },
        { w: "c", t: "Fair. Send it over." }
      ]
    },
    {
      id: "cv34", title: "Objection — 'I Need to Think About It' (Full Decomposition)", category: "Objection moments", channel: "Phone",
      offer: "Coaching program — $6,000",
      take: "Decompose 'think about it' into its real parts — cost, risk, timing, approval — then close the specific one that's hiding underneath. A diffuse objection only survives if it's never named.",
      lines: [
        { w: "c", t: "It's not a no. I just need to think about it." },
        { w: "p", t: "Of course. Thinking it over is exactly right at this size — I'd rather you decide carefully. So let me ask, because it saves you real thinking time: when you imagine thinking about it, is it the total number, the risk of it not working, the timing, or something your team will need to sign off on?" },
        { w: "c", t: "Honestly? All of it. It's a lot to process at once." },
        { w: "p", t: "Then let's process it one at a time instead of in a fog. Number — you can scrutinize it with the numbers I gave you. Risk — that's what the first-month structure exists for; you can measure it before committing further. Timing — your start date is yours, and a month later costs you a month of results, nothing more. And sign-off — tell me who's in that room and I'll help you get them to a decision faster, because that part is my job as much as it's yours." },
        { w: "p", t: "So the thinking doesn't have to be vague. When you've thought through those four, what's the one that still feels unresolved? Because usually one is doing the holding, and the rest already feel fine." },
        { w: "c", t: "The risk one, probably. The others really are fine." },
        { w: "p", t: "Then let's attack the real one. We start small this month, you measure the result, and your think-over is answered by data — not by more information to read. I can start that on Monday. Does that give your thinking somewhere to land?" },
        { w: "c", t: "It does. Monday." }
      ]
    },
    {
      id: "cv35", title: "Objection — 'We're Happy With Current Tool'", category: "Objection moments", channel: "Video call",
      offer: "Analytics platform — $12,000",
      take: "Never fight an existing tool's loyalty; disqualify its utility for the specific cost you're solving. A 'happy' prospect is only happy because the status quo hasn't shown its bill yet — surface the bill politely and specifically.",
      lines: [
        { w: "c", t: "We're pretty happy with what we're running now. It does the job." },
        { w: "p", t: "Then that's a genuinely good position — a working system is worth a lot, and I'm not going to pretend a switch pays for itself on day one. So let me ask the question that tells us if this conversation has legs: when the current setup works, where do you feel it? Is there a quarter where the numbers surprised you — for better or worse — and you couldn't explain why?" },
        { w: "c", t: "Last quarter, honestly. We missed a target and didn't know why until it was late." },
        { w: "p", t: "And the current tool couldn't tell you?" },
        { w: "c", t: "It could tell me the number. Not the why." },
        { w: "p", t: "That's the gap worth measuring. The current setup is keeping the workflow; the question is whether it's keeping the visibility. If your last quarter had cost you one week of early warning, would that have changed anything?" },
        { w: "c", t: "It would have, actually." },
        { w: "p", t: "Then here's the honest version: you don't need a new tool to replace a happy one. You need one that closes the specific gap that cost you last quarter. If after thirty days that gap is still open, you cancel and the current system is vindicated — I'll be the first to say it was the right call. Can we define that thirty-day test?" },
        { w: "c", t: "Yes. Let's define the test." }
      ]
    },
    {
      id: "cv36", title: "Objection — The Failed Vendor Guilt", category: "Objection moments", channel: "Phone",
      offer: "Marketing program — $8,200",
      take: "When a prospect feels responsible for a past vendor failure, the close is about absolution, not features. Convert their guilt into a controlled experiment so the risk is contained — and let them own the success.",
      lines: [
        { w: "c", t: "The last vendor we tried, I pushed for it, and it flopped. I'm not doing that again — the team won't forgive me twice." },
        { w: "p", t: "That's a completely honest thing to say, and the fact you pushed for it means you saw the same opportunity I'm showing you. The flop wasn't because the category doesn't work — it was because the delivery didn't match the promise. Two different problems." },
        { w: "p", t: "So let's design it so it can't repeat. What went wrong last time — was it the setup, the follow-through, or the results themselves?" },
        { w: "c", t: "Setup. They handed us a dashboard and disappeared." },
        { w: "p", t: "Then we put the setup under a microscope. I'm in the first two weeks as part of the plan — not a login and a manual. And here's the part that matters for you: we define the one success metric up front, before you commit beyond month one. If the setup stalls, you'll know it in week three, not quarter three — and the team sees you protected the risk, not repeated it." },
        { w: "c", t: "Defining it up front helps. The team needs to see I'm being careful." },
        { w: "p", t: "You're being careful, and you're being smart — the failure you're worried about is a delivery problem, and delivery is exactly what we're structuring for. Who else in the team was affected by last time, so they're in the loop from day one?" },
        { w: "c", t: "My operations lead. She'll need to be in the kickoff." },
        { w: "p", t: "Good — get her on the call and define the success metric together. Her buy-in is what protects your position internally." }
      ]
    },
    {
      id: "cv37", title: "DM — Inbound DM to Booked Call (DM series)", category: "DM & async", channel: "Instagram DM",
      offer: "Remote sales coaching — $3,000 starter",
      take: "DM selling is a two-step funnel: a reply builds interest, a specific low-friction call offer closes it. One clear action beats a link dump — the link is what people screenshot and forget.",
      lines: [
        { w: "c", t: "Hey! Saw your story about the remote sales thing. Honestly, my team's outbound is a mess right now. Not sure I'd have time to talk though." },
        { w: "p", t: "Appreciate the honesty — outbound being messy is the most common thing I hear, and it's fixable without a big time commitment. One fifteen-minute call this week? No pitch deck, just a look at your current sequence and the two likely places it's leaking." },
        { w: "c", t: "Fifteen minutes I might do." },
        { w: "p", t: "Perfect. Tuesday or Wednesday afternoon — which do you prefer? I'll send a calendar link and we'll be done by quarter hour. And if after fifteen minutes you decide it's not for you, I'll still send you the two-line review of your sequence in an email. Fair?" },
        { w: "c", t: "Tuesday works. Send the link." }
      ]
    },
    {
      id: "cv38", title: "DM — Boundary Pushback on Outbound DMs", category: "DM & async", channel: "LinkedIn DM",
      offer: "Program — $5,500",
      take: "When someone tells you to stop, the reply isn't an apology or a fresh pitch — it's acknowledgment plus one legitimate reason to stay connected. Never fight the boundary; step to the edge of it.",
      lines: [
        { w: "c", t: "I'd rather you not message me again — I'm not in the market right now." },
        { w: "p", t: "Understood completely — you've told me clearly, and I'll respect it. No more messages from me on this. One thing, and then I'll leave it: if the timing ever changes, the thing worth knowing is that the program starts with a one-month test — if it doesn't work, you cancel and the risk is over. That's the whole offer, nothing hidden. If that changes, my inbox is open. Otherwise, wishing you a good quarter." },
        { w: "c", t: "Thanks for the clean answer. I'll keep that in mind." },
        { w: "p", t: "Sounds good. Take care." }
      ]
    },
    {
      id: "cv39", title: "DM — Follow-Up Across a Quiet Week", category: "DM & async", channel: "Email",
      offer: "Retainer — $4,000/mo",
      take: "Follow-ups survive the quiet stretches when they add a piece of value, not pressure. Reference something they actually did, offer one new data point, and make the next step cost nothing to take.",
      lines: [
        { w: "p", t: "Hi Sam — no reply needed on this one, just following up with something useful. I pulled the numbers from the last two clients who were in your exact situation: the ones who moved fast on a retainer saw the pipeline shift in about six weeks, and the ones who waited doubled that timeline. Two data points, nothing more." },
        { w: "p", t: "If the timing is still no, that's a perfectly good answer and we can revisit after your quarter closes. If you'd rather see the numbers for your specific team, I'll take twenty minutes this week and build the estimate with you. Either way, no pressure from here." },
        { w: "c", t: "Thanks — the honesty on timing is appreciated. Let's do the twenty minutes Thursday." },
        { w: "p", t: "Thursday it is. I'll send the invite so it's on your calendar — and if anything comes up, just reschedule, no explanation needed." }
      ]
    },
    {
      id: "cv40", title: "DM — Long Email After a Discovery Call", category: "DM & async", channel: "Email",
      offer: "Program — $6,500",
      take: "Post-call emails work when they do the thinking for the reader: recap the agreed outcomes, attach the one document that answers their open question, and offer a precise next step. An email full of 'touching base' earns silence.",
      lines: [
        { w: "p", t: "Hi Rachel — thanks again for the call. Quick recap so nothing gets lost in your inbox: you flagged that your team's biggest leak is at the second meeting, where prospects go quiet after the first. I said the program builds that second-call structure around a single diagnostic question — the data on that is attached, one page, from three teams in your industry." },
        { w: "p", t: "The honest next step: I don't need a decision today. If you can spare ten minutes Thursday, I'll walk through the page with you and you can tell me whether it matches what you see on your calls. If it doesn't, you'll know in ten minutes and we're done. Does Thursday work?" },
        { w: "c", t: "Yes — Thursday at 3 works. The recap is exactly what I needed." }
      ]
    },
    {
      id: "cv41", title: "Career — Salary Counter-Offer at the Final Round", category: "Career & job", channel: "Video call",
      offer: "Job offer — junior closer role, $62k base",
      take: "In a final-round salary conversation, never open with a number you can't defend. Anchor on the market data you researched, mention the full package, and let the gap be bridged — a counter-offer conversation is a negotiation, not a plea.",
      lines: [
        { w: "c", t: "We'd like to make you an offer. Before I send it over, is there a number in your head?" },
        { w: "p", t: "I'd love to be transparent. I've looked at market data for this role in remote companies at this stage, and the range I found puts the base around $60k to $65k. For that range, the package matters as much as the base — I'm looking at the whole picture, and I'd want any offer to feel like it reflects the scope you described in the final round." },
        { w: "c", t: "That's in the right zone. Our starting base for this level is $62k, with a review at six months." },
        { w: "p", t: "Then I'd want to be direct about what makes this easy for me to take: if the base is $62k with a defined six-month review tied to specific performance criteria, rather than a general 'we'll revisit,' I can commit with confidence. The criteria matter because they tell me the path, not just the promise." },
        { w: "c", t: "We can commit to criteria at the review, yes." },
        { w: "p", t: "Then we're close. If the written offer comes in at $62k base with the review criteria included, I'm comfortable accepting today. Can you tell me when I'll have the formal offer?" },
        { w: "c", t: "By end of day tomorrow. I'll make sure the review criteria are in it." }
      ]
    },
    {
      id: "cv42", title: "Career — The Skill-Gap Rejection Converted", category: "Career & job", channel: "Phone",
      offer: "Job application — closer role",
      take: "When a rejection is given for a specific, teachable gap, the close is to turn the gap into a dated plan. A candidate who leaves an interview with a 30-day plan in the recruiter's hands is the candidate they remember.",
      lines: [
        { w: "c", t: "Thanks for the honesty. I know my objection handling is the weak spot — I've only been doing discovery-heavy calls." },
        { w: "p", t: "The honest feedback is that we need someone who can hold the line through a price objection without folding. And what you just said — that you know exactly which skill is short — is already unusual. Most candidates argue with the gap." },
        { w: "c", t: "I can't un-work the last two years, but I can fix the gap fast." },
        { w: "p", t: "Then prove it on a timeline. Here's what I'd suggest: a thirty-day plan, written and dated — daily objection reps, a script bank of the five hardest objections, and mock calls with real feedback. If in thirty days you can hold a price objection for a full exchange without folding, I'll revisit the role with a concrete case, not a promise. Would you send me that plan?" },
        { w: "c", t: "Yes. I'll send it this week — and I'd actually keep a rep log so you can see the reps, not just the claim." },
        { w: "p", t: "That's exactly the right instinct. Send the plan by Friday and log the reps. If the trajectory is real at day thirty, you'll have earned a second conversation — and if it isn't, you'll have built the skill anyway, which is the honest win." }
      ]
    },
    {
      id: "cv43", title: "Career — Relocation Refusal Saved Remotely", category: "Career & job", channel: "Video call",
      offer: "Job offer requiring relocation",
      take: "When a structural requirement blocks a strong candidate, don't just lose the deal — re-architect it. Propose a trial period that proves the value before either side moves, so the risk becomes small and specific.",
      lines: [
        { w: "c", t: "I have to be honest — I'm not in a position to relocate right now, and I'm not going to pretend I can. So I'm probably out." },
        { w: "p", t: "I respect that, and I'm not going to ask you to do something that isn't real. Before we close this out, let me ask one question: is the blocker the move itself, or what the move would cost you financially and personally?" },
        { w: "c", t: "The cost. The move is fine, but the disruption and expense right now would wipe me out." },
        { w: "p", t: "Then let's make the cost the thing we solve, not the move. What if we structure this as a three-month remote trial — you work the role from where you are, we cover a relocation stipend only if you choose to move after the trial, and the trial has defined milestones so both sides know exactly what's being tested. If the trial proves the value, the move becomes an investment you'd actually want to make. If it doesn't, you've lost nothing but three months of a salary." },
        { w: "c", t: "That actually solves it. The stipend-after-trial changes everything." },
        { w: "p", t: "Good. Then let me take this to the hiring team today with that structure — a remote trial with a milestone review and a relocation stipend contingent on it. If they say yes, is this an offer you'd take?" },
        { w: "c", t: "Yes. Thank you for not just accepting the no." }
      ]
    },
    {
      id: "cv44", title: "Career — Reference Check That Almost Ended It", category: "Career & job", channel: "Phone",
      offer: "Offer pending on a reference",
      take: "A rough reference is a story the hiring team will decode on their own — control the narrative before they do. Give them a precise, specific reframe: what the friction was, what it produced, and how you changed.",
      lines: [
        { w: "c", t: "My old manager is going to give you a rough reference. We clashed hard, and I'm worried it kills the offer." },
        { w: "p", t: "Thank you for saying that before I found out — that's the professional move, and it changes how I handle it. Tell me honestly: what was the friction about, and was any of it about you being hard to work with, or was it about the work itself?" },
        { w: "c", t: "The work. She wanted everything fast and I kept pushing back on quality. It got heated, but the deals I saved on quality — she knew it." },
        { w: "p", t: "Then here's what we do. When I speak with her, I'll ask about two specific things: a deal you saved by pushing back, and how you handled the disagreement itself. Because the reference doesn't have to be about whether you clashed — it has to be about what the clash produced and whether you could close with her after it. Give me one concrete example of a deal you saved, and I'll anchor the conversation there." },
        { w: "c", t: "The Coastline deal — I held the line on scope and it closed clean, a month later than she wanted." },
        { w: "p", t: "That's the one. And the honest framing when I speak with her: that your pushback cost schedule, not results, and that you could disagree and still deliver. The hiring team doesn't need a smooth reference — they need to understand what the friction was made of. You've just given me exactly that." }
      ]
    },
    {
      id: "cv45", title: "Post-Close — Early-Result Pressure on a 30-Day Review", category: "Post-close", channel: "Phone",
      offer: "Coaching program — $6,000, month 1 underway",
      take: "Early-days pressure is the first post-close objection. Don't defend the program — commit to the definition of success you agreed at the start, and make the first review about the agreed metric, nothing else.",
      lines: [
        { w: "c", t: "It's week three and I'm not seeing the results yet. I'm starting to wonder if I rushed this." },
        { w: "p", t: "I hear that, and I'm glad you said it instead of sitting on it. Before we judge, let's go back to what we agreed at kickoff — the one metric we defined for month one was two more qualified conversations per week from outbound, with a review at day thirty. Where does the pipeline actually stand against that?" },
        { w: "c", t: "We're at one and a half. Better than zero, but not the two." },
        { w: "p", t: "One and a half against a two-target in week three is a leading indicator, not a verdict — the pipeline needs the full month to confirm. What I'd rather do than reassure you is make the remaining week count: let's look at where the current conversations are stalling and adjust the two things that move the needle fastest. If we hit two by day thirty, the program is on track. If we're still at one and a half, I'll tell you the honest reason and we'll reshape the next month or you make a call on it. Either way you'll have a real answer at day thirty, not a feeling." },
        { w: "c", t: "That's fair. I'd rather fix the stall than sit on the doubt." },
        { w: "p", t: "Good. Today we fix the stall — and the day-thirty review happens on the agreed metric, with the numbers you'll have by then. That's the deal we made, and it's the deal we'll keep." }
      ]
    },
    {
      id: "cv46", title: "Post-Close — The Quiet Upsell That Almost Vanished", category: "Post-close", channel: "Email",
      offer: "Retainer expansion — $2,500/mo add-on",
      take: "Upsells live or die on specificity. A vague 'we have other options' gets a vague 'let me think about it.' Name the exact additional result, attach its price, and give one time-bound reason to decide — the client is now an insider, not a stranger.",
      lines: [
        { w: "p", t: "Hi Marcus — quick one that I'd rather not bury. Since the retainer started, your team's reply rates on outbound have lifted by a third. That result is exactly why I'm writing: the piece you're missing is the follow-up sequence on the conversations that go quiet after the first reply. That's the next lever, and it's a separate $2,500 add-on — not a new program, just the follow-up layer bolted onto what you're already running." },
        { w: "p", t: "The reason to look at it now: your current pipeline's longest stalls are all in that follow-up window, and those conversations age out within two weeks. If you want to catch them while they're still warm, I'd need to start it by the end of next week. Want me to send the one-page overview, or just add it to your current plan?" },
        { w: "c", t: "Add it to the plan. The timing note made it obvious." }
      ]
    },
    {
      id: "cv47", title: "Setter Desk — Lead Came In Hot, Sales Is Full", category: "Setter desk", channel: "Phone",
      offer: "Booked call — inbound qualified lead",
      take: "A hot inbound lead is a memory you're writing for the closer. Book the call fast, capture the three facts that matter, and never hand over a name without the story — the closer's first sentence should reference what the setter already learned.",
      lines: [
        { w: "c", t: "Quick one: we just got an inbound — founder of a SaaS company, saw the podcast, wants to talk. My calendar's full today and sales is overloaded. What do I do?" },
        { w: "p", t: "Book it, even if it's tomorrow morning. Hot inbound leads cool in hours, not days — and a booked call with a good brief is a gift to the closer. Three things before you hang up: what's their current tooling, what did they say the problem is, and what's their timeline?" },
        { w: "c", t: "They're on a legacy system, complaining about reporting speed, and they said they want to move this quarter." },
        { w: "p", t: "Perfect — that's the brief. Put it in the booking notes exactly like that: 'legacy system, reporting speed is the pain, wants to move this quarter.' Then message the closer with the same three facts. Their opening line is now about reporting speed on a legacy system — which makes the closer sound prepared, and makes the lead feel heard before the first sentence. You've just made their call easier, and that's the whole job of the setter desk." },
        { w: "c", t: "Got it — booking for tomorrow morning, notes and handoff message now." }
      ]
    },
    {
      id: "cv48", title: "Setter Desk — Re-Engage a Cold Warm Lead", category: "Setter desk", channel: "Email",
      offer: "Booked call — dormant qualified lead",
      take: "Re-engaging a dormant lead isn't a resend with a different subject line. It's a reason to reply — reference something new they did, a new data point, or a time-window change. Anything that makes the reply about them, not about your quota.",
      lines: [
        { w: "p", t: "Hi Elena — I know it's been a few months since we last spoke and you were waiting on budget timing. Two things changed, which is the only reason I'm writing: we just published the results from two clients in your exact segment, and the program now starts with a one-month test so the budget question is a lot smaller than it was when we last talked. Both facts are on this one page. If the budget window is still closed, no problem — but if it opened, this is the cheapest way to find out. Want me to hold ten minutes this week, or leave it for the next quarter?" },
        { w: "c", t: "The one-month test is new to me. Send the page and I'll look this week." },
        { w: "p", t: "Sending now. And to be clear on timing — if the page looks right, the ten minutes is to answer questions; the decision is yours at your pace. I'll follow up once after you've had a look, then leave you alone until the quarter turns." },
        { w: "c", t: "Appreciated. Will be in touch." }
      ]
    },

    /* -- cv49–cv56: objection chains — the second objection after the first -- */
    {
      id: "cv49", title: "Objection Chain — Price Then Timing", category: "Objection chains", channel: "Phone",
      offer: "Coaching program — $6,500",
      take: "Real calls stack objections. Handle each one, then re-ask the close — the second objection is often the real one, and the first was just a warm-up. Never assume the first yes means the deal is safe.",
      lines: [
        { w: "c", t: "I like it, but $6,500 is a lot. That's the first hurdle for me." },
        { w: "p", t: "Understood. Before I address the number — is it the total, the timing of it, or whether it'll actually produce the result? Each has a different answer." },
        { w: "c", t: "It's the total. That's the hurdle." },
        { w: "p", t: "Then let's put it next to the cost of not solving it. You told me your team is losing about a third of its first meetings — what's that costing you a month in lost pipeline? Because if the number is bigger than the program, the total stops being a hurdle and becomes an investment." },
        { w: "c", t: "Fair — the math helps. But honestly, even if I could justify it, we're mid-quarter and I can't start anything new until the budget resets in July." },
        { w: "p", t: "That's a completely different conversation from the price, and an easier one — so let's separate them. The price question is answered: the program pays for itself against your leak. The timing question is real, and it has a clean structure. We start in July, the way we'd start in any month — but here's the catch: the leads you're losing today don't wait for July. What if we ran a four-week trial now, at the current quarter's budget, to start closing the gap while the full commitment waits for the reset? You get the result early, and the July decision is made on evidence, not hope." },
        { w: "p", t: "So the price is solved by the math, and the timing is solved by a trial that starts now and rolls into July. Does that give you a way to move without breaking your quarter?" },
        { w: "c", t: "A trial now with the full commitment in July — that actually works. Let's do that." }
      ]
    },
    {
      id: "cv50", title: "Objection Chain — Trust Then Authority", category: "Objection chains", channel: "Video call",
      offer: "Service retainer — $9,000",
      take: "When a prospect doubts your credibility and then cites lack of authority, handle the doubt with specific proof first — a champion who trusts you can carry the authority conversation far better than you can.",
      lines: [
        { w: "c", t: "It sounds good, but I have to be honest — I've never heard of you. Why should I trust a firm I don't know with this kind of money?" },
        { w: "p", t: "That's the right question to ask, and I'd rather answer it with specifics than adjectives. We've done this for [three clients in your segment] — let me walk you through one of them: what they were running, what broke, and what the result was in the first quarter. Not a testimonial — the actual numbers. And if after that you're still unsure, the right move is to wait, because trust is earned slowly." },
        { w: "c", t: "That's fair — the numbers do help. But even setting that aside, I'm not the one who signs this off. My CEO reviews anything over five figures, and he's notoriously hard to get in front of." },
        { w: "p", t: "So we have two separate things to solve — the trust, which we just started, and the authority, which is really about your CEO's questions. Here's what I'd suggest: you bring the numbers I just gave you to him, and I'll prepare a one-page summary that answers the three questions a CEO asks first — cost, payback, and what happens if it doesn't work. If he wants to talk to me directly, I'll take that call — but the goal is that you walk in with the answers already built, so his 'no' becomes a 'when.'" },
        { w: "p", t: "Can you tell me — when he reviews something like this, what's the one question that usually ends up deciding it?" },
        { w: "c", t: "Payback period, always. He wants to know how fast it pays for itself." },
        { w: "p", t: "Then that's the page I build. The payback, with your numbers, on one sheet — and you present it. The trust you just built with the client numbers is what makes your delivery land; the page is what makes his decision. Want me to send you the draft this week?" },
        { w: "c", t: "Yes. Send the draft and I'll set up the CEO conversation." }
      ]
    },
    {
      id: "cv51", title: "Objection Chain — Timing Then Risk", category: "Objection chains", channel: "Phone",
      offer: "Analytics tool — $14,000",
      take: "A timing objection followed by a risk objection means the prospect wants to wait for safety. Don't argue with the wait — compress the risk so the wait itself becomes the cost, then offer a bounded trial.",
      lines: [
        { w: "c", t: "We're interested, but honestly it's not the right time. We're in the middle of a platform migration and can't take on a new tool right now." },
        { w: "p", t: "That's a real constraint, not a stall — and it tells me something useful: your team is mid-migration, which means your data is in transition and the reporting you're doing today is probably the hardest it'll ever be. That's exactly when a tool like this earns its keep, not after. But I hear the constraint — you can't take on a big new commitment mid-migration." },
        { w: "c", t: "Right. And even if the timing weren't a problem, I'd be nervous about adding something on top of a migration that already has issues. One more thing going wrong would be a mess." },
        { w: "p", t: "So the timing says wait, and the risk says don't add load. Both are fair — and they actually point to the same answer. A full rollout now would add load, yes. But a bounded read-only trial wouldn't. We connect read-only, look at your live data, and surface the reporting gaps your migration is hiding — no implementation burden, no disruption to the migration itself, and you get early signal on the migration's blind spots. It's the lowest-risk thing I can offer, and it's specifically built for exactly your situation." },
        { w: "p", t: "If the trial shows nothing useful during your migration, you've lost nothing and the timing objection is validated. If it surfaces something you'd have missed — which it usually does mid-migration — you've de-risked the whole thing before you ever commit. Which way would you rather find out?" },
        { w: "c", t: "A read-only trial during the migration is actually a smart way to test it. Let's do that." }
      ]
    },
    {
      id: "cv52", title: "Objection Chain — Price Then Comparison", category: "Objection chains", channel: "Video call",
      offer: "Marketing program — $8,500",
      take: "After you reframe the price, the prospect often produces a comparison as a second weapon. Don't fight the comparison — get the rubric and win on the dimensions that actually decide the deal.",
      lines: [
        { w: "c", t: "The price is steep. $8,500 is more than I budgeted for this kind of thing." },
        { w: "p", t: "Let's put that number next to what it's solving. You said your current marketing brings in X qualified leads a month and you want to double that — at your conversion rate, doubling leads is worth roughly what, per month, to the business? Because if the program's cost is a fraction of that, the budget question is really about allocation, not whether it's worth it." },
        { w: "c", t: "The math makes the number defensible. But I'm also looking at another provider who does something similar for $5,000." },
        { w: "p", t: "Good — a comparison is the most useful thing you could bring up, because it tells us exactly what matters. So let's use it as a rubric, not a verdict. What are you scoring the two of us on — price, features, results, or how fast it kicks in? Because if it's results, the $3,500 difference only matters if the cheaper one actually delivers. If it's speed-to-result, that's a different conversation. Name the dimension and I'll tell you exactly where we land on it — including if the other option wins." },
        { w: "c", t: "Honestly, results and speed. Not features — we don't need a feature checklist." },
        { w: "p", t: "Then let's test it on exactly those two. Here's a concrete way: take your top three real workflows and run both against live data this week. Whichever produces measurable results fastest on your actual data wins — and I'll tell you up front that if the cheaper option wins on your workflows, you should take it and save the $3,500. A comparison tested on your data is fair; a comparison on a feature grid is marketing." },
        { w: "c", t: "You'd actually say that if they won?" },
        { w: "p", t: "I just did. The comparison only matters if it's honest. Run the two on your data, and the $3,500 question answers itself." },
        { w: "c", t: "Fair. Let's run the workflow test." }
      ]
    },
    {
      id: "cv53", title: "Objection Chain — Stall Then Budget", category: "Objection chains", channel: "Phone",
      offer: "Retainer — $5,000/mo",
      take: "A stall followed by a budget objection means the first objection was a shield and the budget is the real concern — or the real one is buried under it. Decompose both, and the budget answer often restructures the deal.",
      lines: [
        { w: "c", t: "Let me think about this. I want to make sure it's the right fit before I commit." },
        { w: "p", t: "Thinking it over is right at this size. So let me make the thinking specific instead of vague — is it the fit, the total, the timing, or something you'd need to clear internally? Because 'right fit' usually means one of those four, and each has a different answer." },
        { w: "c", t: "It's mostly the budget, honestly. The fit looks right, but five thousand a month is a real commitment for us right now." },
        { w: "p", t: "Then the fit question is already answered, and we're really talking about the number and the timing of it — which is solvable. Two things: first, the $5,000 produces [the result we discussed], so the question is whether that result is worth $5,000 a month to you, not whether $5,000 is a lot. Second, if the commitment is the issue, we can structure it — a shorter initial term, or a ramp where the first month is a reduced scope that scales up as the results prove out. The budget objection is rarely about whether the value exists; it's about whether the structure matches your cash flow." },
        { w: "p", t: "So rather than debate the number, let's find the structure that makes it comfortable. If we started at a lower first-month scope and scaled to the full retainer as the results land, would that fit the budget better than a flat $5,000 from day one?" },
        { w: "c", t: "A ramped start would definitely fit better than jumping straight to five thousand." },
        { w: "p", t: "Then that's the structure. First month at a reduced scope, scaling to the full retainer as the results land — you commit to the trajectory, not a flat number you haven't seen earn yet. Does that give the thinking somewhere to land?" },
        { w: "c", t: "It does. Let's do the ramped structure." }
      ]
    },
    {
      id: "cv54", title: "Objection Chain — Failure Guilt Then Authority", category: "Objection chains", channel: "Video call",
      offer: "Coaching program — $7,000",
      take: "Guilt about a past failure followed by an authority objection means the prospect is protecting themselves on both fronts. Absolve the failure first, then convert the authority objection into a structured champion plan.",
      lines: [
        { w: "c", t: "I tried something like this two years ago and it completely failed. My team still brings it up. So I'm hesitant to go down that road again." },
        { w: "p", t: "That's a real experience, and the fact that your team still brings it up tells you the failure left a wound — not just a loss. So let's be honest about what failed then versus what's different now. Was it the program itself, the delivery, or the way it was rolled out to the team?" },
        { w: "c", t: "Delivery, mostly. The vendor promised and then didn't follow through. The team felt abandoned." },
        { w: "p", t: "Then the failure wasn't the category — it was the delivery, and that's exactly what we structure for. Here's how: the first two weeks are guided setup with me in the room, not a handoff. And we define the success metric up front, before you commit beyond month one, so your team sees a checkpoint at week three, not a surprise at quarter three. If delivery stalls, you'll know it early — and your team sees you caught it, not repeated it." },
        { w: "c", t: "That addresses the failure worry. But I'd still need to get my COO on board — she's the one who signs off on spend like this, and she was the one most burned by the last attempt." },
        { w: "p", t: "Then the COO is the real second buyer, and her history makes her the most important person to win — not despite the past failure, but because of it. Here's the plan: you bring her the week-three checkpoint structure and the up-front success metric. That's the exact thing that failed last time, now solved in writing. If she wants to talk to me directly, I'll take that call and answer the delivery questions myself. The goal is that she hears the failure was a delivery problem, and the delivery is now structured — from me, not through you." },
        { w: "p", t: "Can you get her on the next call, so we can put the delivery structure in front of her directly?" },
        { w: "c", t: "Yes. If you'll walk her through the delivery structure, that's the thing that'll move her. I'll set it up." }
      ]
    },
    {
      id: "cv55", title: "Objection Chain — Indifference Then Price", category: "Objection chains", channel: "Phone",
      offer: "Analytics platform — $11,000",
      take: "Indifference ('we're fine') followed by a price objection means the prospect doesn't yet see the cost of their status quo. Surface the cost-of-inaction first — only then does the price objection become a real, negotiable conversation.",
      lines: [
        { w: "c", t: "Honestly, we're doing fine without anything like this. Our current setup works. I don't see a big gap." },
        { w: "p", t: "Then I'm not going to pretend there's a crisis where there isn't one — a working setup is worth a lot. But let me ask one question that tells us if there's a hidden gap: in the last quarter, was there a number that surprised you — for better or worse — and you couldn't explain why until it was already late?" },
        { w: "c", t: "Well, last quarter we missed a target and didn't know why until two weeks in." },
        { w: "p", t: "And your current setup could tell you the number but not the why — is that right? Because that's the gap: not that your system doesn't work, but that it can't explain the surprises. The cost of that gap isn't the tool; it's the two weeks you lost not knowing, every time it happens. What's that cost you a quarter?" },
        { w: "c", t: "I hadn't framed it that way, but that's a real cost. Two weeks of surprise, a few times a year." },
        { w: "p", t: "So now the price question has context. $11,000 a year is the cost of closing the gap that's costing you surprises multiple times a year. If the gap is worth closing, the price is the easy part. If it isn't, you're right to stay where you are — and I'd tell you that too." },
        { w: "c", t: "When you put it as the cost of the surprises, the price makes more sense. Let's look at the trial." }
      ]
    },
    {
      id: "cv56", title: "Objection Chain — Timing Then Fear of Regret", category: "Objection chains", channel: "Email",
      offer: "Retainer — $6,000/mo",
      take: "When timing and fear-of-regret stack, the prospect is protecting against a bad decision, not against the cost. Reframe the wait as the cost of waiting, and offer a structure that makes the decision reversible — regret evaporates when the downside is bounded.",
      lines: [
        { w: "p", t: "Hi — following up on our call. I know you said the timing wasn't right and you wanted to hold off. I wanted to add one thing to your thinking, not to push: the cost of waiting isn't zero. Your pipeline's leaks are still leaking, and every month at the current rate is a month of results you're not getting. That's not pressure — it's the math of the status quo." },
        { w: "p", t: "The reason I'm bringing it up is that the regret risk — the thing holding you back — is real, and it's the right thing to protect against. So here's a way to protect against it directly: a one-month trial with a defined outcome and a clear exit. You commit to one month, measure the result against the metric we agreed, and if it's not there, you walk — no further commitment, no awkward roll-off. The regret you're worried about is the regret of a bad long-term commitment, and a one-month bounded trial removes that entirely." },
        { w: "c", t: "A one-month trial with a clean exit does lower the regret risk. That's the piece I was missing." },
        { w: "p", t: "Then let's use it. One month, one metric, clean exit — you get the result or you walk with nothing owed. The timing question becomes a one-month decision instead of a long-term one, and the regret risk is gone by design. If after the month the numbers are there, the full commitment is an easy yes; if they're not, you've protected yourself exactly as you intended. Shall I set up the one-month trial?" },
        { w: "c", t: "Yes. The bounded trial is the right way in." }
      ]
    },

    /* -- c57: Setter cold outbound, permission -- */
    {
      id: "cv57",
      title: "Setter — Cold Outbound Permission",
      category: "Setter",
      role: "setter",
      tone: "Founder / Marketing Director",
      difficulty: 2,
      transcript: [
        { speaker: "rep", text: "Hi Mara, this is Devon with Brightline — I saw your team just launched a new product line. I know that's usually when reporting gets messy. Worth fifteen minutes to look at whether your current stack is holding the line?" },
        { speaker: "buyer", text: "Fifteen minutes is fine, but I'm skeptical a tool solves this." },
        { speaker: "rep", text: "Totally fair — and I'm not here to sell you a tool. The fifteen minutes is: I'll ask you three questions about how reporting is handled today, and you'll tell me if it's worth continuing. If not, we're done." }
      ],
      analysis: "The setter earns the call through a <strong>relevance opener + reason + permission</strong> arc. They don't pitch — they offer a defined, low-commitment exchange, which reduces the skeptic's friction. The 'you tell me if it's worth continuing' transfers control to the buyer.",
      do: [
        "Open with a specific, visible reason (the new product line) that proves research.",
        "Offer a bounded, defined exchange instead of an open-ended pitch.",
        "Give the buyer control over whether to continue — it lowers the defensive wall."
      ],
      dont: [
        "Pitching the product in the first breath before earning attention.",
        "Opening with a generic 'I wanted to see if you'd be open to a call' that proves no research."
      ],
      drill: [
        "What one specific, visible fact about this prospect would you cite in the opener?",
        "In one sentence, what is the reason for the call — and how do you make it bounded?",
        "How do you give the buyer control over whether to continue?"
      ]
    },

    /* -- c58: Setter gatekeeper -- */
    {
      id: "cv58",
      title: "Setter — Reaching the Decision-Maker",
      category: "Setter",
      role: "setter",
      tone: "Gatekeeper / Office Manager",
      difficulty: 2,
      transcript: [
        { speaker: "buyer", text: "Sam's not available — she's in back-to-back meetings all day. You can leave something and I'll pass it on." },
        { speaker: "rep", text: "I appreciate that. Would it help if I made it worth her time — I'll send one specific question for her to answer in her own time, and if it's not relevant she can ignore it. Do you know if she's the one handling the reporting side, or is that someone else?" },
        { speaker: "buyer", text: "She's the one on the reporting. I'll tell her you'll send one question." },
        { speaker: "rep", text: "Perfect — and if she's open to it, I can hold ten minutes on her calendar whenever works. I'll send the one question now so it's in her inbox." }
      ],
      analysis: "The setter doesn't fight the gatekeeper or try to bypass them — they <strong>cooperate and add value through the gatekeeper</strong>. The one-question approach gives the decision-maker a low-friction entry, and the setter asks a qualifying question (who owns reporting) while cooperating.",
      do: [
        "Cooperate with the gatekeeper instead of trying to bypass them.",
        "Offer a low-friction entry (one question) that respects the decision-maker's time.",
        "Use the exchange to qualify who owns the decision."
      ],
      dont: [
        "Arguing with the gatekeeper or insisting on being transferred.",
        "Leaving a generic 'please pass this along' with no reason for the decision-maker to engage."
      ],
      drill: [
        "How do you cooperate with a gatekeeper while still reaching the decision-maker?",
        "What's a low-friction entry you'd offer that gives the decision-maker a reason to respond?",
        "What one qualification question can you ask the gatekeeper while cooperating?"
      ]
    },

    /* -- c59: Setter disqualification -- */
    {
      id: "cv59",
      title: "Setter — Clean Disqualification",
      category: "Setter",
      role: "setter",
      tone: "Existing satisfied user",
      difficulty: 1,
      transcript: [
        { speaker: "rep", text: "Thanks for taking the call, Reid. Before we dig in — are you currently handling reporting with a tool you're happy with, or is there a gap you're trying to solve?" },
        { speaker: "buyer", text: "We just implemented a system last quarter and the team's fully trained on it. We're actually in good shape." },
        { speaker: "rep", text: "That's exactly what I needed to hear — honestly, if you're in good shape, you don't need us, and I'd rather not waste your time. If that ever changes or the system starts to strain, I'll send a one-line note you can reply to. Fair enough?" },
        { speaker: "buyer", text: "Fair enough — and I appreciate the honesty." }
      ],
      analysis: "The setter qualifies honestly and <strong>disqualifies cleanly</strong> instead of forcing a meeting that won't convert. Disqualifying saves the closer's time and builds the kind of trust that can pay off if the situation changes — a forced meeting with a happy buyer is a lost deal and a damaged reputation.",
      do: [
        "Ask the qualification question early to check for an existing solution.",
        "Disqualify honestly and leave the door open with a low-pressure future touch.",
        "Value the buyer's time over the meeting — it builds trust that compounds."
      ],
      dont: [
        "Forcing a meeting with a buyer who's already happy with a solution.",
        "Disqualifying abruptly and leaving no door for when the situation changes."
      ],
      drill: [
        "What qualification question reveals early whether a buyer has an existing solution?",
        "How do you disqualify while still leaving a door open for the future?",
        "Why is clean disqualification better for the team than a forced meeting?"
      ]
    },

    /* -- c60: Setter confirming a call, show rate -- */
    {
      id: "cv60",
      title: "Setter — Confirming a Booked Call",
      category: "Setter",
      role: "setter",
      tone: "Warm prospect",
      difficulty: 1,
      transcript: [
        { speaker: "rep", text: "Hi Nadia, this is Devon from Brightline — I'm calling to confirm our call Thursday at 10. Just wanted to make sure that time still works for you?" },
        { speaker: "buyer", text: "Oh — I think I have a conflict that morning, actually." },
        { speaker: "rep", text: "No problem at all. Two things I wanted to cover: how reporting is handled today, and where you'd want it to be. If Thursday morning's tough, I can hold 2 on Thursday afternoon or move to Friday morning — which is easier?" },
        { speaker: "buyer", text: "Friday morning works." },
        { speaker: "rep", text: "Done — I'll send a fresh invite for Friday at 9 and the agenda so you know exactly what we'll cover. I'll confirm again Thursday evening." }
      ],
      analysis: "The setter's confirmation call is a <strong>show-rate lever</strong>: confirming the time, surfacing conflicts early, offering easy alternatives, and re-confirming the day before. Every touch reduces the chance of a no-show. The agenda-setting ensures the buyer knows what they're showing up for.",
      do: [
        "Confirm the booking and surface conflicts before they become no-shows.",
        "Offer two easy alternatives — it makes rebooking frictionless.",
        "Send the agenda and re-confirm the day before to lock in show rate."
      ],
      dont: [
        "Assuming the booked call will show up without a confirmation.",
        "Rescheduling without an agenda, leaving the buyer unsure what they're attending."
      ],
      drill: [
        "What does a confirmation touch accomplish beyond 'are we still on?'",
        "How do you offer alternatives that make rebooking frictionless?",
        "What two elements lock in show rate for a booked call?"
      ]
    },

    /* -- c61: Setter re-engaging a no-show -- */
    {
      id: "cv61",
      title: "Setter — Re-engaging a No-Show",
      category: "Setter",
      role: "setter",
      tone: "No-show prospect",
      difficulty: 2,
      transcript: [
        { speaker: "rep", text: "Hi Marcus, Devon from Brightline — I was on the line at 10 and didn't catch you. No worries, I know days get away from all of us." },
        { speaker: "buyer", text: "Yeah, sorry — the morning just exploded on me." },
        { speaker: "rep", text: "Totally understandable. The two things I wanted to cover were how your reporting is handled today and where you'd want it to be. I can hold the same time tomorrow, or if afternoons are better, I have 3 — which works?" }
      ],
      analysis: "A no-show isn't a lost deal — it's a misaligned appointment. The setter re-engages with <strong>zero pressure and a reason to rebook</strong>, naming what the call was about so the buyer can rebook easily. The re-engagement protects the deal and the closer's time.",
      do: [
        "Open with zero pressure — acknowledge the no-show without blame.",
        "Name the two things the call covers, giving the buyer a reason to rebook.",
        "Offer the same slot and an alternative to make rebooking easy."
      ],
      dont: [
        "Sending a resend with no context, which reads as pressure or guilt.",
        "Dropping the deal after a no-show instead of re-engaging with a reason."
      ],
      drill: [
        "How do you open a re-engagement without making the buyer feel blamed?",
        "What's a reason to rebook that you'd name in the message?",
        "Why is re-engaging a no-show better than dropping the deal?"
      ]
    },

    /* -- c62: Setter qualification, authority -- */
    {
      id: "cv62",
      title: "Setter — Qualifying Authority",
      category: "Setter",
      role: "setter",
      tone: "Champion / Team Lead",
      difficulty: 2,
      transcript: [
        { speaker: "buyer", text: "This is interesting — reporting has been a sore point for us. But I'd have to run it by my boss before anything moves." },
        { speaker: "rep", text: "That's smart, and I'd want to get your boss's perspective too. Two quick questions so the call with them is useful: is your boss the one who owns the reporting budget, and is there a timeline you're working against?" },
        { speaker: "buyer", text: "She owns the budget, and we're trying to have it sorted before the quarter closes." },
        { speaker: "rep", text: "Got it — so the budget owner is your boss and there's a quarter-close timeline. Would it make sense to hold a call with her included, so you're not relaying everything back and forth?" }
      ],
      analysis: "The setter qualifies the two things that matter — <strong>who owns the budget (authority) and the timeline</strong> — and then offers to include the decision-maker directly. Including the boss removes the relay friction and sets up a call where the decision-maker is present.",
      do: [
        "Qualify the budget owner and the timeline directly.",
        "Offer to include the decision-maker on the call to remove relay friction.",
        "Use the champion's admission as a signal to involve the boss, not a stall."
      ],
      dont: [
        "Treating 'I'd have to run it by my boss' as a hard wall and dropping the deal.",
        "Booking a call with only the champion and later discovering the boss never hears the pitch."
      ],
      drill: [
        "What two things should a setter qualify when the buyer isn't the budget owner?",
        "How do you offer to include the decision-maker without pressuring the champion?",
        "Why is including the boss on the call better than relaying through the champion?"
      ]
    },

    /* -- c63: Setter handoff to closer -- */
    {
      id: "cv63",
      title: "Setter — The Three-Fact Handoff",
      category: "Setter",
      role: "setter",
      tone: "Internal, to closer",
      difficulty: 2,
      transcript: [
        { speaker: "rep", text: "Hey Rita — quick handoff on the 3 o'clock with Elena. The problem: her team's monthly reporting takes nine days because the data's split across three tools and nobody owns consolidation." },
        { speaker: "buyer", text: "And the two other facts?" },
        { speaker: "rep", text: "Context: she owns the budget herself, and she's trying to get this fixed before the board review in three weeks. Next action: call is at 3, she's expecting you, and she's open to a solution if it cuts the nine days down." }
      ],
      analysis: "The handoff carries exactly the <strong>three facts that matter</strong>: the problem (quantified), the context (budget owner, timeline), and the next action (what's booked, what's expected). It lets the closer open the call sounding prepared from sentence one — no re-discovery.",
      do: [
        "Carry the three facts: quantified problem, context, and next action.",
        "Include the budget owner and timeline in the context so the closer can frame the call.",
        "Keep the handoff tight enough that the closer can absorb it in seconds."
      ],
      dont: [
        "Handing off with vague labels like 'hot lead, call her' — the closer re-discovers everything.",
        "Omitting the timeline, which is often the thing that makes the close urgent."
      ],
      drill: [
        "What three facts should every setter handoff carry?",
        "Why does the context (budget owner, timeline) matter to the closer?",
        "What's the cost of a vague handoff to the closer and the deal?"
      ]
    },

    /* -- c64: Closer discovery, quantify -- */
    {
      id: "cv64",
      title: "Closer — Quantifying the Problem",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 3,
      transcript: [
        { speaker: "rep", text: "Thanks for the time, Priya. The setter mentioned reporting is a sore point. Can I ask — when you say it's a sore point, what's the actual cost you're feeling? Is it hours, or something else?" },
        { speaker: "buyer", text: "It's mostly hours — my team spends a full week each month just consolidating the numbers." },
        { speaker: "rep", text: "A full week a month. So roughly fifty hours of team time each month just on consolidation — is that time you'd rather spend on the actual work, or on the strategy?" }
      ],
      analysis: "The closer quantifies the problem — <strong>turns 'sore point' into a measurable cost</strong> (a week, fifty hours a month). Quantifying the pain makes it real and makes the solution's value calculable. The final question ties the cost to what the buyer would rather be doing.",
      do: [
        "Ask what the problem actually costs — hours, money, or headcount.",
        "Convert vague pain into a specific, measurable figure.",
        "Tie the quantified cost to what the buyer would rather do with that time."
      ],
      dont: [
        "Accepting a vague 'it's a sore point' without quantifying it.",
        "Leaving the pain abstract, which makes the solution's value hard to justify."
      ],
      drill: [
        "What questions turn a vague problem into a quantified cost?",
        "Why does quantifying the pain make the close easier?",
        "How do you tie the quantified cost to what the buyer values?"
      ]
    },

    /* -- c65: Closer bridge, tailored -- */
    {
      id: "cv65",
      title: "Closer — Tailored Bridge to the Offer",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 3,
      transcript: [
        { speaker: "rep", text: "So the real cost is fifty hours a month of consolidation that your team would rather spend on analysis. Here's what that means for the solution: if we can get that consolidation down from nine days to a day and a half, that's roughly forty hours back into your team's week — does that match what you'd want the fix to do?" },
        { speaker: "buyer", text: "That's exactly the outcome we're looking for." }
      ],
      analysis: "The closer <strong>bridges from the quantified pain to the solution's value in the buyer's own terms</strong> — not a generic feature pitch, but a specific outcome (forty hours back). The bridge makes the offer feel like it was built for this buyer, which is what makes the close natural.",
      do: [
        "Bridge from the quantified pain to a specific outcome, not a generic feature.",
        "State the outcome in the buyer's own terms (hours back, time saved).",
        "Confirm the outcome matches what the buyer wants before moving to the close."
      ],
      dont: [
        "Pitching features generically without connecting them to this buyer's quantified pain.",
        "Assuming the outcome the buyer wants instead of confirming it."
      ],
      drill: [
        "How do you bridge a quantified pain to a specific solution outcome?",
        "What's the difference between a tailored bridge and a generic feature pitch?",
        "Why confirm the outcome before moving to the close?"
      ]
    },

    /* -- c66: Closer objection, 'we tried before' -- */
    {
      id: "cv66",
      title: "Closer — 'We Tried Something Like This'",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 3,
      transcript: [
        { speaker: "buyer", text: "We tried a reporting tool two years ago and it was a disaster. The team hated it and we abandoned it." },
        { speaker: "rep", text: "That's a fair concern, and I'd want to understand it rather than talk past it. What specifically made it a disaster — was it the setup, the interface, or the team not adopting it?" },
        { speaker: "buyer", text: "Honestly, the setup took forever and nobody wanted to learn a new tool." },
        { speaker: "rep", text: "So the failure was setup time and adoption — not that the concept was wrong. That's exactly what we've changed: setup in days, and we handle the adoption piece with your team. Would it be fair to see the difference on a short demo?" }
      ],
      analysis: "The closer doesn't dismiss the past failure — they <strong>dissect it to find what actually failed</strong> (setup, adoption) and show how the current solution addresses that specific failure. Reframing 'the concept failed' to 'the execution failed' opens the door without minimizing the experience.",
      do: [
        "Ask what specifically made the previous attempt fail — don't talk past it.",
        "Reframe the failure to its actual cause, not the concept.",
        "Show how the current solution addresses that specific cause, then offer a low-commitment next step."
      ],
      dont: [
        "Dismissing the past failure or claiming your solution is 'not like that.'",
        "Assuming the failure reason instead of asking the buyer."
      ],
      drill: [
        "How do you handle a 'we tried before' objection without dismissing it?",
        "What reframe separates a failed execution from a failed concept?",
        "What next step converts the reframe into momentum?"
      ]
    },

    /* -- c67: Closer objection, budget/authority -- */
    {
      id: "cv67",
      title: "Closer — 'I Need to Talk to My Partner'",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 3,
      transcript: [
        { speaker: "buyer", text: "I like what you're saying, but I can't make this decision alone — my husband and I handle the budget together." },
        { speaker: "rep", text: "That makes sense, and I'd want both of you comfortable with it. Can I ask — what's the one thing he'd want to know before saying yes? If we address that directly, he'll have what he needs." },
        { speaker: "buyer", text: "He'd want to know it actually pays for itself, not just that it works." },
        { speaker: "rep", text: "Perfect — then let's get the ROI number nailed down together. If the fifty hours a month translates to a clear dollar value, he'll have exactly what he needs. Would it help if I put that in writing so you can share it with him?" }
      ],
      analysis: "The closer doesn't push past the partner objection — they <strong>collaborate with the buyer to identify the partner's real concern</strong> and address it directly. The ROI framing gives the partner what they need, and putting it in writing removes the relay friction.",
      do: [
        "Ask what the partner would need to know before saying yes.",
        "Address that specific concern with concrete evidence (the ROI number).",
        "Put it in writing so the buyer can share it without relay loss."
      ],
      dont: [
        "Pushing for a yes anyway, which leaves the partner as a hidden no.",
        "Assuming the partner's concern instead of asking the buyer."
      ],
      drill: [
        "How do you handle a 'I need to talk to someone else' objection collaboratively?",
        "What's the partner's likely real concern, and how do you address it?",
        "Why put the evidence in writing for the buyer to share?"
      ]
    },

    /* -- c68: Closer objection, timing -- */
    {
      id: "cv68",
      title: "Closer — 'Not the Right Time'",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 3,
      transcript: [
        { speaker: "buyer", text: "This could be useful, but we're in the middle of a big project — now is just not a good time." },
        { speaker: "rep", text: "I understand, and I don't want to push on bad timing. So I'm curious — when the current project wraps up, roughly when do you think you'd have room to look at this? Is it weeks, or is it a quarter?" },
        { speaker: "buyer", text: "Probably after the quarter closes, so about six weeks." },
        { speaker: "rep", text: "Got it. Rather than let this go cold, I'll send you a short note with the key points now so you have it, and I'll circle back right after the quarter closes. If the timing shifts, you can tell me to hold — fair?" }
      ],
      analysis: "The closer doesn't argue with bad timing — they <strong>get a specific future date and set a follow-up</strong>. A vague 'not now' becomes a six-week window, and a clear follow-up keeps the deal alive instead of letting it go cold.",
      do: [
        "Accept the timing without argument, then ask for a specific future window.",
        "Convert 'not now' into a date or a timeframe.",
        "Leave a clear value note and set a specific follow-up to keep the deal alive."
      ],
      dont: [
        "Arguing that 'now is actually a good time' — which pressures and loses the deal.",
        "Accepting 'not now' vaguely and letting the deal go cold with no follow-up."
      ],
      drill: [
        "How do you convert a vague 'not now' into a specific window?",
        "What do you leave behind so the deal doesn't go cold?",
        "Why is a specific follow-up better than 'I'll reach out again'?"
      ]
    },

    /* -- c69: Closer close, agenda summary -- */
    {
      id: "cv69",
      title: "Closer — Close on a Second Meeting",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 3,
      transcript: [
        { speaker: "rep", text: "Let me recap where we are, Priya. The problem is fifty hours a month lost to consolidation. The outcome you want is that time back in your team's week. The open question is how quickly we can get it running without disrupting your current project. Does that recap sound right?" },
        { speaker: "buyer", text: "Yes, that's accurate." },
        { speaker: "rep", text: "Good. The next step I'd suggest is a short technical session — we walk your team through a live setup on a sample, so you can see the timeline and the effort firsthand. I can hold Thursday at 2 or Friday at 10 — which gives your team more value?" }
      ],
      analysis: "The closer closes by <strong>recapping the discovery in the buyer's terms and booking the next step</strong>. The recap confirms mutual understanding, and the close is a specific, valuable next step (a technical session) with a clear choice of times — not an open-ended 'let me know.'",
      do: [
        "Recap the problem, outcome, and open question in the buyer's terms.",
        "Confirm the recap before moving to the close.",
        "Close with a specific, valuable next step and offer a clear choice of times."
      ],
      dont: [
        "Moving to the close without confirming the recap — the buyer may not agree with your version.",
        "Closing with 'let me know what you think,' which leaves the deal drifting."
      ],
      drill: [
        "What three things should the recap before a close contain?",
        "Why confirm the recap before booking the next step?",
        "What makes a next step valuable rather than open-ended?"
      ]
    },

    /* -- c70: Closer pressure, hold -- */
    {
      id: "cv70",
      title: "Closer — Handling Pressure Without Conceding",
      category: "Closer",
      role: "closer",
      tone: "Procurement / CFO",
      difficulty: 3,
      transcript: [
        { speaker: "buyer", text: "My other vendor just dropped their price to match. Can you do the same, or I'll go with them?" },
        { speaker: "rep", text: "I understand price matters, and I'm not going to pretend it doesn't. What I can tell you is why our number holds: we handle the setup and adoption, so you're not paying for a tool you have to implement yourself. If the total cost — implementation plus ongoing — is what matters, our number is competitive. What's the full picture you're comparing?" },
        { speaker: "buyer", text: "I hadn't factored in the implementation time with the other vendor, actually." },
        { speaker: "rep", text: "That's the difference. If we look at total cost rather than the sticker, the comparison changes. Want me to lay out both side by side so you can see it?" }
      ],
      analysis: "The closer doesn't fold under a price squeeze — they <strong>hold the value and reframe to total cost</strong>, then bring the buyer to see the comparison honestly. Conceding on price teaches the buyer to squeeze; holding on value with evidence keeps the deal honest.",
      do: [
        "Acknowledge price matters, then hold the value with a specific reason.",
        "Reframe the comparison to total cost, not the sticker.",
        "Bring the buyer to see the comparison side by side — evidence, not argument."
      ],
      dont: [
        "Conceding price to hold the deal — it teaches the buyer to squeeze next time.",
        "Arguing instead of showing the comparison with evidence."
      ],
      drill: [
        "How do you hold value under a direct price squeeze?",
        "What reframe changes a sticker comparison into a total-cost comparison?",
        "Why is evidence better than argument in a price objection?"
      ]
    },

    /* -- c71: Closer recap email -- */
    {
      id: "cv71",
      title: "Closer — Post-Call Recap Email",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 2,
      transcript: [
        { speaker: "rep", text: "Priya, thanks for the time today. Quick recap so we're aligned: your team loses fifty hours a month to consolidation, the outcome you want is that time back, and the open question is setup timeline. The next step is the technical session — I'm holding Thursday at 2 and Friday at 10. Let me know which works and I'll send the invite." }
      ],
      analysis: "The post-call recap email <strong>locks in the discovery and the next step</strong> in writing. It prevents the deal from drifting between calls and gives the buyer a clear record of what was agreed — the written recap is what turns a conversation into commitment.",
      do: [
        "Recap the problem, outcome, and next step in writing immediately after the call.",
        "Confirm the specific next step and the time options, not an open-ended follow-up.",
        "Keep the recap short and aligned with what was actually said."
      ],
      dont: [
        "Sending no recap, letting the deal drift between calls with no record.",
        "Open-ended 'let me know when you'd like to continue,' which stalls the deal."
      ],
      drill: [
        "What three things should a post-call recap email contain?",
        "Why does the written recap prevent a deal from drifting?",
        "What makes the next step in a recap effective?"
      ]
    },

    /* -- c72: Closer refund prevention -- */
    {
      id: "cv72",
      title: "Closer — Setting Realistic Expectations",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 3,
      transcript: [
        { speaker: "buyer", text: "If I sign today, how fast will this actually be running? I need it by the end of the month." },
        { speaker: "rep", text: "I want to be straight with you rather than oversell. Realistically, the setup takes about three weeks with your team's involvement, and the full impact builds over the first month. What I can commit to is a clear milestone plan — you'll see the consolidation working within the first two weeks, even if it's not fully optimized by month-end. If end of month is the hard deadline, we should talk about how to phase it." }
      ],
      analysis: "The closer <strong>sets realistic expectations instead of making a fast promise</strong>. Overselling a timeline creates refund risk — the buyer expects speed, doesn't get it, and the deal comes back. The milestone plan gives the buyer confidence without an unrealistic promise.",
      do: [
        "Give a realistic timeline, not the fastest possible promise.",
        "Commit to a clear milestone plan the buyer can see progress in.",
        "Offer phasing when the hard deadline doesn't match the realistic timeline."
      ],
      dont: [
        "Overselling the speed to close today — it becomes the refund next month.",
        "Giving a vague timeline that leaves the buyer guessing and anxious."
      ],
      drill: [
        "Why is a realistic timeline better than the fastest possible promise?",
        "What does a milestone plan give the buyer that a promise doesn't?",
        "How do you offer phasing when the deadline doesn't match reality?"
      ]
    },

    /* -- c73: Closer stacked objection, price then timing -- */
    {
      id: "cv73",
      title: "Closer — Price, Then Timing",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 4,
      transcript: [
        { speaker: "buyer", text: "First, the price is high. And second, even if it weren't, we don't have the bandwidth to implement it right now." },
        { speaker: "rep", text: "Two things, let me take them in order. On price — the number reflects that we handle setup and adoption, so you're not paying extra for implementation. On timing — you're saying you don't have the bandwidth now. Which is the real blocker: if the timing were fine, would the price still be the issue, or is timing the thing holding you back?" },
        { speaker: "buyer", text: "Honestly, if we could get it running without pulling my team off other work, the price would be easier to justify." },
        { speaker: "rep", text: "So timing is the real blocker, and price is secondary once timing is handled. That changes our approach — we can structure the implementation so your team isn't pulled off their work. Would that be worth exploring?" }
      ],
      analysis: "The closer handles a <strong>stacked objection</strong> by taking each in order, then testing which is the real blocker. Reframing reveals that timing is the real issue and price is secondary — which re-directs the solution to the actual blocker instead of fighting the wrong one.",
      do: [
        "Take stacked objections in order, then test which is the real blocker.",
        "Ask a clarifying question that reveals the root concern.",
        "Redirect the solution to the actual blocker once it's identified."
      ],
      dont: [
        "Answering every layer of a stacked objection without finding the root.",
        "Assuming the first objection stated is the real blocker — often it's not."
      ],
      drill: [
        "How do you handle two objections raised together?",
        "What question reveals which objection is the real blocker?",
        "Why redirect to the actual blocker instead of answering all layers?"
      ]
    },

    /* -- c74: Closer stall, 'send me info' -- */
    {
      id: "cv74",
      title: "Closer — 'Send Me Some Info'",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 3,
      transcript: [
        { speaker: "buyer", text: "This is interesting — just send me some information and I'll take a look." },
        { speaker: "rep", text: "I'd be happy to send it. So I send the right thing — is the info you're most interested in how it works, or what it costs? That'll shape what I send, and it means I don't send you a pile of material to skim." },
        { speaker: "buyer", text: "Mostly how it works and what it'd take to set up." },
        { speaker: "rep", text: "Perfect — I'll send a short overview on both, and I'll include the timeline for setup. I'll follow up Thursday to make sure it landed and answer anything the overview raises. Does that work?" }
      ],
      analysis: "The closer <strong>complies with the request while steering toward a conversation</strong> — they ask what the buyer actually wants, send exactly that, and set a specific follow-up. Complying without a follow-up turns 'send me info' into a dead end; a set follow-up keeps the deal moving.",
      do: [
        "Comply with the request, then ask what specifically they want to know.",
        "Send exactly that material — not a pile to skim.",
        "Set a specific follow-up so the deal keeps moving."
      ],
      dont: [
        "Sending a generic info dump and hoping the buyer resurfaces.",
        "Complying with 'send me info' and ending the conversation with no follow-up."
      ],
      drill: [
        "How do you respond to 'send me some info' without stalling?",
        "What follow-up keeps a 'send me info' deal moving?",
        "Why send exactly what the buyer asks for instead of a full deck?"
      ]
    },

    /* -- c75: Closer discovery, decision process -- */
    {
      id: "cv75",
      title: "Closer — Understanding the Decision Process",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 3,
      transcript: [
        { speaker: "rep", text: "Before we go further, I'd like to understand how a decision like this actually gets made on your side. Who's involved, and what does it take for something like this to move forward?" },
        { speaker: "buyer", text: "It's me, my CFO, and our ops lead — and the CFO will want to see the numbers before anyone commits." },
        { speaker: "rep", text: "So three people, with the CFO as the gate on the numbers. What's the process that gets all three to a yes — is there a review, a vote, or does one person's yes carry it?" }
      ],
      analysis: "The closer maps the <strong>decision process</strong> early — who's involved, what each person needs, and how the yes is reached. Understanding the process lets the closer address each stakeholder's real requirement instead of selling to one person and losing the others.",
      do: [
        "Map the decision process early: who's involved and what each person needs.",
        "Identify the gatekeeper on the numbers (often the CFO).",
        "Understand how the yes is reached so you can address each requirement."
      ],
      dont: [
        "Selling only to the person on the call and losing the other decision-makers.",
        "Discovering the decision process only after the proposal is rejected."
      ],
      drill: [
        "Why map the decision process before building the proposal?",
        "Who are the typical stakeholders in a high-ticket decision?",
        "How does understanding the 'yes process' change the close?"
      ]
    },

    /* -- c76: Closer commitment, micro-commitment -- */
    {
      id: "cv76",
      title: "Closer — Building Commitment Step by Step",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 3,
      transcript: [
        { speaker: "rep", text: "Priya, before we talk about the full solution — just to check alignment: if the setup could happen in three weeks with your team handling the data side, is that something you'd be comfortable moving forward with?" },
        { speaker: "buyer", text: "Yes, that timeline works for us." },
        { speaker: "rep", text: "Good, that's a solid foundation. The next piece — if we're moving forward, the thing your CFO will want is the cost picture. Would it help if I put together the numbers for your team so you have the full picture for the CFO?" }
      ],
      analysis: "The closer builds commitment <strong>step by step</strong> — a small alignment check on the timeline, then a next step toward the full commitment. Each micro-commitment lowers the resistance to the larger one, and the close feels like a series of small yes's, not one big leap.",
      do: [
        "Get a small alignment commitment first (timeline, not the full deal).",
        "Build on each yes toward the next step.",
        "Frame each micro-commitment as a natural next step, not pressure."
      ],
      dont: [
        "Asking for the whole commitment at once, which raises resistance.",
        "Skipping alignment checks and jumping to the final ask."
      ],
      drill: [
        "What's a micro-commitment you'd ask for before the full close?",
        "Why does building step-by-step lower resistance?",
        "How do you frame a small yes without pressure?"
      ]
    },

    /* -- c77: Closer demo, not a pitch -- */
    {
      id: "cv77",
      title: "Closer — Demo Built Around the Problem",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 3,
      transcript: [
        { speaker: "rep", text: "Rather than walk you through everything the product does, let me show you the one thing that matters for your situation: how the consolidation actually works. You said your team spends nine days consolidating — here's how that process changes. Watch this one step." },
        { speaker: "buyer", text: "That's a lot faster than what we're doing now." },
        { speaker: "rep", text: "Exactly — and that's the whole point of the demo. Rather than showing every feature, I wanted you to see the specific nine-day process get cut down. Does that match the bottleneck you described?" }
      ],
      analysis: "The demo is <strong>built around the buyer's specific problem</strong>, not a feature tour. Showing the one thing that addresses the quantified pain makes the value concrete and keeps the demo focused — a feature tour buries the value the buyer came to see.",
      do: [
        "Build the demo around the one thing that solves the buyer's quantified pain.",
        "Skip the feature tour — show the specific process that changes.",
        "Confirm the demo matches the bottleneck the buyer described."
      ],
      dont: [
        "Running a generic feature tour that buries the value.",
        "Showing features the buyer didn't ask about, which dilutes the demo."
      ],
      drill: [
        "How do you decide what to show in a demo?",
        "Why is a focused demo more persuasive than a feature tour?",
        "How do you confirm the demo hit the buyer's bottleneck?"
      ]
    },

    /* -- c78: Closer follow-up, after silence -- */
    {
      id: "cv78",
      title: "Closer — Re-engaging After Silence",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 3,
      transcript: [
        { speaker: "rep", text: "Priya, I sent the overview last week and haven't heard back — I know these weeks get busy, so I wanted to check in rather than assume anything. Is the timing still something you're working through, or has something changed on the reporting side?" },
        { speaker: "buyer", text: "Actually, the CFO pushed the review back a month, so everything's on hold for now." },
        { speaker: "rep", text: "That's useful to know. Rather than let this go cold, I'll set a follow-up for the new review date — and if anything shifts again, you can tell me to hold. I'll note the new timeline so we pick up right where we left off." }
      ],
      analysis: "The closer re-engages after silence <strong>without pressure and with a real question</strong> — checking the status rather than nudging for a decision. The re-engagement surfaces the reason for the silence (a pushed review) and sets a follow-up tied to the new timeline, keeping the deal alive instead of letting it die.",
      do: [
        "Re-engage with a real status question, not a pressure nudge.",
        "Surface the reason for the silence so you can respond to it.",
        "Set a follow-up tied to the new timeline and note it for continuity."
      ],
      dont: [
        "Sending repeated nudges with no question, which feels like pressure.",
        "Dropping the deal after silence instead of checking the status."
      ],
      drill: [
        "How do you re-engage after silence without pressure?",
        "What question surfaces the reason for the silence?",
        "How do you keep a deal alive through a delay?"
      ]
    },

    /* -- c79: Setter outreach, value touch -- */
    {
      id: "cv79",
      title: "Setter — Value-First Outreach Touch",
      category: "Setter",
      role: "setter",
      tone: "Operations Director",
      difficulty: 2,
      transcript: [
        { speaker: "rep", text: "Hi Priya — Devon from Brightline. I'm not calling to pitch anything. I put together a short breakdown of the three most common reporting bottlenecks teams hit at your stage — thought it might be useful whether or not you ever talk to us. Want me to send it over?" },
        { speaker: "buyer", text: "Sure, send it — I'll take a look." },
        { speaker: "rep", text: "Great — I'll send it now. No strings attached, and if it's not relevant, no worries at all. If it sparks anything, I'm easy to reach, and I can hold a quick call if you'd want to dig into any of the three." }
      ],
      analysis: "The setter leads with <strong>value, not a pitch</strong> — offering a useful breakdown with no strings. The value touch builds the relationship and gives the buyer a reason to engage that has nothing to do with the setter's need to book. The door to a call stays open without pressure.",
      do: [
        "Lead with something useful, not a pitch.",
        "State the no-strings explicitly — it lowers the defensive wall.",
        "Leave the door to a call open without pressure."
      ],
      dont: [
        "Leading with the ask and calling the value touch a 'favor' — it reads as a pitch.",
        "Attaching a condition to the value, which erodes the goodwill."
      ],
      drill: [
        "What's a value-first touch you'd offer a prospect?",
        "Why does leading with value beat leading with an ask?",
        "How do you leave the door to a call open without pressure?"
      ]
    },

    /* -- c80: Closer closing, assume the sale -- */
    {
      id: "cv80",
      title: "Closer — Close with Assumed Next Step",
      category: "Closer",
      role: "closer",
      tone: "Operations Director",
      difficulty: 4,
      transcript: [
        { speaker: "rep", text: "Priya, we've covered the problem, the outcome you want, and the timeline. The only open piece is getting your CFO the numbers and getting the implementation started. The cleanest path is: I send the full proposal and ROI summary today, you share it with your CFO, and we kick off the setup next week. Does that sequence make sense to you?" },
        { speaker: "buyer", text: "Yes, that sequence works." },
        { speaker: "rep", text: "Good. I'll send the proposal and ROI summary this afternoon, and I'll set a kickoff call for next Tuesday at 10. I'll send the invite — if anything in the proposal needs adjusting, you'll have it in writing to react to." }
      ],
      analysis: "The closer closes by <strong>assuming the next step is agreed</strong> and spelling out the sequence — not asking 'would you like to proceed,' but laying out what happens next and confirming it makes sense. The assumed-next-step close converts the agreement into a concrete action with a booked date, instead of leaving it open.",
      do: [
        "Lay out the exact next sequence, not an open 'would you like to proceed?'",
        "Assume the next step is agreed and confirm the sequence makes sense.",
        "Book the concrete next action with a date, so the commitment is locked."
      ],
      dont: [
        "Asking 'would you like to go ahead,' which leaves the deal open to drift.",
        "Closing without a booked next action, so the yes never converts to action."
      ],
      drill: [
        "What's the difference between assuming the sale and pressuring?",
        "How do you lay out a closing sequence that the buyer confirms?",
        "Why book the next action at the close instead of leaving it open?"
      ]
    }
  ]

  /* ---------------- Drill arcade data ---------------- */

  /* ---------------- Drill arcade data ---------------- */
  const speedRound = [
    { q: "It's too expensive.", o: ["I can do 10% off if you decide today.", "Our clients typically see a 40% lift in 90 days.", "Is it the total, the timing, or whether it actually produces the result?", "Quality costs more — you get what you pay for."], a: 2, why: "Isolate first: total, timing, or proof each has a different answer. Discounting or stats answer objections you haven't diagnosed." , srs: "o1"},
    { q: "I need to think about it.", o: ["Take all the time you need!", "What specifically do you want to think over — money, timing, or whether it'll work?", "What if I offered 10% off to decide today?", "Most people who wait regret it."], a: 1, why: "'Think about it' is fog until you isolate the specific part. The others are pressure or surrender." , srs: "o4"},
    { q: "We're happy with what we're using now.", o: ["Then you don't need us — thanks for the time.", "Great — tell me where it works and where it leaves you guessing.", "Most teams are happy until a quarter surprises them. What was your last one?", "Switching always costs something. Is the cost worth the difference?"], a: 2, why: "Don't fight loyalty. Surface the specific gap — visibility, speed, support — that the happy tool can't close, then test it against a defined trial." , srs: "o6"},
    { q: "Send me some more info and I'll look at it.", o: ["I'll send the full deck right away.", "Info sheets answer questions you don't have. What's the one thing you're actually trying to figure out?", "Sure — but can I ask you one question first?", "I'll send it — when should I follow up?"], a: 1, why: "'More info' defends against being sold to. Ask for the single need, send exactly that, and reclaim the conversation with a low-friction next step." , srs: "o7"},
    { q: "The last vendor we tried was a disaster.", o: ["Not all vendors are the same — give us a chance.", "What specifically failed — setup, follow-through, or results?", "I'd rather design this so that failure can't repeat. What broke last time?", "That's a shame. Our results speak for themselves."], a: 2, why: "Convert vendor trauma into a structured experiment. Identify the exact failure mode — usually delivery — and put a trial + early review around it." , srs: "o5"},
    { q: "It's just not the right time.", o: ["When would be the right time? I'll follow up then.", "Understood. What would have to change for it to be the right time?", "Timing is fair. Can I send one thing for when the window opens?", "Okay — let me know when you're ready."], a: 1, why: "'Not the right time' is usually a proxy for price, risk, or an unspoken objection. Ask what has to change — and plant a seed for when the window opens." , srs: "o3"},
    { q: "I have to check with my team.", o: ["Of course — who specifically needs to be in that conversation?", "Sure. What will they want to know before they decide?", "Absolutely. Can we get them on the next call so you're not relaying everything?", "No problem, take all the time you need."], a: 0, why: "'My team' is usually one person with one specific concern. Identify who, what they care about, and get them in the room — never let your champion sell it alone." , srs: "o2"},
    { q: "I need to talk to my spouse.", o: ["I'll call back when they're around.", "Can they sign without seeing it?", "No problem — when you bring it up, what will their first question be?", "It's better if you decide together — no rush."], a: 2, why: "Predicting the partner's question equips the real second buyer. The others abandon or bypass the partner." , srs: "o2"},
    { q: "Send me a proposal.", o: ["Sure — sending today, let me know what you think!", "So it does its job when you circulate it: what will the review want answered first?", "Proposals are free — want two options?", "I'll send it and follow up next week sometime."], a: 1, why: "Build the proposal around the review's criteria and attach a decision date — otherwise it's a brochure into a void." , srs: "o7"},
    { q: "We're also talking to a cheaper vendor.", o: ["You get what you pay for.", "We can match their price.", "How much cheaper are they?", "Beyond price, what are you actually scoring them on?"], a: 3, why: "Get the rubric and build the delta against it. Price-matching accepts their frame; trash talk loses the room." , srs: "o6"},
    { q: "Now's a bad time.", o: ["Bad for cash, capacity, or an internal deadline you're protecting?", "No problem, I'll check back in the spring.", "It's never a bad time to invest in growth.", "When IS a good time?"], a: 0, why: "'Bad time' is three different problems — cash, capacity, or a protected date — each solved differently." , srs: "o3"},
    { q: "The last agency burned us.", o: ["We're nothing like them, I promise.", "What actually broke — the deliverables or the communication?", "That's unfortunate but honestly rare.", "Let's not dwell on the past."], a: 1, why: "Diagnose the wound before differentiating. 'We're different' is what the last agency said too." , srs: "o5"},
    { q: "I don't have the budget right now.", o: ["We have payment plans available!", "Maybe next quarter then?", "If budget weren't the constraint, would the plan itself be a yes?", "I can do 15% off this month."], a: 2, why: "Separate the money from the plan. If the plan isn't a yes, discounting is irrelevant; if it is, timing gets structured." , srs: "o1"},
    { q: "Can you guarantee results?", o: ["Absolutely — guaranteed results.", "Nobody can guarantee anything, honestly.", "I guarantee the deliverables and checkpoints in writing — outcomes follow when we both hold our side.", "Most clients see huge ROI."], a: 2, why: "Guarantee only what you control — deliverables, checkpoints, remedies. Outcome guarantees are how income-claim trouble starts." , srs: "o8"},
    { q: "How is this different from the last one we tried?", o: ["We have more features and better support.", "They're a great company, but we're more established.", "Let me send a comparison chart.", "What failed — the tool, the process, or the ownership? The fix targets what broke."], a: 3, why: "Turn the comparison into diagnosis. Their answer tells you which difference actually matters." , srs: "o5"},
    { q: "I'm not the decision maker.", o: ["Then let's schedule with them right now.", "So I don't waste their time — what would they need to see?", "I'll send them a deck.", "Tell them it's urgent."], a: 1, why: "Ask what the real buyer needs and equip your contact to forward it. Demanding access skips the champion." , srs: "o2"},
    { q: "Just email me some info.", o: ["Sending now!", "What's your email address?", "Happy to — so it's actually useful: what's the one question it should answer?", "Our website covers all of that."], a: 2, why: "Give the info a job before sending it — and a date to review it together." , srs: "o7"},
    { q: "We tried this internally and it failed.", o: ["Internal attempts always fail — that's why vendors exist.", "What failed: the tool, the process, or the ownership?", "Then you need our system.", "What did YOU do wrong?"], a: 1, why: "Diagnose the failure mode with respect. Blame or dismissal both end discovery." , srs: "o5"},
    { q: "I've never spent this much online.", o: ["Think of it as an investment in yourself!", "Payment plans are available.", "That's real. Of everything you've bought at this level, what made those feel safe?", "You get what you pay for."], a: 2, why: "Find the safety criteria from their own experience and meet it — structure and proof, not cheerleading." , srs: "o1"},
    { q: "Your price is way above the others.", o: ["Above what they include — what's in their week-by-week plan?", "We're worth every penny.", "I'll ask my manager about a discount.", "That's because we're the premium option."], a: 0, why: "Compare scope, not stickers. The others are ego, surrender, or empty positioning." , srs: "o1"},
  ];

  const phraseJudge = [
    { t: "I'll be honest — this is a sales call. Want the 45-second version?", e: true, why: "Owning it defuses the hang-up reflex and buys real seconds." },
    { t: "Our clients typically see a 40% lift in 90 days.", e: false, why: "Unanchored stat — 40% off what baseline? Brochure copy to any serious buyer." },
    { t: "So it's the money, or something else?", e: true, why: "The isolation question — turns a stall into a specific, solvable objection." },
    { t: "Take all the time you need!", e: false, why: "Soft surrender — the deal dies in the pause you just endorsed. Isolate instead." },
    { t: "It sounds like the last vendor left you holding the bag.", e: true, why: "A label: proves listening, invites disclosure — and a wrong label still earns a correction." },
    { t: "Let me just show you the dashboard real quick.", e: false, why: "Demo before diagnosis — you're selling to a problem you haven't sized." },
    { t: "…and that's $4,500 a month. (then silence)", e: true, why: "State the price once and hold the silence. Filling it reads as doubt." },
    { t: "Well — it's kind of a sales call, but mostly I'm here to help.", e: false, why: "The dodge answers 'is this sales?' worse than honesty would." },
    { t: "Before I answer that — what would the proof need to look like for you?", e: true, why: "Calibrated question: their criteria become your design spec." },
    { t: "I'll email you everything and follow up next week!", e: false, why: "Dateless follow-up is a polite death. Book the next call before hanging up." },
    { t: "How am I supposed to do that at 20% off?", e: true, why: "Calibrated — hands the impossible ask back to be solved together." },
    { t: "Honestly, you'd be crazy to wait on this.", e: false, why: "Pressure language. Urgency comes from their event, never your mouth." },
    { t: "You mentioned five patients a week leaking — what's that worth monthly?", e: true, why: "Cost-of-inaction math with THEIR numbers — the number that justifies the price." },
    { t: "Our founder built this after selling his last company, so…", e: false, why: "Company story nobody asked for — answer the question that was asked." },
    { t: "If the plan answers your concern, is there a reason we shouldn't start on the 15th?", e: true, why: "Pre-close: tests commitment on a date without demanding a yes twice." },
    { t: "No worries if it's not a fit — just let me know!", e: false, why: "A release valve offered mid-call hands the buyer an exit while they're still warm." },
    { t: "Everything so far is a yes except the date — what's riding on the date?", e: true, why: "Isolate the stuck rung of the commitment ladder instead of re-pitching everything." },
    { t: "I hear you, but our onboarding is really fast.", e: false, why: "’But’ erases the validation. Validate fully, then pivot: ’I hear you — and…’" },
    { t: "So, quick question — is this something your budget can absorb this quarter, or are we just exploring?", e: true, why: "A clean budget question early is a courtesy, not pressure: it protects both of you from investing weeks in an impossible number." },
    { t: "Between us, I have another vendor doing almost the same thing for less.", e: false, why: "Leading with the competitor frames you as the expensive alternative. Shift to what their current solution can’t do — the specific gap — and test that with a trial." },
    { t: "I saw your story today — the timing on this is actually perfect for what we’re building.", e: false, why: "A relevance opener is fine — but it must be followed by a specific, grounded reason the timing is perfect. Generic enthusiasm reads as a sales script." },
    { t: "I’ll talk to my partner tonight and see how it feels.", e: true, why: "Naming the real decision-maker and a real next step — a conversation tonight, a follow-up tomorrow — is exactly how a close progresses. Vague ’we’ll see’ is what fails." },
    { t: "Can you just email me the pricing and I’ll get back to you?", e: false, why: "Sending price into the void removes the conversation that actually closes. Offer one page plus a five-minute walkthrough — the walkthrough is where the sale happens." },
    { t: "Two of the three things you mentioned we already tried — and it didn’t work.", e: true, why: "A prospect who lists what failed is giving you a diagnostic, not a rejection. Ask which of the three failed and why — the answer is your whole objection map." },
  ];

  /* ---------------- Drill arcade: Question Master ---------------- */
  const questionMaster = [
    { q: "What's the first thing you do when a call goes quiet after your opener?", o: ["Repeat the offer louder.", "Ask a diagnostic question that gives the prospect a reason to talk.", "Offer a discount to break the silence.", "End the call and follow up by email."], a: 1, why: "Silence after the opener means the prospect has no reason to engage yet. A specific, relevant question hands them the baton — and the answer tells you which discovery thread to pull." , srs: "o4"},
    { q: "A prospect says 'we already have a solution' — what's your next move?", o: ["Say your solution is better and wait for them to argue.", "Ask what it handles well and where it leaves them guessing.", "Ask for a demo of their current setup.", "Discount to create a switching reason."], a: 1, why: "Don't fight loyalty — find the specific gap the current solution can't close. That gap is the only honest reason to switch." , srs: "o6"},
    { q: "You've validated and isolated the price objection. What comes next?", o: ["Offer a discount immediately.", "Reframe: quantify the cost of the problem the price solves, using their numbers.", "Ask for a smaller commitment without explaining the price.", "Ask if they can borrow budget from another line."], a: 1, why: "After isolation, the reframe makes price comparable to the cost of staying put. Their own cost-of-inaction math beats any discount argument." , srs: "o1"},
    { q: "The prospect asks for a guarantee. What do you say?", o: ["Guarantee the outcome in writing.", "Guarantee only what you control — deliverables, checkpoints, remedies — and be honest about outcomes.", "Say no and move on.", "Promise a free extension if it fails."], a: 1, why: "Guarantee what you can stand behind in writing. Outcome guarantees you can't honor are how trust and compliance both end." , srs: "o8"},
    { q: "Your champion goes quiet after agreeing to introduce you. Best next step?", o: ["Pester them until they respond.", "Send a short, specific email: what you need from the decision-maker, plus one attachment — and offer to take the meeting for them.", "Contact the decision-maker directly.", "Wait a month and follow up."], a: 1, why: "Your champion is selling the deal for you — make their job easier, not longer. Give them a ready-to-forward package and remove the effort from their side." , srs: "o2"},
    { q: "A prospect asks 'why should I believe you?' mid-call. You should:", o: ["Promise harder and faster.", "Reference comparable, verifiable work with a specific example — and own what you can't prove.", "Tell them your founder's story.", "Reassure them that everyone asks that and it always works out."], a: 1, why: "Credibility is built with specifics, not adjectives. A grounded example plus honest limits reads as more trustworthy than an unbroken streak of claims." , srs: "o1"},
    { q: "When should you disqualify a prospect?", o: ["Never — every lead is a lead.", "When the timeline, budget, or decision-maker structure doesn't exist — after confirming with one clean question, and with respect.", "When they mention a competitor.", "When they ask about price."], a: 1, why: "Disqualifying fast is a service: it frees both of you for deals that can actually close. The disqualify question is an objection tool in reverse." , srs: "o2"},
    { q: "You close with 'any reason we shouldn't start on the 15th?' — what's the purpose?", o: ["It's a trick to make them say yes.", "It tests commitment on a specific date while giving them a safe no that surfaces the last objection.", "It creates urgency through pressure.", "It replaces the actual close question."], a: 1, why: "Pre-closing on a date surfaces hidden objections while the prospect still feels safe saying no. The clean no now beats the vague think-over later." , srs: "o4"},
    { q: "The gatekeeper says the owner only takes calls on Fridays. What do you do?", o: ["Call back Friday and hope.", "Ask what the owner's Friday decision process looks like — and ask for the one thing the gatekeeper would need to pass you through.", "Try to get the owner's direct line.", "Send a deck and call it a win."], a: 1, why: "The gatekeeper is a potential ally, not a wall. Understanding their boss's pattern — and helping the gatekeeper with the handoff — is how setter desks get through." , srs: "o2"},
    { q: "Discovery has gone well. What's the single most important next move?", o: ["Send a proposal immediately.", "Summarize the conversation back to them — their situation, cost of inaction, and what you'd propose — and ask if the summary is accurate before any offer.", "Ask for the sale immediately.", "Book the next call and send a recap."], a: 1, why: "The recap proves you listened and gives the prospect the exact words to take internally. A proposal without a recap is a brochure nobody can sell on your behalf." , srs: "o1"},
    { q: "Prospect: 'just send me the contract.' What should you do?", o: ["Send it and hope they sign.", "Send it with a walkthrough offer and a specific decision date — the contract is the close, not a formality.", "Ask them to sign on the call.", "Delay and send a proposal first."], a: 1, why: "A contract request usually means the sale is close. Walk it through, answer the last questions, and attach a decision date so the paperwork doesn't sit in a inbox." , srs: "o7"},
    { q: "Which close question is most likely to surface a hidden objection?", o: ["'Are you ready to go?'", "'If we could solve the one thing you flagged, is there any reason not to start this week?'", "'Do you have the budget?'", "'What do you think so far?'"], a: 1, why: "Conditional commitment questions invite the real objection out while it's still solvable. Flat yes/no closes hide the doubt that kills deals later." , srs: "o4"},
    { q: "A prospect keeps saying 'we'll see.' Best move?", o: ["Repeat your offer until they decide.", "Isolate: what specifically are they waiting to see — a number, a result, or someone else's sign-off?", "Send more information.", "Discount to end the stall."], a: 1, why: "'We'll see' is a fog until you name the part. The specific wait-for — number, proof, or sign-off — each has a different, fixable answer." , srs: "o4"},
    { q: "Mid-call, the prospect's tone sharpens. You should:", o: ["Push through and finish your point.", "Pause, acknowledge the shift out loud — 'it sounds like something changed' — and let them name it.", "Recap your value faster.", "Ask if they're still interested."], a: 1, why: "Tone shifts carry information. Naming the shift invites disclosure before a hardened mood becomes a wall — and it shows you're listening, not performing." , srs: "o1"},
    { q: "You have one minute left and the call is going nowhere. Best close?", o: ["End with a hard pitch for the next meeting.", "Name the one small next step that doesn't demand a decision — a ten-minute walkthrough — and book it before hanging up.", "Ask for the sale one last time.", "Send a recap email and hope."], a: 1, why: "A small, specific, no-pressure next step keeps the door open and the momentum alive. Calendars close; inboxes don't." , srs: "o7"},
    { q: "What does a 'set the agenda' opener actually accomplish?", o: ["It signals you're in control.", "It tells the prospect exactly what will happen and when — and invites them to redirect the plan if needed.", "It demonstrates your product knowledge.", "It builds urgency."], a: 1, why: "An agenda earns the next thirty seconds by setting expectations — and the prospect's redirect, if any, is the first diagnostic data you'll get." , srs: "o4"},
    { q: "The prospect's first question is about price. You should:", o: ["Answer with a discount immediately.", "Answer the number clearly once — then pivot to what it produces and why, and ask what they needed to hear.", "Deflect to features.", "Ask for their budget first without answering."], a: 1, why: "Answer the number without flinching — hiding or deflecting reads as doubt. Then move the conversation to value and their criteria, not back to the invoice." , srs: "o1"},
    { q: "When writing a post-call recap email, the most important element is:", o: ["A thank-you and your contact info.", "The agreed outcomes, the one attachment that answers their open question, and a precise next step with a date.", "A link to your calendar.", "A summary of everything you offered."], a: 1, why: "The recap does the thinking for the reader and carries the close forward. Anything that doesn't advance the next step is decoration." , srs: "o7"},
    { q: "A setter hands you a lead that sounds perfect. What's the professional move?", o: ["Take the call without reading the brief.", "Read the three facts that matter before the call — problem, context, timeline — and open with them.", "Call the lead immediately.", "Ask the setter to join the call."], a: 1, why: "The brief is the setter's gift — it's what makes your first sentence sound prepared. Preparation before the call is the difference between a cold open and a warm one." , srs: "o2"},
    { q: "The prospect says 'let's just move to the proposal.' You should:", o: ["Send the proposal as-is.", "Agree — but first confirm what the proposal must answer for whoever reviews it, so the document closes the right objections.", "Discount the proposal to seal it.", "Decline and re-discover."], a: 1, why: "A proposal is a sales document, not paperwork. Confirm the review criteria first so the proposal answers the questions that actually decide the deal." , srs: "o7"},
  ];

  /* ---------------- Drill arcade: Scenario Chains ---------------- */
  const scenarioChains = [
    {
      title: "The Stalled Pipeline",
      set: "Discovery → Reframe → Close",
      steps: [
        {
          lead: "I liked the first part, but honestly, I need to think about it before committing to anything this size.",
          picks: [
            { say: "No pressure — take all the time you need, I'll follow up next week.", fb: "Soft surrender. The stall you just endorsed becomes the end of the deal, and a dateless follow-up is a polite death." },
            { say: "Fair. So it's the total, the timing, or whether it'll actually work — which part are you thinking over?", fb: "Correct — you isolated the fog into a specific, solvable objection. Each part has a different answer, and now you know which one to attack." },
            { say: "I can give you 15% off if you decide today.", fb: "Discount before diagnosing buys you a price conversation you can't win — and it confirms the price was never the real blocker." },
            { say: "Most of our clients felt the same and are now very happy with it.", fb: "Third-party confidence is fine after isolation, never instead of it. You skipped diagnosis and handed them a brochure." }
          ],
          coach: "The isolation ladder: 'think about it' is not one objection — it's price, risk, timing, or approval, each with its own fix. Name the hidden one and the deal becomes solvable again."
        },
        {
          lead: "Okay, that's fair — it's mostly the risk. I've been burned before on something like this.",
          picks: [
            { say: "I hear you, but our onboarding is really fast and people rarely have issues.", fb: "'But' erased the validation. The prospect just told you the wound — dismissing it makes the risk feel unseen." },
            { say: "That risk is exactly why the first month is structured as a measured trial — you see the real result before you're fully committed.", fb: "Correct — you validated, then reframed the risk into a controlled experiment. The objection is now a structure you can offer, not a mood to argue with." },
            { say: "I understand. Maybe you should wait until you feel more comfortable.", fb: "You validated, then exited. Giving the prospect an exit while they're still warm hands them a clean no." },
            { say: "The last client who felt this way is now our biggest fan — let me tell you about them.", fb: "A testimonial is decent comfort, but it doesn't structure the risk. The prospect needs a trial, not a story." }
          ],
          coach: "Validate fully, then reframe the specific risk into something measurable and reversible — a trial with defined checkpoints turns fear into a decision the prospect can make."
        },
        {
          lead: "Right — so if the trial goes well, I'd feel comfortable. But I'd want my partner in the loop on the final call.",
          picks: [
            { say: "Absolutely — let's get them on the next call together, and I'll bring the trial results so they see the numbers directly.", fb: "Correct — you brought the real second buyer into the room with the proof in hand. Your champion no longer has to sell it alone." },
            { say: "Sure, send them the deck and let me know what they say.", fb: "Passing the sale to a deck and a relay. The partner will have questions only a call can answer — and your champion is now an unpaid salesperson." },
            { say: "Can they sign without being on the call?", fb: "Bypassing the partner risks a rejected signature later. Bring them in with the evidence; never around them." },
            { say: "Let's just move forward and they can join later.", fb: "Ignoring a named decision-maker is how deals die after the yes. Get the partner in before the commitment, not after." }
          ],
          coach: "The close isn't one decision — it's every decision-maker's decision. Bring the partner in early, with the proof, and the commitment is clean."
        }
      ]
    },
    {
      title: "The Price Pushback",
      set: "Validate → Isolate → Quantify → Close",
      steps: [
        {
          lead: "Thanks, but $8,500 is a lot more than I was expecting. That's honestly a hard number for us.",
          picks: [
            { say: "I can do 15% off if you can decide today.", fb: "Discounting before diagnosing teaches the prospect that the price was a placeholder — and it costs real margin for a fake close." },
            { say: "That's the price — quality costs more.", fb: "A slogan. 'Quality costs more' answers nothing and reads as a position you can't defend." },
            { say: "Let me make sure I understand — is it the total amount, the timing of it, or whether it produces the result you need?", fb: "Correct — you isolated before defending. Price is usually a stand-in for one of three solvable concerns." },
            { say: "Honestly, most clients say that at first and then see the value.", fb: "Generic reassurance is brochure copy. It might calm the moment, but it doesn't solve the number on the table." }
          ],
          coach: "Never defend a price you haven't diagnosed. Isolate first — total, timing, or proof — because each has a completely different answer."
        },
        {
          lead: "It's the total, honestly. That number is just a lot to swallow in one go.",
          picks: [
            { say: "Well, that's what it costs — there's no way around it.", fb: "An ultimatum ends the conversation. The prospect's concern was real, and you just told them it's unfixable." },
            { say: "Let's put the number in context. At the result we outlined, the program pays back inside the quarter — what's the monthly cost of the problem we're leaving in place if we do nothing?", fb: "Correct — you reframed the invoice against the cost of inaction, using their situation. Price becomes a comparison, not an obstacle." },
            { say: "I'll see if I can get my manager to approve a discount.", fb: "Leaping to a discount confirms the price was negotiable all along. It also skips the value conversation that actually closes this." },
            { say: "Can you borrow budget from another line?", fb: "This puts the prospect in an awkward position with their own team. Solve the value case — don't make them do your job." }
          ],
          coach: "The reframe that works: compare the price to the monthly cost of the problem. If the problem costs more than the program, the number stops feeling big."
        },
        {
          lead: "That context helps, honestly. Let me run it past my CFO and I'll get back to you.",
          picks: [
            { say: "No problem — let me know whenever you've decided.", fb: "A dateless exit. The CFO conversation will have questions only you can answer, and you just made your champion carry them alone." },
            { say: "Of course. When you talk to them, what's the first question they're likely to ask — so we can make sure you have the answer?", fb: "Correct — you equipped your champion with the CFO's likely questions and kept the conversation alive with a next step." },
            { say: "Fine. But they'd better not take too long.", fb: "Pressure aimed at the champion damages the relationship they're trying to build for you internally." },
            { say: "I'll email the CFO directly so they have everything.", fb: "Jumping to the CFO bypasses your champion and can read as going over their head. Let them own the introduction — with your material." }
          ],
          coach: "Your champion is now the salesperson. Equip them: anticipate the CFO's questions and offer the specific next step — that's how a 'let me run it by' becomes a scheduled decision call."
        }
      ]
    },
    {
      title: "The Cold Open",
      set: "Opener → Discovery → Earn the Next Step",
      steps: [
        {
          lead: "Hi — yes, this is a sales call, right? I'll be honest, I'm about to tune you out.",
          picks: [
            { say: "Correct — it is. Give me forty seconds and if it's not relevant, you can hang up and I won't follow up.", fb: "Correct — honesty plus a specific, respectable exit earned you the forty seconds. Owning the call defuses the hang-up reflex." },
            { say: "Not exactly — I'm more of a consultant.", fb: "The dodge answers 'is this sales?' worse than honesty would. Being vague right after being called out reads as manipulation." },
            { say: "Let me just show you our platform real quick.", fb: "A demo on an unsold prospect is a pitch before diagnosis — you've earned nothing and shown everything." },
            { say: "Okay, well, lots of people feel that way until they hear the value.", fb: "Talking past the hang-up threat. You ignored the signal and kept selling into a closed door." }
          ],
          coach: "Own the call. A specific, time-boxed, respectable pitch — with a real exit — buys the seconds that a deflection or a pitch never will."
        },
        {
          lead: "…fine, forty seconds. But I'm not buying anything today.",
          picks: [
            { say: "Perfect — I'm not asking you to buy anything today. I have one question: is your team's [their stated pain] still costing you as much as it was a quarter ago?", fb: "Correct — you accepted the constraint, asked one sharp diagnostic question, and handed them the reason to keep talking. Discovery, not pitching." },
            { say: "Great — so let me walk you through what we do and how it works.", fb: "You were told 'not buying today' and immediately pitched. The constraint you just accepted is what made the first response work." },
            { say: "I understand, but if I could just show you the dashboard—", fb: "'But I could just…' is the tell. You heard a no and kept pushing the same agenda into it." },
            { say: "Can I send you some information to look at?", fb: "A soft exit back into the void. The information dump doesn't earn the conversation — one sharp question does." }
          ],
          coach: "When the prospect sets a constraint, honor it — then ask one question that makes the conversation worth continuing on its own terms."
        },
        {
          lead: "Alright, that's actually a fair question. Our pipeline's been leaking — we're losing about a third of the meetings after the first one.",
          picks: [
            { say: "That's the exact problem we solve. Let me book you in for a full demo this week.", fb: "You jumped from a first disclosure straight to a demo. The prospect gave you a diagnosis — the right move is to size it, not sell into it." },
            { say: "So when a meeting goes quiet after the first one, what's happening on your side — do you know where they stall?", fb: "Correct — you kept diagnosing before selling. The answer tells you whether the leak is messaging, qualification, or follow-up — and that's the whole sale." },
            { say: "We solve that with our automation features.", fb: "Features before the full diagnosis. You guessed at the fix before knowing the cause — the most common way demos die." },
            { say: "That must be frustrating. Let me send you a case study on exactly that.", fb: "A case study is a nice gesture but it ends the conversation. Keep the thread open with the next diagnostic question." }
          ],
          coach: "Discovery is the close. One more question after the disclosure — where exactly it stalls — gives you the specific pain to solve, and the close becomes obvious."
        }
      ]
    },
    {
      title: "The Internal Gate",
      set: "Champion → Second Buyer → Commitment",
      steps: [
        {
          lead: "I think this could work, but I'd need to run it by my boss before anything happens.",
          picks: [
            { say: "No problem — let me know what they say.", fb: "A passive exit. The boss will have questions only you can answer, and your champion is now carrying the sale alone with nothing in hand." },
            { say: "So I don't send your boss something that wastes their time — what will they want to know first?", fb: "Correct — you identified the second buyer's criteria and gave your champion the material to forward." },
            { say: "Can they approve without a call?", fb: "Asking for a bypass puts the champion in an awkward spot with their own boss. Bring the boss in properly, not around them." },
            { say: "I'll just email them directly with everything.", fb: "Going over the champion's head can read as disrespectful — and it takes the champion out of the deal they championed." }
          ],
          coach: "Never let your champion sell alone. Ask what the decision-maker will want to know, then equip the champion to carry it."
        },
        {
          lead: "They'll probably ask about the numbers — how long until it pays for itself.",
          picks: [
            { say: "Tell them it pays for itself almost immediately.", fb: "An unanchored claim your champion now has to defend. If the boss asks 'how?', your champion is exposed and the deal stalls." },
            { say: "Then let's build that answer together. Based on your numbers — [their current leak] at your current ticket — the break-even is X weeks. Want me to write that up on one page so your boss sees it in their terms?", fb: "Correct — you quantified the payback with their numbers, and you gave the champion a ready-to-forward one-pager in the boss's language." },
            { say: "Let me just send them my full pricing sheet.", fb: "A pricing sheet answers 'how much', not 'why it pays for itself'. The boss's question was about payback, not the invoice." },
            { say: "That's what our ROI calculator is for — I'll send them the link.", fb: "Sending a tool without walking the champion through it leaves them explaining it themselves. Do the math together first." }
          ],
          coach: "Answer the second buyer's actual question — with their own numbers — and hand your champion a one-page document they can forward without risk."
        },
        {
          lead: "That one-pager is exactly what I needed. I'll show it to them tomorrow.",
          picks: [
            { say: "Perfect — I'll follow up Thursday to hear how it went.", fb: "A dateless-ish follow-up that puts the burden entirely on the prospect's initiative. The close needs a scheduled outcome." },
            { say: "Great. How about we have a fifteen-minute call Thursday — you, me, and your boss if they're around — so any questions get answered in the room?", fb: "Correct — you converted the champion's moment into a scheduled call with the decision-maker present. The sale moves to the room where it's decided." },
            { say: "Let me know what they decide and we'll go from there.", fb: "You're waiting on a decision with no date and no next step. A scheduled call keeps the momentum and removes the relay risk." },
            { say: "Good — and if they say no, just let me know and we'll move on.", fb: "Offering an exit while the deal is warm hands the boss a clean no. Hold the line until the scheduled conversation happens." }
          ],
          coach: "The champion's report is the moment to schedule the decision conversation — with the decision-maker in the room. Book it before the momentum cools."
        }
      ]
    }
  ];

  /* ---------------- Guided practice drills (Rep Lab → Drill library) ---------------- */
  const drillSets = [
    { name: "Isolation ladder — all five objections", focus: "Objection handling", target: 10, tips: "Run each of the five objections through Validate → Isolate → Reframe → Confirm before moving on. The point is the full ladder, not the first instinct." },
    { name: "The cost-of-inaction close, spoken", focus: "Value framing", target: 8, tips: "For a made-up prospect, state their problem's monthly cost in their own numbers — out loud, in one breath, without a single feature mention." },
    { name: "Silence reps — hold the pause", focus: "Close mechanics", target: 6, tips: "After stating a price or a close question, count five full seconds of silence before speaking again. The urge to fill the pause is the rep to beat." },
    { name: "Champion-equipment scripts", focus: "Multi-buyer deals", target: 6, tips: "Write two lines your champion can forward to the decision-maker: the payback number and the one proof point. No product features." },
    { name: "Discovery to quantification", focus: "Discovery", target: 8, tips: "Practice turning any disclosed pain into a monthly cost in two questions max. Discovery that never becomes a number doesn't close." },
    { name: "Agenda openers", focus: "Call structure", target: 6, tips: "Open six mock calls with a clear, time-boxed agenda that invites a redirect. The redirect is the first diagnostic you'll get." },
    { name: "Disqualify cleanly", focus: "Qualification", target: 5, tips: "Practice the polite disqualify: confirm the missing timeline, budget, or decision-maker in one question, then release the prospect with respect." },
    { name: "Recap-and-next-step closes", focus: "Follow-up", target: 6, tips: "Every mock call ends with a recap of the agreed outcomes and one scheduled next step — no open-ended 'let me know'." },
    { name: "Tone-shift checks", focus: "Active listening", target: 6, tips: "In a mock call, the partner changes tone twice. Practice naming the shift out loud — 'something changed there' — and waiting for the disclosure." },
    { name: "Pre-close date questions", focus: "Commitment", target: 6, tips: "Practice the conditional close: 'if we solved X, is there any reason not to start on the 15th?' Repeat it in three different deals." },
    { name: "Gatekeeper handoffs", focus: "Setter desk", target: 6, tips: "Practice the handoff script: the one fact the closer needs, stated in one sentence. The closer's first line should reference it." },
    { name: "DM micro-closes", focus: "Async selling", target: 5, tips: "Write five DMs, each with one clear action — a booked time or a yes/no — never a link dump. One action beats five links." },
    { name: "Shadow-drill monologues", focus: "Improvisation", target: 5, tips: "Open a sample conversation at a random line and speak a full reply aloud before revealing the model line. Compare, then adjust." },
    { name: "Handling the guarantee question", focus: "Objection handling", target: 5, tips: "Practice the honest answer: what you guarantee in writing (deliverables, checkpoints, remedies) and why you can't guarantee outcomes." },
    { name: "Second-meeting structure", focus: "Call structure", target: 5, tips: "Practice opening a second call with a recap of what the prospect said last time — it proves you listened and re-earns the next thirty seconds." },
    { name: "The clean-no close", focus: "Professionalism", target: 4, tips: "Practice ending a real no with warmth and a referral ask. The clean no is the last impression — and the next lead." }
  ];

  const glossary = [
    { t: "ICP", d: "Ideal Customer Profile — the specific buyer the offer is built for. Setters qualify against it; closers disqualify fast when a lead doesn't match." },
    { t: "Show rate", d: "Percentage of booked calls where the prospect actually shows up. A setter lever (confirmations, reminders, agenda-setting) more than a closer lever." },
    { t: "Speed-to-lead", d: "How fast a new lead gets contacted. Minutes matter on inbound; a system (notifications, reserved calendar gaps, first-touch ready), not a mood." },
    { t: "Clawback", d: "Contract clause that takes commission back out of your payout if a client refunds within a defined window (30/60/90 days). Know the length before signing." },
    { t: "Collected vs. invoiced", d: "Whether commission is paid on money actually received by the company, or merely billed. Collected is standard — confirm which and how refunds interact." },
    { t: "Net-15 / Net-30", d: "Payment terms meaning the invoice is due 15/30 days after issue. Your revenue this month may pay next month — plan cash flow accordingly." },
    { t: "1099 vs. W-2", d: "Contractor (1099: self-employed, no withholding, no benefits) vs. employee (W-2: withholding, possible benefits, more control). Most remote closing roles are 1099." },
    { t: "Cost of inaction", d: "What the prospect's problem costs per month if unsolved, computed with THEIR numbers. The number that justifies the price on the close." },
    { t: "Isolation", d: "The question that separates the real objection from the smoke: 'If price weren't the issue, would you move forward today?' One objection at a time." },
    { t: "VIRC", d: "Validate → Isolate → Reframe → Confirm — the four-step objection-handling frame used throughout this course." },
    { t: "Calibrated question", d: "An open 'how' or 'what' question that hands the problem to the prospect while you keep the frame: 'How am I supposed to do that?'" },
    { t: "Label", d: "Naming the prospect's emotion aloud ('It sounds like the last vendor left you holding the bag') to prove listening and invite disclosure." },
    { t: "Mirroring", d: "Repeating the prospect's key word or phrase with upward inflection to turn statements into elaborations." },
    { t: "Trial close", d: "A temperature-check question ('How does this land so far?') that reads commitment without forcing a decision. Thermometer, not trap." },
    { t: "Mutual action plan (MAP)", d: "A dated checklist both sides own — review steps, pilot, kickoff, signature — that keeps multi-stakeholder deals moving." },
    { t: "Multi-threading", d: "Building relationships with multiple stakeholders in a deal so it doesn't die when your single contact goes quiet." },
    { t: "Champion", d: "The internal person who wants the deal to happen and sells it when you're not in the room. Equip them with forwardable artifacts, not memory tests." },
    { t: "Economic buyer", d: "The person who owns the budget and can say yes regardless of others' opinions. Getting to them early is multi-stakeholder survival." },
    { t: "Chargeback", d: "A refund forced through the card issuer rather than requested from the seller. Usually follows a mishandled refund request — dispute-friendly refund handling prevents it." },
    { t: "Buyer's remorse window", d: "The 24–72 hours after payment when remorse peaks. Welcome message same day, first win in week one, check-in call by day seven." },
    { t: "VSL", d: "Video Sales Letter — a long-form sales video that warms leads before a call. Common lead source in high-ticket offers; often the reason the lead already knows the pitch." },
    { t: "Application funnel", d: "Lead flow where prospects fill a qualifying application before booking. Higher intent and show rate than raw opt-ins." },
    { t: "Two-party consent", d: "In some jurisdictions, call recording is only legal if BOTH parties consent. Announce and log recording at the start of calls." },
    { t: "Retention", d: "Keeping a client after the close — the discipline that protects commissions from clawbacks and refunds. Won in the first 72 hours and the expectation gap." },
    { t: "Setter", d: "The role that books qualified appointments: volume outreach, qualification, confirmation sequences. The standard entry point into remote sales." },
    { t: "SDR / BDR / AE", d: "Tech-sales ladder: SDR/BDR book meetings (outbound/inbound), AEs run full-cycle deals with quota. The same skills as setter→closer with more structure." }
  ];

  /* ---------------- Roleplay brief pools (Rep Lab → Briefs) ---------------- */
  const rpPools = {
    roles: ["Burned former client", "CFO joining unannounced", "Over-committed founder", "Skeptical clinician/technical gatekeeper", "Committee decision-maker", "Procurement lead testing vendors", "Long-time loyal customer with a complaint", "First-time buyer afraid of the price", "Time-pressed operator mid-quarter", "In-house champion whose boss is watching", "Analytical founder who wants the full methodology", "Emotionally invested buyer who almost said yes twice"],
    personalities: ["Skeptical · Direct · Fast-talking", "Analytical · Cautious · Number-first", "Amiable · Anxious · Relationship-first", "Expressive · Energetic · Story-driven", "Stalling · Polite · Non-committal", "Aggressive · Negotiating · Testing your spine", "Quiet · Observant · Slow to open", "Warm · Guilt-driven · Wants to say yes"],
    pains: ["Was burned by a similar vendor and equates any commitment with that loss.", "Can afford it but has never spent this much on anything, and it terrifies them.", "Needs someone else's approval and won't admit how little control they have.", "Secretly loves the offer but is embarrassed about how bad the current situation got.", "Is comparing you to a cheaper option that quietly does less than advertised.", "Wants the outcome but not the work the outcome requires.", "Is mid-quarter with no room for a new project until the numbers settle.", "Has a boss who will overrule them on price unless the case is airtight.", "Wants to believe but has been burned by hype before and is guarded.", "Already almost said yes twice and is embarrassed to keep delaying."],
    openers: ["Before you start — I've heard three pitches this month and they all sounded like this one. Why is yours different?", "I'll be honest: I like everything I've seen, which is exactly why I'm nervous about the price.", "This is awkward, but my partner/team handles the final call, and they're not convinced.", "The last time I did something like this, it cost me real money and made things worse. Convince me this isn't that.", "Let's make this quick — give me the version without the marketing adjectives.", "I'm going to be blunt: I almost said yes in March, and I'm still here. Explain why I should finish this.", "My boss is going to ask me one question about this call — what do you want that question to be?", "I've read everything you sent. Now tell me what it actually does when it goes wrong."]
  };

  const tips = [
    "Isolate before you reframe. 'What specifically do you want to think over?' turns a vague stall into a solvable problem.",
    "Your first two minutes should reference something from their intake form — it proves you prepared, and it buys listening credibility.",
    "State the price once, clearly, then stop talking. Silence after the number is your friend.",
    "Every objection gets Validate → Isolate → Reframe → Confirm. Skip a step and the objection comes back on the follow-up.",
    "Book the next call before you hang up the current one. Calendars close; inboxes don't.",
    "Quantify the cost of doing nothing with their numbers, not yours. Shared math beats any statistic you bring.",
    "Use their exact words in your recap. If you upgrade 'drowning in follow-ups' to 'pipeline inefficiencies,' you lose the emotion.",
    "A professional no, handled with dignity, is a referral three months later. Pressure that wins today refunds tomorrow.",
    "In an audition, the ask is the scorecard row candidates fail. Practice closing on the interviewer — recap their numbers, state the price, request the decision.",
    "Before you accept any commission role, get lead source, weekly volume, and show rate in writing. The leads ARE your salary.",
    "Know the clawback window before you sign a closing agreement — 30, 60, or 90 days changes what every sale is worth.",
    "Reply to a warm DM within the hour. Speed-to-lead is a system: notifications routed, calendar gaps reserved, first-touch ready.",
    "One question per message in DMs. Two questions get half-answers; three gets silence.",
    "Name the time zone in every proposed time. 'Thursday 2pm your time' — guessing zones is how booked calls become no-shows.",
    "Announce call recording at the start and log the consent. Two-party consent jurisdictions exist, and recordings are your best self-audit material.",
    "Refund remorse peaks 24–72 hours after payment. Same-day welcome message, first win inside week one, check-in call by day seven.",
    "Take notes in the prospect's exact words. Their phrasing is your recap email, your objection ammo, and your offer language — summaries lose all three.",
    "Your cold opener is 45 seconds, not a monologue: who you are, why you're calling, one true specific detail about them.",
    "In committee deals, give your champion a forwardable one-pager — their problem in their words, the cost, the path. If they have to sell from memory, they won't."
  ];

  /* ---------------- Seed data (sample history for the dashboard) ---------------- */
  function daysAgo(n, h) {
    const d = new Date();
    d.setDate(d.getDate() - n);
    if (h != null) d.setHours(h, 0, 0, 0);
    return d.toISOString();
  }

  const seed = {
    runs: [
      { id: "seed-r1", scenarioId: "s1", scenarioName: "The Burned Agency Owner", date: daysAgo(6, 11), score: 61, dims: { d: 64, t: 58, o: 61 }, prob: 52, isolated: 2, turns: 5 },
      { id: "seed-r2", scenarioId: "s3", scenarioName: "The Partner Consultation", date: daysAgo(4, 15), score: 67, dims: { d: 70, t: 66, o: 65 }, prob: 61, isolated: 3, turns: 5 },
      { id: "seed-r3", scenarioId: "s6", scenarioName: "The Multi-Proposal COO", date: daysAgo(2, 10), score: 73, dims: { d: 76, t: 71, o: 72 }, prob: 70, isolated: 3, turns: 5 }
    ],
    scorecards: [
      {
        id: "seed-sc1",
        date: daysAgo(5, 16),
        ratings: { discovery: 7, pain: 6, offer: 8, objection: 6, ask: 7 },
        avg: 6.8,
        grade: "C",
        notes: "Mock call with Maya — skipped cost-of-inaction math, ask was soft."
      }
    ],
    completed: (() => {
      const o = {};
      o["m1l1"] = daysAgo(7, 9);
      o["m1l2"] = daysAgo(5, 14);
      return o;
    })(),
    drills: [
      { id: "seed-d1", name: "Isolation ladder — 'think about it'", focus: "Objections", target: 10, reps: 6, notes: "Say the isolation question in one breath, without rushing.", updated: daysAgo(3, 18) },
      { id: "seed-d2", name: "90-second agenda frame", focus: "Prep", target: 5, reps: 5, notes: "Record yourself: length, verbal yes, no jargon.", updated: daysAgo(6, 12) }
    ],
    sessions: [
      { id: "seed-s0", date: daysAgo(0, 9), type: "Script run-through", focus: "Prep", minutes: 15, notes: "Ran the agenda frame twice before coffee." },
      { id: "seed-s1", date: daysAgo(6, 10), type: "Objection drill", focus: "Objections", minutes: 25, notes: "Partner objection + timing objection, 5 reps each." },
      { id: "seed-s2", date: daysAgo(4, 17), type: "Mock call", focus: "Discovery", minutes: 40, notes: "Ran s3 scenario cold with a peer." },
      { id: "seed-s3", date: daysAgo(2, 9), type: "Roleplay", focus: "Closing", minutes: 30, notes: "Price presentation + silence practice." }
    ]
  };

  /* ---------------- Career track ---------------- */
  // Separate from the closing curriculum: landing the job, the stack, adjacent roles.
  const careerUnits = [
    {
      id: "c1",
      n: 1,
      title: "Landing the Job",
      desc: "Where remote closing roles are actually hired, how to vet employers, and what to get in writing before you start.",
      lessons: [
        {
          id: "c1l1",
          title: "Where Remote Closing Jobs Actually Live",
          minutes: 9,
          intro: "Remote closing roles rarely come from one job board. They're filled through channels where trust already exists — and they're hired for a time zone as much as for a skill set.",
          sections: [
            {
              h: "The four hiring channels",
              p: [
                "<strong>Agency and offer-owner recruiting:</strong> companies selling coaching, services, and programs hire closers directly — often from their own audience, community, or customer base.",
                "<strong>Job boards:</strong> general remote boards plus sales-specific ones. Filter for 'closer', 'sales representative', 'high-ticket', 'remote sales'. Expect the same offers reposted across boards.",
                "<strong>Operator communities:</strong> masterminds, founder groups, and sales communities where offer owners post roles. Warm context beats cold applications.",
                "<strong>Direct outbound:</strong> pitch offer owners you'd genuinely buy from. If you'd have to pretend to believe the product, it's the wrong list."
              ]
            },
            {
              h: "The application funnel to expect",
              p: [
                "A structured hiring process looks like: application form → short recorded intro (Loom or voice) → mock call or live audition → paid trial period with real leads. Each step filters for communication and structure, not charisma.",
                "No structured step at all is a signal in the other direction: if they can't describe how they'll evaluate you, they may not have leads or process either."
              ]
            },
            {
              h: "Time zones are part of the job",
              p: [
                "Most high-ticket offers sell on US or EU business hours. If you're outside those zones, your working window is their daytime — often your evening. State your coverage window honestly in the application; a closer who can't hold call hours can't close.",
                "This cuts both ways: covering a hard time zone is a real differentiator when a team can't find one. Say what you can commit to, not what you hope."
              ]
            },
            {
              h: "Where beginners actually get hired",
              p: [
                "The realistic entry is a setter role, or closing a $1.5k–$3k offer with warm inbound leads. Tickets above that usually go to closers with recorded proof of performance.",
                "That's not a ceiling — it's a track record mechanic. Take the role where you'll get real reps and real leads, then negotiate up."
              ],
              quote: "Apply where you'd trust the offer, commit the hours their market runs on, and take the seat that gives you real reps."
            }
          ],
          takeaways: [
            "Four channels: recruiter agencies, job boards, operator communities, direct outbound.",
            "A structured funnel (form → intro → audition → trial) is a good sign, not friction.",
            "US/EU-market roles run on their business hours — state your coverage honestly.",
            "Entry seats are setter roles and lower-ticket warm-lead offers."
          ],
          top: [
            "Applied through warm channels and referenced real exposure to the offer.",
            "Stated exact availability windows in the market's time zone.",
            "Took the role with real lead flow over the flashier title."
          ],
          rookie: [
            "Claimed full US-hours availability they couldn't hold for a month.",
            "Chased a $25k-ticket role before closing a single $2k call.",
            "Applied to offers they'd never buy themselves."
          ]
        },
        {
          id: "c1l2",
          title: "Vetting Employers & Spotting Scams",
          minutes: 10,
          intro: "You're being asked to produce revenue on someone else's offer — you're entitled to audit it. Most 'closing opportunities' fail on inspection, and that inspection takes fifteen minutes.",
          sections: [
            {
              h: "Red flags that end the conversation",
              p: [
                "<strong>Pay-to-play:</strong> required 'certification' or training you must buy before you can earn. Legitimate teams train you because they need you selling.",
                "<strong>Guaranteed income claims:</strong> nobody honest can guarantee what your close rate will be on leads you haven't seen. 'Realistic range' is a fair answer; 'guaranteed $X' is not.",
                "<strong>No written agreement:</strong> commission terms that live in a DM are commission terms that change.",
                "<strong>Vague lead story:</strong> they can't say where leads come from, what they cost, or how many exist.",
                "<strong>No visible delivery:</strong> an offer with no case studies, no refund policy, and no evidence anyone gets results."
              ]
            },
            {
              h: "Green flags worth trusting",
              p: [
                "They describe lead flow in specifics: source, cost, volume, show rate. They employ setters. A written commission schedule exists. They interview you hard — teams that need closers ask real questions.",
                "Current closers are willing to talk to you. Ten minutes with someone who joined in the last 90 days outranks any landing page."
              ]
            },
            {
              h: "The five due-diligence questions",
              p: [
                "1. Where do leads come from, what do they cost, and how many per week?",
                "2. What's the booked-call show rate, and what does a qualified lead mean here?",
                "3. What do current closers actually close — and what's the refund rate?",
                "4. When and how are commissions paid — on collected revenue or invoiced?",
                "5. Can I speak with a closer hired in the last 90 days?"
              ]
            },
            {
              h: "Trust, then verify",
              p: [
                "Enthusiasm in an interview is free; answers to specific questions are not. Run the five questions, ask for the commission schedule in writing, and treat any deflection as data.",
                "Walking away from a vague opportunity costs you a week. Joining one costs you months of unpaid effort."
              ],
              quote: "If the numbers only exist in conversation, the job doesn't exist."
            }
          ],
          takeaways: [
            "Pay-to-play, guaranteed-income claims, and no written terms are walk-away signals.",
            "Specifics about lead source, cost, volume, and show rate are the health check.",
            "Ask the five due-diligence questions and get the commission schedule in writing.",
            "Talk to a current closer before you commit."
          ],
          top: [
            "Asked about lead cost and show rate before discussing commission.",
            "Got every pay term in writing and read the clawback clause.",
            "Spoke to a current closer who confirmed the pitch."
          ],
          rookie: [
            "Paid for 'certification' to unlock a role nobody had quantified.",
            "Accepted 'we always pay on time' as a contract.",
            "Signed before learning the offer had no delivery team."
          ]
        },
        {
          id: "c1l3",
          title: "Auditions & Mock-Close Interviews",
          minutes: 8,
          intro: "Most remote closing hires are decided in a mock call. The interviewer plays the prospect and scores your structure — not your script memorization.",
          sections: [
            {
              h: "What they're actually scoring",
              p: [
                "Did you frame an agenda in the first minute? Did discovery go deep before any pitch? Did you tailor the offer to what they revealed? Did you ask for the sale directly? Tone and control matter more than rebuttal speed.",
                "They know you've never seen their product. A closed sale is not required; a clean process is."
              ]
            },
            {
              h: "Run the scenario like a real call",
              p: [
                "Read the offer brief they send, then run the same structure you practice in the simulator: confirm context and set the agenda, diagnose with real questions, quantify the cost of the problem, present the offer against their stated needs, and ask.",
                "Interviewers frequently play hard-to-close on purpose. The isolation question — 'so I can stop bringing this up, is it the money or something else?' — works on interviewers too."
              ]
            },
            {
              h: "Questions you ask them",
              p: [
                "Lead quality and show rate. Average sales cycle. How leads are assigned and whether there's a trial. Ramp expectations for month one. The best candidates are also auditioning the team — and the interviewer knows it.",
                "Asking 'what separates your best closer from the average one here?' gets you the real performance bar, in their words."
              ]
            },
            {
              h: "After the audition",
              p: [
                "Send a short self-audit within a day: what you did well, what you'd change on a real call. It demonstrates the exact habit good teams coach for — and it's remembered more than the mock close itself."
              ],
              quote: "The audition isn't about the script you memorized. It's whether discovery still happens when the prospect is the interviewer."
            }
          ],
          takeaways: [
            "Scored dimensions: agenda framing, discovery depth, tailoring, the ask, tone.",
            "Treat the interviewer as a prospect — run real discovery on them.",
            "Ask lead-quality and ramp questions; you're auditioning them back.",
            "Send a self-audit afterward — it's the habit they're hiring for."
          ],
          top: [
            "Opened the mock call with an agenda and permission to proceed.",
            "Kept pitching out of the call until discovery was complete.",
            "Followed up with a one-paragraph self-audit."
          ],
          rookie: [
            "Rehearsed a monologue and never asked the interviewer a question.",
            "Panicked at a played objection and skipped straight to discounting.",
            "Left the audition without asking anything about leads or ramp."
          ]
        },
        {
          id: "c1l4",
          title: "Reading the Agreement Before You Sign",
          minutes: 9,
          intro: "Commission agreements decide what your close rate is worth. The clauses that change your money are predictable — learn them once and you'll read a contract in ten minutes.",
          sections: [
            {
              h: "The four pay models",
              p: [
                "<strong>Commission-only contractor</strong> (most common for remote closers): you're paid a percentage on revenue, typically with no floor — which makes lead quality and show rate your real salary.",
                "<strong>Base plus commission:</strong> lower percentage, more stability. Common where outbound effort matters.",
                "<strong>Employee with quota:</strong> salary, targets, and management — closer to a traditional sales job.",
                "<strong>Setter/closer splits:</strong> per-call or per-book fees at the top of the funnel; useful as an entry track."
              ]
            },
            {
              h: "Clauses that change your money",
              p: [
                "<strong>Collected vs invoiced:</strong> commission on collected revenue protects the company from refunds — reasonable, but confirm refunds aren't counted against you beyond the clawback window.",
                "<strong>Clawback window:</strong> if a client refunds in 30/60/90 days, does the commission come back out of your next payout? Know the length and the mechanics before signing.",
                "<strong>Lead exclusivity and rotation:</strong> are leads exclusive to you, shared, or rotated? Rotated inbound leads and exclusive outbound are different jobs.",
                "<strong>Non-compete breadth:</strong> some agreements restrict closing for 'similar offers'. Read the scope — broad non-competes can lock you out of a whole category."
              ]
            },
            {
              h: "Payment mechanics for remote contractors",
              p: [
                "Net terms (net-15, net-30) mean revenue this month can pay next month or later. Cross-border closers should ask which payout rail is used and who eats the transfer fees — at scale, fees and conversion spreads are real money.",
                "Ask how disputes are handled in writing: a one-paragraph process beats a handshake."
              ]
            },
            {
              h: "When to walk away",
              p: [
                "Terms explained casually but never put in writing. Refusal to define the clawback window. 'We'll figure out commissions as we go.' Any of these means the numbers are negotiable — by them, unilaterally, later.",
                "A fair employer expects clause questions. Reading the agreement carefully is a professional act, not distrust."
              ],
              quote: "Your close rate is the top line. The agreement is the take-home."
            }
          ],
          takeaways: [
            "Four models: commission-only, base+commission, salaried quota, setter splits.",
            "Check collected-vs-invoiced, clawback length, lead rotation, non-compete scope.",
            "Clarify net terms, payout rails, and who pays transfer fees — especially cross-border.",
            "Vague or unwritten commission terms are a walk-away."
          ],
          top: [
            "Confirmed commission applies to collected revenue and knew the clawback window.",
            "Asked who pays cross-border transfer fees before signing.",
            "Got the commission schedule and refund policy as documents."
          ],
          rookie: [
            "Signed a 90-day clawback they discovered on their first payout.",
            "Assumed 'commission' meant invoiced revenue and argued about it later.",
            "Ignored a non-compete clause that banned an entire offer category."
          ]
        },
        {
          id: "c1l5",
          title: "Negotiating YOUR Commission & Terms",
          minutes: 8,
          intro: "Reading the agreement keeps you safe; negotiating it is how pay actually improves. Splits are more flexible than teams admit — if you bring evidence and trade instead of asking.",
          sections: [
            {
              h: "Your leverage is evidence, not enthusiasm",
              p: [
                "'I'm confident I'll crush it' moves nothing. What moves splits: a recorded mock call, a scorecard average from this course, your setter numbers (bookings, show rate), or your close rate from a previous offer. A 90-day numbers trail turns a split conversation from a favor into a business case.",
                "If you have no numbers yet, negotiate for the things that PRODUCE numbers: lead exclusivity, a real trial block with the best leads, or a split escalator tied to a close-rate milestone. Volume and quality today are the salary of tomorrow's negotiation."
              ]
            },
            {
              h: "Trades that raise your split",
              p: [
                "Splits improve when the team gets something back: a longer commitment (6–12 months), coverage of a hard time-zone block nobody wants, taking the unworked lead batch and proving it, or handling follow-up on stale deals. 'Give me the Thursday leftover leads and 55% on anything I close from them' is a trade; 'I deserve 55%' is a wish.",
                "Milestone escalators are the cleanest structure: 45% at base, 50% above $40k collected in a quarter, 55% above $60k. The company keeps upside on total volume; you get paid for scale you personally produce."
              ]
            },
            {
              h: "Terms beyond the percentage",
              p: [
                "The percentage is headline, not total. Frequency and rail of payouts (weekly vs monthly, and who eats transfer fees), collected-vs-invoiced clarity, clawback length, lead rotation fairness, and whether training/CRM costs come out of your commission — all of these change real take-home by more than 5 points of split.",
                "Get the trial defined in writing: length, leads provided, the exact metric that converts trial to full terms, and what happens to commission on trial-period sales. Undefined trials become free labor."
              ]
            },
            {
              h: "How the conversation goes",
              p: [
                "Bring one page: your numbers, the ask (specific split and trigger), and the trade you're offering. Ask for the current split range before naming a number — you want their band, not your guess. Then name yours at the top of it, tied to the trade.",
                "If it's a no, ask the date question: 'What would the numbers need to look like by when, for this to be yes?' A specific condition with a date is a real path; 'prove yourself' is a stall — treat the two differently."
              ],
              quote: "Teams don't raise splits for loyal people. They raise them for closers whose numbers make the current split visibly unfair."
            }
          ],
          takeaways: [
            "Evidence beats enthusiasm: recorded calls, scorecards, and trails move splits.",
            "No numbers yet? Negotiate for lead quality and exclusivity — the things that create numbers.",
            "Trade commitment, coverage, or proof for percentage; milestone escalators are the cleanest structure.",
            "Total take-home includes payout rail, fees, clawback, and rotation — not just the split."
          ],
          top: [
            "Brought a one-page business case with their own 90-day numbers.",
            "Asked for the team's split band before naming a figure.",
            "Converted 'prove yourself' into a dated, metric-specific condition."
          ],
          rookie: [
            "Asked for a higher split with nothing traded in return.",
            "Accepted 'we'll review after you prove yourself' with no date or metric.",
            "Won the split and lost it to fees, rail costs, and an unnoticed clawback."
          ]
        }
      ]
    },
    {
      id: "c2",
      n: 2,
      title: "The Remote Stack",
      desc: "The tools and daily systems behind a remote closing job: CRM discipline, calling infrastructure, and surviving the time-zone math.",
      lessons: [
        {
          id: "c2l1",
          title: "CRM & Pipeline Discipline",
          minutes: 8,
          intro: "Closers lose money in two places: leads nobody followed up on, and notes nobody wrote down. The CRM is where both get fixed.",
          sections: [
            {
              h: "The tools you'll meet",
              p: [
                "HubSpot, GoHighLevel, and Pipedrive are common; smaller shops honestly run on spreadsheets and a shared calendar. Learn the system they already use in week one — importing your preferences is a later-conversation problem.",
                "The concepts transfer between tools: a contact record, a pipeline stage, an activity log, a calendar. Learn the concepts and any CRM takes an afternoon."
              ]
            },
            {
              h: "Stages that matter",
              p: [
                "A closing pipeline is short: <strong>new → booked → showed → closed → collected</strong>. The distance between closed and collected is where refunds, failed cards, and clawbacks live — track it.",
                "If the team's stages are vague, propose these five. Every forecast conversation gets easier when stages have definitions."
              ]
            },
            {
              h: "Notes as a professional habit",
              p: [
                "Every touch ends with two lines in the record: what happened, and the dated next step. Your future self reads these before the follow-up call; on a team, the setter and the delivery lead read them too.",
                "Notes written in the prospect's own words double as objection-handling material and recap-email material. Capture phrasing, not summaries."
              ]
            },
            {
              h: "Speed-to-lead",
              p: [
                "On inbound leads, minutes matter: a lead contacted within five minutes converts on a different order of magnitude than one contacted the next day. If you can't call fast, message fast — 'saw your application come in, when can we talk today?'",
                "Speed is a system, not a personality trait: notifications routed, calendar gaps reserved, and a first-touch template ready."
              ],
              quote: "The CRM doesn't close deals. It stops deals from being lost quietly."
            }
          ],
          takeaways: [
            "Learn the team's existing CRM in week one; the concepts transfer everywhere.",
            "Five stages: new → booked → showed → closed → collected.",
            "Every touch ends with a note and a dated next step — in their words.",
            "Speed-to-lead is a system you build, not a mood you find."
          ],
          top: [
            "Logged outcomes and next steps the same hour as the call.",
            "Quoted the prospect's exact phrasing in notes and recaps.",
            "Reserved calendar gaps so inbound leads got same-day contact."
          ],
          rookie: [
            "Kept pipeline 'in their head' and lost the follow-up thread.",
            "Wrote no notes and re-discovered the same prospect twice.",
            "Answered inbound leads in batches at the end of the day."
          ]
        },
        {
          id: "c2l2",
          title: "Calls, Recording & Calendar Hygiene",
          minutes: 8,
          intro: "Remote calls run on infrastructure you set up once and hygiene you run daily. Get the plumbing right and the call is the only thing left to think about.",
          sections: [
            {
              h: "Dialer, VoIP, and backups",
              p: [
                "Setters live in power dialers; closers mostly need click-to-call and a stable video stack (Zoom, Google Meet, or whatever the team standardizes on). Wired internet beats Wi-Fi for paid calls; a phone dial-in is your fallback when video drops.",
                "Test the setup before your first call of the day, not during it. A two-minute audio check protects a forty-minute sale."
              ]
            },
            {
              h: "Recording consent",
              p: [
                "Two-party consent jurisdictions exist: announce recording at the start, log it, and store recordings where the team can audit. 'Recording is fine for training, right?' — get the yes before you rely on the file.",
                "Recordings are also your self-audit library. Score your own calls against the five dimensions weekly; the improvement curve is much faster with evidence."
              ]
            },
            {
              h: "Calendar hygiene",
              p: [
                "Buffers between calls (10–15 minutes) for notes and reset. Confirmation message the day before with the agenda. A no-show sequence with one reschedule link — show rate is a system, not luck.",
                "Never stack paid calls back-to-back with zero gap. Note-writing slips first, then call quality."
              ]
            },
            {
              h: "When tech fails mid-call",
              p: [
                "Have the prospect's phone number before the call starts. If video dies, dial in and keep the conversation alive; if audio dies, chat the number. Reschedule only as a last resort — momentum on a live lead is expensive to rebuild.",
                "Say what happened plainly: 'My video dropped — I'm calling you now so we don't lose time.' Professional recovery often builds more trust than a flawless call."
              ],
              quote: "Show rate is a system: confirmations, buffers, one reschedule link — not crossed fingers."
            }
          ],
          takeaways: [
            "Wired connection, tested audio, phone fallback — set up before call hours.",
            "Announce and log recording; two-party consent rules exist.",
            "Day-before confirmations and one clean reschedule path lift show rate.",
            "Keep the prospect's number — tech failures are recovered by phone."
          ],
          top: [
            "Ran an audio test before the first call of the day.",
            "Announced recording, stored it, and reviewed it weekly.",
            "Recovered a dropped call by dialing the prospect's phone within a minute."
          ],
          rookie: [
            "Ran paid calls on hotel Wi-Fi with no dial-in fallback.",
            "Recorded without consent and lost the account of the call.",
            "Rescheduled a live lead over a webcam glitch."
          ]
        },
        {
          id: "c2l3",
          title: "Time Zones & Working Async",
          minutes: 7,
          intro: "Remote closing for another continent means your best hours are someone else's business hours. Design the schedule deliberately, or it designs you.",
          sections: [
            {
              h: "Design your call block around the market",
              p: [
                "A closer serving US market hours from Europe, Africa, or South Asia is typically working late afternoon to late night local time. Block those hours as call time, and protect the hours before and after as recovery.",
                "The overlap is the job — commit to it visibly in your availability, and hold it consistently. A closer whose calendar says one thing and sleep says another shows up tired to the money calls."
              ]
            },
            {
              h: "Async etiquette on distributed teams",
              p: [
                "Update the CRM instead of pinging teammates; write recaps after every call so the morning shift can act on them. Use short Looms for anything that needs tone or demonstration.",
                "Default to written, dated, findable. If information only exists in a voice call, it doesn't exist for the half of the team that's asleep."
              ]
            },
            {
              h: "Protecting energy on late schedules",
              p: [
                "Fixed sleep and wake times, light discipline, meals planned around the block, and one full day off per week. Late schedules fail through drift: bedtime slides an hour a week until the calls suffer.",
                "Track your own close rate against sleep the way you'd track it against script changes. The correlation is not subtle."
              ]
            },
            {
              h: "Renegotiating or exiting",
              p: [
                "If the hours stop working, say so early and propose a concrete change — different call days, a shared pipeline with another closer. Chronic exhaustion shows up in tone long before it shows up in numbers, and teams notice.",
                "No rate compensates for a year of 3am calls on no sleep. Renegotiate, specialize into a better-matched market, or exit."
              ],
              quote: "The overlap is the job. Schedule the rest of your life around it — deliberately, or it happens by accident."
            }
          ],
          takeaways: [
            "Block the market's business hours as call time; protect recovery hours.",
            "Write recaps and keep the CRM current — half your team is asleep.",
            "Fixed sleep, one full off-day, and watch the drift.",
            "Renegotiate hours early with a concrete proposal; don't grind into burnout."
          ],
          top: [
            "Published stable availability windows and held them for months.",
            "Left written recaps the night shift could act on.",
            "Kept one untouchable off-day per week."
          ],
          rookie: [
            "Let bedtime drift until the 8pm calls felt like 3am.",
            "Delivered decisions only in live calls nobody else heard.",
            "Ignored fatigue signals until close rate dropped a third."
          ]
        }
      ]
    },
    {
      id: "c3",
      n: 3,
      title: "Adjacent Roles & Growth",
      desc: "Where the skill stack takes you: the setter feeder role, SDR-to-AE paths in tech sales, and picking a lane that compounds.",
      lessons: [
        {
          id: "c3l1",
          title: "The Setter Role: Feeder Job & Real Skills",
          minutes: 8,
          intro: "Setting is where most remote sales careers start — and it's a real skill set, not a junior version of closing. High-rep, fast-feedback, and measurable.",
          sections: [
            {
              h: "What setters actually do",
              p: [
                "Volume outreach across DMs, cold calls, email, and form callbacks; qualify against the offer's ICP; book the call; run the confirmation sequence that gets the lead to show.",
                "The best setters do one more thing: write handoff notes the closer can use in the first two minutes — stated problem, stated urgency, key numbers, their words."
              ]
            },
            {
              h: "The KPIs",
              p: [
                "Conversations started, bookings, show rate, and cost per booked call. Show rate is the setter's lever most people ignore — confirmations, reminders, and agenda-setting before the call move it more than another hour of dialing.",
                "A setter who improves show rate 10% is worth more than one who books 10% more no-shows. Teams know this; say it in your interviews."
              ]
            },
            {
              h: "Why it's the smart entry",
              p: [
                "Short scripts, hundreds of reps, immediate feedback. You learn the offer, the buyer's language, and the failure patterns of leads before you own revenue conversations.",
                "Closers who were setters handle lead quality frustration better — they've seen the funnel from the top and don't blame the lead for what the funnel did."
              ]
            },
            {
              h: "Making the move to closing",
              p: [
                "Do the job well for 60–90 days, collect numbers (bookings, show rate, handoff quality), then ask: 'What would you need to see to give me a closing trial?' Specifics beat ambition.",
                "Meanwhile run mock closes — the simulator in this app, a peer, a recorded self-audit. The transition is a rehearsal problem, not a permission problem."
              ],
              quote: "Volume is the setter's job. Precision in the handoff is the setter's skill."
            }
          ],
          takeaways: [
            "Setters run volume outreach, qualification, booking, and confirmation.",
            "KPIs: conversations, bookings, show rate, cost per booked call.",
            "Handoff quality — notes in the prospect's words — is the differentiator.",
            "60–90 days of numbers, then ask for a closing trial with specifics."
          ],
          top: [
            "Wrote handoff notes that shortened the closer's first five minutes.",
            "Owned show rate with a confirmation system, not luck.",
            "Asked for the closing trial with 90 days of their own numbers."
          ],
          rookie: [
            "Chased booking count over show rate.",
            "Handed off leads with two-word notes.",
            "Demanded a closer seat before producing any data."
          ]
        },
        {
          id: "c3l2",
          title: "SDR → AE: Closing Skills in Tech Sales",
          minutes: 9,
          intro: "The SDR-to-AE path in tech sales is remote-friendly, structured, and hires constantly. High-ticket closing skills transfer more directly than the jargon suggests.",
          sections: [
            {
              h: "How SDR/BDR differs",
              p: [
                "SDRs prospect outbound: sequences, cold calls, LinkedIn — their quota is meetings booked, not revenue. It's the setter role with a pipeline tool and a forecast attached.",
                "BDR usually handles inbound and partnerships; SDR outbound. Titles vary by company — read the responsibilities, not the letters."
              ]
            },
            {
              h: "The AE path",
              p: [
                "Account Executives run full-cycle: discovery, demo, negotiation, close — with quota pressure and forecast discipline. Cycles run weeks to quarters, deals involve committees, and CRM rigor is a hard requirement, not a suggestion.",
                "Promotion from SDR usually runs on two numbers: meetings set and meetings that convert. Same trade as setter-to-closer, with more structure."
              ]
            },
            {
              h: "What transfers — and what's new",
              p: [
                "Transfers directly: discovery depth, tone and control, objection isolation, the direct ask, tailoring the offer to stated needs. Your mock-call skills are demo-call skills.",
                "New: pipeline math (coverage ratios, stage conversion), forecasting accuracy, multi-quarter nurture, and working inside a defined sales methodology alongside a team."
              ]
            },
            {
              h: "Why tech sales hires closers",
              p: [
                "Remote SDR/AE roles are numerous and the interview loops reward exactly what this course drills: structured discovery and honest process. Enterprise deals use the multi-stakeholder mechanics from module 7 — mutual action plans and multi-threading are standard vocabulary there.",
                "Bring evidence: recorded mock calls, scorecard averages, and a self-audit habit beat any summary of 'great closer' on a résumé."
              ],
              quote: "An AE is a closer with a forecast and a committee. You've practiced the harder half already."
            }
          ],
          takeaways: [
            "SDR quota = meetings booked; BDR usually inbound. Read responsibilities, not titles.",
            "AEs run full-cycle with quota and forecast discipline.",
            "Discovery, objection handling, and the ask transfer; pipeline math is the new part.",
            "Interview with recordings and scorecards, not adjectives."
          ],
          top: [
            "Mapped their closing skills to the SDR scorecard in the interview.",
            "Learned basic pipeline math before applying.",
            "Brought a recorded mock demo instead of claims."
          ],
          rookie: [
            "Assumed tech sales jargon meant a different skill set entirely.",
            "Ignored CRM discipline and stalled at the first team review.",
            "Treated a long committee cycle like a one-call close."
          ]
        },
        {
          id: "c3l3",
          title: "Picking Your Lane & Getting Promoted",
          minutes: 8,
          intro: "Closing rewards specialization. The closer who knows a buyer's world outperforms the generalist within weeks — and reputation compounds quietly in this industry.",
          sections: [
            {
              h: "Specialize by offer type",
              p: [
                "Four common lanes: coaching and education, agency and professional services, SaaS, and local business services. Pick the one whose buyer you can speak to credibly — discovery is dramatically faster when you already know the market's vocabulary and pain patterns.",
                "Credibility comes from exposure, not employment: study the offer category, listen to real sales calls if you can, and learn the buyer's numbers."
              ]
            },
            {
              h: "The three employment shapes",
              p: [
                "<strong>Freelance closer:</strong> a portfolio of offers — highest variance, highest autonomy, you manage your own pipeline standards.",
                "<strong>Agency/team closer:</strong> leads provided, commission split, defined process — the fastest way to accumulate recorded reps.",
                "<strong>In-house:</strong> salary floor, product depth, team structure — closest to a conventional job with a cap usually attached.",
                "Sequence matters: many strong careers run team → team → freelance, collecting proof and networks before going independent."
              ]
            },
            {
              h: "KPIs that actually get you promoted",
              p: [
                "Close rate on qualified calls, collected revenue (not just booked), refund rate kept low, and CRM/handoff hygiene. Reliability on those four is what gets a closer better leads, better offers, and leadership asks.",
                "When you want the next seat, bring your own numbers and one specific proposal: 'Give me the Thursday lead batch — here's what I'll do with it.'"
              ]
            },
            {
              h: "Reputation is the long game",
              p: [
                "The industry is small. Delivery teams remember closers who set honest expectations; offer owners share recordings of good calls. The compounding asset isn't your commission ledger — it's people who saw you treat a prospect well.",
                "The habits in this course — real discovery, honest expectation-setting, clean follow-up — are the reputation strategy. There is no separate one."
              ],
              quote: "Your commission ledger pays this month. Your reputation pays for the rest of the career."
            }
          ],
          takeaways: [
            "Pick a lane by buyer familiarity: coaching, services, SaaS, or local business.",
            "Three shapes: freelance (variance), team (reps and structure), in-house (floor and cap).",
            "Promotion runs on close rate, collected revenue, low refunds, clean handoffs.",
            "Reputation compounds through honest calls — there's no separate strategy."
          ],
          top: [
            "Went deep on one offer category and learned its buyer's numbers.",
            "Sequenced team roles to collect proof before freelancing.",
            "Asked for better lead batches with their own performance data."
          ],
          rookie: [
            "Pitched every offer type to every team with the same generic script.",
            "Went freelance before accumulating recorded proof.",
            "Optimized for booked revenue and watched refunds eat the reputation."
          ]
        }
      ]
    },

    /* -- c4: Setter Role -- */
    {
      id: "c4",
      n: 4,
      title: "The Setter Role",
      desc: "What a setter does all day, how the role performs, and the metrics, scripts, and handoffs that make setter-to-closer teams work.",
      lessons: [
        {
          id: "c4l1",
          title: "Setter Responsibilities and the Daily Grind",
          minutes: 10,
          intro: "The setter is the front door of the sales engine — they book the qualified conversations the closer needs to close. Here is what the role actually entails and how a setter's day runs.",
          sections: [
            { h: "The setter's core job", p: [
              "A setter's job is to <strong>generate, qualify, and book</strong> qualified conversations for the closer. They do not close — they create the conditions in which closing happens. The setter's output is a booked, qualified call with a clear brief, not a signed contract.",
              "Every setter lives on three numbers: <strong>outreach volume</strong> (how many conversations attempted), <strong>meeting bookings</strong> (how many calls actually booked), and <strong>show rate</strong> (how many booked calls the prospect actually shows up to). A setter with high bookings but a terrible show rate is wasting the closer's time."
            ]},
            { h: "The setter's daily activities", p: [
              "A setter's day runs on outbound blocks. The rhythm is: <strong>morning prep</strong> (review the lead list, set the day's booking target, prep the day's messaging) → <strong>outbound blocks</strong> (2-3 focused 60–90 minute blocks of calls, DMs, or emails) → <strong>confirmation sequences</strong> (confirm upcoming calls, reduce no-shows) → <strong>handoff logging</strong> (log every booked call with the three-fact brief for the closer) → <strong>end-of-day review</strong> (check bookings, show rate, prep tomorrow's list).",
              "The discipline is consistency: the same blocks, the same messaging, the same logging, every day. A setter who improvises the day's plan wastes the energy that should go into the calls."
            ]},
            { h: "What a setter does NOT do", p: [
              "A setter does not pitch the offer deeply, handle complex objections, or negotiate price. Overstepping into closing territory without the closer's role clarity creates confusion — the prospect gets half-qualified, the closer has to re-discover, and the deal stalls.",
              "The clean boundary: the setter qualifies and books; the closer discovers and closes. A setter who tries to close a deal they don't have the context to close sets the whole team up for a loss."
            ]},
            { h: "The qualification bar", p: [
              "A setter qualifies against a simple bar before booking: <strong>problem</strong> (is there a real, quantified problem?), <strong>authority</strong> (is the person on the call the decision-maker or a strong champion?), and <strong>timeline</strong> (is there a real time window, not 'someday'?).",
              "If any of the three is missing, the setter either nurtures (sends value, stays in touch for when the window opens) or disqualifies cleanly. Booking a call without a real problem, authority, or timeline wastes the closer's time and the prospect's trust."
            ]},
            { h: "The handoff — setter to closer", p: [
              "The handoff is the setter's most important output. A good handoff carries the <strong>three facts that matter</strong>: the problem (what they're solving), the context (budget, timeline, decision structure), and the next action (what's booked, what's expected).",
              "The handoff note should let the closer open the call referencing what the setter learned — 'I understand you're looking at Q3 timing and your team's reporting is the main gap' — so the closer sounds prepared from sentence one. A weak handoff ('hot lead, call them') forces the closer to re-discover everything the setter already learned."
            ]}
          ],
          takeaways: [
            "The setter's job is to generate, qualify, and book qualified calls — not to close.",
            "Three setter metrics: outreach volume, meeting bookings, and show rate.",
            "A setter's day runs on prep, outbound blocks, confirmations, handoff logging, and review.",
            "Setter boundary: qualify and book, never close or negotiate.",
            "Qualify against problem, authority, and timeline before booking.",
            "The handoff carries problem, context, and next action — so the closer opens prepared."
          ],
          top: [
            "Booked calls with a clear three-fact handoff every time, no exceptions.",
            "Protected show rate with confirmation sequences and reminder cadences.",
            "Disqualified cleanly instead of booking calls without a real problem or timeline."
          ],
          rookie: [
            "Overstepped into closing and left the closer with a half-qualified deal.",
            "Booked calls with no handoff note, forcing the closer to re-discover everything.",
            "Ignored show rate and wasted closer time on no-show calls."
          ]
        },
        {
          id: "c4l2",
          title: "Setter Performance: Scripts, Cadences, and Show Rate",
          minutes: 9,
          intro: "How a setter actually performs the role — the outbound scripts, the follow-up cadences, and the show-rate levers that separate a booked calendar from a full inbox of no-shows.",
          sections: [
            { h: "The outbound call script", p: [
              "A setter's outbound call is short and permission-based. The arc: relevance opener (why <strong>this</strong> prospect) → reason for the call (one sentence) → permission question ('worth 15 minutes?') → if yes, book the call. The setter does not pitch the product on an outbound call — they earn a booked discovery.",
              "Open with relevance that proves you looked them up: 'I saw your team just expanded into [segment] — that's exactly what we help with.' Then state the reason, ask for permission, and book. If the answer is 'not now,' plant a seed for when the window opens and move on."
            ]},
            { h: "The DM and email cadence", p: [
              "Setters run outbound through multiple channels — calls, DMs, and email. The discipline is <strong>value in every touch</strong>, never a resend. A DM that offers one clear action (a booked time, a yes/no) beats a link dump. An email that adds one new data point beats a 'just following up.'",
              "The cadence is not about frequency — it's about relevance. Three value-add touches over two weeks beat ten pressure touches in three days. Each touch should give the prospect a reason to reply that has nothing to do with your need to book."
            ]},
            { h: "Show rate: the underrated lever", p: [
              "Show rate — the percentage of booked calls the prospect actually attends — is a setter metric most teams ignore. A booked call that no-shows is a wasted closer slot and a broken promise. The levers: <strong>confirmation sequences</strong> (a confirmation the day before and an hour before), <strong>agenda-setting</strong> (tell them what will happen so they know what they're showing up for), and <strong>calendar friction reduction</strong> (send the invite, make rescheduling easy).",
              "A setter who protects show rate multiplies the closer's effectiveness. A setter who ignores it wastes the closer's time on calls that never happen."
            ]},
            { h: "Handling no-shows and re-engagement", p: [
              "When a prospect no-shows, the setter's job is to re-engage without damage. The re-engagement is a <strong>reason to rebook</strong>, not a resend: 'I missed you at noon — the two things I wanted to cover are X and Y, and I can hold the same slot tomorrow or find another time.' The reason makes the rebook easy and the relationship intact.",
              "A no-show is not a lost deal — it's a misaligned appointment. Rebook with a reason, and the deal continues."
            ]},
            { h: "Metrics and the setter scorecard", p: [
              "A setter is judged on: <strong>bookings per day</strong> (volume), <strong>qualification rate</strong> (of attempted conversations, how many were qualified), <strong>show rate</strong> (of booked calls, how many showed), and <strong>handoff quality</strong> (did the closer get a usable brief?). A strong setter hits booking volume without sacrificing qualification quality or handoff discipline.",
              "The setter scorecard is the mirror that shows where to improve: low volume → more outreach; low qualification → sharper messaging; low show rate → better confirmations; weak handoffs → stricter logging."
            ]}
          ],
          takeaways: [
            "Outbound calls are short, permission-based, and book a discovery — no pitching.",
            "Every touch adds value; relevance beats frequency.",
            "Show rate is a setter lever: confirmations, agenda-setting, low calendar friction.",
            "Re-engage no-shows with a reason to rebook, not a resend.",
            "Judge setters on bookings, qualification rate, show rate, and handoff quality."
          ],
          top: [
            "Ran permission-based outbound calls that booked discoveries without pitching.",
            "Protected show rate with confirmation sequences and agenda-setting.",
            "Re-engaged no-shows with a clear reason to rebook, keeping the deal alive."
          ],
          rookie: [
            "Pitched the product on outbound calls and burned the permission.",
            "Sent pressure touches with no value, accelerating the no.",
            "Ignored no-shows, leaving the deal to die in the inbox."
          ]
        }
      ]
    },

    /* -- c5: Closer Role -- */
    {
      id: "c5",
      n: 5,
      title: "The Closer Role",
      desc: "What a closer owns, how the role performs day to day, and the metrics, cadences, and disciplines that turn a booked call into a signed commitment.",
      lessons: [
        {
          id: "c5l1",
          title: "Closer Responsibilities and the Daily Grind",
          minutes: 10,
          intro: "The closer is the revenue engine — they take a booked, qualified call and drive it to a commitment. Here is what the role owns and how a closer's day actually runs.",
          sections: [
            { h: "The closer's core job", p: [
              "A closer's job is to <strong>discover, qualify, and close</strong> the deals the setter books. They take a qualified conversation and drive it to a paid commitment — through discovery, objection handling, and the close. The closer's output is a signed contract and a booked onboarding, not a booked call.",
              "The closer lives on three numbers: <strong>close rate</strong> (of qualified calls, how many close), <strong>average deal size</strong> (the ticket value of what's closed), and <strong>refund rate</strong> (how many closed deals come back). A closer with a high close rate and a high refund rate is building a fragile pipeline."
            ]},
            { h: "The closer's daily activities", p: [
              "A closer's day runs on call blocks and pipeline discipline. The rhythm: <strong>morning prep</strong> (review today's booked calls, study each prospect's handoff brief, state the objective for each call) → <strong>call blocks</strong> (2-3 focused 60–90 minute blocks of discovery, demo, or close calls) → <strong>post-call logging</strong> (log the outcome, the agreed next action, and the open question immediately) → <strong>pipeline review</strong> (review the open deals, update stages, set next actions) → <strong>end-of-day review</strong> (check close rate, refund risk, prep tomorrow's calls).",
              "The discipline is the same as the setter's: the same system, every day. The closer's system is heavier — the calls are longer, the objections are harder, and the logging matters more — but the structure is identical."
            ]},
            { h: "What a closer does NOT do", p: [
              "A closer does not do high-volume outbound prospecting (that's the setter's job), and does not negotiate terms or discounts without the offer owner's authority. Overstepping into prospecting without a setter's brief wastes the closer's high-value time on low-probability conversations.",
              "The clean boundary: the setter finds and qualifies; the closer discovers and closes. A closer who takes on prospecting is doing low-leverage work that the setter's role was built to handle."
            ]},
            { h: "The discovery-to-close arc", p: [
              "The closer's work follows the call arc from M11: open with a recap of the handoff → discover and quantify the problem → bridge to a tailored offer → handle objections → close with a booked commitment. The close is the conclusion of the arc, not a separate pitch.",
              "The closer's leverage is in the discovery and objection phases — the close is almost automatic once the problem is quantified, the objections are handled, and the emotional driver is clear."
            ]},
            { h: "The post-close handoff", p: [
              "After closing, the closer hands off to onboarding or the fulfillment team. The handoff carries the <strong>agreed outcome, the commitment terms, and the key context</strong> the fulfillment team needs to deliver. A clean handoff protects the close from refund risk — the buyer's experience starts the moment the deal is signed.",
              "A close without a clean handoff is a refund waiting to happen. The commitment is the start of the relationship, not the end of the sale."
            ]}
          ],
          takeaways: [
            "The closer's job is to discover, qualify, and close the deals the setter books.",
            "Three closer metrics: close rate, average deal size, and refund rate.",
            "A closer's day runs on prep, call blocks, post-call logging, pipeline review, and review.",
            "Closer boundary: discover and close, never prospect or negotiate without authority.",
            "The close is the conclusion of the discovery-to-close arc, not a separate pitch.",
            "A clean post-close handoff protects the deal from refund risk."
          ],
          top: [
            "Ran a clean discovery-to-close arc on every call, with the close as the natural conclusion.",
            "Logged every call immediately with the agreed next action and open question.",
            "Handed off closed deals with clear context, protecting them from refund risk."
          ],
          rookie: [
            "Took on prospecting, wasting high-value closer time on low-probability calls.",
            "Batched logging and lost the details that stalled the deals.",
            "Closed without a handoff, setting up the fulfillment team — and the refund — for failure."
          ]
        },
        {
          id: "c5l2",
          title: "Closer Performance: Cadences, Metrics, and Pipeline Discipline",
          minutes: 9,
          intro: "How a closer actually performs the role — the call cadences, the pipeline discipline, and the metrics that separate a closer who sustains from one who burns out.",
          sections: [
            { h: "The discovery and demo cadence", p: [
              "A closer runs a structured cadence across the deal's life: <strong>discovery call</strong> (quantify the problem) → <strong>demo/second call</strong> (prove the solution against the problem) → <strong>close call</strong> (confirm objections, commit). Between calls, the closer sends a recap with the next step booked — never an open-ended 'let me know.'",
              "The cadence's discipline is that each call has a clear objective and a booked next step. A deal that drifts between calls with no scheduled next action is a deal that will stall."
            ]},
            { h: "Pipeline discipline", p: [
              "A closer's pipeline is managed in stages with exit criteria (see M13): <strong>Discovery booked → Discovery done → Proposal/demo → Close in progress → Won/Lost</strong>. Each deal has exactly one dated next action. The closer reviews the pipeline daily — advancing deals that meet exit criteria, holding those that don't, and regression the ones that stalled.",
              "Pipeline discipline is the closer's operating system. A deal with no next action is a deal that will stall; a stage without an exit criterion is a stage that creates false optimism."
            ]},
            { h: "The metrics that matter", p: [
              "A closer is judged on: <strong>close rate</strong> (of qualified calls, how many close), <strong>average deal size</strong> (the ticket value of closed deals), <strong>refund rate</strong> (how many closed deals come back), and <strong>cycle length</strong> (how many calls from first contact to close). A strong closer improves close rate and deal size without inflating refund risk or stretching the cycle.",
              "The metrics are a mirror, not a target to game. A close rate inflated by disqualifying easy deals is not a real close rate. The honest metrics are the ones that tell you where to improve."
            ]},
            { h: "Refund prevention", p: [
              "Refund rate is the closer's hidden metric — and the one that compounds. A refund isn't just a lost deal; it's a lost reputation, a lost referral, and a lost future opportunity. The levers: <strong>realistic expectations</strong> (don't oversell the outcome), <strong>clean handoffs</strong> (the fulfillment team knows what was promised), and <strong>early checkpoints</strong> (the buyer sees value before the full commitment is locked).",
              "Refund prevention starts at the close. The closer who sets realistic expectations and hands off cleanly protects the deal long after the contract is signed."
            ]},
            { h: "The closer's inner game", p: [
              "The closer's performance depends on the mindset from M12: resilience to the volume of no's, confidence earned through prep and reps, and the discipline of the daily system. The techniques (discovery, objection handling, close) are the leverage; the mindset is the engine that makes the techniques work under pressure.",
              "A closer with technique but no mindset burns out. A closer with mindset but no technique has confidence with no leverage. Both are required — the curriculum builds both."
            ]}
          ],
          takeaways: [
            "Run a structured cadence: discovery → demo → close, each with a booked next step.",
            "Pipeline stages have exit criteria; every deal has one dated next action.",
            "Judge on close rate, deal size, refund rate, and cycle length — honestly.",
            "Refund prevention starts at the close: realistic expectations, clean handoffs, early checkpoints.",
            "Technique is leverage; mindset is the engine. Both are required."
          ],
          top: [
            "Ran a disciplined cadence with booked next steps between every call.",
            "Managed the pipeline with stage gates and one dated next action per deal.",
            "Set realistic expectations at the close, protecting the deal from refund risk."
          ],
          rookie: [
            "Let deals drift between calls with no booked next step, stalling the pipeline.",
            "Managed the pipeline as labels without exit criteria, creating false optimism.",
            "Oversold at the close, setting up the fulfillment team — and the refund — for failure."
          ]
        }
      ]
    },

    /* -- c6: CRM in Practice -- */
    {
      id: "c6",
      n: 6,
      title: "CRM in Practice: Setters, Closers, and the Team System",
      desc: "How setters and closers use the CRM together — the team workflow, the shared pipeline, and the data discipline that makes a setter-closer team function as one system.",
      lessons: [
        {
          id: "c6l1",
          title: "The Team CRM Workflow",
          minutes: 9,
          intro: "When a setter and a closer share a CRM, the CRM becomes the team's shared memory. Here's how the team workflow runs and the data discipline that makes it work.",
          sections: [
            { h: "The shared pipeline, one owner per deal", p: [
              "In a setter-closer team, the CRM holds one shared pipeline — every deal has a clear owner at each stage. The setter owns the lead through qualification and booking; the closer owns it from discovery through close. The handoff in the CRM marks the transition: the setter logs the qualified, booked call with the three-fact brief, and the closer picks it up.",
              "The discipline is ownership clarity: at any moment, every deal in the CRM has exactly one owner responsible for its next action. Ambiguity about who owns a deal is how deals fall through the cracks."
            ]},
            { h: "The handoff as a CRM event", p: [
              "The setter-to-closer handoff is a logged CRM event, not a verbal one. The setter logs the handoff with the three facts (problem, context, next action), and the closer's work begins from that note — not from re-discovery. The CRM note is the handoff, and it should let the closer open the call sounding prepared.",
              "A verbal handoff that isn't logged in the CRM is a handoff that didn't happen — the closer will re-discover, and the setter's work is wasted."
            ]},
            { h: "Shared visibility, personal next actions", p: [
              "The team shares pipeline visibility — both can see every deal and its stage — but each deal's <strong>next action</strong> has a single owner with a date. Shared visibility prevents duplicate work; clear next-action ownership prevents stalls.",
              "The rule: visibility is shared, responsibility is owned. You can see the whole pipeline, but you only act on your own next actions."
            ]},
            { h: "The daily team rhythm", p: [
              "The team's daily rhythm is anchored in the CRM: <strong>morning standup</strong> (review the pipeline — bookings for today, deals at risk, stalled deals) → <strong>setter outbound blocks</strong> → <strong>closer call blocks</strong> → <strong>post-call logging</strong> (both log immediately) → <strong>end-of-day pipeline review</strong> (update stages, set tomorrow's next actions).",
              "The CRM is the record of the team's system. If the team's system is disciplined, the CRM reflects it. If the CRM is messy, the team's system is messy — and the deals will stall."
            ]},
            { h: "Data discipline as team culture", p: [
              "CRM data discipline is a team culture, not an individual chore. When one teammate skips logging, the whole team's pipeline visibility degrades — the setter can't see which leads the closer is working, the closer can't see which booked calls are confirmed. The discipline compounds: clean data from everyone gives everyone accurate visibility.",
              "The team that treats the CRM as shared infrastructure — and logs religiously — gets a pipeline they can all trust. The team that treats it as a personal chore gets a pipeline full of gaps."
            ]}
          ],
          takeaways: [
            "One shared pipeline, one owner per deal at each stage.",
            "The handoff is a logged CRM event — a verbal handoff that isn't logged didn't happen.",
            "Shared pipeline visibility, personal next-action ownership.",
            "The team's daily rhythm is anchored in the CRM: standup, blocks, logging, review.",
            "Data discipline is team culture — clean data from everyone gives everyone accurate visibility."
          ],
          top: [
            "Logged every handoff in the CRM so the closer opened prepared.",
            "Maintained shared pipeline visibility with clear next-action ownership.",
            "Treated the CRM as shared infrastructure, logging religiously as a team."
          ],
          rookie: [
            "Relied on verbal handoffs that were never logged, wasting the setter's work.",
            "Let deals fall through the cracks due to unclear ownership.",
            "Treated the CRM as a personal chore, degrading the team's pipeline visibility."
          ]
        }
      ]
    }
  ];

  return {
    modules,
    careerUnits,
    scenarios,
    turns,
    questions,
    objectionBank,
    starterScripts,
    scriptVars,
    conversations,
    speedRound,
    phraseJudge,
    questionMaster,
    scenarioChains,
    drillSets,
    glossary,
    rpPools,
    tips,
    seed,
    version: 6
  };
})();
