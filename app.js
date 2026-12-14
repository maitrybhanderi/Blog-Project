import express from "express";
const app = express();

const PORT = 3000;

let blogList = [
    {
    title: "My First Blog",
    content: "This is my first blog."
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
    blogList.push({
        title: req.body.title,
        content: req.body.content
    });

    res.redirect("/");
});

app.get("/edit/:index", (req, res) => {
    const index = req.params.index;
    const blogData = blogList[index];

    res.render("edit", { blog: blogData, index: index });
});

app.post("/edit/:index", (req, res) => {
    const index = req.params.index;

    blogList[index] = {
        title: req.body.title,
        content: req.body.content
    };

    res.redirect("/");
});

app.post("/delete/:index", (req, res) => {

    const index = req.params.index;

    blogList.splice(index, 1);

    res.redirect("/");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
