import axios from "axios";
import Submission from "../models/Submission.js";
import ProblemModel from "../models/Problems.js";

const JUDGE0_BASE = "https://ce.judge0.com".replace(/\/$/, "");
const judge0Headers = { "Content-Type": "application/json" };

// Run code for all test cases
export const createSubmissionMultiple = async (req, res) => {
  try {

    console.log("SUbmit" , req.body);
    const { language_id, source_code, problemId, userId } = req.body;
    const problem = await ProblemModel.findById(problemId);
    if (!problem) return res.status(404).json({ error: "Problem not found" });

    const results = [];
    let allPassed = true;

    for (const tc of problem.testCases) {
      const payload = { language_id, source_code, stdin: tc.input };
      const { data } = await axios.post(`${JUDGE0_BASE}/submissions?wait=true`, payload, { headers: judge0Headers });

      const output = data.stdout ? data.stdout.trim() : "";
      const expected = tc.expectedOutput.trim();
      let status = "Accepted";

      if (data.status?.description === "Compilation Error") status = "Compile Error";
      else if (data.status?.description === "Time Limit Exceeded") status = "Time Limit";
      else if (data.status?.description === "Runtime Error") status = "Runtime Error";
      else if (output !== expected) status = "Wrong Answer";

      if (status !== "Accepted") allPassed = false;

      results.push({ input: tc.input, expected, output, status, time: data.time, memory: data.memory });
    }

    const verdict = allPassed ? "Accepted" : "Wrong Answer";
    const score = allPassed ? 100 : 0;

    const submission = await Submission.create({ language_id, source_code, userId, problemId, results, verdict, score, finishedAt: new Date() });

    return res.status(200).json({ submission });
  } catch (err) {
    
    return res.status(500).json({ error: "Submission failed" });
  }
};

// Get all submissions of a user
export const getUserSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({ userId: req.params.userId }).populate("problemId", "title difficulty").sort({ createdAt: -1 });
    res.json({ submissions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getUserSubmissionsWithSpecificProblem = async (req, res) => {
  try {

    console.log("userproblem",req.body);
    const { userId, problemId } = req.params;

    // Build filter dynamically
    const filter = {};
    if (userId) filter.userId = userId;
    if (problemId) filter.problemId = problemId;

    const submissions = await Submission.find(filter)
      .populate("problemId", "title difficulty")
      .sort({ createdAt: -1 });

    res.json({ submissions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Get all submissions for a problem
export const getProblemSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({ problemId: req.params.problemId }).populate("userId", "name email").sort({ createdAt: -1 });
    res.json({ submissions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
