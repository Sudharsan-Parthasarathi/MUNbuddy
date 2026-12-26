export interface FlowStep {
  id: string;
  step: number;
  title: string;
  shortSummary: string;
  branches?: string[];
  loopsBackTo?: string;
  whatItIs: string;
  whenItHappens: string;
  whoDoesWhat: {
    chair: string;
    delegates: string;
  };
  exactWords: string;
  example: string;
  pointsAndYields: string[];
  commonMistakes: string[];
}

export const FLOW_OF_DEBATE: FlowStep[] = [
  {
    id: 'roll-call',
    step: 1,
    title: 'Roll call',
    shortSummary: 'Attendance is taken and delegates declare if they may abstain.',
    whatItIs:
      'Roll call is how the committee checks who is in the room, confirms there are enough countries present to debate (quorum), and records how each country will vote.',
    whenItHappens:
      'At the very start of every single committee session (morning, afternoon, and after any suspension).',
    whoDoesWhat: {
      chair:
        'Calls each country in alphabetical order, records attendance, and announces quorum and majority numbers.',
      delegates:
        'Raise their placard high when their country is called and clearly say either "Present" or "Present and Voting".',
    },
    exactWords: '“Present.”  OR  “Present and Voting.”',
    example:
      'Chair: “Republic of Estonia?”\nDelegate of Estonia (raising placard): “Present and Voting!”',
    pointsAndYields: [
      'Point of Personal Privilege: Allowed if you cannot hear the Chair calling countries.',
      'Yields do not apply during roll call.',
    ],
    commonMistakes: [
      'Saying "Present and Voting" without realizing it forbids you from abstaining on final resolutions.',
      'Arriving late and forgetting to send a written note to the Chair to be marked present.',
      'Not raising your placard when speaking.',
    ],
  },
  {
    id: 'setting-agenda',
    step: 2,
    title: 'Setting the agenda',
    shortSummary: 'Choosing which topic to debate first (when there are two topics).',
    branches: ['Single-topic committee: Skip straight to General Speakers’ List'],
    whatItIs:
      'If your committee has two topics (Topic A and Topic B), delegates debate and vote on which topic to discuss first.',
    whenItHappens:
      'Immediately after the first Roll Call, before formal debate on any topic begins.',
    whoDoesWhat: {
      chair:
        'Asks for motions to set the agenda, picks 2 speakers for and 2 speakers against the motion, then runs a procedural vote.',
      delegates:
        'Propose a motion to set the agenda to their preferred topic, give short speeches explaining why it is urgent, and vote Yes or No.',
    },
    exactWords:
      '“The delegation of [Country] motions to set the agenda to Topic [A/B]: [Full Topic Name].”',
    example:
      '“The delegation of Japan motions to set the agenda to Topic A: Securing Critical Infrastructure Against Cyber Operations.”',
    pointsAndYields: [
      'Point of Parliamentary Inquiry: Allowed between speakers to ask the Chair about the vote needed (Simple Majority).',
      'Procedural vote: Every delegate must vote Yes or No—no abstentions are allowed.',
    ],
    commonMistakes: [
      'Talking about solutions for the topic instead of explaining why that topic should be debated FIRST.',
      'Trying to abstain on Setting the Agenda (it is a procedural vote, so abstaining is not allowed).',
    ],
  },
  {
    id: 'gsl',
    step: 3,
    title: "General Speakers' List",
    shortSummary: 'The default formal speech list that runs throughout the topic.',
    whatItIs:
      'The General Speakers’ List (GSL) is the main formal debate. Delegates give broad speeches sharing their country’s overall stance and goals on the topic.',
    whenItHappens:
      'Right after the agenda is set, and automatically every time a moderated or unmoderated caucus ends.',
    whoDoesWhat: {
      chair:
        'Opens the list, adds countries who raise placards or send notes, times each speech (usually 90 seconds), and asks how remaining time is yielded.',
      delegates:
        'Give opening and broad policy speeches, listen for allies, and yield any unused seconds before sitting down.',
    },
    exactWords:
      '“The delegation of [Country] motions to open the General Speakers’ List with a speaking time of [90] seconds.”\n\nAt the end of your speech: “The delegation of [Country] yields its remaining time to the Chair.”',
    example:
      '“Honorable Chair, fellow delegates, the Republic of Kenya believes digital security requires fair funding for developing nations... With our remaining 15 seconds, we yield to questions.”',
    pointsAndYields: [
      'Yields ONLY happen on the GSL: (1) Yield to the Chair, (2) Yield to another delegate, or (3) Yield to questions (Points of Information).',
      'Point of Information: Allowed only if the speaker explicitly yields remaining time to questions.',
      'Point of Personal Privilege / Point of Order: Allowed if you cannot hear or if a rule is broken.',
    ],
    commonMistakes: [
      'Forgetting to yield remaining time at the end of a GSL speech.',
      'Trying to yield twice (a delegate who receives yielded time cannot yield it again).',
      'Letting the GSL run completely empty—under UNA-USA rules, an empty GSL automatically closes debate and forces a vote!',
    ],
  },
  {
    id: 'motions-caucuses',
    step: 4,
    title: 'Motions and caucuses (moderated and unmoderated)',
    shortSummary: 'Focused subtopic debate or free informal lobbying with blocs.',
    branches: [
      'Moderated caucus: Formal, timed speeches on one specific subtopic',
      'Unmoderated caucus: Leave seats, negotiate freely, form blocs',
    ],
    loopsBackTo: "Loops back to General Speakers' List when time expires",
    whatItIs:
      'Delegates pause the GSL by proposing either a Moderated Caucus (fast, focused debate led by the Chair) or an Unmoderated Caucus (informal movement to negotiate and write papers).',
    whenItHappens:
      'Whenever the Chair asks, “Are there any points or motions on the floor?” between speeches.',
    whoDoesWhat: {
      chair:
        'Collects all proposed motions, orders them from most disruptive to least disruptive (precedence), and runs a Simple Majority vote on each until one passes.',
      delegates:
        'Raise placards to propose caucuses with clear time limits and topics, vote on motions, and actively debate or negotiate once a caucus passes.',
    },
    exactWords:
      'Moderated: “Motion for a [total time]-minute moderated caucus with a [speaking time]-second speaking time on the topic of [subtopic].”\n\nUnmoderated: “Motion for a [total time]-minute unmoderated caucus for the purpose of [purpose].”',
    example:
      '“The delegation of Germany motions for a 10-minute moderated caucus with a 1-minute speaking time on the topic of funding national cyber defense teams.”',
    pointsAndYields: [
      'NO YIELDS in a Moderated Caucus: Unused time automatically returns to the Chair.',
      'Point of Order: Raise if the Chair votes on motions out of precedence order (Unmod beats Mod; longer Mod beats shorter Mod).',
      'Point of Parliamentary Inquiry: Ask the Chair how many motions will be accepted.',
    ],
    commonMistakes: [
      'Proposing a Moderated Caucus where total time is not evenly divisible by speaking time (e.g., 10 minutes with 45-second speeches).',
      'Forgetting to state one of the three required parts: total time, speaking time, and topic.',
      'Trying to yield remaining time during a Moderated Caucus.',
    ],
  },
  {
    id: 'working-papers',
    step: 5,
    title: 'Working papers',
    shortSummary: 'Rough, informal outline of your bloc’s ideas before formal formatting.',
    loopsBackTo: 'Loops back to Moderated / Unmoderated Caucuses to refine ideas',
    whatItIs:
      'A Working Paper is an informal list of solutions written by a group of like-minded countries (a bloc). It does not need official UN clause formatting yet.',
    whenItHappens:
      'During the early and middle Unmoderated Caucuses after blocs start forming.',
    whoDoesWhat: {
      chair:
        'Reviews the Working Paper to check that ideas stay on-topic and approves it for sharing or discussion.',
      delegates:
        'Collaborate in Unmoderated Caucuses to combine practical solutions, list contributing countries, and invite other blocs to give feedback.',
    },
    exactWords:
      '“The delegation of [Country] motions for a [10]-minute unmoderated caucus to finalize Working Paper [1.1].”',
    example:
      'Estonia, Japan, and Kenya write Working Paper 1.1 with 4 bulleted proposals on threat-sharing and CERT training, then discuss it in a Moderated Caucus.',
    pointsAndYields: [
      'Point of Parliamentary Inquiry: Ask the Chair whether your committee requires Working Papers to be submitted before Draft Resolutions.',
    ],
    commonMistakes: [
      'Spending an hour formatting preambulatory clauses on a Working Paper instead of focusing on strong solutions first.',
      'Writing a paper completely alone instead of building a bloc.',
    ],
  },
  {
    id: 'draft-resolutions',
    step: 6,
    title: 'Draft resolutions',
    shortSummary: 'Formal UN policy document with sponsors, signatories, and clauses.',
    loopsBackTo: 'Loops back to Moderated / Unmoderated Caucuses for debate & merging',
    whatItIs:
      'A Draft Resolution is the official, formally formatted document that your committee will debate and vote on. It has a heading, italicized Preambulatory Clauses (background), and numbered Operative Clauses (actions).',
    whenItHappens:
      'In the second half of committee once blocs turn Working Papers into complete proposals and collect enough signatories.',
    whoDoesWhat: {
      chair:
        'Checks formatting, counts Sponsors and Signatories (commonly ~20% of the committee), assigns a number (like DR 1.1), and lets delegates motion to introduce it.',
      delegates:
        'Write clauses, gather signatories, motion to introduce the Draft Resolution, and present its key clauses during debate.',
    },
    exactWords:
      '“The delegation of [Country] motions to introduce Draft Resolution [1.1].”',
    example:
      '“The delegation of Estonia motions to introduce Draft Resolution 1.1, sponsored by Estonia, Japan, and Kenya.”',
    pointsAndYields: [
      'Point of Parliamentary Inquiry: Confirm the exact sponsor cap and minimum signatory count with the Chair.',
      'Point of Information: Allowed during a Q&A session if the Chair grants one after introduction.',
    ],
    commonMistakes: [
      'Referring to a Draft Resolution by name in a speech BEFORE it has been formally introduced.',
      'Thinking that signing as a Signatory forces you to vote Yes (it only means you want the paper debated).',
      'Using Security Council-only operative verbs (like "Demands" or "Authorizes") in a General Assembly committee.',
    ],
  },
  {
    id: 'amendments',
    step: 7,
    title: 'Amendments',
    shortSummary: 'Written changes to add, delete, or edit operative clauses.',
    branches: [
      'Friendly amendment: Approved by ALL sponsors → added automatically (no vote)',
      'Unfriendly amendment: Lacks full sponsor approval → voted on in Voting Procedure',
    ],
    loopsBackTo: 'Loops back to Formal Debate until Closure of Debate passes',
    whatItIs:
      'Amendments allow delegates to modify an introduced Draft Resolution by adding, striking, or changing an Operative Clause.',
    whenItHappens:
      'After a Draft Resolution has been formally introduced and before debate is closed.',
    whoDoesWhat: {
      chair:
        'Verifies whether all sponsors signed (Friendly) or if enough signatories signed (Unfriendly), then announces Friendly amendments or queues Unfriendly amendments for voting.',
      delegates:
        'Submit written amendments to the Chair, negotiate with sponsors for friendly approval, or campaign for votes on an unfriendly amendment.',
    },
    exactWords:
      '“The delegation of [Country] motions to introduce Unfriendly Amendment [1.1.A].”',
    example:
      'Brazil submits Unfriendly Amendment 1.1.A to add an operative clause requiring balanced regional oversight of the cyber funding board.',
    pointsAndYields: [
      'Point of Order: Raise if someone tries to amend a Preambulatory Clause (under UNA-USA rules, only Operative Clauses can be amended).',
    ],
    commonMistakes: [
      'Trying to amend a Preambulatory Clause.',
      'Forgetting to specify the exact clause number and action (Add, Strike, or Modify).',
    ],
  },
  {
    id: 'voting-procedure',
    step: 8,
    title: 'Voting procedure',
    shortSummary: 'Doors are secured; committee votes on amendments and resolutions.',
    branches: [
      'Motion for a Roll Call Vote (individual recorded votes)',
      'Motion to Divide the Question (vote on specific clauses separately)',
    ],
    loopsBackTo: 'If a second topic remains, loops back to General Speakers’ List for Topic 2',
    whatItIs:
      'Once a Motion to Close Debate passes (by a 2/3 majority), debate stops, doors are closed, note-passing ends, and the committee votes on Unfriendly Amendments first, then Draft Resolutions.',
    whenItHappens:
      'After a Motion to Close Debate passes, or automatically if the General Speakers’ List runs out of speakers.',
    whoDoesWhat: {
      chair:
        'Secures the room, entertains voting-only motions (Roll Call Vote, Division of the Question, Reordering), counts votes, and announces whether each resolution passes or fails.',
      delegates:
        'Stay seated and silent, cast substantive votes (Yes, No, or Abstain if marked "Present"), and optionally explain their vote ("with Rights") during a Roll Call Vote.',
    },
    exactWords:
      'To enter voting: “The delegation of [Country] motions to close debate and move into voting procedure.”\n\nDuring voting: “Motion for a Roll Call Vote on Draft Resolution [1.1].”',
    example:
      'Chair: “Republic of Estonia?”\nEstonia: “Yes!”\nChair: “Brazil?”\nBrazil: “Abstain.” (Allowed only if Brazil said "Present" at Roll Call.)',
    pointsAndYields: [
      'Only points directly related to the voting process (like Point of Order or Point of Personal Privilege) are allowed once doors close.',
      'Substantive vote rule: Abstentions are NOT counted when checking if a Simple Majority passed.',
    ],
    commonMistakes: [
      'Passing notes or walking out of the room after the Chair announces Voting Procedure.',
      'Trying to abstain after saying "Present and Voting" at Roll Call.',
      'Forgetting that closing debate needs a 2/3 majority (and hears 2 speakers AGAINST, 0 for).',
    ],
  },
  {
    id: 'adjournment',
    step: 9,
    title: 'Adjournment',
    shortSummary: 'Pausing between sessions (Suspend) or ending the conference (Adjourn).',
    branches: [
      'Suspend the Meeting: Temporary break until the next session',
      'Adjourn the Meeting: Permanently ends the entire committee conference',
    ],
    whatItIs:
      'The formal motion that closes the committee session. Suspending pauses committee until the next session; Adjourning permanently ends the conference.',
    whenItHappens:
      'At the end of a committee session (Suspend) or after all topics are finished on the final day (Adjourn).',
    whoDoesWhat: {
      chair:
        'Asks for final motions, runs a Simple Majority procedural vote, and bangs the gavel to end the session.',
      delegates:
        'Propose the correct motion (Suspend for a break; Adjourn only at the very end of the conference) and vote.',
    },
    exactWords:
      'Break: “The delegation of [Country] motions to suspend the meeting until [Time].”\n\nEnd of conference: “The delegation of [Country] motions to adjourn the meeting.”',
    example:
      '“The delegation of Norway motions to adjourn the meeting.” (Simple Majority vote passes → Chair gavels the conference closed.)',
    pointsAndYields: [
      'Procedural vote: Simple Majority required, no abstentions.',
    ],
    commonMistakes: [
      'Motioning to "Adjourn the meeting" before lunch on Day 1—always say "Suspend the meeting" for breaks!',
    ],
  },
];
