 
import express from "express";
import {
  createFaculty,
  getAllFaculty,
  getFacultyById,
  updateFaculty,
  deleteFaculty
} from "../controller/ManageFacultyController.js";
import { isAuthenticated, isAdmin } from "../middlewares/authMiddleware.js";

const manageFacultyRouter = express.Router();


// ✅ Create Faculty (only) admin)
manageFacultyRouter.post("/create-managefaculty", isAuthenticated, isAdmin, createFaculty);


// ✅ Get All Faculties (anyone logged-in user can see)
manageFacultyRouter.get("/get-managefaculty", isAuthenticated, getAllFaculty);

// ✅ Get Faculty by ID (anyone logged-in user can see)
manageFacultyRouter.get("/get-managefaculty/:id", isAuthenticated, getFacultyById);


// ✅ Update Faculty by ID (only admin)
manageFacultyRouter.put("/update-managefaculty/:id", isAuthenticated, isAdmin, updateFaculty);

// ✅ Delete Faculty by ID (only admin)
manageFacultyRouter.delete("/delete-managefaculty/:id", isAuthenticated, isAdmin, deleteFaculty);

export default manageFacultyRouter;
