export interface SampleDocument {
  id: string;
  title: string;
  tag: string;
  whenUsed: string;
  checklist: string[];
  content: string;
}

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    id: 'position-paper',
    title: 'Position Paper',
    tag: 'Pre-Conference',
    whenUsed:
      'Submitted before committee begins (usually 1–2 pages per topic). Outlines your country’s stance, past actions, and proposed solutions.',
    checklist: [
      'Header includes Committee, Topic, Country, and School/Delegate name',
      'Written strictly in third person (“The Republic of Estonia believes...”)',
      'Covers: Topic Background, Past International Action, Country Policy, and Proposed Solutions',
      'Includes credible citations (UN resolutions, treaties, official government statements)',
    ],
    content: `Committee: Disarmament and International Security Committee (DISEC)
Topic: Securing Critical Infrastructure Against State-Sponsored Cyber Operations
Country: Republic of Estonia
Delegate: [Your Name]

I. Topic Background
As global reliance on interconnected digital infrastructure accelerates, malicious cyber operations targeting power grids, financial networks, hospitals, and electoral systems pose an unprecedented threat to international peace and security. Unlike conventional weapons, cyber tools suffer from rapid proliferation, low barriers to entry, and complex attribution challenges, creating dangerous ambiguity regarding the applicability of international law in cyberspace.

II. Past International Action
The United Nations has addressed cyber stability primarily through the UN Group of Governmental Experts (GGE) and the Open-Ended Working Group (OEWG). In 2015, the GGE established 11 voluntary, non-binding norms of responsible state behavior—including Norm F, which calls on states not to knowingly damage critical infrastructure. General Assembly Resolution 75/240 subsequently reaffirmed these norms and extended the OEWG mandate to foster universal dialogue on cyber capacity-building.

III. Country Policy
Having experienced the landmark 2007 nationwide cyberattacks, the Republic of Estonia has emerged as a global leader in digital resilience and cyber defense. Estonia hosts the NATO Cooperative Cyber Defence Centre of Excellence (CCDCOE) in Tallinn and champions the Tallinn Manual 2.0, which affirms that existing international law—including the UN Charter and sovereignty principles—applies fully in cyberspace. Estonia operates nearly 99% of public services online using decentralized X-Road architecture and blockchain-backed data integrity, demonstrating that digitalization and robust security are mutually reinforcing.

IV. Proposed Solutions
The Republic of Estonia proposes a three-pillar framework for DISEC:
1. Establish a UN Voluntary Cyber Incident Repository under UNODA to share anonymized threat indicators and technical forensics with developing states.
2. Expand international Cyber Capacity-Building Grants to help Member States establish national Computer Emergency Response Teams (CERTs) and protect essential civilian infrastructure.
3. Reaffirm the 11 GGE norms and create an annual peer-review mechanism where Member States voluntarily report national implementation of critical infrastructure protection standards.

V. References
- UN General Assembly Resolution 75/240 (2020)
- Report of the UN Group of Governmental Experts (A/70/174, 2015)
- Ministry of Foreign Affairs of Estonia, Cyber Diplomacy Strategy`,
  },
  {
    id: 'working-paper',
    title: 'Working Paper',
    tag: 'Early Unmod',
    whenUsed:
      'Used during early Unmoderated Caucuses to organize rough bloc ideas before formatting into a formal Draft Resolution.',
    checklist: [
      'No strict UN formatting required (bullet points and headings are fine)',
      'Does NOT need Preambulatory or Operative clauses yet',
      'List contributing countries at the top so the Chair knows who collaborated',
      'Focus on concrete, fundable, and actionable ideas',
    ],
    content: `WORKING PAPER 1.1
Committee: Disarmament and International Security Committee (DISEC)
Topic: Securing Critical Infrastructure Against State-Sponsored Cyber Operations
Contributing Delegations: Estonia, Japan, Kenya, Brazil, Germany

Core Objectives:
1. Shared Threat Intelligence Network
   - Create an opt-in UN-hosted portal where national CERTs share malware signatures and ransomware alerts in real time.
   - Managed by UNODA with voluntary funding from Member States and private-sector partners.

2. Critical Infrastructure Protection Baseline
   - Define "Critical Civilian Infrastructure" clearly: energy grids, healthcare systems, water supply, and financial clearinghouses.
   - Recommend mandatory air-gapped backups and multi-factor authentication for public utility operators.

3. Capacity Building for Developing Nations
   - Establish regional cyber-defense training hubs in Africa, Latin America, and Southeast Asia.
   - Pair advanced cyber nations with developing states for 12-month technical mentorship fellowships.

4. Confidence-Building Measures (CBMs)
   - Create a 24/7 diplomatic cyber hotline directory to prevent accidental escalation during attribution disputes.`,
  },
  {
    id: 'draft-resolution',
    title: 'Draft Resolution',
    tag: 'Formal Debate',
    whenUsed:
      'The formal policy document voted on by the committee. Must strictly follow UNA-USA punctuation and clause formatting.',
    checklist: [
      'Heading lists Committee, Topic, Sponsors, and Signatories',
      'Entire resolution is ONE single long sentence!',
      'Preambulatory clauses start with italicized participles and end with a COMMA (,)',
      'Operative clauses are numbered, start with underlined/bold action verbs, and end with a SEMICOLON (;)',
      'The final operative clause ends with a PERIOD (.)',
    ],
    content: `Committee: Disarmament and International Security Committee (DISEC)
Topic: Securing Critical Infrastructure Against State-Sponsored Cyber Operations
Sponsors: Republic of Estonia, Japan, Republic of Kenya
Signatories: Brazil, Germany, Canada, Singapore, Norway, Chile, Ghana, Australia

The Disarmament and International Security Committee,

Guided by the purposes and principles of the Charter of the United Nations,

Reaffirming General Assembly resolution 75/240 of 31 December 2020 and the 11 voluntary norms of responsible State behavior endorsed by the Group of Governmental Experts,

Alarmed by the escalating frequency and sophistication of malicious cyber operations targeting civilian healthcare, energy, water, and financial infrastructure,

Recognizing the widening digital capacity gap that leaves developing Member States disproportionately vulnerable to cross-border cyber incidents,

1. Urges all Member States to refrain from conducting or knowingly supporting cyber operations that intentionally damage critical civilian infrastructure;

2. Recommends the establishment of the Global Cyber Resilience and Threat-Sharing Portal (GCRTP) under the United Nations Office for Disarmament Affairs (UNODA) to:
   a. Facilitate voluntary, real-time sharing of anonymized threat indicators among national Computer Emergency Response Teams (CERTs);
   b. Publish annual best-practice toolkits for securing public utility networks;

3. Calls upon developed Member States and international financial institutions to contribute voluntary funding to a Cyber Capacity-Building Trust Fund dedicated to:
   a. Establishing national CERTs in Least Developed Countries (LDCs);
   b. Sponsoring regional cyber-defense simulation exercises twice annually;

4. Encourages Member States to designate a 24/7 national cyber point of contact to serve as a diplomatic confidence-building mechanism during cross-border cyber incidents;

5. Decides to remain actively seized of the matter.`,
  },
  {
    id: 'friendly-amendment',
    title: 'Friendly Amendment',
    tag: 'Amendment',
    whenUsed:
      'Submitted in writing to the Chair when ALL sponsors of a Draft Resolution agree to add, strike, or modify an operative clause.',
    checklist: [
      'Must be signed by ALL sponsors of the Draft Resolution',
      'Specify exact action: Add, Strike, or Modify an Operative Clause',
      'Automatically incorporated once approved by the Chair — NO vote required',
    ],
    content: `FRIENDLY AMENDMENT
Draft Resolution: DR 1.1
Submitted by: Delegation of Germany
Approved by All Sponsors: Republic of Estonia, Japan, Republic of Kenya

Action: MODIFY Operative Clause 2(b)

Current Text:
"b. Publish annual best-practice toolkits for securing public utility networks;"

Amended Text:
"b. Publish annual best-practice toolkits in all six official UN languages for securing public utility networks and municipal hospital systems;"`,
  },
  {
    id: 'unfriendly-amendment',
    title: 'Unfriendly Amendment',
    tag: 'Amendment',
    whenUsed:
      'Submitted in writing when one or more sponsors disagree. Requires signatories and a Simple Majority vote during Voting Procedure.',
    checklist: [
      'Gather the required minimum signatories (usually 10–15% of committee)',
      'Specify exact action: Add, Strike, or Modify an Operative Clause',
      'Cannot modify Preambulatory Clauses',
      'Voted on BEFORE the main Draft Resolution during Voting Procedure',
    ],
    content: `UNFRIENDLY AMENDMENT
Draft Resolution: DR 1.1
Sponsor of Amendment: Delegation of Brazil
Signatories: Argentina, South Africa, Indonesia, Mexico, India, Egypt

Action: ADD Operative Clause 5 (renumbering existing Clause 5 to Clause 6)

Text to Add:
"5. Requests that all funding allocations from the Cyber Capacity-Building Trust Fund be overseen by an equitable, geographically balanced steering board representing all five UN regional groups;"`,
  },
  {
    id: 'right-of-reply-note',
    title: 'Written Right of Reply',
    tag: 'Chair Note',
    whenUsed:
      'Sent immediately to the Dais if another delegate directly insults your nation’s sovereignty or integrity.',
    checklist: [
      'Keep it brief, factual, and strictly diplomatic',
      'Name the offending delegation and quote/summarize the remark',
      'Do not interrupt the speaker — wait until they finish and send the note',
    ],
    content: `TO: The Honorable Chair
FROM: Delegation of [Your Country]
SUBJECT: Request for Right of Reply

Honorable Chair,

The delegation of [Your Country] respectfully requests a Right of Reply to the speech just delivered by the delegation of [Offending Country], in which they falsely accused our sovereign government of funding illicit cyber militias.

We request 30 seconds to formally clarify the record.

Respectfully,
Delegation of [Your Country]`,
  },
  {
    id: 'background-guide',
    title: 'Background Guide (Sample)',
    tag: 'Sample · Pre-Conference',
    whenUsed:
      'Sent by the Chair before the conference begins so delegates understand the topic history, key questions, and starting research.',
    checklist: [
      'Read the Topic Overview and Questions a Resolution Must Answer (QARMAs) first',
      'Highlight past UN resolutions mentioned so you can cite them in your Position Paper',
      'Use the guide as a starting point, then research your own country’s specific policy',
    ],
    content: `SAMPLE BACKGROUND GUIDE
Committee: Disarmament and International Security Committee (DISEC)
Topic: Securing Critical Infrastructure Against State-Sponsored Cyber Operations
Prepared by: The Dais (Chair & Vice-Chair)

1. Introduction & Why This Matters
Modern hospitals, power grids, water treatment plants, and banking systems depend on connected networks. A single coordinated cyberattack can disrupt essential civilian life across borders without a single conventional weapon being fired.

2. Key Past UN Actions
- 2015 UN Group of Governmental Experts (GGE) Report (A/70/174): Established 11 voluntary norms of responsible state behavior, including Norm F (states should not knowingly damage critical civilian infrastructure).
- General Assembly Resolution 75/240 (2020): Renewed the Open-Ended Working Group (OEWG) to build global cyber capacity.

3. Questions a Resolution Must Answer (QARMAs)
- How should Member States define "critical civilian infrastructure"?
- How can developed nations help developing states build national cyber defense teams (CERTs) without violating sovereignty?
- What voluntary confidence-building measures can prevent accidental escalation during a cyber incident?

4. Starting Research Tips for Delegates
Look up your country’s national cybersecurity strategy, whether it has a national CERT, and how it voted on GA Resolution 75/240.`,
  },
  {
    id: 'gsl-speech',
    title: 'Opening GSL Speech — 90s (Sample)',
    tag: 'Sample · Formal Debate',
    whenUsed:
      'Delivered on the General Speakers’ List to introduce your country’s stance, propose one concrete solution, and attract allies to your bloc.',
    checklist: [
      'Start with "Honorable Chair, fellow delegates..."',
      'Speak in the third person ("The Republic of Estonia believes...")',
      'Aim for 150–190 words (~75–85 seconds at a calm pace)',
      'Always end by yielding your remaining time (to the Chair, a Delegate, or Questions)',
    ],
    content: `SAMPLE 90-SECOND OPENING GSL SPEECH
Delegation: Republic of Estonia
Committee: DISEC
Topic: Securing Critical Infrastructure Against Cyber Operations

“Honorable Chair, fellow delegates,

In 2007, hospitals, banks, and public ministries across Estonia faced a nationwide wave of cyberattacks. That moment taught our nation a lesson every country here must remember: digital security is national security.

Today, nearly 99 percent of Estonia’s public services operate online—not because we face fewer threats, but because we invested in resilient, decentralized defense. Yet dozens of developing Member States still lack even a basic national emergency response team to protect their power grids and hospitals.

The Republic of Estonia therefore proposes a two-part plan for this committee: first, a voluntary UN Threat-Sharing Portal under UNODA so national cyber teams can share early warnings in real time; and second, a Cyber Capacity-Building Trust Fund to train technical defenders in Least Developed Countries.

We invite all delegations who believe civilian infrastructure must remain off-limits to join us during the first unmoderated caucus.

Honorable Chair, the delegation of Estonia yields its remaining time to the Chair.”`,
  },
  {
    id: 'committee-note',
    title: 'Committee Note — Delegate & Dais (Sample)',
    tag: 'Sample · Note Passing',
    whenUsed:
      'Passed silently through Pages during formal speeches to coordinate with allies, ask to be added to the GSL, or notify the Chair if you arrived after Roll Call.',
    checklist: [
      'Always write TO and FROM clearly at the top',
      'Keep notes brief and strictly about committee work (Chairs may read notes)',
      'Never pass notes once Voting Procedure begins',
    ],
    content: `SAMPLE NOTE 1 — TO ANOTHER DELEGATE
TO: Delegation of Japan
FROM: Delegation of Estonia

Loved your speech on regional CERT training hubs! Kenya and Estonia are starting a Working Paper with a very similar funding clause. Want to meet near the back left corner during the next Unmoderated Caucus to merge ideas?

— Estonia

----------------------------------------

SAMPLE NOTE 2 — TO THE DAIS (CHAIR)
TO: The Honorable Dais
FROM: Delegation of Brazil

Honorable Chair,
1. The delegation of Brazil kindly requests to be added to the General Speakers’ List.
2. (If arriving late) The delegation of Brazil has arrived and wishes to be marked "Present".

Thank you,
Delegation of Brazil`,
  },
];
