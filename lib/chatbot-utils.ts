export interface ChatMessage {
  id: string
  type: 'user' | 'bot'
  content: string
  timestamp: Date
  action?: 'select_mode' | 'select_problem' | 'select_location' | 'show_official'
  actionData?: Record<string, any>
}

export interface ChatSession {
  mode: 'idle' | 'learn' | 'official_finder'
  problemType?: string
  locationLevel?: string
}

export function generateMessageId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export const initialBotMessage = {
  id: generateMessageId(),
  type: 'bot' as const,
  content: "Hello! I'm your civics assistant. I'm here to help you learn about government and find the right official to contact for your problems. How can I help you today?",
  timestamp: new Date(),
  action: 'select_mode' as const
}

export const learnModeBotMessage = {
  id: generateMessageId(),
  type: 'bot' as const,
  content: "Great! I can explain civics topics for you. Here are some topics I can help with: Government Structure, Constitution, Government Officials (MLA, Collector, Tahsildar, VAO), Legislative vs Administrative Branches, and more. What would you like to learn about?",
  timestamp: new Date()
}

export const officialFinderModeBotMessage = {
  id: generateMessageId(),
  type: 'bot' as const,
  content: "Perfect! Let me help you find the right official. First, tell me - what type of problem are you facing?",
  timestamp: new Date(),
  action: 'select_problem' as const
}

export function createUserMessage(content: string): ChatMessage {
  return {
    id: generateMessageId(),
    type: 'user',
    content,
    timestamp: new Date()
  }
}

export function createBotMessage(content: string, action?: string, actionData?: Record<string, any>): ChatMessage {
  return {
    id: generateMessageId(),
    type: 'bot',
    content,
    timestamp: new Date(),
    action: action as any,
    actionData
  }
}
