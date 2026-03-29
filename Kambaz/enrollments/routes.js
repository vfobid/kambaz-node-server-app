import EnrollmentsDao from "./dao.js";
export default function EnrollmentsRoutes(app, db) {
  const dao = EnrollmentsDao(db);
  const getMyEnrollments = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const userEnrollments = dao.findEnrollmentsForUser(currentUser._id);
    res.json(userEnrollments);
  };
  const enrollUserInCourse = (req, res) => {
    const currentUser = req.session["currentUser"];
    const { courseId } = req.params;
    const enrollment = dao.enrollUserInCourse(currentUser._id, courseId);
    res.json(enrollment);
  };
  const unenrollUserFromCourse = (req, res) => {
    const currentUser = req.session["currentUser"];
    const { courseId } = req.params;
    dao.unenrollUserFromCourse(currentUser._id, courseId);
    res.sendStatus(200);
  };
  app.get("/api/enrollments/current", getMyEnrollments);
  app.post("/api/courses/:courseId/enroll", enrollUserInCourse);
  app.delete("/api/courses/:courseId/enroll", unenrollUserFromCourse);
}