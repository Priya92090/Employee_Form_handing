const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;


app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));


app.set("view engine", "ejs");


let employees = [];


app.get("/", (req, res) => {
  res.render("index");
});


app.post("/add-employee", (req, res) => {
  const { name, age, department, designation, salary, location } = req.body;

  const newEmployee = {
    id: employees.length + 1,
    name,
    age,
    department,
    designation,
    salary,
    location,
  };

  employees.push(newEmployee);

  res.redirect("/employees");
});


app.get("/employees", (req, res) => {
  res.render("employees", { employees });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
