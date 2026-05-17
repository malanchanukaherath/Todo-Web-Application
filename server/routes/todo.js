const router = require("express").Router();
const Todo = require("../models/Todo");
const auth =require("../middleware/authMiddleware");
const { param } = require("./auth");

//Get Todos
router.get("/",auth, async(req, res) => {
    const todos =  await Todo.find({
        userId: req.user.id
    });
    res.json(todos);
});

//Create Todo
router.post("/", auth, async(req, res) => {
    const todo = new Todo({
        title: req.body.title,
        userId: req.user.id
    });
    await todo.save();

    res.json(todo);
});

//Delete Todo
router.delete("/:id", auth, async  (req, res) =>{
    await Todo.findByIdAndDelete(req.params.id);

    res.json({
        message: "Todo deleted"
    });
});

//Update todo status
router.put("/:id", auth, async (req, res) => {
    const todo = await Todo.findById(req.params.id);

    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
});

module.exports = router;