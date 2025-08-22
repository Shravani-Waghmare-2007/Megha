import express from "express";
import {
  createOrUpdateSchedule,
  getAllSchedules,
  getScheduleByDeptYear,
} from "../controller/ScheduleController.js";
import { isAuthenticated, isAdmin } from "../middlewares/authMiddleware.js";

const scheduleRouter = express.Router();

// only admin  create/update 
scheduleRouter.post("/", isAuthenticated, isAdmin, createOrUpdateSchedule);

// logged-in anyone user schedule can see
scheduleRouter.get("/", isAuthenticated, getAllSchedules);

// logged-in anyone user specific schedule can see
scheduleRouter.get("/:department/:year", isAuthenticated, getScheduleByDeptYear);

export default scheduleRouter;