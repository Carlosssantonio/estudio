import React from 'react';

const ProgressBar = ({ currentIndex, totalQuestions }) => {
  const progressPercentage = totalQuestions > 0 ? ((currentIndex + 1) / totalQuestions) * 100 : 0;

  return (
    <div className="progress-container">
      <p>{`Question ${currentIndex + 1} of ${totalQuestions}`}</p>
      <div className="progress-bar">
        <div className="progress-bar-inner" style={{ width: `${progressPercentage}%` }}></div>
      </div>
    </div>
  );
};

export default ProgressBar;
