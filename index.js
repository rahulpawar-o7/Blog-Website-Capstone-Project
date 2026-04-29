import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
var posts = [];

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Static files
app.use(express.static("public"));

// EJS
app.set("view engine", "ejs");

// Home Route
app.get("/", (req, res) => {
  res.render("index",{
    postss: posts
  });
});

app.get("/create", (req, res) => {
  res.send("Create Page");
});

app.post("/create" , (req, res)=> {
  const titleAdd = req.body.title;
  const contentAdd = req.body.content;

  posts.push({
    id: Date.now(),
    title: titleAdd,
    content: contentAdd
  }); 
  res.redirect("/");
});

app.get("/edit", (req, res) => {
  res.send("Edit Page");
});
app.get("/edit/:id", (req, res) => {

  const id = req.params.id;

  const post = posts.find(p => p.id == id);

  res.render("edit", {
    post: post
  });

});

app.post("/edit/:id", (req, res) => {

  const id = req.params.id;

  const post = posts.find(p => p.id == id);

  post.title = req.body.title;
  post.content = req.body.content;

  res.redirect("/");

});


app.post("/delete/:id", (req, res) => {

  const id = req.params.id;

  posts = posts.filter(p => p.id != id);

  res.redirect("/");

});


// Server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});