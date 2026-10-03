import express from "express";
const app = express();

const PORT = 3000;

let blogList = [
    {
    title: "My First Blog",
    content: "This is my first blog post."
    }
];

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("index", { blogs: blogList });
});

app.get("/create", (req, res) => {
    res.render("create");
});

app.post("/create", (req, res) => {
    postList.push({
        title: req.body.title,
        content: req.body.content
    });

    res.redirect("/");
});

app.get("/edit/:index", (req, res) => {
    const index = req.params.index;
    const post = postList[index];

    res.render("edit", { post: post, index: index });
});

app.post("/edit/:index", (req, res) => {
    const index = req.params.index;

    postList[index] = {
        title: req.body.title,
        content: req.body.content
    };

    res.redirect("/");
});

app.post("/delete/:index", (req, res) => {

    const index = req.params.index;

    postList.splice(index, 1);

    res.redirect("/");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
