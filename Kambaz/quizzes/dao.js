import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

export default function QuizzesDao() {
  const findQuizzesForCourse = (courseId) =>
    model.find({ course: courseId });

  const findQuizById = (quizId) =>
    model.findById(quizId);

  const createQuiz = (quiz) => {
    const newQuiz = { ...quiz, _id: uuidv4() };
    return model.create(newQuiz);
  };

  const deleteQuiz = (quizId) =>
    model.deleteOne({ _id: quizId });

  const updateQuiz = (quizId, quizUpdates) =>
    model.updateOne({ _id: quizId }, { $set: quizUpdates });

  return {
    findQuizzesForCourse,
    findQuizById,
    createQuiz,
    deleteQuiz,
    updateQuiz,
  };
}