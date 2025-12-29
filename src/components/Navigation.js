import React from 'react';

const Navigation = ({
  currentIndex,
  totalQuestions,
  onPrevious,
  onNext,
  onShowAnswer,
  onJump,
  isFlipped,
  toggleShowBookmarked,
  showBookmarked
}) => {
  const questionNumbers = Array.from({ length: totalQuestions }, (_, i) => i);

  return (
    <div className="navigation-controls">
      <button className="btn" onClick={onPrevious} disabled={currentIndex === 0}>
        &larr; Previous
      </button>

      <div className="question-jump">
        <label htmlFor="question-jumper">Go to:</label>
        <select
          id="question-jumper"
          value={currentIndex}
          onChange={(e) => onJump(Number(e.target.value))}
        >
          {questionNumbers.map((num) => (
            <option key={num} value={num}>
              Question {num + 1}
            </option>
          ))}
        </select>
      </div>

      <button className="btn" onClick={toggleShowBookmarked}>
        {showBookmarked ? 'Show All' : 'Show Bookmarked'}
      </button>

      <button className="btn btn-show" onClick={onShowAnswer}>
        {isFlipped ? 'Hide' : 'Show'} Answer
      </button>

      <button className="btn" onClick={onNext} disabled={currentIndex === totalQuestions - 1}>
        Next &rarr;
      </button>
    </div>
  );
};

export default Navigation;
