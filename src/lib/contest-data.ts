export const CONTEST_INFO = {
  brandName: "CodeCarnival",
  edition: "CodeCarnival 1.0",
  year: "2027",
  tagline: "National Inter Polytechnic Programming Contest",
  subTagline: "Polytechnic & School Divisions • Powered by DPI-CPC",
  date: "9 January 2027",
  dateIso: "2027-01-09T09:30:00+06:00",
  timeRange: "8:00 AM – 3:00 PM",
  contestWindow: "9:30 AM – 12:30 PM",
  prizeGivingTime: "2:00 PM",
  registrationWindow: "1–20 December, 2026",
  registrationDeadlineIso: "2026-12-20T23:59:59+06:00",
  venueTitle: "71 Auditorium, Daffodil Plaza",
  venueAddress: "4/2 Sobhanbag Rd, Dhaka 1207",
  duration: "3 Hours",
  mode: "Onsite Team Contest",
  teamSize: "1–3 Members",
  languages: ["C", "C++", "Java", "Python"],
  categories: ["Polytechnic", "School"],
  platform: "Toph / VJudge Onsite Judge",
  prizePool: "To Be Announced",
  prizePoolNumeric: "To Be Announced",
  paymentAccounts: {
    bKash: "01609277637 (Personal / Send Money)",
    Nagad: "01628743494 (Personal / Send Money)",
    Rocket: "01643741674 (Personal / Send Money)",
    Bank: "Dutch-Bangla Bank • A/C: 105-110-0048291 (DPI-CPC)",
  },
};

export const FEE_TIERS = [
  {
    members: 1,
    label: "Solo Competitor",
    title: "1 Member",
    fee: 800,
    feeFormatted: "BDT 800",
    recommended: false,
    description: "Ideal for individual problem-solvers competing solo.",
    perks: [
      "Official Contest Entry",
      "Contest T-Shirt & Kit",
      "Lunch & Refreshments",
      "Participation Certificate",
    ],
  },
  {
    members: 2,
    label: "Duo Squad",
    title: "2 Members",
    fee: 1200,
    feeFormatted: "BDT 1,200",
    recommended: false,
    description: "Balanced pair programming setup for agile teamwork.",
    perks: [
      "2 Official Contest Seats",
      "2 Contest T-Shirts & Kits",
      "Lunch & Refreshments for 2",
      "Participation Certificates",
    ],
  },
  {
    members: 3,
    label: "Full ICPC Squad",
    title: "3 Members",
    fee: 1500,
    feeFormatted: "BDT 1,500",
    recommended: true,
    description: "Best value! Standard ICPC-format 3-member team.",
    perks: [
      "3 Official Contest Seats",
      "3 Contest T-Shirts & Kits",
      "Lunch & Refreshments for 3",
      "Best Value per Member (BDT 500)",
    ],
  },
];

export const PRIZE_STRUCTURE = [
  {
    rank: "1st Place",
    medal: "🥇",
    title: "Champion",
    amount: "BDT 35,000",
    extras: "Champion Trophy, Gold Medals & Winner Certificates",
    gradient: "from-amber-400 via-yellow-500 to-amber-600",
    border: "border-amber-400/50",
  },
  {
    rank: "2nd Place",
    medal: "🥈",
    title: "1st Runner-Up",
    amount: "BDT 20,000",
    extras: "Runner-Up Crest, Silver Medals & Winner Certificates",
    gradient: "from-slate-300 via-slate-400 to-slate-500",
    border: "border-slate-400/50",
  },
  {
    rank: "3rd Place",
    medal: "🥉",
    title: "2nd Runner-Up",
    amount: "BDT 12,000",
    extras: "2nd Runner-Up Crest, Bronze Medals & Winner Certificates",
    gradient: "from-orange-400 via-amber-600 to-orange-700",
    border: "border-orange-400/50",
  },
];

export const SPECIAL_AWARDS = [
  {
    title: "Best Polytechnic Team",
    prize: "BDT 5,000 + Crest",
    description: "Top performing team from Polytechnic & Diploma institutes.",
    icon: "🏛️",
  },
  {
    title: "Best School Team",
    prize: "BDT 4,000 + Crest",
    description: "Highest-ranked team competing in the School division.",
    icon: "🎒",
  },
  {
    title: "Best Female Team",
    prize: "BDT 2,500 + Crest",
    description: "Recognizing excellence among all-female programming squads.",
    icon: "👩‍💻",
  },
  {
    title: "Rising Rookie Team",
    prize: "BDT 1,500 + Crest",
    description: "Awarded to top first-time national contest participants.",
    icon: "🚀",
  },
];

export const CONTEST_SCHEDULE = [
  {
    time: "7:30 – 8:00 AM",
    title: "Morning Preparation",
    description: "System readiness, lab setup, and volunteer briefing at 71 Auditorium.",
    tag: "Setup",
  },
  {
    time: "8:00 – 9:00 AM",
    title: "Registration & Seating Arrangements",
    description: "Team check-in, kit & badge distribution, and workstation allocation.",
    tag: "Check-in",
  },
  {
    time: "9:00 – 9:30 AM",
    title: "Opening Ceremony",
    description: "Welcome address by Convener, rules briefing, and judge introduction.",
    tag: "Ceremony",
  },
  {
    time: "9:30 AM – 12:30 PM",
    title: "Contest Starts & Management",
    description: "3-hour onsite programming contest with live leaderboard & Help Desk active.",
    tag: "Contest Live",
    highlight: true,
  },
  {
    time: "12:30 – 1:30 PM",
    title: "Lunch & Prayer Time",
    description: "Lunch boxes served for all contestants, coaches, and volunteers.",
    tag: "Break",
  },
  {
    time: "2:00 – 3:00 PM",
    title: "Prize Distribution & Closing",
    description: "Final standings reveal, prize money & crest distribution, and photo session.",
    tag: "Awards",
  },
];

export const FACULTY_COMMITTEE = [
  {
    name: "K.M. Parvez Boby",
    role: "Convener",
    designation: "Deputy Director, BTEB Institutions, Daffodil Group",
    phone: "+88 01713493243",
    email: "boby.bd@daffodil.group",
    linkedin: "https://www.linkedin.com",
    initials: "KP",
  },
  {
    name: "Soma Rani Das",
    role: "Co-Convener",
    designation: "Sr. Instructor, Computer Science & Technology",
    phone: "+88 01833102819",
    email: "head.computer@dpi.ac",
    linkedin: "https://www.linkedin.com",
    initials: "SR",
  },
  {
    name: "Johir Ahemmod Chowduri",
    role: "Advisory Member",
    designation: "Sr. Instructor, Computer Science & Technology",
    phone: "+88 01874290934",
    email: "c1.computer@dpi.ac",
    linkedin: "https://www.linkedin.com",
    initials: "JA",
  },
  {
    name: "Md. Badsha Fahadh",
    role: "Technical Coordinator",
    designation: "Instructor, Computer Science & Technology",
    phone: "+88 01867324519",
    email: "computer1@dpi.ac",
    linkedin: "https://www.linkedin.com",
    initials: "BF",
  },
];

export const STUDENT_COMMITTEE = [
  {
    name: "Nahid Hasan",
    role: "President, DPI-CPC",
    designation: "Organizing Lead • Daffodil Polytechnic Computer & Programming Club",
    phone: "+88 01609277637",
    email: "nahid2318-403-19@bsdi-bd.org",
    linkedin: "https://www.linkedin.com",
    initials: "NH",
  },
  {
    name: "Ahadul Islam Ahad",
    role: "Vice President, DPI-CPC",
    designation: "Operations & Registration Lead",
    phone: "+88 01628743494",
    email: "ahad2318-403-35@bsdi-bd.org",
    linkedin: "https://www.linkedin.com",
    initials: "AI",
  },
  {
    name: "Afnan Rafid Tamim",
    role: "Programming Mentor, DPI-CPC",
    designation: "Problem Setting & Judge Systems Coordinator",
    phone: "+88 01843761875",
    email: "afnan2318-403-147@bsdi-bd.org",
    linkedin: "https://www.linkedin.com",
    initials: "AR",
  },
];

export const RULES_LIST = [
  {
    title: "1. Team Composition & Eligibility",
    content:
      "Each team may consist of 1 to 3 currently enrolled students from the same Polytechnic institute or School (Classes 6–10 / SSC). Cross-institutional teams are not allowed. A faculty/teacher coach may optionally be listed. Valid Student ID cards must be presented during onsite check-in.",
  },
  {
    title: "2. Internet & Electronic Device Policy",
    content:
      "Public internet access is strictly prohibited during the 3-hour contest window. Teams will only have access to the local/intranet judge server and official language documentation. Mobile phones, smartwatches, USB drives, and personal wireless devices must be powered off and stored in bags.",
  },
  {
    title: "3. Allowed Programming Languages",
    content:
      "Only C (GCC), C++ (G++ 17/20), Java (OpenJDK 17+), and Python (Python 3) are permitted. All problem statements will be provided in English.",
  },
  {
    title: "4. Scoring & ICPC Penalty System",
    content:
      "Teams are ranked primarily by the highest number of problems solved. Ties are broken by the lowest total penalty time. Each solved problem adds the time elapsed (in minutes) from contest start plus a 20-minute penalty for every rejected submission (WA, TLE, MLE, RTE) prior to Accepted. Compilation errors do not incur a penalty.",
  },
  {
    title: "5. Late Arrival & Seating",
    content:
      "Registration & seating runs from 8:00 AM to 9:00 AM. Teams arriving after 9:30 AM (contest start) may only be admitted at the discretion of the Chief Judge and will not receive extra time.",
  },
  {
    title: "6. Submission Rules & Clarification",
    content:
      "All solutions must be submitted through the official judge interface using the Contest ID assigned to your team. Only one workstation is provided per team. Clarifications regarding problem statements must be submitted via the judge Clarification tab.",
  },
  {
    title: "7. Plagiarism & External Assistance",
    content:
      "Sharing code, discussing problems with other teams, communicating with coaches during the contest, or attempting to access unauthorized network resources or AI tools will result in immediate disqualification.",
  },
  {
    title: "8. Disqualification & Code of Conduct",
    content:
      "All participants must uphold academic integrity and respectful conduct toward fellow competitors, volunteers, and judges. Tampering with lab hardware or judge infrastructure leads to instant disqualification and reporting to the team's institution.",
  },
];

export const SOCIAL_LINKS = [
  {
    name: "Daffodil Polytechnic Institute",
    handle: "fb.com/daffodilpolytechnic",
    url: "https://www.facebook.com/daffodilpolytechnic",
  },
  {
    name: "DPI CPC — Daffodil Polytechnic Computer & Programming Club",
    handle: "fb.com/dpicpc",
    url: "https://www.facebook.com/dpicpc",
  },
];
