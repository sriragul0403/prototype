// Tamil Nadu Districts and Administrative Data
// This is sample/placeholder data for demonstration purposes

export interface Official {
  id: string;
  name: string;
  role: string;
  jurisdiction: string;
  responsibilities: string[];
  reportsTo: string;
  hierarchy: string;
  description: string;
  photoUrl: string;
}

export interface Town {
  id: string;
  name: string;
  type: "city" | "town" | "block";
  coordinates: { x: number; y: number };
  official: Official;
}

export interface SubDivision {
  id: string;
  name: string;
  towns: Town[];
}

export interface District {
  id: string;
  name: string;
  coordinates: { x: number; y: number };
  pathData: string;
  official: Official;
  subDivisions: SubDivision[];
}

// Sample officials data (placeholder - to be updated with real data)
const createOfficial = (
  id: string,
  name: string,
  role: string,
  jurisdiction: string,
  reportsTo: string,
  hierarchy: string
): Official => ({
  id,
  name,
  role,
  jurisdiction,
  responsibilities: getResponsibilities(role),
  reportsTo,
  hierarchy,
  description: getDescription(role),
  photoUrl: `/api/placeholder/80/80?text=${name.split(" ")[0]}`,
});

const getResponsibilities = (role: string): string[] => {
  if (role.includes("Collector")) {
    return [
      "Overall administration of the district",
      "Law and order maintenance",
      "Revenue collection and land records",
      "Disaster management coordination",
      "Implementation of government schemes",
      "Supervision of all district offices",
    ];
  }
  if (role.includes("Municipal Commissioner")) {
    return [
      "Urban local body administration",
      "City infrastructure development",
      "Public health and sanitation",
      "Town planning and building permits",
      "Collection of property tax",
      "Maintenance of civic amenities",
    ];
  }
  if (role.includes("Block Development")) {
    return [
      "Rural development programs",
      "Coordination of panchayat activities",
      "Implementation of welfare schemes",
      "Agriculture extension services",
      "Rural infrastructure development",
    ];
  }
  return [
    "Administrative oversight of jurisdiction",
    "Implementation of government programs",
    "Public service delivery",
    "Coordination with higher authorities",
  ];
};

const getDescription = (role: string): string => {
  if (role.includes("Collector")) {
    return "The District Collector is the chief administrative and revenue officer of the district. They coordinate all government departments at the district level and serve as the primary link between the state government and local administration.";
  }
  if (role.includes("Municipal Commissioner")) {
    return "The Municipal Commissioner heads the urban local body and is responsible for all civic administration within the city or town limits. They ensure delivery of essential services to urban residents.";
  }
  if (role.includes("Block Development")) {
    return "The Block Development Officer (BDO) is responsible for implementing rural development programs at the block level and coordinating with village panchayats for grassroots governance.";
  }
  return "This official is responsible for administrative functions within their designated jurisdiction, working under the supervision of higher authorities to serve the public.";
};

// Tamil Nadu Districts Data
export const tamilNaduDistricts: District[] = [
  {
    id: "chennai",
    name: "Chennai",
    coordinates: { x: 72, y: 22 },
    pathData: "M70,18 L78,18 L80,22 L78,28 L70,28 L68,24 Z",
    official: createOfficial(
      "chennai-collector",
      "Dr. A. Arun Thamburaj IAS",
      "District Collector",
      "Chennai District",
      "Principal Secretary, Revenue Department",
      "State Government → Revenue Department → District Collector"
    ),
    subDivisions: [
      {
        id: "chennai-north",
        name: "Chennai North",
        towns: [
          {
            id: "tondiarpet",
            name: "Tondiarpet",
            type: "town",
            coordinates: { x: 73, y: 19 },
            official: createOfficial(
              "tondiarpet-comm",
              "S. Rajendran",
              "Zonal Officer",
              "Tondiarpet Zone",
              "Greater Chennai Corporation Commissioner",
              "GCC Commissioner → Zonal Officer"
            ),
          },
        ],
      },
      {
        id: "chennai-south",
        name: "Chennai South",
        towns: [
          {
            id: "mylapore",
            name: "Mylapore",
            type: "town",
            coordinates: { x: 74, y: 25 },
            official: createOfficial(
              "mylapore-comm",
              "K. Priya",
              "Zonal Officer",
              "Mylapore Zone",
              "Greater Chennai Corporation Commissioner",
              "GCC Commissioner → Zonal Officer"
            ),
          },
        ],
      },
    ],
  },
  {
    id: "sivagangai",
    name: "Sivagangai",
    coordinates: { x: 55, y: 72 },
    pathData: "M48,65 L62,65 L65,72 L62,80 L48,80 L45,72 Z",
    official: createOfficial(
      "sivagangai-collector",
      "P. Madhusudhan Reddy IAS",
      "District Collector",
      "Sivagangai District",
      "Principal Secretary, Revenue Department",
      "State Government → Revenue Department → District Collector"
    ),
    subDivisions: [
      {
        id: "sivagangai-sub",
        name: "Sivagangai Sub-Division",
        towns: [
          {
            id: "sivagangai-town",
            name: "Sivagangai",
            type: "town",
            coordinates: { x: 54, y: 70 },
            official: createOfficial(
              "sivagangai-muni",
              "R. Murugan",
              "Municipal Commissioner",
              "Sivagangai Municipality",
              "District Collector, Sivagangai",
              "District Collector → Municipal Commissioner"
            ),
          },
          {
            id: "manamadurai",
            name: "Manamadurai",
            type: "block",
            coordinates: { x: 50, y: 75 },
            official: createOfficial(
              "manamadurai-bdo",
              "V. Lakshmi",
              "Block Development Officer",
              "Manamadurai Block",
              "District Collector, Sivagangai",
              "District Collector → Block Development Officer"
            ),
          },
        ],
      },
      {
        id: "karaikudi-sub",
        name: "Karaikudi Sub-Division",
        towns: [
          {
            id: "karaikudi",
            name: "Karaikudi",
            type: "city",
            coordinates: { x: 58, y: 68 },
            official: createOfficial(
              "karaikudi-muni",
              "Dr. S. Karthikeyan",
              "Municipal Commissioner",
              "Karaikudi Municipality",
              "District Collector, Sivagangai",
              "District Collector → Municipal Commissioner"
            ),
          },
          {
            id: "devakottai",
            name: "Devakottai",
            type: "town",
            coordinates: { x: 60, y: 73 },
            official: createOfficial(
              "devakottai-muni",
              "A. Selvaraj",
              "Town Panchayat Executive Officer",
              "Devakottai Town Panchayat",
              "District Collector, Sivagangai",
              "District Collector → Town Panchayat EO"
            ),
          },
        ],
      },
      {
        id: "singampunari-sub",
        name: "Singampunari Sub-Division",
        towns: [
          {
            id: "singampunari",
            name: "Singampunari",
            type: "block",
            coordinates: { x: 52, y: 78 },
            official: createOfficial(
              "singampunari-bdo",
              "M. Pandian",
              "Block Development Officer",
              "Singampunari Block",
              "District Collector, Sivagangai",
              "District Collector → Block Development Officer"
            ),
          },
        ],
      },
    ],
  },
  {
    id: "madurai",
    name: "Madurai",
    coordinates: { x: 42, y: 68 },
    pathData: "M35,60 L50,60 L52,68 L50,76 L35,76 L33,68 Z",
    official: createOfficial(
      "madurai-collector",
      "S. Aneesh Sekhar IAS",
      "District Collector",
      "Madurai District",
      "Principal Secretary, Revenue Department",
      "State Government → Revenue Department → District Collector"
    ),
    subDivisions: [
      {
        id: "madurai-north",
        name: "Madurai North",
        towns: [
          {
            id: "madurai-city",
            name: "Madurai City",
            type: "city",
            coordinates: { x: 42, y: 66 },
            official: createOfficial(
              "madurai-corp",
              "K. Veera Raghava Rao IAS",
              "Corporation Commissioner",
              "Madurai City Corporation",
              "Principal Secretary, Municipal Administration",
              "State Government → Municipal Administration → Corporation Commissioner"
            ),
          },
        ],
      },
      {
        id: "melur",
        name: "Melur Sub-Division",
        towns: [
          {
            id: "melur-town",
            name: "Melur",
            type: "town",
            coordinates: { x: 46, y: 64 },
            official: createOfficial(
              "melur-bdo",
              "P. Sangeetha",
              "Block Development Officer",
              "Melur Block",
              "District Collector, Madurai",
              "District Collector → Block Development Officer"
            ),
          },
        ],
      },
    ],
  },
  {
    id: "coimbatore",
    name: "Coimbatore",
    coordinates: { x: 28, y: 45 },
    pathData: "M20,38 L38,38 L40,45 L38,54 L20,54 L18,45 Z",
    official: createOfficial(
      "coimbatore-collector",
      "K. Rajamani IAS",
      "District Collector",
      "Coimbatore District",
      "Principal Secretary, Revenue Department",
      "State Government → Revenue Department → District Collector"
    ),
    subDivisions: [
      {
        id: "coimbatore-north",
        name: "Coimbatore North",
        towns: [
          {
            id: "coimbatore-city",
            name: "Coimbatore City",
            type: "city",
            coordinates: { x: 28, y: 44 },
            official: createOfficial(
              "coimbatore-corp",
              "M. Prathap IAS",
              "Corporation Commissioner",
              "Coimbatore City Corporation",
              "Principal Secretary, Municipal Administration",
              "State Government → Municipal Administration → Corporation Commissioner"
            ),
          },
        ],
      },
      {
        id: "pollachi",
        name: "Pollachi Sub-Division",
        towns: [
          {
            id: "pollachi-town",
            name: "Pollachi",
            type: "town",
            coordinates: { x: 24, y: 50 },
            official: createOfficial(
              "pollachi-muni",
              "R. Kamalakannan",
              "Municipal Commissioner",
              "Pollachi Municipality",
              "District Collector, Coimbatore",
              "District Collector → Municipal Commissioner"
            ),
          },
        ],
      },
    ],
  },
  {
    id: "trichy",
    name: "Tiruchirappalli",
    coordinates: { x: 48, y: 52 },
    pathData: "M42,45 L56,45 L58,52 L56,60 L42,60 L40,52 Z",
    official: createOfficial(
      "trichy-collector",
      "M. Pradeep Kumar IAS",
      "District Collector",
      "Tiruchirappalli District",
      "Principal Secretary, Revenue Department",
      "State Government → Revenue Department → District Collector"
    ),
    subDivisions: [
      {
        id: "trichy-city",
        name: "Trichy City",
        towns: [
          {
            id: "trichy-main",
            name: "Tiruchirappalli City",
            type: "city",
            coordinates: { x: 48, y: 51 },
            official: createOfficial(
              "trichy-corp",
              "N. Ravichandran IAS",
              "Corporation Commissioner",
              "Tiruchirappalli City Corporation",
              "Principal Secretary, Municipal Administration",
              "State Government → Municipal Administration → Corporation Commissioner"
            ),
          },
        ],
      },
    ],
  },
  {
    id: "salem",
    name: "Salem",
    coordinates: { x: 38, y: 35 },
    pathData: "M30,28 L48,28 L50,35 L48,44 L30,44 L28,35 Z",
    official: createOfficial(
      "salem-collector",
      "S. Karmegam IAS",
      "District Collector",
      "Salem District",
      "Principal Secretary, Revenue Department",
      "State Government → Revenue Department → District Collector"
    ),
    subDivisions: [
      {
        id: "salem-city",
        name: "Salem City",
        towns: [
          {
            id: "salem-main",
            name: "Salem City",
            type: "city",
            coordinates: { x: 38, y: 34 },
            official: createOfficial(
              "salem-corp",
              "T. Christuraj IAS",
              "Corporation Commissioner",
              "Salem City Corporation",
              "Principal Secretary, Municipal Administration",
              "State Government → Municipal Administration → Corporation Commissioner"
            ),
          },
        ],
      },
    ],
  },
  {
    id: "tirunelveli",
    name: "Tirunelveli",
    coordinates: { x: 35, y: 88 },
    pathData: "M28,82 L44,82 L46,88 L44,95 L28,95 L26,88 Z",
    official: createOfficial(
      "tirunelveli-collector",
      "V. Vishnu IAS",
      "District Collector",
      "Tirunelveli District",
      "Principal Secretary, Revenue Department",
      "State Government → Revenue Department → District Collector"
    ),
    subDivisions: [
      {
        id: "tirunelveli-city",
        name: "Tirunelveli City",
        towns: [
          {
            id: "tirunelveli-main",
            name: "Tirunelveli City",
            type: "city",
            coordinates: { x: 35, y: 87 },
            official: createOfficial(
              "tirunelveli-corp",
              "G. Kannan IAS",
              "Corporation Commissioner",
              "Tirunelveli City Corporation",
              "Principal Secretary, Municipal Administration",
              "State Government → Municipal Administration → Corporation Commissioner"
            ),
          },
        ],
      },
    ],
  },
  {
    id: "thanjavur",
    name: "Thanjavur",
    coordinates: { x: 58, y: 55 },
    pathData: "M52,48 L66,48 L68,55 L66,63 L52,63 L50,55 Z",
    official: createOfficial(
      "thanjavur-collector",
      "B. Priyanka Pankajam IAS",
      "District Collector",
      "Thanjavur District",
      "Principal Secretary, Revenue Department",
      "State Government → Revenue Department → District Collector"
    ),
    subDivisions: [
      {
        id: "thanjavur-city",
        name: "Thanjavur City",
        towns: [
          {
            id: "thanjavur-main",
            name: "Thanjavur City",
            type: "city",
            coordinates: { x: 58, y: 54 },
            official: createOfficial(
              "thanjavur-corp",
              "M. Govindraj IAS",
              "Corporation Commissioner",
              "Thanjavur City Corporation",
              "Principal Secretary, Municipal Administration",
              "State Government → Municipal Administration → Corporation Commissioner"
            ),
          },
        ],
      },
    ],
  },
  {
    id: "vellore",
    name: "Vellore",
    coordinates: { x: 55, y: 20 },
    pathData: "M48,14 L64,14 L66,20 L64,28 L48,28 L46,20 Z",
    official: createOfficial(
      "vellore-collector",
      "P. Kumaravel Pandian IAS",
      "District Collector",
      "Vellore District",
      "Principal Secretary, Revenue Department",
      "State Government → Revenue Department → District Collector"
    ),
    subDivisions: [
      {
        id: "vellore-city",
        name: "Vellore City",
        towns: [
          {
            id: "vellore-main",
            name: "Vellore City",
            type: "city",
            coordinates: { x: 55, y: 19 },
            official: createOfficial(
              "vellore-corp",
              "S. Parthiban IAS",
              "Corporation Commissioner",
              "Vellore City Corporation",
              "Principal Secretary, Municipal Administration",
              "State Government → Municipal Administration → Corporation Commissioner"
            ),
          },
        ],
      },
    ],
  },
  {
    id: "kanyakumari",
    name: "Kanyakumari",
    coordinates: { x: 32, y: 96 },
    pathData: "M26,92 L40,92 L42,96 L40,100 L26,100 L24,96 Z",
    official: createOfficial(
      "kanyakumari-collector",
      "M. Arvind IAS",
      "District Collector",
      "Kanyakumari District",
      "Principal Secretary, Revenue Department",
      "State Government → Revenue Department → District Collector"
    ),
    subDivisions: [
      {
        id: "nagercoil",
        name: "Nagercoil",
        towns: [
          {
            id: "nagercoil-city",
            name: "Nagercoil",
            type: "city",
            coordinates: { x: 32, y: 95 },
            official: createOfficial(
              "nagercoil-corp",
              "R. Selvaraj",
              "Municipal Commissioner",
              "Nagercoil Municipality",
              "District Collector, Kanyakumari",
              "District Collector → Municipal Commissioner"
            ),
          },
        ],
      },
    ],
  },
  {
    id: "erode",
    name: "Erode",
    coordinates: { x: 32, y: 40 },
    pathData: "M25,34 L42,34 L44,40 L42,47 L25,47 L23,40 Z",
    official: createOfficial(
      "erode-collector",
      "H. Krishnanunni IAS",
      "District Collector",
      "Erode District",
      "Principal Secretary, Revenue Department",
      "State Government → Revenue Department → District Collector"
    ),
    subDivisions: [
      {
        id: "erode-city",
        name: "Erode City",
        towns: [
          {
            id: "erode-main",
            name: "Erode City",
            type: "city",
            coordinates: { x: 32, y: 39 },
            official: createOfficial(
              "erode-corp",
              "K. Sivakumar",
              "Corporation Commissioner",
              "Erode City Corporation",
              "Principal Secretary, Municipal Administration",
              "State Government → Municipal Administration → Corporation Commissioner"
            ),
          },
        ],
      },
    ],
  },
  {
    id: "tiruppur",
    name: "Tiruppur",
    coordinates: { x: 30, y: 48 },
    pathData: "M24,43 L38,43 L40,48 L38,54 L24,54 L22,48 Z",
    official: createOfficial(
      "tiruppur-collector",
      "S. Vineeth IAS",
      "District Collector",
      "Tiruppur District",
      "Principal Secretary, Revenue Department",
      "State Government → Revenue Department → District Collector"
    ),
    subDivisions: [
      {
        id: "tiruppur-city",
        name: "Tiruppur City",
        towns: [
          {
            id: "tiruppur-main",
            name: "Tiruppur City",
            type: "city",
            coordinates: { x: 30, y: 47 },
            official: createOfficial(
              "tiruppur-corp",
              "V. Anbuselvi",
              "Corporation Commissioner",
              "Tiruppur City Corporation",
              "Principal Secretary, Municipal Administration",
              "State Government → Municipal Administration → Corporation Commissioner"
            ),
          },
        ],
      },
    ],
  },
];

export const lastUpdated = "January 2026";

export const disclaimer =
  "This information is provided for public awareness and educational purposes only. The data shown represents administrative positions and may not reflect recent changes or appointments. For official and current information, please contact the respective government offices directly.";
