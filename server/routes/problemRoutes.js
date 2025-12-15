import { Router } from "express";
import { createProblem, deleteProblem, getProblemById, getProblems, updateProblem } from "../contollers/problemController.js";

const ProblemRouter = Router();

ProblemRouter.post("/", createProblem);
ProblemRouter.get("/", getProblems);
ProblemRouter.get("/:id", getProblemById);
ProblemRouter.put("/:id", updateProblem);
ProblemRouter.delete("/:id", deleteProblem);

export default ProblemRouter;
