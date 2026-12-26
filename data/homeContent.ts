export interface HomeSection {
  id: string;
  question: string;
  shortAnswer: string;
  readMore: string[];
}

export const HOME_SECTIONS: HomeSection[] = [
  {
    id: 'what-is-mun',
    question: 'What is MUN?',
    shortAnswer:
      'Model United Nations (MUN) is an academic simulation where students step into the shoes of real diplomats and represent countries in United Nations committees.',
    readMore: [
      'Before a conference, each student (called a delegate) is assigned a country and a committee, such as the General Assembly or the Security Council.',
      'During the conference, delegates research real world problems, give speeches, debate from their assigned country’s point of view—not their personal opinion—and work together to write and vote on solutions called resolutions.',
      'A student chairperson (the Chair) leads the room and enforces formal Rules of Procedure so debate stays fair and organized.',
    ],
  },
  {
    id: 'how-did-it-start',
    question: 'How did it start?',
    shortAnswer:
      'MUN began over a century ago as student simulations of the League of Nations in the 1920s, and became "Model United Nations" after the UN was founded in 1945.',
    readMore: [
      '1921 (Oxford): The earliest recorded student simulation of an international assembly took place at the University of Oxford as a Model League of Nations.',
      '1923 (Harvard) & 1927 (Syracuse): Inspired by Oxford, Harvard students held the first American International Assembly in January 1923, followed by larger intercollegiate Model League assemblies at Syracuse University in 1927.',
      '1945–1947 (Shift to the UN): After the United Nations was founded on October 24, 1945, student assemblies switched to simulating the UN. The first conference officially called "Model United Nations" was held at Swarthmore College on April 5, 1947.',
      '1953 to Today: Harvard Model United Nations (HMUN) launched for high school students in 1953. In 1999, UNA-USA launched Global Classrooms, helping spread MUN to schools around the world.',
    ],
  },
  {
    id: 'why-do-we-do-it',
    question: 'Why do we do it?',
    shortAnswer:
      'MUN teaches students how global decisions are actually made—through listening, compromise, and diplomacy instead of shouting.',
    readMore: [
      'Real international problems like climate change, cybersecurity, or public health cannot be solved by one nation alone. MUN lets you experience why countries disagree and how they still find common ground.',
      'Representing a country different from your own builds empathy and helps you understand history, economics, and international law from multiple perspectives.',
    ],
  },
  {
    id: 'how-is-it-useful',
    question: 'How is it useful to me?',
    shortAnswer:
      'Even one MUN conference noticeably improves your public speaking, research, persuasive writing, teamwork, and confidence under pressure.',
    readMore: [
      'Public speaking: Giving short, structured speeches in front of a room makes presentations in school, college, and interviews much easier.',
      'Research & writing: Preparing a position paper and drafting resolution clauses trains you to turn complex facts into clear, practical plans.',
      'Leadership & teamwork: Building a bloc and negotiating amendments teaches you how to listen, persuade others respectfully, and lead a group.',
    ],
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
