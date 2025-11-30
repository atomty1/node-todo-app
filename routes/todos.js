const express = require("express");
const todoRouter = express.Router();

let allTodos = [];
todoRouter.get("/", (req, res)=>{
    res.render("todo", {todos: allTodos});
});

todoRouter.get("/create", (req, res)=>{
    res.render("createpage");
});
todoRouter.post("/", (req, res)=>{
    let {task, name, time} = req.body;
    let newTodo = {task, name, time};
    allTodos.push(newTodo);
    res.redirect("/todo");
});

module.exports = todoRouter;
