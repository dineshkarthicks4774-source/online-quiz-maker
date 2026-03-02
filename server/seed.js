const User = require('./models/User');
const Quiz = require('./models/Quiz');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
  try {
    const userCount = await User.countDocuments();
    const quizCount = await Quiz.countDocuments();

    if (userCount > 0 || quizCount > 0) {
      console.log('Database already has data. Skipping seed.');
      return;
    }

    const hashedPassword = await bcrypt.hash('demo123', 10);
    const demoUser = await User.create({
      name: 'Demo User',
      email: 'demo@quiz.com',
      password: hashedPassword
    });

    await Quiz.insertMany([
      {
        title: 'JavaScript Basics',
        description: 'Test your knowledge of JavaScript fundamentals',
        createdBy: demoUser._id,
        questions: [
          {
            questionText: 'What does "JS" stand for?',
            options: ['JavaScript', 'JavaSource', 'JustScript', 'JScript'],
            correctAnswer: 0
          },
          {
            questionText: 'Which keyword is used to declare a variable in JavaScript?',
            options: ['var', 'int', 'string', 'variable'],
            correctAnswer: 0
          },
          {
            questionText: 'What is the result of: 2 + "2"?',
            options: ['4', '22', 'Error', 'NaN'],
            correctAnswer: 1
          },
          {
            questionText: 'Which method is used to parse a string to an integer?',
            options: ['parseInt()', 'parseFloat()', 'Number()', 'toInt()'],
            correctAnswer: 0
          },
          {
            questionText: 'What is the correct way to write a JavaScript array?',
            options: ['var colors = "red", "green", "blue"', 'var colors = (1:"red", 2:"green")', 'var colors = ["red", "green", "blue"]', 'var colors = 1 = ("red"), 2 = ("green")'],
            correctAnswer: 2
          }
        ]
      },
      {
        title: 'General Knowledge Quiz',
        description: 'Test your general knowledge with these questions',
        createdBy: demoUser._id,
        questions: [
          {
            questionText: 'What is the capital of France?',
            options: ['London', 'Berlin', 'Paris', 'Madrid'],
            correctAnswer: 2
          },
          {
            questionText: 'Which planet is known as the Red Planet?',
            options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
            correctAnswer: 1
          },
          {
            questionText: 'Who painted the Mona Lisa?',
            options: ['Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Michelangelo'],
            correctAnswer: 2
          },
          {
            questionText: 'What is the largest ocean on Earth?',
            options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
            correctAnswer: 3
          },
          {
            questionText: 'In which year did World War II end?',
            options: ['1943', '1944', '1945', '1946'],
            correctAnswer: 2
          }
        ]
      },
      {
        title: 'React Fundamentals',
        description: 'Test your React.js knowledge',
        createdBy: demoUser._id,
        questions: [
          {
            questionText: 'What is React?',
            options: ['A JavaScript library', 'A programming language', 'A database', 'An operating system'],
            correctAnswer: 0
          },
          {
            questionText: 'Which hook is used to manage state in functional components?',
            options: ['useEffect', 'useState', 'useContext', 'useReducer'],
            correctAnswer: 1
          },
          {
            questionText: 'What does JSX stand for?',
            options: ['JavaScript XML', 'Java Syntax Extension', 'JavaScript Extension', 'Java XML'],
            correctAnswer: 0
          },
          {
            questionText: 'Which method is used to create components in React?',
            options: ['React.createComponent()', 'React.component()', 'function or class', 'React.make()'],
            correctAnswer: 2
          }
        ]
      }
    ]);

    console.log('✅ Database seeded with sample quizzes!');
    console.log('📧 Demo account: demo@quiz.com / demo123');
  } catch (err) {
    console.error('Seed error:', err);
  }
};

module.exports = seedDatabase;
