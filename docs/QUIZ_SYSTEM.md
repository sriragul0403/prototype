# Civics Quiz System Documentation

## Overview

The Civics Quiz System is an advanced interactive assessment module designed for 6th-8th standard students. It provides three difficulty levels with integrity monitoring, fullscreen mode, and digital certificates.

## Features

### 1. Three Difficulty Levels

#### Level 1: Easy (🌱)
- **Questions**: 5
- **Passing Score**: 3/5
- **Time Limit**: 5 minutes
- **Certificate**: "Civics Learner - Level 1"
- **Sample Questions**:
  - Who is the head of the State Government?
  - What is the Constitution of India?
  - Who is an MLA?

#### Level 2: Medium (📚)
- **Questions**: 8
- **Passing Score**: 5/8
- **Time Limit**: 8 minutes
- **Certificate**: "Civics Explorer - Level 2"
- **Sample Questions**:
  - Which branch of government makes laws?
  - Who should be contacted for a village water problem?
  - What is the role of a District Collector?

#### Level 3: Hard (🚀)
- **Questions**: 10
- **Passing Score**: 7/10
- **Time Limit**: 10 minutes
- **Certificate**: "Civics Master - Level 3"
- **Sample Questions**:
  - If a road issue affects multiple villages, which official should handle it first?
  - Trace the administrative path from VAO to District Collector
  - Differentiate between MLA and Tahsildar roles

### 2. Integrity Monitoring

The system detects and warns about:
- **Fullscreen Exit**: Exiting fullscreen mode
- **Tab Switching**: Changing browser tabs
- **Page Blur**: Switching focus away from the quiz window

**Violation Policy**:
- **First Violation**: Friendly warning message (non-terminating)
- **Second Violation**: Quiz automatically ends without certificate award

### 3. Fullscreen Mode

- Quiz enters fullscreen automatically when started
- Students cannot exit fullscreen without triggering integrity warnings
- Clean, focused interface without distractions
- All navigation and questions visible within the fullscreen container

### 4. E-Certificates

- **Auto-Generated Upon Success**: Issued immediately after passing
- **Contains**:
  - Student name
  - Quiz level and certificate name
  - Score and percentage
  - Completion date
  - Unique certificate ID (format: `CERT-{timestamp}-{random}`)
- **Download Functionality**: Certificates can be downloaded as digital records
- **Cooldown Period**: 30-second cooldown before retry attempts for failed tests

### 5. User-Friendly Design

- Simple language suitable for young learners
- Clear visual feedback (selected options, progress indicators)
- Smooth animations and transitions
- Encouragement messages for both success and failure scenarios
- Progress bar showing quiz completion

## File Structure

```
components/quiz/
├── quiz-container.tsx          # Main container managing quiz state
├── quiz-level-selector.tsx     # Level selection interface
├── fullscreen-quiz.tsx         # Fullscreen quiz interface
├── quiz-certificate.tsx        # Certificate display component
├── quiz-featured-card.tsx      # Featured card for learn page
└── index.ts                    # Barrel export

lib/
└── quiz-data.ts               # Quiz questions, levels, and utilities

app/student/learn/
└── civics-quiz/
    └── page.tsx               # Quiz landing page
```

## Component Details

### QuizContainer
Main orchestrator managing quiz flow:
- Handles state transitions between selector, quiz, and certificate
- Manages cooldown periods
- Tracks attempt history
- Coordinates result handling

### QuizLevelSelector
Level selection interface:
- Displays all three difficulty levels
- Shows sample questions for each level
- Displays passing scores and time limits
- Animated level cards with selection state

### FullscreenQuiz
Fullscreen quiz experience:
- Implements fullscreen mode
- Monitors integrity violations
- Displays timer with warning colors
- Question navigation with progress indicators
- Animated transitions between questions
- Answer recording and validation

### QuizCertificate
Result and certificate display:
- Success state: Beautiful certificate design with all details
- Failure state: Encouraging retry message with tips
- Performance breakdown with score visualization
- Action buttons for download, retry, or return to learning

### QuizFeaturedCard
Featured section card on learn page:
- Eye-catching gradient design
- Shows quiz features and benefits
- Link to full quiz experience

## Quiz Questions

### Data Structure

```typescript
interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}
```

### Question Sets

- **Easy**: 5 foundational questions
- **Medium**: 8 intermediate questions
- **Hard**: 10 advanced scenario-based questions

All questions include explanations for learning purposes.

## User Flow

1. **Discovery**: Student sees "Civics Quiz Challenge" card on Learn page
2. **Navigation**: Clicks card → Lands on quiz intro page
3. **Level Selection**: Chooses difficulty level with preview of sample questions
4. **Quiz Start**: Clicks "Start Quiz" → Enters fullscreen mode
5. **Quiz Taking**: 
   - Answers questions one by one
   - Can navigate back/forward
   - Timer counts down
   - Integrity monitoring active
6. **Submission**: Completes final question → Submits quiz
7. **Results**:
   - If Passed (≥ passing score + no major violations):
     - Shows beautiful certificate
     - Displays score breakdown
     - Offers download and return options
   - If Failed:
     - Shows encouraging message
     - Provides learning tips
     - Offers retry after cooldown

## Integration Points

### In Learn Page (`app/student/learn/page.tsx`)
- Imports `QuizFeaturedCard` component
- Adds featured section "Test Your Knowledge"
- Links to `/student/learn/civics-quiz` route

### Featured Position
Appears after the Tamil Nadu Government Hierarchy section, before regular topics, giving it prominent visibility for student engagement.

## Technical Implementation

### State Management
- `useState` for quiz state, answers, timer, and violations
- `useCallback` for memoized handlers
- `useEffect` for timer and integrity monitoring

### Monitoring Techniques
- `document.fullscreenchange` event for fullscreen detection
- `document.visibilitychange` event for tab switching
- `window.blur` event for focus loss
- Real-time violation counting and handling

### Animations
- Framer Motion for smooth transitions
- Staggered animations for levels and questions
- Scale and opacity animations for interactive elements

### Responsive Design
- Mobile-optimized fullscreen mode
- Adaptive grid layouts
- Touch-friendly interactive elements
- Scales beautifully from mobile to desktop

## Future Enhancements

1. **Backend Integration**: Store quiz attempts in database
2. **Analytics**: Track student progress and learning patterns
3. **Leaderboard**: Display top performers (optional)
4. **Feedback**: Personalized learning recommendations based on results
5. **PDF Generation**: Server-side certificate generation
6. **Admin Dashboard**: Teacher tools to view student progress
7. **Question Bank**: Dynamic question selection and randomization
8. **Detailed Feedback**: Answer explanations during review mode

## Best Practices for Students

1. **Prepare**: Review the hierarchy learning module first
2. **Focus**: Ensure you're in a quiet, distraction-free environment
3. **Read Carefully**: Take time to understand each question
4. **Time Management**: Monitor the timer and pace yourself
5. **Honesty**: Maintain integrity throughout the attempt
6. **Learn**: Use explanations to understand correct answers

## Support and Troubleshooting

### Common Issues

**Q: Quiz ended suddenly during my attempt**
A: This happens after 2 integrity violations. Ensure you stay on the quiz window and don't exit fullscreen.

**Q: Can I retry immediately after failing?**
A: No, there's a 30-second cooldown period to encourage reflection and further learning.

**Q: How do I download my certificate?**
A: Click the "Download Certificate" button on the success page (feature coming soon).

**Q: Do my quiz scores affect school grades?**
A: No, these are learning assessments and don't impact school grades.
