export interface FlowStage {
  step: number;
  title: string;
  subtitle: string;
  voteNeeded: string;
  summary: string;
  keyActions: string[];
  delegateScript?: string;
}

export const FLOW_OF_DEBATE: FlowStage[] = [
  {
    step: 1,
    title: 'Roll Call & Quorum',
    subtitle: 'Opening every committee session',
    voteNeeded: 'No vote (Attendance)',
    summary:
      'The Chair calls every country in alphabetical order. Delegates respond either "Present" (may abstain on substantive votes) or "Present and Voting" (must vote Yes or No on substantive votes).',
    keyActions: [
      'Raise your placard high when your country is called.',
      'Debate Quorum requires 1/3 of committee members present.',
      'Voting Quorum requires a simple majority (1/2 + 1) present.',
    ],
    delegateScript: '“Present and Voting!” (or “Present!”)',
  },
  {
    step: 2,
    title: 'Setting the Agenda',
    subtitle: 'Choosing which topic to debate first (if 2 topics)',
    voteNeeded: 'Simple Majority (50% + 1)',
    summary:
      'If a committee has two topics, delegates motion to set the agenda to Topic A or Topic B. Two speakers speak in favor and two against the motion before a procedural vote.',
    keyActions: [
      'A delegate motions to set the agenda to their preferred topic.',
      '2 speakers for, 2 speakers against (typically 60 seconds each).',
      'Procedural vote — every delegate must vote Yes or No (no abstentions).',
    ],
    delegateScript:
      '“The delegation of [Country] motions to set the agenda to Topic A: [Topic Name].”',
  },
  {
    step: 3,
    title: "General Speakers' List (GSL)",
    subtitle: 'Default formal debate on the topic',
    voteNeeded: 'Simple Majority to open/set time',
    summary:
      'The GSL is the backbone of UNA-USA debate. Whenever a caucus ends, the committee automatically returns to the GSL until debate is closed or the list is exhausted.',
    keyActions: [
      'Raise your placard to be added, or send a note to the Dais.',
      'Default speaking time is usually 90 seconds (adjustable by motion).',
      'If you finish early, you MUST yield remaining time (Chair, Delegate, or Questions).',
    ],
    delegateScript:
      '“Motion to open the General Speakers’ List with a speaking time of 90 seconds.”',
  },
  {
    step: 4,
    title: 'Moderated & Unmoderated Caucuses',
    subtitle: 'Focused debate & informal bloc building',
    voteNeeded: 'Simple Majority (50% + 1)',
    summary:
      'Delegates temporarily suspend the GSL for a Moderated Caucus (Chair calls speakers on a specific subtopic) or an Unmoderated Caucus (free movement to negotiate and write papers).',
    keyActions: [
      'Moderated Caucus must specify: Total Time, Individual Speaking Time, and Topic.',
      'No yields are permitted during a Moderated Caucus.',
      'Unmoderated Caucus must specify: Total Time (usually 10–20 minutes).',
    ],
    delegateScript:
      '“Motion for a 10-minute moderated caucus with a 1-minute speaking time on the topic of financing clean energy.”',
  },
  {
    step: 5,
    title: 'Working Papers & Draft Resolutions',
    subtitle: 'Turning bloc ideas into formal UN policy',
    voteNeeded: 'Simple Majority to introduce Draft Resolution',
    summary:
      'Blocs draft informal Working Papers first, then format them into formal Draft Resolutions with Sponsors (authors) and Signatories (supporters who want it debated).',
    keyActions: [
      'Submit the Draft Resolution to the Dais to verify formatting and minimum signatories (typically 20% of committee).',
      'Once approved by the Chair, motion to introduce the Draft Resolution.',
      'Sponsors present the paper and answer a short Q&A (if permitted).',
    ],
    delegateScript:
      '“Motion to introduce Draft Resolution 1.1.”',
  },
  {
    step: 6,
    title: 'Amendments',
    subtitle: 'Adding, deleting, or modifying operative clauses',
    voteNeeded: 'Friendly: Auto-adopted | Unfriendly: Simple Majority',
    summary:
      'Once a Draft Resolution is on the floor, delegates may submit written amendments to the Chair to add, strike, or modify operative clauses.',
    keyActions: [
      'Friendly Amendment: Signed by ALL sponsors — automatically added with no vote.',
      'Unfriendly Amendment: Lacks full sponsor approval — needs required signatories and a simple majority vote during Voting Procedure.',
    ],
    delegateScript:
      '“Motion to introduce Unfriendly Amendment 1.1.A.”',
  },
  {
    step: 7,
    title: 'Closure of Debate & Voting Procedure',
    subtitle: 'Securing the chamber and voting on resolutions',
    voteNeeded: '2/3 Majority to close debate | Simple Majority to pass DR',
    summary:
      'Once all draft resolutions are debated, a delegate motions to Close Debate (2 speakers against, 2/3 vote). The Chair secures the doors, suspends note-passing, and conducts voting.',
    keyActions: [
      'No one may enter or leave the room during Voting Procedure.',
      'Unfriendly Amendments are voted on before the Draft Resolution itself.',
      'Delegates may motion for a Roll Call Vote or Division of the Question.',
      'Substantive vote: "Present" delegates may abstain; "Present and Voting" may not.',
    ],
    delegateScript:
      '“Motion to close debate and move into voting procedure.”',
  },
  {
    step: 8,
    title: 'Adoption & Adjournment',
    subtitle: 'Wrapping up the topic or conference',
    voteNeeded: 'Simple Majority to adjourn',
    summary:
      'Resolutions passing with a simple majority (and no P5 veto in the Security Council) are officially adopted. Delegates then motion to adjourn the meeting.',
    keyActions: [
      'If a second topic exists, the committee automatically moves to Topic 2.',
      'At the end of the final session, a delegate motions to Adjourn the Meeting.',
    ],
    delegateScript:
      '“Motion to adjourn the meeting.”',
  },
];
