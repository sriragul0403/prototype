// Tamil Nadu Government Hierarchy - Educational Data Structure

export interface HierarchyNode {
  id: string;
  label: string;
  role: string;
  level: number;
  parentId: string | null;
  childrenIds: string[];
  summary: {
    count: string;
    description: string;
  };
  details: {
    title: string;
    description: string;
    roles: Role[];
    keyPoints: string[];
  };
  color: string; // Color for visual representation
  icon: string; // Icon name from lucide-react
}

export interface Role {
  id: string;
  name: string;
  position: string;
  portfolio?: string;
  department?: string;
  photoUrl: string;
  responsibilities: string[];
}

// Hierarchy levels for reference
export const HIERARCHY_LEVELS = {
  CONSTITUTION: 0,
  GOVERNOR: 1,
  CHIEF_MINISTER: 2,
  DEPUTIES_AND_MINISTERS: 3,
  BRANCHES: 4,
  LEGISLATIVE: 5,
  ADMINISTRATIVE: 6,
  DISTRICT: 7,
  SUBDIVISION: 8,
  BLOCK: 9,
};

// Government Hierarchy Tree Data
export const governmentHierarchy: Record<string, HierarchyNode> = {
  constitution: {
    id: "constitution",
    label: "Constitution of India",
    role: "Supreme Law",
    level: HIERARCHY_LEVELS.CONSTITUTION,
    parentId: null,
    childrenIds: ["governor"],
    summary: {
      count: "Part 1-22",
      description: "The supreme law of India that governs all citizens",
    },
    details: {
      title: "Constitution of India",
      description:
        "The Constitution of India is the supreme law of the Indian Republic. It provides the framework for the government and establishes the fundamental rights and duties of all citizens.",
      roles: [
        {
          id: "constitution-1",
          name: "Constitutional Assembly",
          position: "Framework Creator",
          photoUrl: "/api/placeholder/120/120?text=Constitution",
          responsibilities: [
            "Drafted on January 26, 1950",
            "Contains 470 Articles",
            "Has 12 Schedules",
            "Can be amended by Parliament",
          ],
        },
      ],
      keyPoints: [
        "Fundamental Rights guaranteed to all",
        "Directive Principles of State Policy",
        "Provisions for democratic governance",
        "Protection of minority rights",
      ],
    },
    color: "#1e40af", // Blue
    icon: "FileText",
  },

  governor: {
    id: "governor",
    label: "Governor",
    role: "Head of State (Tamil Nadu)",
    level: HIERARCHY_LEVELS.GOVERNOR,
    parentId: "constitution",
    childrenIds: ["chief-minister"],
    summary: {
      count: "1",
      description:
        "Representative of the President in Tamil Nadu, ceremonial head",
    },
    details: {
      title: "Governor of Tamil Nadu",
      description:
        "The Governor is the constitutional head of the state, appointed by the President of India. They serve as the chief executive during government formation and act as a custodian of the state constitution.",
      roles: [
        {
          id: "governor-1",
          name: "Governor",
          position: "Constitutional Head",
          photoUrl: "/api/placeholder/120/120?text=Governor",
          responsibilities: [
            "Sign bills into law",
            "Appoint government officials",
            "Oversee state administration",
            "Act as ceremonial head",
          ],
        },
      ],
      keyPoints: [
        "Appointed by President for 5 years",
        "Serves as Chancellor of Universities",
        "Presides over state functions",
        "Works with Chief Minister",
      ],
    },
    color: "#7c3aed", // Purple
    icon: "Crown",
  },

  "chief-minister": {
    id: "chief-minister",
    label: "Chief Minister (CM)",
    role: "Executive Head",
    level: HIERARCHY_LEVELS.CHIEF_MINISTER,
    parentId: "governor",
    childrenIds: ["deputies", "council-ministers", "branches"],
    summary: {
      count: "1",
      description: "The head of government, leading the state administration",
    },
    details: {
      title: "Chief Minister of Tamil Nadu",
      description:
        "The Chief Minister is the head of government of Tamil Nadu. They lead the state council of ministers and are responsible for policy decisions and state administration.",
      roles: [
        {
          id: "cm-1",
          name: "Chief Minister",
          position: "Head of Government",
          photoUrl: "/api/placeholder/120/120?text=CM",
          responsibilities: [
            "Lead state government",
            "Chair cabinet meetings",
            "Formulate state policies",
            "Represent state nationally",
          ],
        },
      ],
      keyPoints: [
        "Elected by Legislative Assembly",
        "Forms cabinet of ministers",
        "Commands majority in Assembly",
        "Reports to Governor",
      ],
    },
    color: "#dc2626", // Red
    icon: "Landmark",
  },

  deputies: {
    id: "deputies",
    label: "Deputy CM & Senior Ministers",
    role: "Senior Leadership",
    level: HIERARCHY_LEVELS.DEPUTIES_AND_MINISTERS,
    parentId: "chief-minister",
    childrenIds: [],
    summary: {
      count: "1-3",
      description: "Deputy CM and senior cabinet ministers supporting the CM",
    },
    details: {
      title: "Deputy CM & Senior Ministers",
      description:
        "Deputy Chief Ministers assist the Chief Minister in governance and take over responsibilities in their absence. They handle crucial state portfolios.",
      roles: [
        {
          id: "deputy-1",
          name: "Deputy Chief Minister",
          position: "Support to CM",
          portfolio: "Finance & Resources",
          photoUrl: "/api/placeholder/120/120?text=DeputyCM",
          responsibilities: [
            "Assist CM in governance",
            "Handle major portfolios",
            "Lead important initiatives",
            "Chair key committees",
          ],
        },
      ],
      keyPoints: [
        "Member of Cabinet",
        "Reports to Chief Minister",
        "Senior ministerial position",
        "Handles critical portfolios",
      ],
    },
    color: "#ea580c", // Orange
    icon: "Users",
  },

  "council-ministers": {
    id: "council-ministers",
    label: "Council of Ministers",
    role: "Cabinet Members",
    level: HIERARCHY_LEVELS.DEPUTIES_AND_MINISTERS,
    parentId: "chief-minister",
    childrenIds: [],
    summary: {
      count: "34+",
      description: "Tamil Nadu has 34 Ministers managing different portfolios",
    },
    details: {
      title: "Tamil Nadu Council of Ministers",
      description:
        "The Council of Ministers consists of cabinet-level ministers who head different departments and portfolios. Each minister oversees specific areas of governance.",
      roles: [
        {
          id: "minister-1",
          name: "Minister of Finance",
          position: "Cabinet Member",
          portfolio: "Finance & Budget",
          photoUrl: "/api/placeholder/120/120?text=Finance",
          responsibilities: [
            "Manage state budget",
            "Control finances",
            "Plan expenditure",
            "Monitor revenues",
          ],
        },
        {
          id: "minister-2",
          name: "Minister of Education",
          position: "Cabinet Member",
          portfolio: "Education",
          photoUrl: "/api/placeholder/120/120?text=Education",
          responsibilities: [
            "Oversee school system",
            "Manage colleges",
            "Set education policies",
            "Ensure quality education",
          ],
        },
        {
          id: "minister-3",
          name: "Minister of Health",
          position: "Cabinet Member",
          portfolio: "Health & Family Welfare",
          photoUrl: "/api/placeholder/120/120?text=Health",
          responsibilities: [
            "Manage healthcare system",
            "Oversee hospitals",
            "Public health initiatives",
            "Disease prevention",
          ],
        },
        {
          id: "minister-4",
          name: "Minister of Rural Development",
          position: "Cabinet Member",
          portfolio: "Rural Development",
          photoUrl: "/api/placeholder/120/120?text=Rural",
          responsibilities: [
            "Develop rural areas",
            "Agricultural support",
            "Infrastructure in villages",
            "Rural welfare schemes",
          ],
        },
      ],
      keyPoints: [
        "Each ministry has specific portfolio",
        "Cabinet meetings regularly held",
        "Ministers are MLAs or MLCs",
        "Report to Chief Minister",
      ],
    },
    color: "#0891b2", // Cyan
    icon: "Briefcase",
  },

  branches: {
    id: "branches",
    label: "Government Branches",
    role: "Functional Divisions",
    level: HIERARCHY_LEVELS.BRANCHES,
    parentId: "chief-minister",
    childrenIds: ["legislative-branch", "administrative-branch"],
    summary: {
      count: "2",
      description: "Government divided into Legislative and Administrative",
    },
    details: {
      title: "Branches of Government",
      description:
        "The government is divided into two main branches: Legislative (makes laws) and Administrative (executes laws). This separation ensures checks and balances.",
      roles: [
        {
          id: "branch-1",
          name: "Legislative Branch",
          position: "Law Making",
          photoUrl: "/api/placeholder/120/120?text=Legislative",
          responsibilities: [
            "Make state laws",
            "Represent people",
            "Allocate budget",
            "Question government",
          ],
        },
        {
          id: "branch-2",
          name: "Administrative Branch",
          position: "Law Execution",
          photoUrl: "/api/placeholder/120/120?text=Administrative",
          responsibilities: [
            "Execute laws",
            "Provide services",
            "Implement policies",
            "Manage departments",
          ],
        },
      ],
      keyPoints: [
        "Legislative makes decisions",
        "Administrative implements them",
        "Checks and balances system",
        "Both essential for governance",
      ],
    },
    color: "#059669", // Green
    icon: "GitBranch",
  },

  "legislative-branch": {
    id: "legislative-branch",
    label: "Legislative (Law-Making)",
    role: "Represents People",
    level: HIERARCHY_LEVELS.LEGISLATIVE,
    parentId: "branches",
    childrenIds: ["assembly", "assembly-committees"],
    summary: {
      count: "234",
      description: "Tamil Nadu Legislative Assembly has 234 members",
    },
    details: {
      title: "Tamil Nadu Legislative Assembly",
      description:
        "The Legislative Assembly is the law-making body of Tamil Nadu. It has 234 elected members (MLAs) who represent constituencies and pass laws.",
      roles: [
        {
          id: "speaker",
          name: "Speaker of Assembly",
          position: "Presiding Officer",
          photoUrl: "/api/placeholder/120/120?text=Speaker",
          responsibilities: [
            "Conduct assembly proceedings",
            "Maintain discipline",
            "Ensure rules are followed",
            "Protect member rights",
          ],
        },
        {
          id: "opposition-leader",
          name: "Opposition Leader",
          position: "Opposition",
          photoUrl: "/api/placeholder/120/120?text=Opposition",
          responsibilities: [
            "Question government",
            "Represent opposition",
            "Scrutinize policies",
            "Protect public interest",
          ],
        },
      ],
      keyPoints: [
        "234 elected representatives (MLAs)",
        "5-year term",
        "Debates and discussions",
        "Pass state laws",
      ],
    },
    color: "#2563eb", // Blue
    icon: "Building2",
  },

  assembly: {
    id: "assembly",
    label: "MLAs - Assembly Members",
    role: "People's Representatives",
    level: HIERARCHY_LEVELS.LEGISLATIVE,
    parentId: "legislative-branch",
    childrenIds: [],
    summary: {
      count: "234",
      description:
        "Each MLA represents a constituency and makes laws for Tamil Nadu",
    },
    details: {
      title: "Members of Legislative Assembly (MLAs)",
      description:
        "MLAs are elected representatives from their constituencies. They represent the interests of their constituents in the Legislative Assembly and vote on bills and policies.",
      roles: [
        {
          id: "mla-1",
          name: "MLA - Chennai Central",
          position: "Constituency Representative",
          photoUrl: "/api/placeholder/120/120?text=MLA1",
          responsibilities: [
            "Represent constituency",
            "Attend assembly sessions",
            "Vote on bills",
            "Address public grievances",
          ],
        },
        {
          id: "mla-2",
          name: "MLA - Coimbatore South",
          position: "Constituency Representative",
          photoUrl: "/api/placeholder/120/120?text=MLA2",
          responsibilities: [
            "Represent constituency",
            "Attend assembly sessions",
            "Vote on bills",
            "Address public grievances",
          ],
        },
      ],
      keyPoints: [
        "Elected from 234 constituencies",
        "5-year term",
        "Work for their area",
        "Can ask questions in assembly",
      ],
    },
    color: "#1e40af", // Blue
    icon: "Users",
  },

  "assembly-committees": {
    id: "assembly-committees",
    label: "Assembly Committees",
    role: "Special Groups",
    level: HIERARCHY_LEVELS.LEGISLATIVE,
    parentId: "legislative-branch",
    childrenIds: [],
    summary: {
      count: "15+",
      description:
        "Specialized committees that scrutinize bills and oversee departments",
    },
    details: {
      title: "Assembly Committees",
      description:
        "Assembly Committees are groups of MLAs formed to examine specific areas like budget, accounts, or particular departments. They provide detailed scrutiny of government functioning.",
      roles: [
        {
          id: "committee-1",
          name: "Public Accounts Committee",
          position: "Financial Oversight",
          photoUrl: "/api/placeholder/120/120?text=PAC",
          responsibilities: [
            "Audit government spending",
            "Check financial accounts",
            "Ensure proper fund use",
            "Prevent wastage",
          ],
        },
        {
          id: "committee-2",
          name: "Standing Committee on Education",
          position: "Policy Oversight",
          photoUrl: "/api/placeholder/120/120?text=Education",
          responsibilities: [
            "Review education policies",
            "Examine school systems",
            "Assess implementation",
            "Suggest improvements",
          ],
        },
      ],
      keyPoints: [
        "Formed by MLAs",
        "Specialized focus",
        "Regular reviews",
        "Report to assembly",
      ],
    },
    color: "#7c3aed", // Purple
    icon: "Users2",
  },

  "administrative-branch": {
    id: "administrative-branch",
    label: "Administrative (Execution)",
    role: "Implements Laws",
    level: HIERARCHY_LEVELS.ADMINISTRATIVE,
    parentId: "branches",
    childrenIds: ["chief-secretary", "districts"],
    summary: {
      count: "38",
      description:
        "38 districts execute laws and provide services throughout Tamil Nadu",
    },
    details: {
      title: "Administrative Branch of Tamil Nadu",
      description:
        "The Administrative branch executes laws and policies passed by the legislature. It is headed by the Chief Secretary and includes all state departments and district administrations.",
      roles: [
        {
          id: "admin-1",
          name: "Secretary - Health",
          position: "Department Head",
          photoUrl: "/api/placeholder/120/120?text=Health",
          responsibilities: [
            "Oversee health department",
            "Implement health policies",
            "Manage hospitals",
            "Public health programs",
          ],
        },
      ],
      keyPoints: [
        "All departments report here",
        "Execute government policies",
        "Provide public services",
        "Maintain law and order",
      ],
    },
    color: "#059669", // Green
    icon: "Zap",
  },

  "chief-secretary": {
    id: "chief-secretary",
    label: "Chief Secretary",
    role: "Top Administrator",
    level: HIERARCHY_LEVELS.ADMINISTRATIVE,
    parentId: "administrative-branch",
    childrenIds: ["departments"],
    summary: {
      count: "1",
      description: "Heads all departments and assists CM in administration",
    },
    details: {
      title: "Chief Secretary, Tamil Nadu",
      description:
        "The Chief Secretary is the senior-most administrative officer of Tamil Nadu. They coordinate all state departments and serve as the principal administrative advisor to the Chief Minister.",
      roles: [
        {
          id: "cs-1",
          name: "Chief Secretary",
          position: "Senior Administrator",
          photoUrl: "/api/placeholder/120/120?text=ChiefSecretary",
          responsibilities: [
            "Coordinate all departments",
            "Advise Chief Minister",
            "Implement policies",
            "Monitor administration",
          ],
        },
      ],
      keyPoints: [
        "Highest admin officer",
        "Reports to CM",
        "Coordin ates all departments",
        "Implements state policies",
      ],
    },
    color: "#dc2626", // Red
    icon: "Shield",
  },

  departments: {
    id: "departments",
    label: "Department Secretaries",
    role: "Department Heads",
    level: HIERARCHY_LEVELS.ADMINISTRATIVE,
    parentId: "chief-secretary",
    childrenIds: [],
    summary: {
      count: "20+",
      description: "Heads of various state departments managing different areas",
    },
    details: {
      title: "State Department Secretaries",
      description:
        "Department Secretaries head various state departments like Health, Education, Public Works, etc. They are responsible for policy implementation in their respective areas.",
      roles: [
        {
          id: "dept-1",
          name: "Secretary - Education",
          position: "Department Head",
          photoUrl: "/api/placeholder/120/120?text=Education",
          responsibilities: [
            "Manage education system",
            "Set education policies",
            "Oversee schools",
            "Teacher management",
          ],
        },
        {
          id: "dept-2",
          name: "Secretary - Public Works",
          position: "Department Head",
          portfolio: "PWD",
          photoUrl: "/api/placeholder/120/120?text=PWD",
          responsibilities: [
            "Roads and highways",
            "Infrastructure projects",
            "Water supply systems",
            "Maintenance of public works",
          ],
        },
        {
          id: "dept-3",
          name: "Secretary - Social Welfare",
          position: "Department Head",
          photoUrl: "/api/placeholder/120/120?text=Welfare",
          responsibilities: [
            "Welfare schemes",
            "Social security",
            "Child welfare",
            "Support vulnerable groups",
          ],
        },
      ],
      keyPoints: [
        "Manage specific departments",
        "Report to Chief Secretary",
        "Implement policies",
        "Coordinate with districts",
      ],
    },
    color: "#0891b2", // Cyan
    icon: "FolderOpen",
  },

  districts: {
    id: "districts",
    label: "District Collectors",
    role: "District Administration",
    level: HIERARCHY_LEVELS.DISTRICT,
    parentId: "administrative-branch",
    childrenIds: ["subdivisions"],
    summary: {
      count: "38",
      description: "Tamil Nadu has 38 districts, each led by a District Collector",
    },
    details: {
      title: "District Collectors of Tamil Nadu",
      description:
        "District Collectors are the chief administrators at the district level. They oversee all government functions within their district and serve as the link between state and local administration.",
      roles: [
        {
          id: "collector-1",
          name: "Collector - Chennai",
          position: "District Administrator",
          photoUrl: "/api/placeholder/120/120?text=Collector",
          responsibilities: [
            "Overall district administration",
            "Revenue collection",
            "Law and order",
            "Disaster management",
          ],
        },
        {
          id: "collector-2",
          name: "Collector - Coimbatore",
          position: "District Administrator",
          photoUrl: "/api/placeholder/120/120?text=Collector",
          responsibilities: [
            "Overall district administration",
            "Revenue collection",
            "Law and order",
            "Disaster management",
          ],
        },
      ],
      keyPoints: [
        "One per district",
        "Reports to Chief Secretary",
        "Oversees all departments",
        "Point of contact for people",
      ],
    },
    color: "#2563eb", // Blue
    icon: "MapPin",
  },

  subdivisions: {
    id: "subdivisions",
    label: "Revenue Divisional Officers (RDOs)",
    role: "Subdivision Heads",
    level: HIERARCHY_LEVELS.SUBDIVISION,
    parentId: "districts",
    childrenIds: ["blocks"],
    summary: {
      count: "100+",
      description:
        "RDOs manage subdivisions within districts for revenue collection",
    },
    details: {
      title: "Revenue Divisional Officers",
      description:
        "RDOs manage revenue divisions within districts. They oversee revenue collection, land records, and coordinate with taluk officers for administration.",
      roles: [
        {
          id: "rdo-1",
          name: "RDO - Chennai South",
          position: "Subdivision Head",
          photoUrl: "/api/placeholder/120/120?text=RDO",
          responsibilities: [
            "Manage revenue division",
            "Oversee taluks",
            "Revenue collection",
            "Land records management",
          ],
        },
      ],
      keyPoints: [
        "Multiple per district",
        "Report to Collector",
        "Manage taluks",
        "Revenue administration",
      ],
    },
    color: "#7c3aed", // Purple
    icon: "Layers",
  },

  blocks: {
    id: "blocks",
    label: "Tahsildars / Taluk Heads",
    role: "Taluk Administration",
    level: HIERARCHY_LEVELS.BLOCK,
    parentId: "subdivisions",
    childrenIds: ["villages"],
    summary: {
      count: "500+",
      description:
        "Tahsildars manage individual taluks and interact directly with public",
    },
    details: {
      title: "Tahsildars - Taluk Officers",
      description:
        "Tahsildars are responsible for the administration of taluks (small administrative units). They handle revenue matters, issue certificates, and serve as the first point of contact for citizens on revenue issues.",
      roles: [
        {
          id: "tahsildar-1",
          name: "Tahsildar - Kodambakkam",
          position: "Taluk Officer",
          photoUrl: "/api/placeholder/120/120?text=Tahsildar",
          responsibilities: [
            "Revenue collection",
            "Issue certificates",
            "Land record management",
            "Public grievances",
          ],
        },
      ],
      keyPoints: [
        "Lowest state-level officer",
        "Report to RDO",
        "Direct public interaction",
        "Revenue & administrative work",
      ],
    },
    color: "#ea580c", // Orange
    icon: "Briefcase",
  },

  villages: {
    id: "villages",
    label: "Village Administrative Officers (VAO)",
    role: "Village Administration",
    level: HIERARCHY_LEVELS.BLOCK,
    parentId: "blocks",
    childrenIds: [],
    summary: {
      count: "6000+",
      description: "VAOs manage individual villages and direct citizen interaction",
    },
    details: {
      title: "Village Administrative Officers",
      description:
        "VAOs are the grassroot-level administrators who directly interact with villagers. They maintain village records, help citizens with documents, and coordinate local development programs.",
      roles: [
        {
          id: "vao-1",
          name: "VAO - Perambur",
          position: "Village Officer",
          photoUrl: "/api/placeholder/120/120?text=VAO",
          responsibilities: [
            "Village record keeping",
            "Document issuance",
            "Local development",
            "Citizen grievances",
          ],
        },
      ],
      keyPoints: [
        "Grassroot administrator",
        "Report to Tahsildar",
        "Closest to citizens",
        "Handle daily issues",
      ],
    },
    color: "#16a34a", // Green
    icon: "Home",
  },
};

// Helper function to get hierarchy path from any node
export function getHierarchyPath(nodeId: string): string[] {
  const path: string[] = [];
  let currentNode = governmentHierarchy[nodeId];

  while (currentNode) {
    path.unshift(currentNode.id);
    if (currentNode.parentId) {
      currentNode = governmentHierarchy[currentNode.parentId];
    } else {
      break;
    }
  }

  return path;
}

// Helper function to get all descendants
export function getAllDescendants(nodeId: string): string[] {
  const descendants: string[] = [];
  const queue = [nodeId];

  while (queue.length > 0) {
    const current = queue.shift()!;
    const node = governmentHierarchy[current];

    if (node.childrenIds.length > 0) {
      descendants.push(...node.childrenIds);
      queue.push(...node.childrenIds);
    }
  }

  return descendants;
}

// Helper function to get node color based on level
export function getNodeColorByLevel(level: number): string {
  const colors = [
    "#1e40af", // Constitution - Blue
    "#7c3aed", // Governor - Purple
    "#dc2626", // CM - Red
    "#ea580c", // Deputies - Orange
    "#059669", // Branches - Green
    "#2563eb", // Legislative - Blue
    "#0891b2", // Administrative - Cyan
    "#7c3aed", // District - Purple
    "#ea580c", // Subdivision - Orange
    "#16a34a", // Block - Green
  ];

  return colors[Math.min(level, colors.length - 1)];
}
