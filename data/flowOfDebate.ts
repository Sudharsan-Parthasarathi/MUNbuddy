export interface DialogueLine {
  role: 'Chair' | 'Delegate';
  badge: string;
  speaker: string;
  text: string;
}

export interface MistakePair {
  dont: string;
  doInstead: string;
}

export interface QuickCheckQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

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
  dialogue: DialogueLine[];
  pointsAndYields: string[];
  commonMistakes: string[];
  mistakePairs: MistakePair[];
  quickCheck: QuickCheckQuestion;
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
    dialogue: [
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'We will now begin Roll Call. When your country is called, raise your placard and state Present or Present and Voting. Brazil?',
      },
      {
        role: 'Delegate',
        badge: 'BR',
        speaker: 'Brazil',
        text: 'Present!',
      },
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'Republic of Estonia?',
      },
      {
        role: 'Delegate',
        badge: 'EE',
        speaker: 'Estonia',
        text: 'Present and Voting!',
      },
    ],
    pointsAndYields: [
      'Point of Personal Privilege: Allowed if you cannot hear the Chair calling countries.',
      'Yields do not apply during roll call.',
    ],
    commonMistakes: [
      'Saying "Present and Voting" without realizing it forbids you from abstaining on final resolutions.',
      'Arriving late and forgetting to send a written note to the Chair to be marked present.',
    ],
    mistakePairs: [
      {
        dont: 'Say "Present and Voting" automatically without thinking.',
        doInstead:
          'Say "Present" if you want the option to abstain on a controversial Draft Resolution later.',
      },
      {
        dont: 'Walk in late and quietly sit down without telling anyone.',
        doInstead:
          'Immediately send a short written note to the Dais asking to be marked Present.',
      },
    ],
    quickCheck: {
      question:
        'If you say "Present and Voting" during Roll Call, can you abstain on a final Draft Resolution?',
      options: [
        'Yes, on any resolution',
        'No — you must vote Yes or No',
        'Only if the Chair allows it',
      ],
      correctIndex: 1,
      explanation:
        '"Present and Voting" commits your delegation to voting Yes or No on every substantive vote (no abstentions).',
    },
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
    dialogue: [
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'The floor is now open for motions to set the agenda. Delegate of Japan?',
      },
      {
        role: 'Delegate',
        badge: 'JP',
        speaker: 'Japan',
        text: 'The delegation of Japan motions to set the agenda to Topic A: Securing Critical Infrastructure.',
      },
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'That motion is in order. We will hear two speakers for and two against, followed by a simple majority vote.',
      },
    ],
    pointsAndYields: [
      'Point of Parliamentary Inquiry: Allowed between speakers to ask the Chair about the vote needed (Simple Majority).',
      'Procedural vote: Every delegate must vote Yes or No—no abstentions are allowed.',
    ],
    commonMistakes: [
      'Talking about solutions for the topic instead of explaining why that topic should be debated FIRST.',
      'Trying to abstain on Setting the Agenda.',
    ],
    mistakePairs: [
      {
        dont: 'Give your full solution speech during Agenda debate.',
        doInstead:
          'Explain why your preferred topic is more urgent and should be debated FIRST.',
      },
      {
        dont: 'Try to abstain on Setting the Agenda.',
        doInstead:
          'Vote Yes or No — Setting the Agenda is a procedural vote, so no abstentions are allowed.',
      },
    ],
    quickCheck: {
      question: 'What majority is required to pass a Motion to Set the Agenda?',
      options: [
        'Simple Majority (50% + 1)',
        'Two-Thirds Majority (2/3)',
        'Unanimous consent',
      ],
      correctIndex: 0,
      explanation:
        'Setting the Agenda is a procedural motion that passes with a Simple Majority (50% + 1) and no abstentions.',
    },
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
    dialogue: [
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'Next on the General Speakers’ List is the Republic of Kenya. You have 90 seconds.',
      },
      {
        role: 'Delegate',
        badge: 'KE',
        speaker: 'Kenya',
        text: 'Honorable Chair, fellow delegates, developing nations urgently need regional cyber-defense training hubs. We invite allies to join us in the next unmod. Thank you.',
      },
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'Delegate of Kenya, you have 20 seconds remaining. To whom do you yield?',
      },
      {
        role: 'Delegate',
        badge: 'KE',
        speaker: 'Kenya',
        text: 'The delegation of Kenya yields its remaining time to the Chair.',
      },
    ],
    pointsAndYields: [
      'Yields ONLY happen on the GSL: (1) Yield to the Chair, (2) Yield to another delegate, or (3) Yield to questions (Points of Information).',
      'Point of Information: Allowed only if the speaker explicitly yields remaining time to questions.',
      'Point of Personal Privilege / Point of Order: Allowed if you cannot hear or if a rule is broken.',
    ],
    commonMistakes: [
      'Forgetting to yield remaining time at the end of a GSL speech.',
      'Letting the GSL run completely empty.',
    ],
    mistakePairs: [
      {
        dont: 'Sit down silently with 20 seconds left on the clock.',
        doInstead:
          'Always yield remaining time to the Chair, another delegate, or questions.',
      },
      {
        dont: 'Use "I" or "my opinion" in your speech.',
        doInstead:
          'Speak in the third person: "The delegation of Kenya proposes..."',
      },
    ],
    quickCheck: {
      question:
        'What happens under UNA-USA rules if the General Speakers’ List runs completely out of speakers?',
      options: [
        'Committee takes a 15-minute break',
        'Debate automatically closes and moves into Voting Procedure',
        'The Chair gives a speech',
      ],
      correctIndex: 1,
      explanation:
        'An exhausted GSL automatically closes debate and triggers Voting Procedure — always stay on the list if debate is not ready to end!',
    },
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
    dialogue: [
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'Are there any points or motions on the floor? Delegate of Germany?',
      },
      {
        role: 'Delegate',
        badge: 'DE',
        speaker: 'Germany',
        text: 'Motion for a 10-minute moderated caucus with a 1-minute speaking time on the topic of funding national cyber defense teams.',
      },
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'That motion is in order. All those in favor, raise your placards... That motion passes! Delegate of Germany, would you like to speak first or last?',
      },
    ],
    pointsAndYields: [
      'NO YIELDS in a Moderated Caucus: Unused time automatically returns to the Chair.',
      'Point of Order: Raise if the Chair votes on motions out of precedence order (Unmod beats Mod; longer Mod beats shorter Mod).',
      'Point of Parliamentary Inquiry: Ask the Chair how many motions will be accepted.',
    ],
    commonMistakes: [
      'Proposing a Moderated Caucus where total time is not evenly divisible by speaking time.',
      'Trying to yield remaining time during a Moderated Caucus.',
    ],
    mistakePairs: [
      {
        dont: 'Propose a 10-minute moderated caucus with 45-second speeches (does not divide evenly).',
        doInstead:
          'Pick clean math like 10 minutes / 1 minute (10 speakers) or 9 minutes / 45 seconds (12 speakers).',
      },
      {
        dont: 'Try to yield leftover seconds during a Moderated Caucus.',
        doInstead:
          'Simply say "Thank you" and sit down — yields are not allowed in Moderated Caucuses.',
      },
    ],
    quickCheck: {
      question:
        'If delegates propose a 15-minute Unmoderated Caucus and a 10-minute Moderated Caucus at the same time, which is voted on first?',
      options: [
        'The 10-minute Moderated Caucus',
        'The 15-minute Unmoderated Caucus',
        'Whichever was raised first',
      ],
      correctIndex: 1,
      explanation:
        'Motions are voted on from most disruptive to least disruptive. Unmoderated Caucuses always have higher precedence than Moderated Caucuses.',
    },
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
    dialogue: [
      {
        role: 'Delegate',
        badge: 'EE',
        speaker: 'Estonia (in Unmod)',
        text: 'Let’s list our 3 core ideas in bullet points first so Japan and Kenya can add their funding clause.',
      },
      {
        role: 'Delegate',
        badge: 'JP',
        speaker: 'Japan',
        text: 'Great — once we agree on the bullet points, we can submit Working Paper 1.1 to the Dais before formatting it into a Draft Resolution.',
      },
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'Working Paper 1.1 has been approved for circulation. Delegates may now reference its ideas during debate.',
      },
    ],
    pointsAndYields: [
      'Point of Parliamentary Inquiry: Ask the Chair whether your committee requires Working Papers to be submitted before Draft Resolutions.',
    ],
    commonMistakes: [
      'Spending an hour formatting preambulatory clauses on a Working Paper instead of focusing on strong solutions first.',
      'Writing a paper completely alone instead of building a bloc.',
    ],
    mistakePairs: [
      {
        dont: 'Waste an early Unmod stressing over semicolons and italicized clauses.',
        doInstead:
          'Use clean bullet points on a Working Paper to align your bloc on real solutions first.',
      },
      {
        dont: 'Write a Working Paper completely by yourself.',
        doInstead:
          'Invite 3–5 allied countries early so your bloc already has support when voting arrives.',
      },
    ],
    quickCheck: {
      question:
        'Does a Working Paper require formal italicized Preambulatory and numbered Operative clauses?',
      options: [
        'Yes, strict UN formatting is mandatory',
        'No — bullet points and informal headings are completely fine',
        'Only in the Security Council',
      ],
      correctIndex: 1,
      explanation:
        'Working Papers are informal brainstorming documents. Formal UN clause formatting is required later for Draft Resolutions.',
    },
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
    dialogue: [
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'Draft Resolution 1.1 has met the signatory requirement and is now projected. Are there any motions?',
      },
      {
        role: 'Delegate',
        badge: 'EE',
        speaker: 'Estonia',
        text: 'The delegation of Estonia motions to introduce Draft Resolution 1.1.',
      },
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'Motion passes! Will the sponsors of Draft Resolution 1.1 please come forward for a 2-minute presentation?',
      },
    ],
    pointsAndYields: [
      'Point of Parliamentary Inquiry: Confirm the exact sponsor cap and minimum signatory count with the Chair.',
      'Point of Information: Allowed during a Q&A session if the Chair grants one after introduction.',
    ],
    commonMistakes: [
      'Referring to a Draft Resolution by name in a speech BEFORE it has been formally introduced.',
      'Thinking that signing as a Signatory forces you to vote Yes.',
    ],
    mistakePairs: [
      {
        dont: 'Refuse to be a Signatory because you disagree with one clause.',
        doInstead:
          'Remember that Signatories only say "let us debate this paper" — you can still vote No or Abstain later.',
      },
      {
        dont: 'Use "Demands" or "Authorizes" in a General Assembly Draft Resolution.',
        doInstead:
          'Use GA-appropriate verbs like "Urges", "Recommends", "Calls upon", or "Encourages".',
      },
    ],
    quickCheck: {
      question:
        'If you sign a Draft Resolution as a Signatory, do you have to vote Yes on it later?',
      options: [
        'Yes, signatories must vote Yes',
        'No — being a signatory only means you want the paper debated',
        'You must abstain',
      ],
      correctIndex: 1,
      explanation:
        'Signatories simply support bringing a Draft Resolution to the floor for discussion. You remain completely free to vote Yes, No, or Abstain.',
    },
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
    dialogue: [
      {
        role: 'Delegate',
        badge: 'BR',
        speaker: 'Brazil',
        text: 'Honorable Chair, the delegation of Brazil motions to introduce Unfriendly Amendment 1.1.A to add Operative Clause 5.',
      },
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'Amendment 1.1.A has the required signatories and is now on the floor. It will be voted on before Draft Resolution 1.1 during Voting Procedure.',
      },
    ],
    pointsAndYields: [
      'Point of Order: Raise if someone tries to amend a Preambulatory Clause (under UNA-USA rules, only Operative Clauses can be amended).',
    ],
    commonMistakes: [
      'Trying to amend a Preambulatory Clause.',
      'Forgetting to specify the exact clause number and action (Add, Strike, or Modify).',
    ],
    mistakePairs: [
      {
        dont: 'Submit an amendment editing a Preambulatory Clause.',
        doInstead:
          'Only amend numbered Operative Clauses — Preambulatory Clauses cannot be amended.',
      },
      {
        dont: 'Immediately file an Unfriendly Amendment without talking to the sponsors.',
        doInstead:
          'Ask the sponsors first — if all sponsors agree, it becomes a Friendly Amendment and is added automatically with no vote!',
      },
    ],
    quickCheck: {
      question:
        'What makes an amendment "Friendly" under UNA-USA Rules of Procedure?',
      options: [
        'It uses polite language',
        'Every Sponsor of the Draft Resolution approves it in writing',
        'At least half the room votes for it',
      ],
      correctIndex: 1,
      explanation:
        'A Friendly Amendment is approved by ALL Sponsors of the Draft Resolution and is automatically incorporated without a vote.',
    },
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
    loopsBackTo:
      'If a second topic remains, loops back to General Speakers’ List for Topic 2',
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
    dialogue: [
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'Debate is closed! We are now in Voting Procedure. Pages, please secure the doors. Note-passing is suspended.',
      },
      {
        role: 'Delegate',
        badge: 'FR',
        speaker: 'France',
        text: 'Motion for a Roll Call Vote on Draft Resolution 1.1.',
      },
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'Automatically granted. With 14 in favor, 8 opposed, and 4 abstaining, Draft Resolution 1.1 passes!',
      },
    ],
    pointsAndYields: [
      'Only points directly related to the voting process (like Point of Order or Point of Personal Privilege) are allowed once doors close.',
      'Substantive vote rule: Abstentions are NOT counted when checking if a Simple Majority passed.',
    ],
    commonMistakes: [
      'Passing notes or walking out of the room after the Chair announces Voting Procedure.',
      'Forgetting that closing debate needs a 2/3 majority.',
    ],
    mistakePairs: [
      {
        dont: 'Pass a quick last-second note to an ally after doors are secured.',
        doInstead:
          'Stop all note-passing and talking the moment the Chair announces Voting Procedure.',
      },
      {
        dont: 'Think 10 Yes, 8 No, 15 Abstain fails.',
        doInstead:
          'Remember abstentions are excluded — 10 Yes beats 8 No, so the Draft Resolution PASSES!',
      },
    ],
    quickCheck: {
      question:
        'If a Draft Resolution receives 10 Yes, 8 No, and 15 Abstentions, does it pass under UNA-USA rules?',
      options: [
        'No — 10 is less than half of 33',
        'Yes — abstentions are excluded, and 10 Yes beats 8 No',
        'It triggers an automatic revote',
      ],
      correctIndex: 1,
      explanation:
        'In UNA-USA substantive votes, abstentions do not count toward the majority denominator — only Yes and No votes count.',
    },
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
    dialogue: [
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'We have reached the end of our final session. The Chair would look kindly upon a final motion.',
      },
      {
        role: 'Delegate',
        badge: 'NO',
        speaker: 'Norway',
        text: 'The delegation of Norway motions to adjourn the meeting.',
      },
      {
        role: 'Chair',
        badge: 'CH',
        speaker: 'Chair',
        text: 'With an overwhelming majority, this committee is officially adjourned! Thank you, delegates!',
      },
    ],
    pointsAndYields: [
      'Procedural vote: Simple Majority required, no abstentions.',
    ],
    commonMistakes: [
      'Motioning to "Adjourn the meeting" before lunch on Day 1—always say "Suspend the meeting" for breaks!',
    ],
    mistakePairs: [
      {
        dont: 'Motion to "Adjourn the meeting" before lunch on Day 1.',
        doInstead:
          'Motion to "Suspend the meeting" for breaks, and save "Adjourn" for the very end of the conference.',
      },
    ],
    quickCheck: {
      question:
        'Which motion should you propose when committee is breaking for lunch on Day 1?',
      options: [
        'Motion to Adjourn the Meeting',
        'Motion to Suspend the Meeting',
        'Motion to Close Debate',
      ],
      correctIndex: 1,
      explanation:
        'Suspend the Meeting pauses committee for a break or overnight; Adjourn the Meeting permanently ends the entire conference.',
    },
  },
];
