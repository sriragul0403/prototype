module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/finalcivics2/lib/chatbot-utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createBotMessage",
    ()=>createBotMessage,
    "createUserMessage",
    ()=>createUserMessage,
    "generateMessageId",
    ()=>generateMessageId,
    "initialBotMessage",
    ()=>initialBotMessage,
    "learnModeBotMessage",
    ()=>learnModeBotMessage,
    "officialFinderModeBotMessage",
    ()=>officialFinderModeBotMessage
]);
function generateMessageId() {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
const initialBotMessage = {
    id: generateMessageId(),
    type: 'bot',
    content: "Hello! I'm your civics assistant. I'm here to help you learn about government and find the right official to contact for your problems. How can I help you today?",
    timestamp: new Date(),
    action: 'select_mode'
};
const learnModeBotMessage = {
    id: generateMessageId(),
    type: 'bot',
    content: "Great! I can explain civics topics for you. Here are some topics I can help with: Government Structure, Constitution, Government Officials (MLA, Collector, Tahsildar, VAO), Legislative vs Administrative Branches, and more. What would you like to learn about?",
    timestamp: new Date()
};
const officialFinderModeBotMessage = {
    id: generateMessageId(),
    type: 'bot',
    content: "Perfect! Let me help you find the right official. First, tell me - what type of problem are you facing?",
    timestamp: new Date(),
    action: 'select_problem'
};
function createUserMessage(content) {
    return {
        id: generateMessageId(),
        type: 'user',
        content,
        timestamp: new Date()
    };
}
function createBotMessage(content, action, actionData) {
    return {
        id: generateMessageId(),
        type: 'bot',
        content,
        timestamp: new Date(),
        action: action,
        actionData
    };
}
}),
"[project]/finalcivics2/lib/chatbot-knowledge.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Chatbot Knowledge Base for Civics Learning
__turbopack_context__.s([
    "civicsKnowledge",
    ()=>civicsKnowledge,
    "civicsTopics",
    ()=>civicsTopics,
    "getSuggestedOfficial",
    ()=>getSuggestedOfficial,
    "locationLevels",
    ()=>locationLevels,
    "officialFinder",
    ()=>officialFinder,
    "problemCategories",
    ()=>problemCategories
]);
const civicsKnowledge = {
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
};
const civicsTopics = civicsKnowledge;
const officialFinder = {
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
};
function getSuggestedOfficial(problem, location) {
    const problemData = officialFinder[problem];
    if (!problemData) return null;
    return problemData[location] || null;
}
const problemCategories = [
    {
        id: 'waterIssue',
        label: '💧 Water Problem',
        description: 'Issues with water supply'
    },
    {
        id: 'roadIssue',
        label: '🛣️ Road Problem',
        description: 'Broken roads, potholes'
    },
    {
        id: 'landRecord',
        label: '📋 Land Record Issue',
        description: 'Property documents, ownership'
    },
    {
        id: 'schoolIssue',
        label: '🏫 School Issue',
        description: 'School facilities, education'
    },
    {
        id: 'electricityIssue',
        label: '⚡ Electricity Problem',
        description: 'Power cuts, bills'
    },
    {
        id: 'corruptionComplaint',
        label: '🚨 Corruption Complaint',
        description: 'Report dishonest officials'
    },
    {
        id: 'healthIssue',
        label: '🏥 Health Issue',
        description: 'Medical facilities, hygiene'
    }
];
const locationLevels = [
    {
        id: 'village',
        label: 'Village',
        description: 'Small village area'
    },
    {
        id: 'town',
        label: 'Town/City',
        description: 'Urban area'
    },
    {
        id: 'district',
        label: 'District',
        description: 'Affects multiple areas'
    }
];
}),
"[project]/finalcivics2/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),
"[project]/finalcivics2/components/ui/button.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/@radix-ui/react-slot/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
    variants: {
        variant: {
            default: 'bg-primary text-primary-foreground hover:bg-primary/90',
            destructive: 'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
            outline: 'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
            secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
            ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
            link: 'text-primary underline-offset-4 hover:underline'
        },
        size: {
            default: 'h-9 px-4 py-2 has-[>svg]:px-3',
            sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
            lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
            icon: 'size-9',
            'icon-sm': 'size-8',
            'icon-lg': 'size-10'
        }
    },
    defaultVariants: {
        variant: 'default',
        size: 'default'
    }
});
function Button({ className, variant, size, asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Slot"] : 'button';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/finalcivics2/components/ui/button.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/finalcivics2/components/ui/input.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/lib/utils.ts [app-ssr] (ecmascript)");
;
;
function Input({ className, type, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        type: type,
        "data-slot": "input",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm', 'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]', 'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/finalcivics2/components/ui/input.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
;
}),
"[project]/finalcivics2/components/chatbot/civics-chatbot.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CivicsChatbot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-ssr] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/lucide-react/dist/esm/icons/send.js [app-ssr] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/finalcivics2/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/lib/chatbot-utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/lib/chatbot-knowledge.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/finalcivics2/components/ui/input.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
function CivicsChatbot() {
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([
        __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initialBotMessage"]
    ]);
    const [inputValue, setInputValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [session, setSession] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        mode: 'idle'
    });
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const messagesEndRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scrollToBottom = ()=>{
        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth'
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        scrollToBottom();
    }, [
        messages
    ]);
    const handleModeSelect = (mode)=>{
        const userMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createUserMessage"])(mode === 'learn' ? 'Learn Civics' : 'Find My Official');
        setMessages((prev)=>[
                ...prev,
                userMsg
            ]);
        setSession({
            mode
        });
        if (mode === 'learn') {
            setMessages((prev)=>[
                    ...prev,
                    __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["learnModeBotMessage"]
                ]);
        } else {
            setMessages((prev)=>[
                    ...prev,
                    __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["officialFinderModeBotMessage"]
                ]);
        }
    };
    const handleProblemSelect = (problemId)=>{
        const problem = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["problemCategories"].find((p)=>p.id === problemId);
        if (!problem) return;
        const userMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createUserMessage"])(problem.label);
        setMessages((prev)=>[
                ...prev,
                userMsg
            ]);
        setSession((prev)=>({
                ...prev,
                problemType: problemId
            }));
        const botMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createBotMessage"])("Got it! Now, where is this issue happening? Is it in your village, town/city, or does it affect multiple areas?", 'select_location');
        setMessages((prev)=>[
                ...prev,
                botMsg
            ]);
    };
    const handleLocationSelect = (location)=>{
        const locationObj = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["locationLevels"].find((l)=>l.id === location);
        if (!locationObj || !session.problemType) return;
        const userMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createUserMessage"])(locationObj.label);
        setMessages((prev)=>[
                ...prev,
                userMsg
            ]);
        setSession((prev)=>({
                ...prev,
                locationLevel: location
            }));
        // Get suggested official
        const suggestion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSuggestedOfficial"])(session.problemType, location);
        if (suggestion) {
            const botMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createBotMessage"])(`Based on your problem, you should contact: **${suggestion.official}**\n\nWhy? ${suggestion.why}\n\nWould you like to know more about this official or have another question?`, 'show_official');
            setMessages((prev)=>[
                    ...prev,
                    botMsg
                ]);
        }
    };
    const handleLearnTopic = (topicKey)=>{
        const topic = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["civicsTopics"][topicKey];
        if (!topic) return;
        const userMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createUserMessage"])(topic.question);
        setMessages((prev)=>[
                ...prev,
                userMsg
            ]);
        const botMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createBotMessage"])(topic.answer);
        setMessages((prev)=>[
                ...prev,
                botMsg
            ]);
    };
    const handleSendMessage = (e)=>{
        e.preventDefault();
        if (!inputValue.trim()) return;
        const userMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createUserMessage"])(inputValue);
        setMessages((prev)=>[
                ...prev,
                userMsg
            ]);
        setInputValue('');
        setIsLoading(true);
        // Simulate bot processing
        setTimeout(()=>{
            let botResponse = "I didn't quite understand that. Could you please rephrase your question?";
            // Check if it's a learn mode
            if (session.mode === 'learn') {
                const input = inputValue.toLowerCase();
                // Simple keyword matching
                if (input.includes('mla')) {
                    botResponse = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["civicsTopics"].mla.answer;
                } else if (input.includes('collector')) {
                    botResponse = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["civicsTopics"].collector.answer;
                } else if (input.includes('tahsildar')) {
                    botResponse = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["civicsTopics"].tahsildar.answer;
                } else if (input.includes('vao')) {
                    botResponse = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["civicsTopics"].vao.answer;
                } else if (input.includes('constitution')) {
                    botResponse = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["civicsTopics"].constitution.answer;
                } else if (input.includes('government')) {
                    botResponse = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["civicsTopics"].government.answer;
                } else if (input.includes('legislative')) {
                    botResponse = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["civicsTopics"].legislative.answer;
                } else if (input.includes('administrative')) {
                    botResponse = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["civicsTopics"].administrative.answer;
                } else if (input.includes('governor')) {
                    botResponse = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["civicsTopics"].governor.answer;
                } else if (input.includes('chief minister') || input.includes('cm')) {
                    botResponse = __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["civicsTopics"].cm.answer;
                } else {
                    botResponse = "That's a great question! I can help explain topics like Government Structure, Constitution, MLA, Collector, Tahsildar, and more. What would you like to know?";
                }
            }
            const botMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createBotMessage"])(botResponse);
            setMessages((prev)=>[
                    ...prev,
                    botMsg
                ]);
            setIsLoading(false);
        }, 500);
    };
    const resetChat = ()=>{
        setMessages([
            __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initialBotMessage"]
        ]);
        setSession({
            mode: 'idle'
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                initial: {
                    scale: 0
                },
                animate: {
                    scale: 1
                },
                onClick: ()=>setIsOpen(!isOpen),
                className: "fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center group",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                    animate: {
                        rotate: isOpen ? 180 : 0
                    },
                    transition: {
                        duration: 0.3
                    },
                    className: "relative",
                    children: !isOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                        className: "w-6 h-6"
                    }, void 0, false, {
                        fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                        lineNumber: 156,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                        className: "w-6 h-6"
                    }, void 0, false, {
                        fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                        lineNumber: 158,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                    lineNumber: 150,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                lineNumber: 144,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        scale: 0.95,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        scale: 1,
                        y: 0
                    },
                    exit: {
                        opacity: 0,
                        scale: 0.95,
                        y: 20
                    },
                    transition: {
                        duration: 0.2
                    },
                    className: "fixed bottom-24 right-6 z-40 w-80 bg-card border-2 border-border rounded-3xl shadow-2xl flex flex-col overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gradient-to-r from-primary/10 to-accent/10 px-4 py-4 border-b border-border flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-sm font-bold text-foreground",
                                            children: "Civics Assistant"
                                        }, void 0, false, {
                                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                            lineNumber: 176,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs text-muted-foreground",
                                            children: "Learn & Find Officials"
                                        }, void 0, false, {
                                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                            lineNumber: 177,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                    lineNumber: 175,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "ghost",
                                    size: "icon",
                                    onClick: ()=>setIsOpen(false),
                                    className: "h-8 w-8",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                        lineNumber: 185,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                    lineNumber: 179,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                            lineNumber: 174,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 overflow-y-auto p-4 space-y-4 h-96 bg-background/50",
                            children: [
                                messages.map((msg)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            y: 10
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        className: `flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `max-w-xs px-3 py-2 rounded-lg text-sm ${msg.type === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-muted text-foreground rounded-bl-none'}`,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "whitespace-pre-wrap",
                                                children: msg.content
                                            }, void 0, false, {
                                                fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                                lineNumber: 205,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                            lineNumber: 198,
                                            columnNumber: 19
                                        }, this)
                                    }, msg.id, false, {
                                        fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                        lineNumber: 192,
                                        columnNumber: 17
                                    }, this)),
                                session.mode === 'idle' && messages.length === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0
                                    },
                                    animate: {
                                        opacity: 1
                                    },
                                    className: "flex flex-col gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            onClick: ()=>handleModeSelect('learn'),
                                            className: "w-full justify-start bg-primary/10 hover:bg-primary/20 text-primary",
                                            children: [
                                                "Learn Civics",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "ml-auto w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                                    lineNumber: 222,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                            lineNumber: 217,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            onClick: ()=>handleModeSelect('official_finder'),
                                            className: "w-full justify-start bg-accent/10 hover:bg-accent/20 text-accent",
                                            children: [
                                                "Find My Official",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "ml-auto w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                                    lineNumber: 229,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                            lineNumber: 224,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                    lineNumber: 212,
                                    columnNumber: 17
                                }, this),
                                session.mode === 'official_finder' && !session.problemType && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0
                                    },
                                    animate: {
                                        opacity: 1
                                    },
                                    className: "grid grid-cols-2 gap-2",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["problemCategories"].map((problem)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            onClick: ()=>handleProblemSelect(problem.id),
                                            size: "sm",
                                            variant: "outline",
                                            className: "text-xs h-auto py-2 flex flex-col items-center gap-1",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: problem.label
                                            }, void 0, false, {
                                                fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                                lineNumber: 249,
                                                columnNumber: 23
                                            }, this)
                                        }, problem.id, false, {
                                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                            lineNumber: 242,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                    lineNumber: 236,
                                    columnNumber: 17
                                }, this),
                                session.mode === 'official_finder' && session.problemType && !session.locationLevel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0
                                    },
                                    animate: {
                                        opacity: 1
                                    },
                                    className: "flex flex-col gap-2",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$lib$2f$chatbot$2d$knowledge$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["locationLevels"].map((location)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            onClick: ()=>handleLocationSelect(location.id),
                                            variant: "outline",
                                            size: "sm",
                                            className: "text-xs justify-start",
                                            children: location.label
                                        }, location.id, false, {
                                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                            lineNumber: 263,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                    lineNumber: 257,
                                    columnNumber: 17
                                }, this),
                                isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0
                                    },
                                    animate: {
                                        opacity: 1
                                    },
                                    className: "flex gap-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                                        }, void 0, false, {
                                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                            lineNumber: 282,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100"
                                        }, void 0, false, {
                                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                            lineNumber: 283,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200"
                                        }, void 0, false, {
                                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                            lineNumber: 284,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                    lineNumber: 277,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: messagesEndRef
                                }, void 0, false, {
                                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                    lineNumber: 288,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                            lineNumber: 190,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            onSubmit: handleSendMessage,
                            className: "p-3 border-t border-border bg-card flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                    value: inputValue,
                                    onChange: (e)=>setInputValue(e.target.value),
                                    placeholder: "Ask a question...",
                                    className: "text-xs h-8",
                                    disabled: isLoading
                                }, void 0, false, {
                                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                    lineNumber: 296,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "submit",
                                    size: "icon",
                                    className: "h-8 w-8",
                                    disabled: isLoading,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                        lineNumber: 309,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                    lineNumber: 303,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                            lineNumber: 292,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-3 py-2 bg-muted/50 border-t border-border text-xs text-muted-foreground text-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$finalcivics2$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Educational & informational support only"
                            }, void 0, false, {
                                fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                                lineNumber: 315,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                            lineNumber: 314,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                    lineNumber: 166,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/finalcivics2/components/chatbot/civics-chatbot.tsx",
                lineNumber: 164,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__74ce4d33._.js.map