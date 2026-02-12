// Chatbot Knowledge Base for Civics Learning

export const civicsKnowledge = {
  government: {
    question: "What is government?",
    answer: "Government is a system of people and laws that organizes a country or state. It makes rules (laws), ensures safety, and provides services like schools and hospitals. In India, our government works at three levels: Union (national), State, and Local."
  },
  constitution: {
    question: "What is the Constitution of India?",
    answer: "The Constitution is the supreme law of India that outlines how our government works. It defines the rights and duties of citizens, and the powers of different government branches. It was adopted on January 26, 1950. Think of it as the rulebook for running our country."
  },
  mla: {
    question: "Who is an MLA?",
    answer: "MLA stands for Member of Legislative Assembly. An MLA is elected by people in a constituency (area) to represent them in the State Assembly. MLAs make state laws, discuss state issues, and help solve problems in their constituency. They are like the voice of their area in the government."
  },
  collector: {
    question: "What is a District Collector?",
    answer: "A District Collector (or Deputy Commissioner) is the top administrative officer in a district. They handle government work in the district, manage taxes, land records, and solve major civic issues. If a problem affects many villages, contacting the Collector is often the best step."
  },
  tahsildar: {
    question: "Who is a Tahsildar?",
    answer: "A Tahsildar (also called Tehsildar) is an official who manages a block or revenue division. They handle land records, property disputes, revenue collection, and local administration. They are usually the first official to contact for land-related issues in your area."
  },
  vao: {
    question: "Who is a Village Administrative Officer (VAO)?",
    answer: "A VAO is the lowest-level government officer in a village. They maintain village records, handle basic administrative work, and help solve small village-level problems. They are often the first person to approach for local issues like water, roads, or land matters in the village."
  },
  legislative: {
    question: "What is the Legislative Branch?",
    answer: "The Legislative Branch makes laws for the country. In India, it includes the Parliament at the national level (with Lok Sabha and Rajya Sabha) and State Assemblies at the state level. Elected members like MPs and MLAs work here to create laws that govern our nation and states."
  },
  administrative: {
    question: "What is the Administrative Branch?",
    answer: "The Administrative Branch carries out and enforces the laws made by the Legislative Branch. It includes officials like the District Collector, Police, Education Department, and other government agencies. They ensure that laws are followed and government services reach people."
  },
  governor: {
    question: "Who is the Governor?",
    answer: "The Governor is the constitutional head of a state, appointed by the President. They represent the President in the state, give approval to state laws, and perform ceremonial duties. The Chief Minister is the head of state government and runs the day-to-day administration."
  },
  cm: {
    question: "Who is the Chief Minister (CM)?",
    answer: "The Chief Minister is the head of the state government. They are elected by the members of the State Assembly and lead the state government. The CM decides state policies, manages budgets, and is responsible for solving major state-level problems."
  }
}

export const civicsTopics: Record<string, { question: string; answer: string }> = civicsKnowledge

export const officialFinder = {
  waterIssue: {
    village: {
      official: "Village Administrative Officer (VAO)",
      why: "The VAO maintains village water systems and can coordinate repairs for small water issues."
    },
    town: {
      official: "Town Municipality/Water Department",
      why: "Town water systems are managed by the municipal corporation which handles water supply and sanitation."
    },
    district: {
      official: "District Water Supply Department",
      why: "For large-scale water issues affecting multiple towns, the district department coordinates with all municipalities."
    }
  },
  roadIssue: {
    village: {
      official: "Sarpanch (Village Head) or VAO",
      why: "They handle village road maintenance and can request road repairs from block authorities."
    },
    town: {
      official: "Town Municipality - Public Works Department",
      why: "Town roads are maintained by the municipal corporation's PWD."
    },
    district: {
      official: "District Collector or Public Works Department",
      why: "For highways and roads affecting multiple towns/villages, the District Collector or PWD is responsible."
    }
  },
  landRecord: {
    village: {
      official: "Tahsildar or Village Revenue Officer",
      why: "They maintain land records, handle property disputes, and provide land certificates."
    },
    town: {
      official: "Tahsildar (Revenue Officer)",
      why: "Urban land records are maintained by the Tahsildar's office."
    },
    district: {
      official: "District Collector - Land Records Department",
      why: "For complex land disputes across multiple villages, the District Collector's office handles it."
    }
  },
  schoolIssue: {
    village: {
      official: "Block Education Officer or School Principal",
      why: "School-level issues are handled by the school administration or block education authorities."
    },
    town: {
      official: "District Education Officer",
      why: "Town school issues are managed by the district-level education department."
    },
    district: {
      official: "District Education Officer or District Collector",
      why: "For systemic education issues, the District Education Officer oversees all schools in the district."
    }
  },
  electricityIssue: {
    village: {
      official: "Village Power Committee or Local Electricity Board Representative",
      why: "Local electricity issues are handled by village-level representatives of the electricity board."
    },
    town: {
      official: "Electricity Board Office (District Level)",
      why: "Town electricity issues are managed by the district electricity board office."
    },
    district: {
      official: "District Electricity Board or District Collector",
      why: "Large-scale electricity problems are coordinated by the district electricity board."
    }
  },
  corruptionComplaint: {
    village: {
      official: "Block Development Officer or Tahsildar",
      why: "Local corruption complaints are initially reported to block or revenue authorities."
    },
    town: {
      official: "District Collector or Anti-Corruption Bureau",
      why: "Serious corruption complaints go to the District Collector or state Anti-Corruption Bureau."
    },
    district: {
      official: "District Collector or State Anti-Corruption Bureau",
      why: "District-level complaints are handled by the District Collector or specialized anti-corruption agencies."
    }
  },
  healthIssue: {
    village: {
      official: "Village Health Worker or Primary Health Center (PHC)",
      why: "Village health issues are handled by the PHC and village health volunteers."
    },
    town: {
      official: "District Hospital or Municipal Health Department",
      why: "Town health issues are managed by municipal health services and district hospitals."
    },
    district: {
      official: "District Health Officer or District Collector",
      why: "Large-scale health issues are coordinated by the District Health Officer."
    }
  }
}

export type ProblemType = keyof typeof officialFinder
export type LocationLevel = 'village' | 'town' | 'district'

export interface OfficialSuggestion {
  official: string
  why: string
}

export function getSuggestedOfficial(problem: ProblemType, location: LocationLevel): OfficialSuggestion | null {
  const problemData = officialFinder[problem]
  if (!problemData) return null
  return problemData[location] || null
}

export const problemCategories = [
  { id: 'waterIssue', label: '💧 Water Problem', description: 'Issues with water supply' },
  { id: 'roadIssue', label: '🛣️ Road Problem', description: 'Broken roads, potholes' },
  { id: 'landRecord', label: '📋 Land Record Issue', description: 'Property documents, ownership' },
  { id: 'schoolIssue', label: '🏫 School Issue', description: 'School facilities, education' },
  { id: 'electricityIssue', label: '⚡ Electricity Problem', description: 'Power cuts, bills' },
  { id: 'corruptionComplaint', label: '🚨 Corruption Complaint', description: 'Report dishonest officials' },
  { id: 'healthIssue', label: '🏥 Health Issue', description: 'Medical facilities, hygiene' }
] as const

export const locationLevels = [
  { id: 'village', label: 'Village', description: 'Small village area' },
  { id: 'town', label: 'Town/City', description: 'Urban area' },
  { id: 'district', label: 'District', description: 'Affects multiple areas' }
] as const
