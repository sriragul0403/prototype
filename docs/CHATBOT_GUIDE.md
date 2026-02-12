# Civics Chatbot Guide

## Overview
The Civics Assistant is an interactive chatbot that helps students navigate the civics learning platform and find information about government officials. It operates in two main modes and provides educational guidance in simple language suitable for 6th-8th grade students.

## Features

### 1. Floating Button Interface
- Located at the bottom-right corner of the screen
- Smooth toggle animation for open/close
- Gradient color design matching the app's primary and accent colors
- Accessible on all pages of the platform

### 2. Two Main Modes

#### Learn Civics Mode
Students can ask questions about civics concepts and receive simple, student-friendly explanations.

**Topics Covered:**
- What is Government?
- Constitution of India
- Government Officials (MLA, Collector, Tahsildar, VAO, Governor, Chief Minister)
- Legislative Branch (law-making)
- Administrative Branch (law enforcement)
- Differences between branches and levels

**Language Features:**
- Simple vocabulary suitable for young students
- Real-world examples
- Short, concise explanations
- Encouraging tone

#### Find My Official Mode
Interactive step-by-step guide to help students identify the right official to contact for different problems.

**Problem Categories:**
1. Water Issues - Water supply and sanitation problems
2. Road Issues - Broken roads, potholes, maintenance
3. Land Records - Property documents, ownership disputes
4. School Issues - Educational facilities and concerns
5. Electricity Issues - Power cuts, billing problems
6. Corruption Complaints - Report dishonest officials
7. Health Issues - Medical facilities and hygiene concerns

**Location Levels:**
1. Village - Rural areas
2. Town/City - Urban areas
3. District - Multi-area problems

**Output:**
- Specific official recommendation
- Explanation of their responsibility
- Why they handle this type of problem

### 3. Chat Interface
- Clean, minimal design
- Smooth animations for messages
- User messages appear on the right (blue)
- Bot messages appear on the left (gray)
- Scrollable message history
- Loading indicators
- Action buttons for selections

### 4. Educational Approach
- Non-political tone
- Factual, informational content
- Emphasis on civic participation
- Respectful language
- Clear disclaimer: "Educational & informational support only"

## User Experience Flow

### Learn Civics Mode Flow
```
Start → Select "Learn Civics" → Ask Question → Receive Answer → Ask More or Switch Mode
```

### Find My Official Mode Flow
```
Start → Select "Find My Official" → Choose Problem Type → Choose Location Level → Get Recommendation
```

## Message Types

### User Messages
- Custom text input
- Selection from presented options
- Quick action buttons

### Bot Messages
- Text explanations
- Action buttons for navigation
- Problem/location selection grids
- Loading states
- Suggestions with detailed reasoning

## Technical Details

### Files
- `lib/chatbot-knowledge.ts` - Knowledge base with civics content and official finder data
- `lib/chatbot-utils.ts` - Message creation utilities and type definitions
- `components/chatbot/civics-chatbot.tsx` - Main chatbot component
- `app/layout.tsx` - Integration point for global availability

### State Management
- Chat messages array
- Current session mode
- Selected problem type
- Selected location level
- Input field value
- Loading state

### Interactions
- Mode selection buttons
- Problem category selection
- Location level selection
- Text input and send
- Reset/start over option

## Design Principles

1. **Child-Safe**: All content is appropriate for 6th-8th graders
2. **Non-Intrusive**: Floating button doesn't interfere with page content
3. **Accessible**: Clear text, readable fonts, good color contrast
4. **Educational**: Focuses on learning and empowerment
5. **Guided**: Offers options rather than requiring free-form typing
6. **Helpful**: Provides clear, actionable information
7. **Honest**: Clearly states limitations and purpose

## Future Enhancements

Potential additions to the chatbot:
- Save favorite officials to bookmarks
- Share official contact information
- Quiz questions about civics
- Links to related lessons
- Feedback system for quality improvement
- Multilingual support
- Accessibility features (voice input/output)
- Integration with quiz scores
- Certificate information

## Content Guidelines

All chatbot responses follow these principles:
- Simple vocabulary (8th grade level)
- Short sentences
- Real-world examples
- Respectful tone
- Non-political stance
- Emphasis on citizen participation
- Focus on understanding, not memorization

## Disclaimer
The chatbot provides educational and informational support only. It is not a substitute for consulting actual government officials or legal advice. For serious issues, students should involve parents or teachers and contact relevant authorities directly.
