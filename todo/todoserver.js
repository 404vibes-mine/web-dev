const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const { todo } = require("node:test");
const fs = require("fs");

app.use(bodyParser.json());

// let todos = [];
app.get("/todos", (req, res) => {
  fs.readFile("todo.json", "utf-8", (err, data) => {
    if (err) throw err;
    res.json(JSON.parse(data));
  });
});

app.get("/todos/:id", (req, res) => {
  fs.readFile("todo.json", "utf-8", function (err, data) {
    if (err) throw err;
    const todos = JSON.parse(data);
    const todoindex = todos.find((t) => (t.id = parseInt(req.params.id)));
    if (todoindex === -1) {
      res.status(404).send();
    }
    res.json(todoindex);
  });
});

app.post("/todos/new", (req, res) => {
  let newTodo = {
    id: Math.floor(Math.random() * 100000),
    title: req.body.title,
    description: req.body.description,
  };
  fs.readFile("todo.json", "utf-8", function (err, data) {
    if (err) throw err;
    const todos = JSON.parse(data);
    todos.push(newTodo);
    fs.writeFile("todo.json", JSON.stringify(todos), (err) => {
      if (err) throw err;
    //   const todos = JSON.parse(data);
    });
    console.log("added new todo");
    res.status(201).json(newTodo);
  });
});

/*app.put("todos/:id", (req, res) => {
    fs.readFile("todo.json", "utf-8", function (err, data) {
    if (err) throw err;
    const todos = JSON.parse(data);
    const todoindex = todos.find(t => t.id = parseInt(req.params.id));
    if (todoindex == -1) {
      res.status(403).send();
    } else {
      let newTodo = {
        id: todoindex.id,
        title: req.body.title,
        description: req.body.descripttion,
      };
      todoindex = newTodo;
      fs.appendFile("todo.json", JSON.stringify(todos), (err) => {
        if (err) throw err;
        res.status(201).json(todoindex);
      });
    }
  });
}); */


app.put('/todos/:id', function(req , res) {
    fs.readFile("todo.json", "utf8", (err, data) => {
      if (err) throw err;
      let todos = JSON.parse(data);
      let todoIndex = todos.find(t => t.id == parseInt(req.params.id));
      if (todoIndex === -1) {
        res.status(404).send();
      } else {
        let updatedTodo = {
          id:todoIndex.id,
          title: req.body.title,
          description: req.body.description
        };
        todoIndex = updatedTodo;
        fs.writeFile("todo.json", JSON.stringify(todos), (err) => {
          if (err) throw err;
          res.status(200).json(updatedTodo);
        });
      }
    });
  });

app.delete("/todos/:id", (req, res) => {
  const todoindex = todos.findIndex((t) => (t.id = parseInt(req.params.id)));
  if (todoindex == -1) {
    res.status(404).send();
  } else {
    const todos = todos.splice(todoindex, 1);
    res.status(200).send();
  }
});

app.use((req, res, next) => {
  res.status(408).send();
});

app.listen(3000, () => {
  console.log("port started on http://localhost:3000/todos");
});
