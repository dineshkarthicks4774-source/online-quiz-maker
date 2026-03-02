import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateQuiz = () => {
  const [quiz, setQuiz] = useState({ title: '', description: '', questions: [] });
  const [currentQuestion, setCurrentQuestion] = useState({ questionText: '', options: ['', '', '', ''], correctAnswer: 0 });
  const navigate = useNavigate();

  const addQuestion = () => {
    if (currentQuestion.questionText && currentQuestion.options.every(opt => opt)) {
      setQuiz({ ...quiz, questions: [...quiz.questions, currentQuestion] });
      setCurrentQuestion({ questionText: '', options: ['', '', '', ''], correctAnswer: 0 });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/quizzes', quiz, { headers: { Authorization: `Bearer ${token}` } });
      alert('Quiz created successfully!');
      navigate('/quizzes');
    } catch (err) {
      alert('Failed to create quiz');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create New Quiz</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Quiz Title</label>
            <input type="text" required value={quiz.title} onChange={(e) => setQuiz({ ...quiz, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea required value={quiz.description} onChange={(e) => setQuiz({ ...quiz, description: e.target.value })} />
          </div>

          <h3>Add Questions ({quiz.questions.length})</h3>
          <div className="question-box">
            <div className="form-group">
              <label>Question</label>
              <input type="text" value={currentQuestion.questionText} onChange={(e) => setCurrentQuestion({ ...currentQuestion, questionText: e.target.value })} />
            </div>
            {currentQuestion.options.map((opt, i) => (
              <div className="form-group" key={i}>
                <label>Option {i + 1}</label>
                <input type="text" value={opt} onChange={(e) => {
                  const newOpts = [...currentQuestion.options];
                  newOpts[i] = e.target.value;
                  setCurrentQuestion({ ...currentQuestion, options: newOpts });
                }} />
              </div>
            ))}
            <div className="form-group">
              <label>Correct Answer</label>
              <select value={currentQuestion.correctAnswer} onChange={(e) => setCurrentQuestion({ ...currentQuestion, correctAnswer: parseInt(e.target.value) })}>
                {currentQuestion.options.map((_, i) => <option key={i} value={i}>Option {i + 1}</option>)}
              </select>
            </div>
            <button type="button" className="btn btn-secondary" onClick={addQuestion}>Add Question</button>
          </div>

          {quiz.questions.length > 0 && <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '20px' }}>Create Quiz</button>}
        </form>
      </div>
    </div>
  );
};

export default CreateQuiz;
