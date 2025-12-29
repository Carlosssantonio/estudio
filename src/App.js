import React, { useState, useEffect } from 'react';
import questionsData from './questions.json';
import ProgressBar from './components/ProgressBar';
import QuestionCard from './components/QuestionCard';
import Navigation from './components/Navigation';
import './App.css';

function App() {
  const [allQuestions, setAllQuestions] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showBookmarked, setShowBookmarked] = useState(false);

  useEffect(() => {
    const loadedQuestions = questionsData.map(q => ({ ...q, isBookmarked: false }));
    const bookmarkedQuestions = JSON.parse(localStorage.getItem('bookmarkedQuestions'));

    if (bookmarkedQuestions) {
      loadedQuestions.forEach(q => {
        if (bookmarkedQuestions.includes(q.question)) {
          q.isBookmarked = true;
        }
      });
    }
    
    const shuffledQuestions = loadedQuestions.sort(() => Math.random() - 0.5)
    setAllQuestions(shuffledQuestions);
    setQuestions(shuffledQuestions);
  }, []);

  const toggleBookmark = (questionToToggle) => {
    const updatedQuestions = allQuestions.map(q =>
      q.question === questionToToggle.question ? { ...q, isBookmarked: !q.isBookmarked } : q
    );
    setAllQuestions(updatedQuestions);

    const bookmarked = updatedQuestions.filter(q => q.isBookmarked).map(q => q.question);
    localStorage.setItem('bookmarkedQuestions', JSON.stringify(bookmarked));
    
    if (showBookmarked) {
      setQuestions(updatedQuestions.filter(q => q.isBookmarked));
    } else {
      setQuestions(updatedQuestions);
    }
  };

  const handleShowAnswer = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setIsFlipped(false);
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleJump = (index) => {
    setIsFlipped(false);
    setCurrentIndex(index);
  }

  const toggleShowBookmarked = () => {
    setIsFlipped(false);
    setCurrentIndex(0);
    if (showBookmarked) {
      setQuestions(allQuestions);
      setShowBookmarked(false);
    } else {
      setQuestions(allQuestions.filter(q => q.isBookmarked));
      setShowBookmarked(true);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>OCI Network Certification Study Tool</h1>
        <p>Review key concepts with these flashcards.</p>
      </header>

      {questions.length > 0 ? (
        <>
          <ProgressBar currentIndex={currentIndex} totalQuestions={questions.length} />
          <QuestionCard
            question={questions[currentIndex]}
            isFlipped={isFlipped}
            toggleBookmark={toggleBookmark}
          />
          <Navigation
            currentIndex={currentIndex}
            totalQuestions={questions.length}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onShowAnswer={handleShowAnswer}
            onJump={handleJump}
            isFlipped={isFlipped}
            toggleShowBookmarked={toggleShowBookmarked}
            showBookmarked={showBookmarked}
          />
        </>
      ) : (
        showBookmarked 
        ? <p>You have no bookmarked questions.</p>
        : <p>Loading questions...</p>
      )}
    </div>
  );
}

export default App;
