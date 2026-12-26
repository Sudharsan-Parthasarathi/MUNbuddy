export interface WhatIsMunNode {
  id: 'student' | 'delegate' | 'country' | 'committee';
  step: string;
  label: string;
  oneLine: string;
  howItWorks: string;
  example: string;
}

export const WHAT_IS_MUN_FLOW: WhatIsMunNode[] = [
  {
    id: 'student',
    step: '01',
    label: 'Student',
    oneLine: 'You sign up—no prior diplomacy experience needed.',
    howItWorks:
      'Before the conference, the organizers assign you a country and send you a short Background Guide explaining the topic.',
    example:
      'A 10th-grade student registers for their school’s first weekend MUN conference.',
  },
  {
    id: 'delegate',
    step: '02',
    label: 'Delegate',
    oneLine: 'You step into the role of a diplomat in formal attire.',
    howItWorks:
      'You prepare a 1-page Position Paper and speak in the third person ("The delegation believes...") rather than sharing personal opinions.',
    example:
      'Instead of saying "I think we need clean water," you say "The delegation of Kenya urges investment in clean water."',
  },
  {
    id: 'country',
    step: '03',
    label: 'Country',
    oneLine: 'You represent your assigned nation’s real policies and allies.',
    howItWorks:
      'You research what your country has actually done at the UN, what treaties it supports, and what help it needs.',
    example:
      'Assigned to Estonia, you advocate for strong digital security because Estonia runs 99% of its public services online.',
  },
  {
    id: 'committee',
    step: '04',
    label: 'Committee',
    oneLine: 'You debate with 15–60 other countries to pass a written solution.',
    howItWorks:
      'Delegates give short speeches, form groups (blocs) during caucuses, write a Draft Resolution together, and vote on it.',
    example:
      'In DISEC, 30 countries debate cybersecurity and vote to pass a shared cyber-defense training fund.',
  },
];

export interface TimelineMilestone {
  year: string;
  place: string;
  oneLine: string;
  detail: string;
}

export const MUN_TIMELINE: TimelineMilestone[] = [
  {
    year: '1921',
    place: 'University of Oxford',
    oneLine: 'First recorded student international assembly.',
    detail:
      'Before the UN existed, Oxford students simulated the League of Nations so young people could practice solving world conflicts peacefully.',
  },
  {
    year: '1923',
    place: 'Harvard University',
    oneLine: 'First American student assembly.',
    detail:
      'Inspired by Oxford’s president Mir Mahmood, Harvard students simulated 15 nations debating real global treaties.',
  },
  {
    year: '1927',
    place: 'Syracuse University',
    oneLine: 'Multiple colleges join together.',
    detail:
      'Professor Hessel Duncan Hall organized the first major intercollegiate Model Assembly of the League of Nations.',
  },
  {
    year: '1945',
    place: 'United Nations Founded',
    oneLine: 'The real UN replaces the League of Nations.',
    detail:
      'After World War II, the UN Charter took effect on October 24, 1945, and student conferences began shifting to the new UN structure.',
  },
  {
    year: '1947',
    place: 'Swarthmore College',
    oneLine: 'First conference named "Model United Nations".',
    detail:
      'Over 150 students from 41 colleges gathered on April 5, 1947 to simulate a UN General Assembly.',
  },
  {
    year: '1953',
    place: 'Harvard MUN (HMUN)',
    oneLine: 'High school MUN takes off.',
    detail:
      'Harvard launched its dedicated high school MUN conference, helping turn MUN into a major global student activity.',
  },
  {
    year: '1999',
    place: 'UNA-USA Global Classrooms',
    oneLine: 'MUN reaches schools worldwide.',
    detail:
      'UNA-USA launched Global Classrooms, bringing standardized UNA-USA rules and free training to thousands of students across continents.',
  },
];

export interface BenefitItem {
  id: 'speaking' | 'research' | 'negotiation';
  title: string;
  oneLine: string;
  howItWorks: string;
  example: string;
}

export const MUN_BENEFITS: BenefitItem[] = [
  {
    id: 'speaking',
    title: 'Public Speaking',
    oneLine: 'Speak clearly for 60–90 seconds in front of a room.',
    howItWorks:
      'Short, timed speeches remove the fear of long presentations. You learn to make one strong point and sit down with confidence.',
    example:
      'You deliver a 1-minute speech proposing a regional training fund and feel noticeably calmer during your next class presentation.',
  },
  {
    id: 'research',
    title: 'Research & Writing',
    oneLine: 'Turn complex world issues into clear, practical plans.',
    howItWorks:
      'Writing a 1-page Position Paper and numbered resolution clauses trains you to separate facts from opinions and propose real solutions.',
    example:
      'You summarize two UN resolutions and turn your findings into a 3-point plan that other delegations immediately support.',
  },
  {
    id: 'negotiation',
    title: 'Negotiation & Leadership',
    oneLine: 'Listen to different views and build compromises that pass.',
    howItWorks:
      'No single country can pass a resolution alone. You practice persuading allies, merging ideas, and leading a group respectfully.',
    example:
      'Two competing blocs disagree on funding—you suggest a voluntary trust fund so both sides merge and pass the resolution.',
  },
];

export interface RoomRole {
  id: 'chair' | 'vice-chair' | 'podium' | 'delegates' | 'pages';
  title: string;
  seatLabel: string;
  oneLine: string;
  howItWorks: string;
  example: string;
}

export const ROOM_ROLES: RoomRole[] = [
  {
    id: 'chair',
    title: 'The Chair (Dais)',
    seatLabel: 'CHAIR',
    oneLine: 'Runs the room, calls on speakers, and enforces the rules.',
    howItWorks:
      'Sits at the front desk (the Dais) with a gavel. The Chair never votes or takes sides—their job is to keep debate fair and on schedule.',
    example:
      'Chair: “The floor is now open. Are there any points or motions on the floor?”',
  },
  {
    id: 'vice-chair',
    title: 'Vice-Chair & Rapporteur',
    seatLabel: 'VICE-CHAIR',
    oneLine: 'Tracks speaking time, the speakers’ list, and submitted papers.',
    howItWorks:
      'Sits beside the Chair at the Dais. They run the countdown timer, check signatory counts on Draft Resolutions, and help count votes.',
    example:
      'Vice-Chair holds up a warning card when a speaker has 15 seconds left.',
  },
  {
    id: 'podium',
    title: "Speaker's Podium",
    seatLabel: 'PODIUM',
    oneLine: 'Where delegates stand to deliver formal speeches.',
    howItWorks:
      'When your country is called on the General Speakers’ List, you walk to the front podium (or stand at your seat in smaller rooms) and address the committee.',
    example:
      '“Honorable Chair, fellow delegates, the Republic of Japan rises to support...”',
  },
  {
    id: 'delegates',
    title: 'Delegates (Country Seats)',
    seatLabel: 'DELEGATES',
    oneLine: 'Students representing countries, each with a raised placard.',
    howItWorks:
      'Seated in alphabetical rows with country placards. Delegates raise placards to speak, propose motions, negotiate in caucuses, and vote on resolutions.',
    example:
      'Estonia, Kenya, and Brazil raise their placards to sponsor Draft Resolution 1.1.',
  },
  {
    id: 'pages',
    title: 'Pages / Admin Staff',
    seatLabel: 'PAGES',
    oneLine: 'Deliver written notes silently while formal debate continues.',
    howItWorks:
      'Because talking out loud during formal speeches is forbidden, delegates pass short written notes via Pages to allies or to the Dais.',
    example:
      'You hand a folded note to a Page: “To Japan — want to merge Clause 2 in the next Unmod? — Estonia.”',
  },
];

export interface ReliableSource {
  name: string;
  note: string;
}

export const RELIABLE_SOURCES: ReliableSource[] = [
  {
    name: 'United Nations (un.org)',
    note: 'Model UN educational guide and UN Charter background',
  },
  {
    name: 'UNA-USA (United Nations Association of the USA)',
    note: 'Global Classrooms and UNA-USA Rules of Procedure framework',
  },
  {
    name: 'National Model United Nations (nmun.org)',
    note: 'Historical archive of 1927 Model League to post-1945 UN assemblies',
  },
  {
    name: 'Harvard Model United Nations (harvardmun.org)',
    note: 'Archive of the 1923 Harvard assembly and 1953 HMUN launch',
  },
  {
    name: 'Best Delegate UNA-USA Rules Guide',
    note: 'Standard student reference for UNA-USA motions, points, and yields',
  },
];
