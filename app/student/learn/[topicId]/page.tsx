"use client"

import { useState, use } from "react"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft, 
  ArrowRight,
  CheckCircle,
  XCircle,
  BookOpen,
  Lightbulb,
  Star
} from "lucide-react"
import Link from "next/link"

// Sample topic content
const topicContent: Record<string, { title: string; lessons: { title: string; content: string; illustration: string }[]; quiz: { question: string; options: string[]; correct: number }[] }> = {
  "what-is-government": {
    title: "What is Government?",
    lessons: [
      {
        title: "Why Do We Need Rules?",
        content: "Imagine a cricket match without any rules - chaos, right? Just like sports need rules, communities need rules too! Government makes and enforces these rules so everyone can live together peacefully.",
        illustration: "Think of government as the referee in a big game called 'Society'!"
      },
      {
        title: "What Does Government Do?",
        content: "Government does many important things: it builds roads and schools, keeps us safe with police and firefighters, provides clean water, and makes sure everyone follows the rules.",
        illustration: "Government is like the principal of a very big school - the whole country!"
      },
      {
        title: "Types of Government",
        content: "There are different types of governments. In a democracy like ours, people choose their leaders through voting. Everyone gets a say in how things are run!",
        illustration: "In a democracy, it's like the whole class voting on where to go for a picnic!"
      },
      {
        title: "Government Levels",
        content: "We have different levels of government: local (your city/village), state, and national (the whole country). Each level handles different things to make life better for everyone.",
        illustration: "It's like having a class monitor, a house captain, and a school head boy/girl!"
      }
    ],
    quiz: [
      {
        question: "Why do we need a government?",
        options: [
          "To make and enforce rules for everyone",
          "To play games with us",
          "To give us homework",
          "To tell us what to eat"
        ],
        correct: 0
      },
      {
        question: "In a democracy, how are leaders chosen?",
        options: [
          "By fighting",
          "By the richest person",
          "Through voting by the people",
          "By luck"
        ],
        correct: 2
      },
      {
        question: "Which is NOT a level of government?",
        options: [
          "Local",
          "State",
          "National",
          "Classroom"
        ],
        correct: 3
      }
    ]
  }
}

// Default content for other topics
const defaultContent = {
  title: "Topic Coming Soon",
  lessons: [
    {
      title: "Introduction",
      content: "This topic is being prepared with fun lessons just for you! Check back soon to learn more about this exciting civics topic.",
      illustration: "Great things take time to create - just like this lesson!"
    }
  ],
  quiz: [
    {
      question: "What makes a good citizen?",
      options: [
        "Someone who follows rules and helps others",
        "Someone who only thinks about themselves",
        "Someone who never participates",
        "Someone who breaks rules"
      ],
      correct: 0
    }
  ]
}

export default function TopicPage({ params }: { params: Promise<{ topicId: string }> }) {
  const resolvedParams = use(params)
  const [currentView, setCurrentView] = useState<'lessons' | 'quiz' | 'results'>('lessons')
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<boolean[]>([])

  const content = topicContent[resolvedParams.topicId] || defaultContent
  const currentLesson = content.lessons[currentLessonIndex]
  const currentQuestion = content.quiz[currentQuestionIndex]

  const handleNextLesson = () => {
    if (currentLessonIndex < content.lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1)
    } else {
      setCurrentView('quiz')
    }
  }

  const handlePrevLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1)
    }
  }

  const handleAnswerSelect = (index: number) => {
    if (showFeedback) return
    setSelectedAnswer(index)
    setShowFeedback(true)
    
    const isCorrect = index === currentQuestion.correct
    if (isCorrect) {
      setScore(score + 1)
    }
    setAnswers([...answers, isCorrect])
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < content.quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null)
      setShowFeedback(false)
    } else {
      setCurrentView('results')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link 
              href="/student/learn"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">All Topics</span>
            </Link>
            
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              <span className="font-bold text-foreground">{content.title}</span>
            </div>

            <div className="w-24" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12 max-w-3xl">
        {/* Lessons View */}
        {currentView === 'lessons' && (
          <div className="space-y-6">
            {/* Progress */}
            <div className="flex items-center gap-2 mb-8">
              {content.lessons.map((_, index) => (
                <div 
                  key={index}
                  className={`h-2 flex-1 rounded-full transition-colors ${
                    index <= currentLessonIndex ? 'bg-primary' : 'bg-border'
                  }`}
                />
              ))}
            </div>

            {/* Lesson Card */}
            <div className="bg-card rounded-3xl p-8 border border-border shadow-lg">
              <div className="mb-6">
                <span className="text-sm text-primary font-medium">
                  Lesson {currentLessonIndex + 1} of {content.lessons.length}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-2">
                  {currentLesson.title}
                </h2>
              </div>

              <p className="text-lg text-foreground leading-relaxed mb-8">
                {currentLesson.content}
              </p>

              {/* Fun Illustration Note */}
              <div className="bg-secondary/30 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-5 h-5 text-secondary-foreground" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Fun Fact!</h4>
                  <p className="text-muted-foreground">{currentLesson.illustration}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={handlePrevLesson}
                disabled={currentLessonIndex === 0}
                className="rounded-full bg-transparent"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              <Button
                onClick={handleNextLesson}
                className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {currentLessonIndex === content.lessons.length - 1 ? 'Take Quiz' : 'Next'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Quiz View */}
        {currentView === 'quiz' && (
          <div className="space-y-6">
            {/* Progress */}
            <div className="flex items-center gap-2 mb-8">
              {content.quiz.map((_, index) => (
                <div 
                  key={index}
                  className={`h-2 flex-1 rounded-full transition-colors ${
                    index < currentQuestionIndex ? 'bg-primary' : 
                    index === currentQuestionIndex ? 'bg-primary/50' : 'bg-border'
                  }`}
                />
              ))}
            </div>

            {/* Question Card */}
            <div className="bg-card rounded-3xl p-8 border border-border shadow-lg">
              <div className="mb-6">
                <span className="text-sm text-primary font-medium">
                  Question {currentQuestionIndex + 1} of {content.quiz.length}
                </span>
                <h2 className="text-xl md:text-2xl font-bold text-foreground mt-2">
                  {currentQuestion.question}
                </h2>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showFeedback}
                    className={`w-full p-4 rounded-2xl text-left transition-all ${
                      showFeedback
                        ? index === currentQuestion.correct
                          ? 'bg-primary/20 border-2 border-primary'
                          : index === selectedAnswer
                            ? 'bg-destructive/20 border-2 border-destructive'
                            : 'bg-muted border-2 border-transparent'
                        : selectedAnswer === index
                          ? 'bg-primary/10 border-2 border-primary'
                          : 'bg-muted border-2 border-transparent hover:border-primary/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        showFeedback && index === currentQuestion.correct
                          ? 'bg-primary text-primary-foreground'
                          : showFeedback && index === selectedAnswer
                            ? 'bg-destructive text-destructive-foreground'
                            : 'bg-card text-foreground'
                      }`}>
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span className="text-foreground">{option}</span>
                      {showFeedback && index === currentQuestion.correct && (
                        <CheckCircle className="w-5 h-5 text-primary ml-auto" />
                      )}
                      {showFeedback && index === selectedAnswer && index !== currentQuestion.correct && (
                        <XCircle className="w-5 h-5 text-destructive ml-auto" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Feedback */}
              {showFeedback && (
                <div className={`mt-6 p-4 rounded-2xl ${
                  selectedAnswer === currentQuestion.correct
                    ? 'bg-primary/10'
                    : 'bg-destructive/10'
                }`}>
                  <p className={`font-bold ${
                    selectedAnswer === currentQuestion.correct
                      ? 'text-primary'
                      : 'text-destructive'
                  }`}>
                    {selectedAnswer === currentQuestion.correct
                      ? 'Great job! That is correct!'
                      : 'Not quite right, but keep learning!'
                    }
                  </p>
                </div>
              )}
            </div>

            {/* Next Button */}
            {showFeedback && (
              <div className="flex justify-end">
                <Button
                  onClick={handleNextQuestion}
                  className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {currentQuestionIndex === content.quiz.length - 1 ? 'See Results' : 'Next Question'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Results View */}
        {currentView === 'results' && (
          <div className="text-center">
            <div className="bg-card rounded-3xl p-8 md:p-12 border border-border shadow-lg">
              {/* Score Display */}
              <div className="mb-8">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-primary/10 rounded-full mb-4">
                  <Star className="w-12 h-12 text-primary fill-primary" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Quiz Complete!
                </h2>
                <p className="text-muted-foreground text-lg">
                  You got {score} out of {content.quiz.length} questions right
                </p>
              </div>

              {/* Score Visual */}
              <div className="flex justify-center gap-2 mb-8">
                {answers.map((correct, index) => (
                  <div 
                    key={index}
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      correct ? 'bg-primary/20' : 'bg-destructive/20'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle className="w-6 h-6 text-primary" />
                    ) : (
                      <XCircle className="w-6 h-6 text-destructive" />
                    )}
                  </div>
                ))}
              </div>

              {/* Encouragement */}
              <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-6 mb-8">
                <p className="text-foreground font-medium">
                  {score === content.quiz.length
                    ? 'Perfect score! You are a civics superstar!'
                    : score >= content.quiz.length / 2
                      ? 'Good job! Keep learning and you will do even better!'
                      : 'Keep practicing! Every effort counts in learning.'
                  }
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="outline"
                  onClick={() => {
                    setCurrentView('lessons')
                    setCurrentLessonIndex(0)
                    setCurrentQuestionIndex(0)
                    setSelectedAnswer(null)
                    setShowFeedback(false)
                    setScore(0)
                    setAnswers([])
                  }}
                  className="rounded-full"
                >
                  Review Lessons
                </Button>
                <Link href="/student/learn">
                  <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto">
                    Choose Another Topic
                  </Button>
                </Link>
              </div>
            </div>

            {/* Note about credits */}
            <p className="mt-6 text-sm text-muted-foreground">
              Remember: Credits are for learning, not for marks! Keep exploring and growing.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
