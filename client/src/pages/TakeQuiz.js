import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const TakeQuiz = () => {
  const [quiz, setQuiz] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(`/api/quizzes/${id}`);
        setQuiz(res.data);
        setAnswers(new Array(res.data.questions.length).fill(null));
      } catch (err) {
        console.error(err);
      }
    };
    fetchQuiz();
  }, [id]);

  const handleAnswer = (optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[currentQ] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQ < quiz.questions.length - 1) {
      setCurrentQ(currentQ + 1);
    }
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(`/api/quizzes/${id}/submit`, { answers }, { headers: { Authorization: `Bearer ${token}` } });
      navigate(`/result/${id}`, { state: { result: res.data, quiz, answers } });
    } catch (err) {
      alert('Please login to submit quiz');
    }
  };

  if (!quiz) return <div className="container"><p style={{ color: 'white' }}>Loading...</p></div>;

  const question = quiz.questions[currentQ];

  return (
    <div className="container">
      <div className="card">
        <h2>{quiz.title}</h2>
        <p style={{ color: '#666' }}>Question {currentQ + 1} of {quiz.questions.length}</p>
        
        <div className="question-box">
          <h3>{question.questionText}</h3>
          <div className="options">
            {question.options.map((option, i) => (
              <div key={i} className={`option ${answers[currentQ] === i ? 'selected' : ''}`} onClick={() => handleAnswer(i)}>
                {option}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          {currentQ > 0 && <button className="btn btn-secondary" onClick={() => setCurrentQ(currentQ - 1)}>Previous</button>}
          {currentQ < quiz.questions.length - 1 ? (
            <button className="btn btn-primary" onClick={handleNext}>Next</button>
          ) : (
            <button className="btn btn-primary" onClick={handleSubmit}>Submit</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TakeQuiz;
