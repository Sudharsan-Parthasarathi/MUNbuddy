export interface RuleItem {
  id: string;
  category:
    | 'Attendance & Quorum'
    | 'Debate & Speaking'
    | 'Yields & Replies'
    | 'Documents & Amendments'
    | 'Voting Procedure'
    | 'Decorum & Conduct';
  title: string;
  summary: string;
  details: string[];
  remember: string;
}

export const RULE_CATEGORIES: RuleItem['category'][] = [
  'Attendance & Quorum',
  'Debate & Speaking',
  'Yields & Replies',
  'Documents & Amendments',
  'Voting Procedure',
  'Decorum & Conduct',
];

export const UNA_USA_RULES: RuleItem[] = [
  {
    id: 'roll-call',
    category: 'Attendance & Quorum',
    title: 'Present vs. Present and Voting',
    summary: 'Your roll call status determines whether you can abstain on final resolutions.',
    details: [
      '“Present”: You are counted toward quorum and MAY abstain during substantive votes (Draft Resolutions and Unfriendly Amendments).',
      '“Present and Voting”: You are counted toward quorum and MUST vote either Yes or No on every substantive vote (no abstentions allowed).',
      'On procedural votes (motions, caucuses, closing debate), ALL delegates must vote Yes or No regardless of roll call status.',
    ],
    remember: 'Choose “Present” if you want flexibility to abstain on controversial resolutions.',
  },
  {
    id: 'quorum',
    category: 'Attendance & Quorum',
    title: 'Quorum Thresholds',
    summary: 'Minimum number of delegations required to debate or vote.',
    details: [
      'Debate Quorum: At least one-third (1/3) of committee members must be present to open debate.',
      'Voting Quorum: A majority (50% + 1) of committee members must be present to vote on any substantive matter.',
      'Quorum is assumed to be present unless specifically challenged by a delegate.',
    ],
    remember: 'Always arrive on time — missing roll call means you must send a note to the Chair to be marked present.',
  },
  {
    id: 'gsl',
    category: 'Debate & Speaking',
    title: "General Speakers' List (GSL)",
    summary: 'The continuous formal list of speakers for the entire topic.',
    details: [
      'Opened at the start of debate via a motion (or automatically by the Chair).',
      'A country may only appear on the GSL once at a time; after speaking, you may send a note to the Dais to be re-added.',
      'If the GSL runs out of speakers, debate automatically closes and the committee enters Voting Procedure.',
    ],
    remember: 'Stay on the GSL so you always have a guaranteed turn to frame the committee’s direction.',
  },
  {
    id: 'mod-caucus',
    category: 'Debate & Speaking',
    title: 'Moderated Caucus',
    summary: 'Structured, fast-paced debate focused on a single subtopic.',
    details: [
      'Must specify three things: Total Time (e.g., 10 min), Individual Speaking Time (e.g., 1 min), and Topic.',
      'Total time must be evenly divisible by the individual speaking time.',
      'The delegate who proposed the motion may choose to speak first or last.',
      'Yields are NOT allowed in a Moderated Caucus — unused time automatically returns to the Chair.',
    ],
    remember: 'When multiple caucuses are proposed, the Chair votes on the MOST disruptive (longest total time) first.',
  },
  {
    id: 'unmod-caucus',
    category: 'Debate & Speaking',
    title: 'Unmoderated Caucus',
    summary: 'Informal lobbying time to form blocs, negotiate, and draft resolutions.',
    details: [
      'Delegates may leave their seats, speak freely, and merge working papers.',
      'Must specify Total Time (usually 10 to 20 minutes; rarely exceeds 20 minutes at once).',
      'Can be extended once (typically by up to half the original duration) via a Motion to Extend.',
    ],
    remember: 'Always have a clear goal before an Unmod — e.g., gather 10 signatories or merge Clause 3 with another bloc.',
  },
  {
    id: 'yields',
    category: 'Yields & Replies',
    title: 'Yielding Remaining Time',
    summary: 'What to do if you finish your GSL speech before the timer expires.',
    details: [
      'Yield to the Chair: Remaining time is absorbed and the Chair moves to the next speaker.',
      'Yield to Another Delegate: You give your remaining seconds to an ally (they must accept, and they CANNOT yield again).',
      'Yield to Questions / Points of Information: The Chair selects delegates to ask you questions; only your answers count against your remaining time.',
      'Yields are ONLY allowed during the General Speakers’ List — never in Moderated Caucuses.',
    ],
    remember: 'If you forget to yield, the Chair will ask “Delegate, to whom do you yield?” — simply say “To the Chair.”',
  },
  {
    id: 'right-of-reply',
    category: 'Yields & Replies',
    title: 'Right of Reply',
    summary: 'Responding when another delegate directly attacks your country’s integrity.',
    details: [
      'Granted ONLY when a delegate’s national sovereignty or personal integrity is directly impugned — not for simple policy disagreements.',
      'Must be submitted IN WRITING to the Chair immediately after the offending speech.',
      'The Chair’s decision to grant or deny a Right of Reply cannot be appealed.',
      'There is NO Right of Reply to a Right of Reply.',
    ],
    remember: 'Keep it diplomatic and factual — 30 seconds of calm rebuttal is far more effective than anger.',
  },
  {
    id: 'sponsors-signatories',
    category: 'Documents & Amendments',
    title: 'Sponsors vs. Signatories',
    summary: 'Understanding authorship and support on a Draft Resolution.',
    details: [
      'Sponsors: The primary authors who wrote the Draft Resolution and agree with its content. Usually capped (e.g., 3–5 sponsors) and required to approve Friendly Amendments.',
      'Signatories: Delegates who simply want the Draft Resolution to be debated on the floor. Being a signatory does NOT obligate you to vote Yes.',
      'A Draft Resolution typically needs signatories equal to 20% of the committee (check your Chair’s specific threshold).',
    ],
    remember: 'You can be a signatory on multiple Draft Resolutions, even competing ones, to keep debate open.',
  },
  {
    id: 'amendments',
    category: 'Documents & Amendments',
    title: 'Friendly vs. Unfriendly Amendments',
    summary: 'Two ways to edit an introduced Draft Resolution.',
    details: [
      'Friendly Amendment: Approved in writing by ALL sponsors of the Draft Resolution. Once verified by the Chair, it is automatically incorporated without a vote.',
      'Unfriendly Amendment: Not approved by all sponsors. Requires a minimum number of signatories (usually 10–15% of committee) and must be voted on during Voting Procedure (Simple Majority to pass).',
      'Amendments can ONLY alter Operative Clauses — Preambulatory Clauses cannot be amended.',
    ],
    remember: 'If you amend a Draft Resolution successfully via Unfriendly Amendment, sponsors can still ask to withdraw their sponsorship.',
  },
  {
    id: 'procedural-vs-substantive',
    category: 'Voting Procedure',
    title: 'Procedural vs. Substantive Votes',
    summary: 'Know when you can abstain and what majority is needed.',
    details: [
      'Procedural Votes (Caucuses, Setting Agenda, Closing Debate, Introducing Papers): NO abstentions allowed. Every delegate must vote Yes or No.',
      'Substantive Votes (Draft Resolutions & Unfriendly Amendments): Delegates marked “Present” may vote Yes, No, or Abstain. “Present and Voting” delegates may only vote Yes or No.',
      'Abstentions do NOT count toward the total votes cast when calculating a simple majority.',
    ],
    remember: 'Example: 10 Yes, 8 No, 15 Abstain → Draft Resolution PASSES (10 out of 18 voting members).',
  },
  {
    id: 'roll-call-vote',
    category: 'Voting Procedure',
    title: 'Roll Call Vote & Rights of Explanation',
    summary: 'Calling every country individually for a formal recorded vote.',
    details: [
      'Any delegate may request a Roll Call Vote on a Draft Resolution before voting begins.',
      'Valid responses: “Yes”, “No”, “Abstain” (if Present), “Yes with Rights”, “No with Rights”, or “Pass” (once only; on the second round you must vote Yes or No).',
      '“With Rights” grants you ~30 seconds after the vote to explain why your country voted against its usual policy.',
    ],
    remember: 'Use “Pass” strategically if you want to see how major allies or rivals vote before casting your own.',
  },
  {
    id: 'security-council-veto',
    category: 'Voting Procedure',
    title: 'Security Council & P5 Veto Power',
    summary: 'Why the five Permanent Members can block substantive resolutions—and when veto does not apply.',
    details: [
      'The UN Security Council has 15 members: 10 elected non-permanent members and 5 Permanent Members (the P5): China, France, Russia, the United Kingdom, and the United States.',
      'Substantive Veto: On any substantive vote (Draft Resolutions and Unfriendly Amendments), a single "No" vote from any P5 nation defeats the resolution—even if all 14 other members vote Yes.',
      'Abstentions are NOT vetoes: If a P5 country abstains, the resolution can still pass as long as it reaches at least 9 Yes votes.',
      'No Veto on Procedural Votes: P5 veto power does NOT apply to procedural motions (such as caucuses, setting the agenda, or closing debate).',
      'Binding Power & SC-Only Verbs: Unlike General Assembly resolutions (which are recommendations), Security Council resolutions can be legally binding under the UN Charter—which is why strong operative verbs like "Demands", "Decides", "Authorizes", and "Condemns" are reserved for the Security Council.',
    ],
    remember: 'In General Assembly committees (like DISEC or SOCHUM), there is NO veto power—avoid SC-only verbs like "Demands" or "Authorizes".',
  },
  {
    id: 'decorum',
    category: 'Decorum & Conduct',
    title: 'Diplomatic Language & Decorum',
    summary: 'Maintaining professional UN conduct in committee.',
    details: [
      'Always refer to yourself in the third person: “The delegation of Japan believes...” — never “I” or “we”.',
      'Always address the Chair first: “Honorable Chair, fellow delegates...”',
      'No personal pronouns, insults, or cross-talk while another delegate has the floor.',
      'Western Business Attire (WBA) is standard at UNA-USA conferences.',
    ],
    remember: 'Even during heated debate, polite diplomacy earns far more respect from the Dais than aggression.',
  },
];
