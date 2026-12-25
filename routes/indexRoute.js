import { Router } from "express";
const indexRouter = Router();

const messages = [
    {
        id: 0,
        text: "Hi there!",
        user: "Amando",
        added: new Date()
    },
    {
        id: 1,
        text: "Hello World!",
        user: "Charles",
        added: new Date()
    }
]

indexRouter.get("/", (req, res) => {
    res.render("index", { title: "Mini Messageboard", messages })
})

indexRouter.get("/new", (req, res) => {
    res.render("form", { title: "New Message"})
})

indexRouter.post("/new", (req, res) => {
    messages.push({
      id: messages.length,
      text: req.body.messageText,
      user: req.body.authorName,
      added: new Date(),
    });
    res.status(200).redirect("/");
})

indexRouter.get("/message/:id", (req, res) => {
    const message = messages.find((msg) => msg.id === Number(req.params.id));
    if (!message) {
        return res.status(404).send("<p> Message not found </p>")
        
    }
    res.render("message", { title: "Message Details", message });
});

export default indexRouter;