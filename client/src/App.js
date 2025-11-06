import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateTest = async () => {
    if (!text.trim()) {
      setError("Please enter some text");
      return;
    }

    setLoading(true);
    setError("");
    setResults(null);
    setAnswers({});

    try {
      const response = await axios.post("/api/generate-test", { text });
      setQuestions(response.data.questions);
      // Initialize answers object
      const initialAnswers = {};
      response.data.questions.forEach((q) => {
        initialAnswers[q.id] = "";
      });
      setAnswers(initialAnswers);
    } catch (err) {
      setError("Failed to generate test. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers({
      ...answers,
      [questionId]: value,
    });
  };

  const handleCheckAnswers = async () => {
    const unanswered = questions.filter(
      (q) => !answers[q.id] || answers[q.id].trim() === ""
    );
    if (unanswered.length > 0) {
      setError(`Please answer all questions (${unanswered.length} unanswered)`);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const answersArray = questions.map((q) => ({
        questionId: q.id,
        word: q.word,
        translation: q.translation,
        userAnswer: answers[q.id],
        correctAnswer: q.correctAnswer,
      }));

      const response = await axios.post("/api/check-answers", {
        answers: answersArray,
      });
      setResults(response.data);
    } catch (err) {
      setError("Failed to check answers. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setText("");
    setQuestions([]);
    setAnswers({});
    setResults(null);
    setError("");
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>English Test Generator</h1>
        <p>
          Generate vocabulary tests from English text with Armenian translations
        </p>
      </header>

      <main className="app-main">
        {questions.length === 0 ? (
          <div className="text-input-section">
            <div className="input-container">
              <label htmlFor="text-input">Enter English Text:</label>
              <textarea
                id="text-input"
                className="text-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste or type your English text here...&#10;&#10;Example:&#10;Hello world. This is a test to practice vocabulary and learn new words. Reading books helps improve your language skills."
                rows="10"
              />
              <button
                className="btn btn-primary"
                onClick={handleGenerateTest}
                disabled={loading}
              >
                {loading ? "Generating..." : "Generate Test"}
              </button>
            </div>
            {error && <div className="error-message">{error}</div>}
          </div>
        ) : (
          <div className="test-section">
            <div className="test-header">
              <h2>Vocabulary Test</h2>
              <p className="test-info">
                {questions.length} question{questions.length !== 1 ? "s" : ""}{" "}
                generated
              </p>
              {!results && (
                <button className="btn btn-secondary" onClick={handleReset}>
                  Start Over
                </button>
              )}
            </div>

            {error && <div className="error-message">{error}</div>}

            {results ? (
              <div className="results-section">
                <div className="score-card">
                  <h3>Your Score</h3>
                  <div className="score-circle">
                    <span className="score-number">{results.score}%</span>
                  </div>
                  <p className="score-details">
                    {results.correctCount} out of {results.totalCount} correct
                  </p>
                </div>

                <div className="results-list">
                  {results.results.map((result) => (
                    <div
                      key={result.questionId}
                      className={`result-item ${
                        result.isCorrect ? "correct" : "incorrect"
                      }`}
                    >
                      <div className="result-header">
                        <span className="result-icon">
                          {result.isCorrect ? "✓" : "✗"}
                        </span>
                        <span className="result-status">
                          {result.isCorrect ? "Correct" : "Incorrect"}
                        </span>
                      </div>
                      <div className="result-content">
                        <p>
                          <strong>Question:</strong>{" "}
                          {
                            questions.find((q) => q.id === result.questionId)
                              ?.question
                          }
                        </p>
                        <p>
                          <strong>Your answer:</strong> {result.userAnswer}
                        </p>
                        {!result.isCorrect && (
                          <p>
                            <strong>Correct answer:</strong>{" "}
                            {result.correctAnswer}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <button className="btn btn-primary" onClick={handleReset}>
                  Start New Test
                </button>
              </div>
            ) : (
              <div className="questions-section">
                {questions.map((question) => (
                  <div key={question.id} className="question-card">
                    <div className="question-number">
                      Question {question.id}
                    </div>
                    <p className="question-text">{question.question}</p>
                    <input
                      type="text"
                      className="answer-input"
                      value={answers[question.id] || ""}
                      onChange={(e) =>
                        handleAnswerChange(question.id, e.target.value)
                      }
                      placeholder="Enter your answer..."
                    />
                  </div>
                ))}
                <button
                  className="btn btn-primary btn-check"
                  onClick={handleCheckAnswers}
                  disabled={loading}
                >
                  {loading ? "Checking..." : "Check Answers"}
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Practice English vocabulary with Armenian translations</p>
      </footer>
    </div>
  );
}

export default App;
