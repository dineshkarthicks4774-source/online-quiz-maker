import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = ({ user }) => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card" style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1 style={{ fontSize: '48px', color: '#667eea', marginBottom: '20px' }}>🎯 Online Quiz Maker</h1>
        <p style={{ fontSize: '20px', color: '#666', marginBottom: '40px' }}>
          Create custom quizzes, challenge yourself, and track your progress!
        </p>
        {user ? (
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" style={{ fontSize: '18px', padding: '15px 30px' }} onClick={() => navigate('/create')}>
              ✏️ Create Quiz
            </button>
            <button className="btn btn-secondary" style={{ fontSize: '18px', padding: '15px 30px' }} onClick={() => navigate('/quizzes')}>
              📋 Take Quiz
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" style={{ fontSize: '18px', padding: '15px 30px' }} onClick={() => navigate('/login')}>
              Login
            </button>
            <button className="btn btn-secondary" style={{ fontSize: '18px', padding: '15px 30px' }} onClick={() => navigate('/register')}>
              Register
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
