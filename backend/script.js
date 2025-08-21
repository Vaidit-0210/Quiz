import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Question from './models/quesModel.js';

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const addSampleQuestions = async () => {
  try {
    await connectDB();
    
    // Sample exam ID from the URL
    const examId = 'ce0e145f-9031-4964-a4ae-785411140e1f';
    
    // Sample questions
    const sampleQuestions = [
      {
        question: "What is the capital of France?",
        options: [
          { optionText: "London", isCorrect: false },
          { optionText: "Paris", isCorrect: true },
          { optionText: "Berlin", isCorrect: false },
          { optionText: "Madrid", isCorrect: false }
        ],
        examId: examId
      },
      {
        question: "Which programming language is known as the 'language of the web'?",
        options: [
          { optionText: "Java", isCorrect: false },
          { optionText: "Python", isCorrect: false },
          { optionText: "JavaScript", isCorrect: true },
          { optionText: "C++", isCorrect: false }
        ],
        examId: examId
      },
      {
        question: "What does HTML stand for?",
        options: [
          { optionText: "HyperText Markup Language", isCorrect: true },
          { optionText: "High Tech Modern Language", isCorrect: false },
          { optionText: "Home Tool Markup Language", isCorrect: false },
          { optionText: "Hyperlink and Text Markup Language", isCorrect: false }
        ],
        examId: examId
      }
    ];

    // Clear existing questions for this exam
    await Question.deleteMany({ examId });
    console.log('Cleared existing questions for exam:', examId);

    // Add new questions
    const createdQuestions = await Question.insertMany(sampleQuestions);
    console.log('Added', createdQuestions.length, 'questions to the database');
    
    // Verify questions were added
    const questions = await Question.find({ examId });
    console.log('Questions in database for exam', examId, ':', questions.length);
    
    process.exit(0);
  } catch (error) {
    console.error('Error adding sample questions:', error);
    process.exit(1);
  }
};

addSampleQuestions();