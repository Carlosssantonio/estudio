import React from 'react';

const QuestionCard = ({ question, isFlipped, toggleBookmark }) => {
  if (!question) {
    return (
      <div className="flashcard">
        <div className="card-face card-front">
          <p>Loading questions...</p>
        </div>
      </div>
    );
  }

  // Helper to format text with newlines
  const formatMultiLineText = (text) => {
    return text.split('\n').map((line, index) => (
      <React.Fragment key={index}>
        {line}
        <br />
      </React.Fragment>
    ));
  };

  return (
    <div className="flashcard-container">
      <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
        {/* Front of the card (Question) */}
        <div className="card-face card-front">
          <p className="question-text">{question.question}</p>
          <button
            className={`bookmark-btn ${question.isBookmarked ? 'bookmarked' : ''}`}
            onClick={() => toggleBookmark(question)}
          >
            {question.isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
        </div>

        {/* Back of the card (Answer & Explanation) */}
        <div className="card-face card-back">
          <div className="answer-section">
            <h3>Correct Answer</h3>
            <div className="correct-answer">
              {formatMultiLineText(question.correct_answer)}
            </div>
            <h3 style={{ marginTop: '1.5rem' }}>Explanation (Español)</h3>
            <p className="explanation">
              {question.explanation}
            </p>
          </div>
          <button
            className={`bookmark-btn ${question.isBookmarked ? 'bookmarked' : ''}`}
            onClick={() => toggleBookmark(question)}
          >
            {question.isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
