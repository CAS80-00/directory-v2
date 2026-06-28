import express from "express"; // 1. Uncommented this line!
import employeeRouter from "./routes/employees.js";

const app = express();

// Body parsing middleware so req.body isn't undefined
app.use(express.json());

// 2. Added the base route to pass your first failing test!
app.get("/", (req, res) => {
  res.send("Hello employees!");
});

// Mount the router (prefixes all routes inside with /employees)
app.use("/employees", employeeRouter);

// Catch-all error-handling middleware (MUST have 4 arguments)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong on the server." });
});

export default app;
