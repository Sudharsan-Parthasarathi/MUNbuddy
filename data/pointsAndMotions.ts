export interface PointOrMotion {
  id: string;
  name: string;
  kind: 'Point' | 'Motion';
  precedence: number;
  precedenceLabel: string;
  purpose: string;
  whenAllowed: string;
  formalWording: string;
  filledExample: string;
  chairResponse: string;
  interruptible: boolean;
  secondRequired: boolean;
  debatable: string;
  voteRequired: string;
}

export const POINTS_AND_MOTIONS: PointOrMotion[] = [
  {
    id: 'point-personal-privilege',
    name: 'Point of Personal Privilege',
    kind: 'Point',
    precedence: 1,
    precedenceLabel: '#1 (Highest priority point)',
    purpose:
      'Used when personal discomfort stops you from participating—for example, you cannot hear the speaker, the room is too cold, or you need the screen zoomed in.',
    whenAllowed:
      'At any time. It is the ONLY point that may interrupt a speaker mid-sentence, and only if you cannot hear them or have an urgent comfort issue.',
    formalWording:
      '“Point of Personal Privilege! Could the [speaker / Chair] please [describe the issue]?”',
    filledExample:
      '“Point of Personal Privilege! The delegation of Kenya cannot hear the speaker from the back of the room—could the delegate of France please speak louder?”',
    chairResponse:
      '“Point well taken. Delegate of France, please speak up so the entire committee can hear you. Your time was paused; please continue.”',
    interruptible: true,
    secondRequired: false,
    debatable: 'No',
    voteRequired: 'Chair Decision (No vote)',
  },
  {
    id: 'point-of-order',
    name: 'Point of Order',
    kind: 'Point',
    precedence: 2,
    precedenceLabel: '#2 (Procedural correction)',
    purpose:
      'Used to politely alert the Chair that a rule of procedure was skipped or applied incorrectly—never to argue about facts or policy.',
    whenAllowed:
      'Whenever a procedural mistake happens (e.g., wrong vote threshold or skipped speakers). May interrupt a speaker only if the speech itself breaks a rule.',
    formalWording:
      '“Point of Order! Under UNA-USA rules, [state the specific procedural error].”',
    filledExample:
      '“Point of Order! The delegation of Estonia believes a Motion to Close Debate requires two speakers against and a two-thirds majority before we vote.”',
    chairResponse:
      '“Thank you, delegate. Point well taken—the Chair will now recognize two speakers against the Motion to Close Debate.” (Or: “Point not well taken; our conference guide sets a simple majority.”)',
    interruptible: true,
    secondRequired: false,
    debatable: 'No',
    voteRequired: 'Chair Decision (No vote)',
  },
  {
    id: 'point-parliamentary-inquiry',
    name: 'Point of Parliamentary Inquiry',
    kind: 'Point',
    precedence: 3,
    precedenceLabel: '#3 (Question to the Chair)',
    purpose:
      'A direct question to the Chair asking how a rule works or what stage of debate the committee is in.',
    whenAllowed:
      'Only when the floor is open (between speeches or when the Chair asks for points or motions). Never interrupt a speaker.',
    formalWording:
      '“Point of Parliamentary Inquiry: Honorable Chair, [ask your rules question]?”',
    filledExample:
      '“Point of Parliamentary Inquiry: Honorable Chair, how many signatories are required to submit a Draft Resolution in this committee?”',
    chairResponse:
      '“Thank you, delegate. With 30 delegations present, a Draft Resolution requires at least 6 signatories (20% of the committee).”',
    interruptible: false,
    secondRequired: false,
    debatable: 'No',
    voteRequired: 'None (Chair answers)',
  },
  {
    id: 'point-of-information',
    name: 'Point of Information',
    kind: 'Point',
    precedence: 4,
    precedenceLabel: '#4 (Question to a speaker)',
    purpose:
      'A short, direct question asked to a delegate who just finished a General Speakers’ List speech and yielded their remaining time to questions.',
    whenAllowed:
      'Only after a GSL speaker yields remaining time to questions (or during a formal Draft Resolution Q&A). Never allowed in a Moderated Caucus.',
    formalWording:
      '“Point of Information: Could the delegate of [Country] clarify [short question]?”',
    filledExample:
      '“Point of Information: Could the delegate of Japan clarify how developing nations will fund the regional cyber-defense hubs proposed in their speech?”',
    chairResponse:
      '“The delegate of Japan has 20 seconds remaining to respond. Delegate of Japan, you have the floor.”',
    interruptible: false,
    secondRequired: false,
    debatable: 'No',
    voteRequired: 'None',
  },
  {
    id: 'motion-adjourn-meeting',
    name: 'Motion to Adjourn the Meeting',
    kind: 'Motion',
    precedence: 5,
    precedenceLabel: '#5 (Most disruptive motion)',
    purpose:
      'Permanently ends the entire committee for the rest of the conference. Do not confuse this with Suspend the Meeting.',
    whenAllowed:
      'Only at the very end of the final committee session after voting and business are finished, when the floor is open.',
    formalWording:
      '“The delegation of [Country] motions to adjourn the meeting.”',
    filledExample:
      '“The delegation of Norway motions to adjourn the meeting.”',
    chairResponse:
      '“That motion is in order. Are there any seconds? Seeing a second, all those in favor of adjourning the meeting, please raise your placards... With a simple majority, this committee is officially adjourned!”',
    interruptible: false,
    secondRequired: true,
    debatable: 'No',
    voteRequired: 'Simple Majority (50% + 1)',
  },
  {
    id: 'motion-suspend-meeting',
    name: 'Motion to Suspend the Meeting',
    kind: 'Motion',
    precedence: 6,
    precedenceLabel: '#6 (Second most disruptive motion)',
    purpose:
      'Temporarily pauses committee until the next scheduled session (for lunch, a break, or the end of Day 1).',
    whenAllowed:
      'Near the scheduled end of a session when the Chair opens the floor for points or motions.',
    formalWording:
      '“The delegation of [Country] motions to suspend the meeting until [Time / next session].”',
    filledExample:
      '“The delegation of Brazil motions to suspend the meeting until 2:00 PM for lunch.”',
    chairResponse:
      '“That motion is in order. Are there any seconds? All those in favor of suspending the meeting until 2:00 PM, raise your placards... This motion passes; committee is suspended until 2:00 PM.”',
    interruptible: false,
    secondRequired: true,
    debatable: 'No',
    voteRequired: 'Simple Majority (50% + 1)',
  },
  {
    id: 'motion-adjourn-debate',
    name: 'Motion to Adjourn Debate (Table the Topic)',
    kind: 'Motion',
    precedence: 7,
    precedenceLabel: '#7 (Ends topic without voting)',
    purpose:
      'Stops all debate on the current topic WITHOUT voting on any draft resolutions—effectively shelving the topic.',
    whenAllowed:
      'During formal debate when the floor is open. Rarely used unless a committee is completely deadlocked.',
    formalWording:
      '“The delegation of [Country] motions to adjourn debate on Topic [A/B]: [Topic Name].”',
    filledExample:
      '“The delegation of Egypt motions to adjourn debate on Topic A: Securing Critical Infrastructure Against Cyber Operations.”',
    chairResponse:
      '“That motion is in order and requires a second, two speakers for, two speakers against, and a two-thirds majority. Are there any seconds?”',
    interruptible: false,
    secondRequired: true,
    debatable: '2 For / 2 Against',
    voteRequired: 'Two-Thirds Majority (2/3)',
  },
  {
    id: 'motion-close-debate',
    name: 'Motion to Close Debate',
    kind: 'Motion',
    precedence: 8,
    precedenceLabel: '#8 (Moves into Voting Procedure)',
    purpose:
      'Ends all debate on the current topic and immediately moves the committee into Voting Procedure on all introduced Draft Resolutions.',
    whenAllowed:
      'When the floor is open and at least one Draft Resolution has been formally introduced and debated.',
    formalWording:
      '“The delegation of [Country] motions to close debate on the current topic and move into voting procedure.”',
    filledExample:
      '“The delegation of Germany motions to close debate on Topic A: Securing Critical Infrastructure and move into voting procedure.”',
    chairResponse:
      '“That motion is in order. Are there any seconds? Seeing a second, the Chair will now recognize two speakers against closing debate before we proceed to a two-thirds majority vote.”',
    interruptible: false,
    secondRequired: true,
    debatable: '2 Against only (0 For)',
    voteRequired: 'Two-Thirds Majority (2/3)',
  },
  {
    id: 'motion-unmod-caucus',
    name: 'Motion for an Unmoderated Caucus',
    kind: 'Motion',
    precedence: 9,
    precedenceLabel: '#9 (Beats Moderated Caucus)',
    purpose:
      'Suspends formal seating so delegates can walk around, form blocs, negotiate compromises, and write Working Papers or Draft Resolutions.',
    whenAllowed:
      'Whenever the floor is open between speeches. Longer unmoderated caucuses are voted on before shorter ones.',
    formalWording:
      '“The delegation of [Country] motions for a [total time]-minute unmoderated caucus for the purpose of [purpose].”',
    filledExample:
      '“The delegation of India motions for a 15-minute unmoderated caucus for the purpose of merging working papers and gathering signatories on cybersecurity capacity building.”',
    chairResponse:
      '“That motion is in order. Are there any seconds? All those in favor of a 15-minute unmoderated caucus, please raise your placards... That motion passes! You have 15 minutes; your time begins now.”',
    interruptible: false,
    secondRequired: true,
    debatable: 'No',
    voteRequired: 'Simple Majority (50% + 1)',
  },
  {
    id: 'motion-mod-caucus',
    name: 'Motion for a Moderated Caucus',
    kind: 'Motion',
    precedence: 10,
    precedenceLabel: '#10 (Longer total time voted first)',
    purpose:
      'Temporarily pauses the GSL for fast, Chair-led speeches focused on one specific subtopic. You must name total time, individual speaking time, and topic.',
    whenAllowed:
      'Whenever the floor is open between speeches. Total time must be evenly divisible by speaking time (e.g., 10 minutes / 1 minute = 10 speakers).',
    formalWording:
      '“The delegation of [Country] motions for a [total time]-minute moderated caucus with a [speaking time]-second speaking time on the topic of [specific subtopic].”',
    filledExample:
      '“The delegation of Estonia motions for a 10-minute moderated caucus with a 1-minute speaking time on the topic of protecting hospitals and power grids from ransomware attacks.”',
    chairResponse:
      '“That motion is in order. Are there any seconds? All those in favor, raise your placards... That motion passes! Delegate of Estonia, would you like to speak first or last?”',
    interruptible: false,
    secondRequired: true,
    debatable: 'No',
    voteRequired: 'Simple Majority (50% + 1)',
  },
  {
    id: 'motion-set-speaking-time',
    name: 'Motion to Set the Speaking Time',
    kind: 'Motion',
    precedence: 11,
    precedenceLabel: '#11 (Adjusts GSL speech length)',
    purpose:
      'Changes how many seconds each delegate gets on the General Speakers’ List (for example, shortening from 90 seconds to 60 seconds).',
    whenAllowed:
      'When the floor is open during General Speakers’ List debate.',
    formalWording:
      '“The delegation of [Country] motions to set the General Speakers’ List speaking time to [number] seconds.”',
    filledExample:
      '“The delegation of Chile motions to set the General Speakers’ List speaking time to 60 seconds.”',
    chairResponse:
      '“That motion is in order. It requires a second and a simple majority vote. All those in favor of setting the GSL speaking time to 60 seconds, raise your placards.”',
    interruptible: false,
    secondRequired: true,
    debatable: '2 For / 2 Against (some conferences: No debate)',
    voteRequired: 'Simple Majority (50% + 1)',
  },
  {
    id: 'motion-set-agenda',
    name: 'Motion to Set the Agenda',
    kind: 'Motion',
    precedence: 12,
    precedenceLabel: '#12 (Opens debate on Topic A or B)',
    purpose:
      'Used in two-topic committees right after the first Roll Call to choose which topic the committee will debate first.',
    whenAllowed:
      'Immediately after the opening Roll Call of a two-topic committee, before formal debate begins.',
    formalWording:
      '“The delegation of [Country] motions to set the agenda to Topic [A/B]: [Full Topic Name].”',
    filledExample:
      '“The delegation of Japan motions to set the agenda to Topic A: Securing Critical Infrastructure Against State-Sponsored Cyber Operations.”',
    chairResponse:
      '“That motion is in order. Are there any seconds? Seeing a second, the Chair will hear two speakers for and two speakers against setting the agenda to Topic A, followed by a simple majority procedural vote.”',
    interruptible: false,
    secondRequired: true,
    debatable: '2 For / 2 Against',
    voteRequired: 'Simple Majority (50% + 1)',
  },
  {
    id: 'motion-introduce-dr',
    name: 'Motion to Introduce a Draft Resolution',
    kind: 'Motion',
    precedence: 13,
    precedenceLabel: '#13 (Brings paper to the floor)',
    purpose:
      'Formally brings a Chair-approved Draft Resolution onto the floor so delegates are allowed to refer to it by name and debate its clauses.',
    whenAllowed:
      'After the Chair has approved the Draft Resolution and distributed/projected it to the committee, when the floor is open.',
    formalWording:
      '“The delegation of [Country] motions to introduce Draft Resolution [number].”',
    filledExample:
      '“The delegation of Kenya motions to introduce Draft Resolution 1.1 on Securing Critical Infrastructure Against Cyber Operations.”',
    chairResponse:
      '“That motion is in order. Are there any seconds? All those in favor of introducing Draft Resolution 1.1, please raise your placards... Motion passes. Will the sponsors please come forward to present?”',
    interruptible: false,
    secondRequired: true,
    debatable: 'No',
    voteRequired: 'Simple Majority (50% + 1)',
  },
  {
    id: 'motion-divide-question',
    name: 'Motion to Divide the Question',
    kind: 'Motion',
    precedence: 14,
    precedenceLabel: '#14 (Voting procedure motion)',
    purpose:
      'Splits a Draft Resolution during Voting Procedure so the committee votes separately on one or more controversial operative clauses.',
    whenAllowed:
      'Only during Voting Procedure, right before the vote on a specific Draft Resolution begins.',
    formalWording:
      '“The delegation of [Country] motions to divide the question on Draft Resolution [number] so that Operative Clause [number] is voted on separately.”',
    filledExample:
      '“The delegation of Brazil motions to divide the question on Draft Resolution 1.1 so that Operative Clause 3 on mandatory funding is voted on separately.”',
    chairResponse:
      '“That motion is in order. We will hear two speakers for and two speakers against dividing the question, followed by a procedural simple majority vote.”',
    interruptible: false,
    secondRequired: true,
    debatable: '2 For / 2 Against',
    voteRequired: 'Simple Majority (50% + 1)',
  },
  {
    id: 'motion-roll-call-vote',
    name: 'Motion for a Roll Call Vote',
    kind: 'Motion',
    precedence: 15,
    precedenceLabel: '#15 (Voting procedure motion)',
    purpose:
      'Asks the Chair to call every country individually by name so each nation’s vote is recorded—and lets delegates use "Pass" or "Yes/No with Rights".',
    whenAllowed:
      'Only during Voting Procedure, right before voting on a Draft Resolution begins.',
    formalWording:
      '“The delegation of [Country] motions for a Roll Call Vote on Draft Resolution [number].”',
    filledExample:
      '“The delegation of France motions for a Roll Call Vote on Draft Resolution 1.1.”',
    chairResponse:
      '“That motion is automatically granted. We will now conduct a Roll Call Vote on Draft Resolution 1.1 in alphabetical order. Delegates may vote Yes, No, Abstain (if Present), Pass, or With Rights.”',
    interruptible: false,
    secondRequired: false,
    debatable: 'No',
    voteRequired: 'Automatically Granted (or Chair Discretion)',
  },
  {
    id: 'motion-reorder-drs',
    name: 'Motion to Reorder Draft Resolutions',
    kind: 'Motion',
    precedence: 16,
    precedenceLabel: '#16 (Voting procedure motion)',
    purpose:
      'Changes the order in which Draft Resolutions are voted on (by default, resolutions are voted on in the order they were introduced).',
    whenAllowed:
      'Only during Voting Procedure, after debate closes and before voting on the first Draft Resolution starts.',
    formalWording:
      '“The delegation of [Country] motions to reorder Draft Resolutions to vote in the order of [DR numbers].”',
    filledExample:
      '“The delegation of Japan motions to reorder Draft Resolutions to vote on Draft Resolution 1.2 before Draft Resolution 1.1.”',
    chairResponse:
      '“That motion is in order. Are there any seconds? All those in favor of voting on Draft Resolution 1.2 first, please raise your placards.”',
    interruptible: false,
    secondRequired: true,
    debatable: 'No',
    voteRequired: 'Simple Majority (50% + 1)',
  },
  {
    id: 'motion-appeal-chair',
    name: 'Motion to Appeal the Decision of the Chair',
    kind: 'Motion',
    precedence: 17,
    precedenceLabel: '#17 (Last resort procedural motion)',
    purpose:
      'Formally challenges a procedural ruling made by the Chair when a delegate believes it breaks the Rules of Procedure.',
    whenAllowed:
      'Immediately after a disputed procedural ruling by the Chair (cannot be used to appeal a Right of Reply denial).',
    formalWording:
      '“The delegation of [Country] respectfully motions to appeal the decision of the Chair regarding [ruling].”',
    filledExample:
      '“The delegation of Germany respectfully motions to appeal the decision of the Chair to deny a second on the Motion to Divide the Question.”',
    chairResponse:
      '“The appeal is noted. The delegate of Germany has 30 seconds to explain the appeal, after which the Chair will respond. Overturning the Chair requires a two-thirds majority.”',
    interruptible: false,
    secondRequired: true,
    debatable: '1 For (Delegate) / 1 Against (Chair)',
    voteRequired: 'Two-Thirds Majority (2/3)',
  },
];
