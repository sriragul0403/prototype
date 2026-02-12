export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface QuizLevel {
  id: string
  level: "easy" | "medium" | "hard"
  levelNumber: 1 | 2 | 3
  title: string
  description: string
  totalQuestions: number
  passingScore: number
  sampleQuestions: string[]
  color: string
  icon: string
  timeLimit: number // in seconds
  certificateName: string
}

export interface QuizAttempt {
  id: string
  levelId: string
  studentName: string
  score: number
  totalQuestions: number
  passingScore: number
  timestamp: string
  certificateId: string
  passed: boolean
  integrityViolations: number
}

export const quizLevels: Record<string, QuizLevel> = {
  easy: {
    id: "easy",
    level: "easy",
    levelNumber: 1,
    title: "Level 1: Easy",
    description: "Foundational civics concepts for beginners",
    totalQuestions: 5,
    passingScore: 3,
    sampleQuestions: [
      "Who is the head of the State Government?",
      "What is the Constitution of India?",
      "Who is an MLA?"
    ],
    color: "bg-green-500",
    icon: "🌱",
    timeLimit: 300, // 5 minutes
    certificateName: "Civics Learner - Level 1"
  },
  medium: {
    id: "medium",
    level: "medium",
    levelNumber: 2,
    title: "Level 2: Medium",
    description: "Intermediate civics understanding",
    totalQuestions: 8,
    passingScore: 5,
    sampleQuestions: [
      "Which branch of government makes laws—Legislative or Administrative?",
      "Who should be contacted for a village water problem?",
      "What is the role of a District Collector?"
    ],
    color: "bg-blue-500",
    icon: "📚",
    timeLimit: 480, // 8 minutes
    certificateName: "Civics Explorer - Level 2"
  },
  hard: {
    id: "hard",
    level: "hard",
    levelNumber: 3,
    title: "Level 3: Hard",
    description: "Advanced scenario-based civics knowledge",
    totalQuestions: 10,
    passingScore: 7,
    sampleQuestions: [
      "If a road issue affects multiple villages, which official should handle it first?",
      "Trace the administrative path from VAO to District Collector for a land issue",
      "Differentiate between the role of an MLA and a Tahsildar in solving public problems"
    ],
    color: "bg-purple-500",
    icon: "🚀",
    timeLimit: 600, // 10 minutes
    certificateName: "Civics Master - Level 3"
  }
}

export const easyQuestions: QuizQuestion[] = [
  {
    id: "e1",
    question: "Who is the head of the State Government of Tamil Nadu?",
    options: ["Chief Minister", "Governor", "Prime Minister", "President"],
    correctAnswer: 0,
    explanation: "The Chief Minister is the head of the State Government and leads the executive branch at the state level."
  },
  {
    id: "e2",
    question: "What is the Constitution of India?",
    options: ["A history book", "The supreme law of the land", "A newspaper", "A storybook"],
    correctAnswer: 1,
    explanation: "The Constitution of India is the supreme law that defines the structure and powers of the government."
  },
  {
    id: "e3",
    question: "Who is an MLA?",
    options: ["A national leader", "A state assembly representative", "A village officer", "A police officer"],
    correctAnswer: 1,
    explanation: "An MLA (Member of Legislative Assembly) represents a constituency in the state assembly."
  },
  {
    id: "e4",
    question: "How many branches does the government have?",
    options: ["Two", "Three", "Four", "Five"],
    correctAnswer: 1,
    explanation: "The government has three branches: Legislative (makes laws), Executive (implements laws), and Judicial (interprets laws)."
  },
  {
    id: "e5",
    question: "Who is the Governor of a state?",
    options: ["Elected by people", "Appointed by the President", "Elected by MLAs", "Appointed by Chief Minister"],
    correctAnswer: 1,
    explanation: "The Governor is appointed by the President of India and represents the central government at the state level."
  }
]

export const mediumQuestions: QuizQuestion[] = [
  {
    id: "m1",
    question: "Which branch of government makes laws?",
    options: ["Executive", "Judicial", "Legislative", "Administrative"],
    correctAnswer: 2,
    explanation: "The Legislative branch (Parliament/State Assembly) is responsible for making laws."
  },
  {
    id: "m2",
    question: "Who should you contact for a water problem in your village?",
    options: ["MLA", "Village Administrative Officer (VAO)", "District Collector", "Chief Minister"],
    correctAnswer: 1,
    explanation: "The Village Administrative Officer (VAO) handles village-level issues including water supply problems."
  },
  {
    id: "m3",
    question: "What is the role of a District Collector?",
    options: ["Collects taxes only", "Oversees all administrative functions in a district", "Makes state laws", "Conducts elections"],
    correctAnswer: 1,
    explanation: "A District Collector is the chief administrative officer who oversees governance and development in the district."
  },
  {
    id: "m4",
    question: "What does the Executive branch do?",
    options: ["Makes laws", "Interprets laws", "Implements and enforces laws", "Writes the Constitution"],
    correctAnswer: 2,
    explanation: "The Executive branch, led by the Chief Minister, implements and enforces the laws made by the Legislative branch."
  },
  {
    id: "m5",
    question: "Who represents you in the State Assembly?",
    options: ["Prime Minister", "MLA (Member of Legislative Assembly)", "District Magistrate", "Chief Secretary"],
    correctAnswer: 1,
    explanation: "Your MLA represents your constituency in the State Assembly and voices your concerns."
  },
  {
    id: "m6",
    question: "What is the purpose of local government?",
    options: ["Military defense", "Managing local area needs", "International relations", "National security"],
    correctAnswer: 1,
    explanation: "Local government (Panchayat, Municipality) focuses on solving community issues at the grassroots level."
  },
  {
    id: "m7",
    question: "Which official heads a Taluk (Tehsil)?",
    options: ["Tahsildar", "Collector", "Chief Minister", "Governor"],
    correctAnswer: 0,
    explanation: "A Tahsildar is the administrative head of a Taluk and handles land and revenue-related matters."
  },
  {
    id: "m8",
    question: "What is the Council of Ministers?",
    options: ["A group of judges", "Senior government officials who help the Chief Minister", "A religious body", "An international organization"],
    correctAnswer: 1,
    explanation: "The Council of Ministers consists of ministers who head different departments and assist the Chief Minister."
  }
]

export const hardQuestions: QuizQuestion[] = [
  {
    id: "h1",
    question: "If a road issue affects multiple villages, which official should handle it first?",
    options: ["Village VAO", "Block Development Officer (BDO)", "District Collector", "State Chief Secretary"],
    correctAnswer: 1,
    explanation: "A Block Development Officer (BDO) at the taluk/block level handles issues affecting multiple villages in their jurisdiction."
  },
  {
    id: "h2",
    question: "Trace the administrative path for a land issue: Who would a farmer approach first?",
    options: ["District Collector directly", "Village Administrative Officer (VAO)", "Chief Minister", "Governor"],
    correctAnswer: 1,
    explanation: "The administrative hierarchy starts at the village level with the VAO, then escalates to Taluk/BDO, then District Collector if needed."
  },
  {
    id: "h3",
    question: "What is the key difference between an MLA and a Tahsildar's roles?",
    options: [
      "Both do the same work",
      "MLA is legislative/representative; Tahsildar is administrative/revenue officer",
      "Tahsildar is more important",
      "MLA only works in cities"
    ],
    correctAnswer: 1,
    explanation: "An MLA represents constituents and makes laws, while a Tahsildar handles administrative and revenue matters for a Taluk."
  },
  {
    id: "h4",
    question: "If a department is not responding to a civic issue, who has the authority to intervene?",
    options: ["Local MLA", "District Collector", "Chief Minister", "All of the above can intervene at different levels"],
    correctAnswer: 3,
    explanation: "Multiple officials can intervene depending on the severity and escalation path: MLA for constituent issues, Collector for district matters, CM for state-level concerns."
  },
  {
    id: "h5",
    question: "How does the three-tier government system work together for a public project?",
    options: [
      "Each tier works independently",
      "Union (national), State, and Local governments coordinate and share responsibilities",
      "Only Union government decides",
      "Only State government has authority"
    ],
    correctAnswer: 1,
    explanation: "The three-tier system (Union, State, Local) works through cooperative federalism with divided powers and shared responsibilities."
  },
  {
    id: "h6",
    question: "What is the significance of the Right to Information (RTI) Act in civic engagement?",
    options: [
      "It limits government transparency",
      "It allows citizens to access government information and hold officials accountable",
      "It only applies to national government",
      "It restricts citizen participation"
    ],
    correctAnswer: 1,
    explanation: "RTI empowers citizens to demand information from government officials, promoting transparency and accountability."
  },
  {
    id: "h7",
    question: "How should a citizen approach a civic issue involving multiple departments?",
    options: [
      "Go directly to Chief Minister",
      "Approach the concerned department first, then escalate through MLA or Collector if unresolved",
      "Wait for government to solve it",
      "Ignore the problem"
    ],
    correctAnswer: 1,
    explanation: "Effective civic engagement follows a hierarchical approach: department → representative (MLA) → Collector → higher authorities if needed."
  },
  {
    id: "h8",
    question: "What is the role of the Judicial branch in governance?",
    options: [
      "Makes laws",
      "Enforces laws",
      "Interprets laws and ensures constitutional compliance",
      "Collects taxes"
    ],
    correctAnswer: 2,
    explanation: "The Judicial branch interprets laws, settles disputes, and ensures that government actions comply with the Constitution."
  },
  {
    id: "h9",
    question: "How do citizen committees and public participation strengthen local governance?",
    options: [
      "They weaken government authority",
      "They provide direct feedback, identify issues, and ensure accountability at the grassroots level",
      "They are ineffective",
      "They replace elected officials"
    ],
    correctAnswer: 1,
    explanation: "Active citizen participation through committees and civic groups strengthens democracy and ensures responsive, accountable local governance."
  },
  {
    id: "h10",
    question: "What is the main objective of civic education in understanding government?",
    options: [
      "To memorize government structure only",
      "To understand how government works and how citizens can participate effectively to improve society",
      "To criticize government only",
      "To become a government employee"
    ],
    correctAnswer: 1,
    explanation: "Civic education aims to empower citizens to understand governance, participate responsibly, and contribute to societal development."
  }
]

export function getQuestionsByLevel(level: "easy" | "medium" | "hard"): QuizQuestion[] {
  switch (level) {
    case "easy":
      return easyQuestions
    case "medium":
      return mediumQuestions
    case "hard":
      return hardQuestions
    default:
      return easyQuestions
  }
}

export function generateCertificateId(): string {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `CERT-${timestamp}-${random}`
}

export function formatCertificateDate(date: Date): string {
  return new Date(date).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  })
}
