import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axios.get('/api/quizzes');
        setQuizzes(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchQuizzes();
  }, []);

  return (
    <div className="container">
      <h2 style={{ color: 'white', textAlign: 'center', margin: '30px 0' }}>Available Quizzes</h2>
      <div className="quiz-grid">
        {quizzes.map(quiz => (
          <div key={quiz._id} className="quiz-card">
            <h3>{quiz.title}</h3>
            <p style={{ color: '#666', margin: '10px 0' }}>{quiz.description}</p>
            <p style={{ fontSize: '14px', color: '#999' }}>By: {quiz.createdBy?.name}</p>
            <p style={{ fontSize: '14px', color: '#999' }}>Questions: {quiz.questions.length}</p>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: '15px' }} onClick={() => navigate(`/quiz/${quiz._id}`)}>
              Take Quiz
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizList;
