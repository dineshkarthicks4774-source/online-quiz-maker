import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { result, quiz, answers } = location.state || {};

  if (!result) return <div className="container"><p style={{ color: 'white' }}>No result found</p></div>;

  return (
    <div className="container">
      <div className="card result-card">
        <h2>Quiz Completed! 🎉</h2>
        <div className="score">{result.score}/{result.totalQuestions}</div>
        <p style={{ fontSize: '24px', color: '#666' }}>Percentage: {result.percentage}%</p>

        <div style={{ textAlign: 'left', marginTop: '40px' }}>
          <h3>Review Answers:</h3>
          {quiz.questions.map((q, i) => (
            <div key={i} style={{ marginTop: '20px', padding: '15px', background: '#f7fafc', borderRadius: '8px' }}>
              <p><strong>Q{i + 1}: {q.questionText}</strong></p>
              <p style={{ color: answers[i] === q.correctAnswer ? 'green' : 'red' }}>
                Your answer: {q.options[answers[i]]} {answers[i] === q.correctAnswer ? '✓' : '✗'}
              </p>
              {answers[i] !== q.correctAnswer && (
                <p style={{ color: 'green' }}>Correct answer: {q.options[q.correctAnswer]}</p>
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '30px' }}>
          <button className="btn btn-primary" onClick={() => navigate('/quizzes')}>Take Another Quiz</button>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>Home</button>
        </div>
      </div>
    </div>
  );
};

export default Result;
