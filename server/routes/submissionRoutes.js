import { Router } from "express";
import { createSubmissionMultiple, getProblemSubmissions, getUserSubmissions, getUserSubmissionsWithSpecificProblem } from "../contollers/submissionController.js";


const SubmissionRouter = Router();

// Submit code for all test cases
SubmissionRouter.post("/submissions", createSubmissionMultiple);

// Submission history
SubmissionRouter.get("/submissions/user/:userId", getUserSubmissions);
SubmissionRouter.get("/submissions/user/:userId/problem/:problemId", getUserSubmissionsWithSpecificProblem);
SubmissionRouter.get("/submissions/problem/:problemId", getProblemSubmissions);

export default SubmissionRouter;
