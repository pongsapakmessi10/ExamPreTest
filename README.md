# PreTest คณิต ม.3 - Quiz Application

A comprehensive quiz application built with React + Vite for mathematics pre-testing for grade 9 students.

## Features

### Core Features
- ✅ **Question Management**: 10 sample math questions with multiple choice format
- ✅ **State Management**: React Context for global state management
- ✅ **Local Storage**: Persistent answers and settings
- ✅ **Responsive Design**: Works on desktop and mobile devices

### Advanced Features
- ⏰ **Timer System**: Configurable time limits (5, 10, 15, 20 minutes or unlimited)
- 🔀 **Question Shuffling**: Random question order and option shuffling
- 📊 **Progress Tracking**: Visual progress bar and question navigation
- 📝 **Answer Summary**: Shows unanswered questions with quick navigation
- 🏆 **Ranking System**: Top 50 scores saved in localStorage
- 🎨 **Theme Toggle**: Dark/Light mode support
- 📱 **Mobile Optimized**: Responsive design for all screen sizes

### Quiz Features
- **Question Navigation**: Jump to any question with visual indicators
- **Answer Persistence**: Answers saved automatically
- **Time Management**: Visual countdown with warnings
- **Score Calculation**: Percentage-based scoring with performance levels
- **Review System**: Detailed answer review with correct/incorrect indicators
- **Ranking Display**: Top 10 leaderboard with personal rank

## Installation

1. **Create the project:**
```bash
npm create vite@latest pretest-m3 -- --template react
cd pretest-m3
```

2. **Install dependencies:**
```bash
npm install react-router-dom
```

3. **Replace the files** with the provided code structure

4. **Run the development server:**
```bash
npm run dev
```

## Project Structure

```
pretest-m3/
├─ index.html
├─ package.json
├─ vite.config.js
├─ README.md
└─ src/
   ├─ main.jsx
   ├─ App.jsx
   ├─ routes/
   │  ├─ Intro.jsx          # Landing page with settings
   │  ├─ Quiz.jsx           # Main quiz interface
   │  └─ Result.jsx        # Results and ranking
   ├─ components/
   │  ├─ QuestionCard.jsx   # Individual question display
   │  ├─ ProgressBar.jsx   # Progress indicator
   │  └─ Timer.jsx         # Countdown timer
   ├─ data/
   │  └─ questions.js      # Question database
   ├─ context/
   │  └─ QuizContext.jsx   # Global state management
   ├─ utils/
   │  └─ scoring.js        # Scoring and ranking logic
   └─ styles.css           # Comprehensive styling
```

## Key Components

### QuizContext
- Manages quiz state, answers, timer, and theme
- Handles question shuffling and option randomization
- Persists data to localStorage

### Timer Component
- Visual countdown with color-coded warnings
- Automatic submission when time expires
- Configurable time limits

### Ranking System
- Saves top 50 scores to localStorage
- Displays leaderboard with personal rank
- Performance level indicators

### Theme System
- Dark/Light mode toggle
- CSS custom properties for easy theming
- Smooth transitions between themes

## Customization

### Adding Questions
Edit `src/data/questions.js` to add more questions:
```javascript
{
  id: 11,
  type: "mcq",
  stem: "Your question here?",
  choices: ["Option 1", "Option 2", "Option 3", "Option 4"],
  answerIndex: 0, // Index of correct answer
  points: 1
}
```

### Styling
The app uses CSS custom properties for theming. Modify `src/styles.css` to change colors and styling.

### Time Limits
Add more time options in `src/routes/Intro.jsx`:
```javascript
{ value: 1800, label: "30 นาที" }
```

## Features in Detail

### Question Shuffling
- Questions are shuffled on quiz start
- Individual question options are also randomized
- Maintains correct answer mapping

### Answer Persistence
- Answers saved automatically to localStorage
- Resume quiz from where you left off
- Clear data option available

### Performance Levels
- ยอดเยี่ยม (90%+): Green
- ดีมาก (80%+): Blue  
- ดี (70%+): Purple
- พอใช้ (60%+): Orange
- ต้องปรับปรุง (<60%): Red

### Mobile Optimization
- Responsive grid layouts
- Touch-friendly buttons
- Optimized typography
- Collapsible sections

## Browser Support
- Modern browsers with ES6+ support
- LocalStorage required for data persistence
- CSS Grid and Flexbox support recommended

## Development
```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run preview # Preview production build
```

## License
© 2024 PreTest - Educational Use
# ExamPreTest
