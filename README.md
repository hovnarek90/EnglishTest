# English Test Generator

A website that generates vocabulary tests from any English text you enter. Each test asks for word translations between English and Armenian to help practice and expand vocabulary.

## Features

- Enter any English text
- Automatically extracts words and generates test questions
- Tests include both English→Armenian and Armenian→English questions
- Check your answers and see your score
- Modern, user-friendly interface

## Installation

1. Install backend dependencies:
```bash
npm install
```

2. Install frontend dependencies:
```bash
cd client
npm install
cd ..
```

Or install all at once:
```bash
npm run install-all
```

## Running the Application

### Development Mode

1. Start the backend server:
```bash
npm run dev
```

2. In a new terminal, start the frontend:
```bash
cd client
npm start
```

The app will be available at `http://localhost:3000`

### Production Mode

1. Build the React app:
```bash
npm run build
```

2. Start the server:
```bash
npm start
```

The app will be available at `http://localhost:5000`

## How to Use

1. Enter or paste English text in the text area
2. Click "Generate Test" to create vocabulary questions
3. Answer each question with the translation
4. Click "Check Answers" to see your results and score
5. Review correct and incorrect answers

## Technology Stack

- **Backend**: Node.js, Express
- **Frontend**: React
- **Styling**: CSS (with modern design)

## Future Enhancements

- Expand translation dictionary
- Support for other languages
- Different question types (multiple choice, fill-in-the-blank)
- Save and review test history
- Progress tracking

# EnglishTest
