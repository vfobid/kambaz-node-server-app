import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

export default function AttemptsDao() {
  const findLastAttempt = (quizId, userId) =>
    model.findOne({ quiz: quizId, user: userId }).sort({ takenAt: -1 });

  const countAttempts = (quizId, userId) =>
    model.countDocuments({ quiz: quizId, user: userId });

  const createAttempt = (attempt) => {
    const newAttempt = { ...attempt, _id: uuidv4() };
    return model.create(newAttempt);
  };

  return { findLastAttempt, countAttempts, createAttempt };
}