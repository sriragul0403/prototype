'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, ArrowRight } from 'lucide-react'
import { ChatMessage, ChatSession, initialBotMessage, learnModeBotMessage, officialFinderModeBotMessage, createUserMessage, createBotMessage, generateMessageId } from '@/lib/chatbot-utils'
import { civicsTopics, officialFinder, problemCategories, locationLevels, getSuggestedOfficial, ProblemType, LocationLevel } from '@/lib/chatbot-knowledge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function CivicsChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([initialBotMessage])
  const [inputValue, setInputValue] = useState('')
  const [session, setSession] = useState<ChatSession>({ mode: 'idle' })
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleModeSelect = (mode: 'learn' | 'official_finder') => {
    const userMsg = createUserMessage(mode === 'learn' ? 'Learn Civics' : 'Find My Official')
    setMessages(prev => [...prev, userMsg])

    setSession({ mode })

    if (mode === 'learn') {
      setMessages(prev => [...prev, learnModeBotMessage])
    } else {
      setMessages(prev => [...prev, officialFinderModeBotMessage])
    }
  }

  const handleProblemSelect = (problemId: string) => {
    const problem = problemCategories.find(p => p.id === problemId)
    if (!problem) return

    const userMsg = createUserMessage(problem.label)
    setMessages(prev => [...prev, userMsg])

    setSession(prev => ({ ...prev, problemType: problemId }))

    const botMsg = createBotMessage(
      "Got it! Now, where is this issue happening? Is it in your village, town/city, or does it affect multiple areas?",
      'select_location'
    )
    setMessages(prev => [...prev, botMsg])
  }

  const handleLocationSelect = (location: LocationLevel) => {
    const locationObj = locationLevels.find(l => l.id === location)
    if (!locationObj || !session.problemType) return

    const userMsg = createUserMessage(locationObj.label)
    setMessages(prev => [...prev, userMsg])

    setSession(prev => ({ ...prev, locationLevel: location }))

    // Get suggested official
    const suggestion = getSuggestedOfficial(session.problemType as ProblemType, location)

    if (suggestion) {
      const botMsg = createBotMessage(
        `Based on your problem, you should contact: **${suggestion.official}**\n\nWhy? ${suggestion.why}\n\nWould you like to know more about this official or have another question?`,
        'show_official'
      )
      setMessages(prev => [...prev, botMsg])
    }
  }

  const handleLearnTopic = (topicKey: string) => {
    const topic = civicsTopics[topicKey as keyof typeof civicsTopics]
    if (!topic) return

    const userMsg = createUserMessage(topic.question)
    setMessages(prev => [...prev, userMsg])

    const botMsg = createBotMessage(topic.answer)
    setMessages(prev => [...prev, botMsg])
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMsg = createUserMessage(inputValue)
    setMessages(prev => [...prev, userMsg])
    setInputValue('')
    setIsLoading(true)

    // Simulate bot processing
    setTimeout(() => {
      let botResponse = "I didn't quite understand that. Could you please rephrase your question?"

      // Check if it's a learn mode
      if (session.mode === 'learn') {
        const input = inputValue.toLowerCase()
        // Simple keyword matching
        if (input.includes('mla')) {
          botResponse = civicsTopics.mla.answer
        } else if (input.includes('collector')) {
          botResponse = civicsTopics.collector.answer
        } else if (input.includes('tahsildar')) {
          botResponse = civicsTopics.tahsildar.answer
        } else if (input.includes('vao')) {
          botResponse = civicsTopics.vao.answer
        } else if (input.includes('constitution')) {
          botResponse = civicsTopics.constitution.answer
        } else if (input.includes('government')) {
          botResponse = civicsTopics.government.answer
        } else if (input.includes('legislative')) {
          botResponse = civicsTopics.legislative.answer
        } else if (input.includes('administrative')) {
          botResponse = civicsTopics.administrative.answer
        } else if (input.includes('governor')) {
          botResponse = civicsTopics.governor.answer
        } else if (input.includes('chief minister') || input.includes('cm')) {
          botResponse = civicsTopics.cm.answer
        } else {
          botResponse = "That's a great question! I can help explain topics like Government Structure, Constitution, MLA, Collector, Tahsildar, and more. What would you like to know?"
        }
      }

      const botMsg = createBotMessage(botResponse)
      setMessages(prev => [...prev, botMsg])
      setIsLoading(false)
    }, 500)
  }

  const resetChat = () => {
    setMessages([initialBotMessage])
    setSession({ mode: 'idle' })
  }

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center group"
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          {!isOpen ? (
            <MessageCircle className="w-6 h-6" />
          ) : (
            <X className="w-6 h-6" />
          )}
        </motion.div>
      </motion.button>

      {/* Chat Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-40 w-80 bg-card border-2 border-border rounded-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 px-4 py-4 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-foreground">Civics Assistant</h3>
                <p className="text-xs text-muted-foreground">Learn & Find Officials</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 h-96 bg-background/50">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      msg.type === 'user'
                        ? 'bg-primary text-white rounded-br-none'
                        : 'bg-muted text-foreground rounded-bl-none'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </motion.div>
              ))}

              {/* Action Buttons */}
              {session.mode === 'idle' && messages.length === 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col gap-2"
                >
                  <Button
                    onClick={() => handleModeSelect('learn')}
                    className="w-full justify-start bg-primary/10 hover:bg-primary/20 text-primary"
                  >
                    Learn Civics
                    <ArrowRight className="ml-auto w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => handleModeSelect('official_finder')}
                    className="w-full justify-start bg-accent/10 hover:bg-accent/20 text-accent"
                  >
                    Find My Official
                    <ArrowRight className="ml-auto w-4 h-4" />
                  </Button>
                </motion.div>
              )}

              {/* Problem Selection */}
              {session.mode === 'official_finder' && !session.problemType && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-2 gap-2"
                >
                  {problemCategories.map((problem) => (
                    <Button
                      key={problem.id}
                      onClick={() => handleProblemSelect(problem.id)}
                      size="sm"
                      variant="outline"
                      className="text-xs h-auto py-2 flex flex-col items-center gap-1"
                    >
                      <span>{problem.label}</span>
                    </Button>
                  ))}
                </motion.div>
              )}

              {/* Location Selection */}
              {session.mode === 'official_finder' && session.problemType && !session.locationLevel && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col gap-2"
                >
                  {locationLevels.map((location) => (
                    <Button
                      key={location.id}
                      onClick={() => handleLocationSelect(location.id as LocationLevel)}
                      variant="outline"
                      size="sm"
                      className="text-xs justify-start"
                    >
                      {location.label}
                    </Button>
                  ))}
                </motion.div>
              )}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-1"
                >
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100" />
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200" />
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Box */}
            <form
              onSubmit={handleSendMessage}
              className="p-3 border-t border-border bg-card flex gap-2"
            >
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask a question..."
                className="text-xs h-8"
                disabled={isLoading}
              />
              <Button
                type="submit"
                size="icon"
                className="h-8 w-8"
                disabled={isLoading}
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>

            {/* Footer */}
            <div className="px-3 py-2 bg-muted/50 border-t border-border text-xs text-muted-foreground text-center">
              <p>Educational & informational support only</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
