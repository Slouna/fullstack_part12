const express = require('express');
const { Todo } = require('../mongo')
const router = express.Router();
const {set, get} = require( "../redis/index");

/* GET todos listing. */
router.get('/', async (_, res) => {
  const todos = await Todo.find({})
  res.send(todos);
});

/* POST todo to listing. */
router.post('/', async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    done: false
  })
  const todoCounter = await get('added_todos')
  await set('added_todos', Number(todoCounter ?? 0) + 1)
  res.send(todo);
});

const singleRouter = express.Router();

const findByIdMiddleware = async (req, res, next) => {
  const { id } = req.params
  req.todo = await Todo.findById(id)
  if (!req.todo) return res.sendStatus(404)

  next()
}

/* DELETE todo. */
//fixed this too because it was not working
singleRouter.delete('/', async (req, res) => {
  await Todo.findByIdAndDelete(req.todo.id);
  res.sendStatus(204);
});

/* GET todo. */
singleRouter.get('/', async (req, res) => {
  
  res.send(req.todo); 
});

/* PUT todo. */
singleRouter.put('/', async (req, res) => {
  updatedTodo = req.body;

  req.todo.text = updatedTodo.text;
  req.todo.done = updatedTodo.done;
  await req.todo.save()
  
  res.send(req.todo); // Implement this
});

router.use('/:id', findByIdMiddleware, singleRouter)


module.exports = router;
