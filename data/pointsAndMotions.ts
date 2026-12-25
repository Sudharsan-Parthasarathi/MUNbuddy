export interface PointOrMotion {
  id: string;
  name: string;
  kind: 'Point' | 'Motion';
  precedence: number;
  interruptible: boolean;
  secondRequired: boolean;
  debatable: string;
  voteRequired: string;
  purpose: string;
  script: string;
  proTip: string;
}

export const POINTS_AND_MOTIONS: PointOrMotion[] = [
  {
    id: 'point-personal-privilege',
    name: 'Point of Personal Privilege',
    kind: 'Point',
    precedence: 1,
    interruptible: true,
    secondRequired: false,
    debatable: 'No',
    voteRequired: 'Chair Decision',
    purpose:
      'Used when a delegate experiences personal discomfort that impairs participation (e.g., cannot hear the speaker, room is too hot/cold, need to leave briefly).',
    script: '“Point of Personal Privilege: Could the speaker please speak up?”',
    proTip:
      'May ONLY interrupt a speaker if it concerns audibility or urgent physical discomfort.',
  },
  {
    id: 'point-of-order',
    name: 'Point of Order',
    kind: 'Point',
    precedence: 2,
    interruptible: true,
    secondRequired: false,
    debatable: 'No',
    voteRequired: 'Chair Decision',
    purpose:
      'Raised when a delegate believes the Chair or another delegate has made a procedural error under the Rules of Procedure.',
    script:
      '“Point of Order: The Chair moved to a vote without hearing two speakers against closing debate.”',
    proTip:
      'Never use a Point of Order to argue about facts or policy — strictly for Rules of Procedure mistakes.',
  },
  {
    id: 'point-parliamentary-inquiry',
    name: 'Point of Parliamentary Inquiry',
    kind: 'Point',
    precedence: 3,
    interruptible: false,
    secondRequired: false,
    debatable: 'No',
    voteRequired: 'None (Chair answers)',
    purpose:
      'A question directed to the Chair to clarify the Rules of Procedure or the current status of debate.',
    script:
      '“Point of Parliamentary Inquiry: How many signatories are required for a Draft Resolution?”',
    proTip:
      'Wait until the floor is open (between speakers). Great for confirming quorum or voting thresholds.',
  },
  {
    id: 'point-of-information',
    name: 'Point of Information',
    kind: 'Point',
    precedence: 4,
    interruptible: false,
    secondRequired: false,
    debatable: 'No',
    voteRequired: 'None',
    purpose:
      'A question directed to a speaker after they have yielded their remaining GSL time to questions.',
    script:
      '“Point of Information: How does the delegate of France plan to fund the proposed oversight body?”',
    proTip:
      'Keep it a crisp, direct question — Chairs will cut you off if you turn it into a speech.',
  },
  {
    id: 'motion-adjourn-meeting',
    name: 'Motion to Adjourn the Meeting',
    kind: 'Motion',
    precedence: 5,
    interruptible: false,
    secondRequired: true,
    debatable: 'No',
    voteRequired: 'Simple Majority',
    purpose:
      'Permanently ends the entire committee session for the conference (used only at the very end of the final session).',
    script: '“Motion to adjourn the meeting.”',
    proTip:
      'Do NOT confuse with Suspend the Meeting! Adjourning ends the conference completely.',
  },
  {
    id: 'motion-suspend-meeting',
    name: 'Motion to Suspend the Meeting',
    kind: 'Motion',
    precedence: 6,
    interruptible: false,
    secondRequired: true,
    debatable: 'No',
    voteRequired: 'Simple Majority',
    purpose:
      'Temporarily pauses committee until the next scheduled session (e.g., for lunch or end of Day 1).',
    script: '“Motion to suspend the meeting until 2:00 PM.”',
    proTip:
      'The Chair will usually hint when 2–3 minutes remain in the session so someone can propose this.',
  },
  {
    id: 'motion-adjourn-debate',
    name: 'Motion to Adjourn Debate (Table Topic)',
    kind: 'Motion',
    precedence: 7,
    interruptible: false,
    secondRequired: true,
    debatable: '2 For / 2 Against',
    voteRequired: '2/3 Majority',
    purpose:
      'Ends all debate on the current topic WITHOUT voting on any draft resolutions (effectively kills the topic).',
    script: '“Motion to adjourn debate on Topic A.”',
    proTip:
      'Rarely passes — requires a 2/3 supermajority and is considered very disruptive.',
  },
  {
    id: 'motion-close-debate',
    name: 'Motion to Close Debate',
    kind: 'Motion',
    precedence: 8,
    interruptible: false,
    secondRequired: true,
    debatable: '2 Against only',
    voteRequired: '2/3 Majority',
    purpose:
      'Immediately ends debate on the current topic and moves the committee into Voting Procedure on all introduced Draft Resolutions.',
    script: '“Motion to close debate and move into voting procedure.”',
    proTip:
      'Only 2 speakers AGAINST are heard (no speakers for). Requires a 2/3 majority to pass.',
  },
  {
    id: 'motion-unmod-caucus',
    name: 'Motion for an Unmoderated Caucus',
    kind: 'Motion',
    precedence: 9,
    interruptible: false,
    secondRequired: true,
    debatable: 'No',
    voteRequired: 'Simple Majority',
    purpose:
      'Suspends formal debate so delegates can move around, form blocs, negotiate, and draft papers.',
    script: '“Motion for a 15-minute unmoderated caucus.”',
    proTip:
      'Always ranks higher in precedence (more disruptive) than a Moderated Caucus.',
  },
  {
    id: 'motion-mod-caucus',
    name: 'Motion for a Moderated Caucus',
    kind: 'Motion',
    precedence: 10,
    interruptible: false,
    secondRequired: true,
    debatable: 'No',
    voteRequired: 'Simple Majority',
    purpose:
      'Temporarily suspends the GSL for focused, Chair-moderated speeches on a specific subtopic.',
    script:
      '“Motion for a 10-minute moderated caucus with a 1-minute speaking time on the topic of humanitarian corridors.”',
    proTip:
      'Must state 3 things: Total time, Speaking time, and Topic. Longer total time is voted on first.',
  },
  {
    id: 'motion-set-speaking-time',
    name: 'Motion to Set the Speaking Time',
    kind: 'Motion',
    precedence: 11,
    interruptible: false,
    secondRequired: true,
    debatable: '2 For / 2 Against',
    voteRequired: 'Simple Majority',
    purpose:
      'Changes the individual speaking time on the General Speakers’ List (e.g., from 90 seconds to 60 seconds).',
    script: '“Motion to set the GSL speaking time to 60 seconds.”',
    proTip:
      'Useful when the GSL is very long and the committee wants more countries to be heard.',
  },
  {
    id: 'motion-introduce-dr',
    name: 'Motion to Introduce a Draft Resolution',
    kind: 'Motion',
    precedence: 12,
    interruptible: false,
    secondRequired: true,
    debatable: 'No',
    voteRequired: 'Simple Majority',
    purpose:
      'Brings a Chair-approved Draft Resolution formally onto the floor so delegates can reference and debate it.',
    script: '“Motion to introduce Draft Resolution 1.1.”',
    proTip:
      'You cannot refer to a Draft Resolution by name in speeches until it has been formally introduced.',
  },
  {
    id: 'motion-divide-question',
    name: 'Motion to Divide the Question',
    kind: 'Motion',
    precedence: 13,
    interruptible: false,
    secondRequired: true,
    debatable: '2 For / 2 Against',
    voteRequired: 'Simple Majority',
    purpose:
      'Used during Voting Procedure to vote on specific operative clause(s) separately from the rest of the Draft Resolution.',
    script:
      '“Motion to divide the question so that Operative Clause 4 is voted on separately.”',
    proTip:
      'Great tactic if you love a resolution overall except for one controversial clause.',
  },
  {
    id: 'motion-roll-call-vote',
    name: 'Motion for a Roll Call Vote',
    kind: 'Motion',
    precedence: 14,
    interruptible: false,
    secondRequired: false,
    debatable: 'No',
    voteRequired: 'Automatically Granted (or Chair Discretion)',
    purpose:
      'Used during Voting Procedure so every country’s vote on a Draft Resolution is individually called and recorded.',
    script: '“Motion for a Roll Call Vote on Draft Resolution 1.1.”',
    proTip:
      'Allows you to use “Pass”, “Yes with Rights”, or “No with Rights” during the vote.',
  },
  {
    id: 'motion-reorder-drs',
    name: 'Motion to Reorder Draft Resolutions',
    kind: 'Motion',
    precedence: 15,
    interruptible: false,
    secondRequired: true,
    debatable: 'No',
    voteRequired: 'Simple Majority',
    purpose:
      'Changes the order in which Draft Resolutions are voted on (default is the order they were introduced).',
    script:
      '“Motion to reorder Draft Resolutions so that 1.2 is voted on before 1.1.”',
    proTip:
      'In committees where only one resolution can pass, voting first gives your bloc a huge strategic edge.',
  },
  {
    id: 'motion-appeal-chair',
    name: 'Motion to Appeal the Decision of the Chair',
    kind: 'Motion',
    precedence: 16,
    interruptible: false,
    secondRequired: true,
    debatable: '1 For (Delegate) / 1 Against (Chair)',
    voteRequired: '2/3 Majority',
    purpose:
      'Challenges a procedural ruling made by the Chair (cannot be used to appeal a Right of Reply denial).',
    script: '“Motion to appeal the decision of the Chair.”',
    proTip:
      'Use only as an absolute last resort when a major ROP error affects the outcome of debate.',
  },
];
