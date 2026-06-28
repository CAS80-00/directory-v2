import express from "express";
// Import the default employees array AND the helper functions from your db file
import employees, {
  getEmployees,
  getEmployee,
  getRandomEmployee,
} from "../db/employees.js";

const router = express.Router();

// 1. GET /employees - Return the list of all employees
router.get("/", (req, res, next) => {
  try {
    res.json(getEmployees());
  } catch (error) {
    next(error);
  }
});

// 2. GET /employees/random - Return a random employee
// WARNING: This MUST be placed above the /:id route, otherwise Express thinks "random" is an ID!
router.get("/random", (req, res, next) => {
  try {
    res.json(getRandomEmployee());
  } catch (error) {
    next(error);
  }
});

// 3. GET /employees/:id - Return a specific employee by ID
router.get("/:id", (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const employee = getEmployee(id);

    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json(employee);
  } catch (error) {
    next(error);
  }
});

// 4. POST /employees - Add a new employee
router.post("/", (req, res, next) => {
  try {
    // A slightly safer body check to prevent the "Cannot destructure property 'name' of 'req.body'" TypeError
    if (
      !req.body ||
      !req.body.name ||
      typeof req.body.name !== "string" ||
      req.body.name.trim() === ""
    ) {
      return res.status(400).json({ error: "Name is required" });
    }

    const name = req.body.name.trim();

    const newEmployee = {
      id: employees.length + 1,
      name: name,
    };

    employees.push(newEmployee);
    res.status(201).json(newEmployee);
  } catch (error) {
    next(error);
  }
});

export default router;
