import AttemptsDao from "./dao.js";
import QuizzesDao from "../quizzes/dao.js";

export default function AttemptsRoutes(app) {
  const attemptsDao = AttemptsDao();
  const quizzesDao = QuizzesDao();

  const getLastAttempt = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) { res.sendStatus(401); return; }
    const attempt = await attemptsDao.findLastAttempt(quizId, currentUser._id);
    res.json(attempt);
  };

  const submitAttempt = async (req, res) => {
    const { quizId } = req.params;
    const currentUser = req.session["currentUser"];
    if (!currentUser) { res.sendStatus(401); return; }

    const quiz = await quizzesDao.findQuizById(quizId);
    if (!quiz) { res.sendStatus(404); return; }

    const count = await attemptsDao.countAttempts(quizId, currentUser._id);
    if (quiz.multipleAttempts && count >= quiz.howManyAttempts) {
      res.status(403).json({ message: "No attempts remaining" });
      return;
    }
    if (!quiz.multipleAttempts && count >= 1) {
      res.status(403).json({ message: "No attempts remaining" });
      return;
    }

    const { answers } = req.body;
    let score = 0;
    for (const q of quiz.questions) {
      const given = answers.find((a) => a.questionId === q._id);
      if (!given) continue;
      if (q.type === "MULTIPLE_CHOICE") {
        const correct = q.choices.find((c) => c.correct);
        if (correct && given.answer === correct._id) score += q.points;
      } else if (q.type === "TRUE_FALSE") {
        if (given.answer === q.correctAnswer) score += q.points;
      } else if (q.type === "FILL_IN_BLANK") {
        const normalized = (q.blanks || []).map((b) => b.toLowerCase());
        if (normalized.includes(String(given.answer).toLowerCase())) score += q.points;
      }
    }

    const attempt = await attemptsDao.createAttempt({
      quiz: quizId,
      user: currentUser._id,
      answers,
      score,
    });
    res.json(attempt);
  };

  app.get("/api/quizzes/:quizId/attempts/last", getLastAttempt);
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
}