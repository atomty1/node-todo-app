const express = require("express");

const todos = require("./routes/todos");

const app = express();
const port = 4000;
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: false }));


app.use("/todo", todos);

app.get("/", (req, res)=>{
    res.render("index");
   
});




app.listen(port, ()=>{
    console.log("Connected");
});