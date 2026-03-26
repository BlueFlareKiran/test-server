import express from 'express'
import arr from "../db/tasks.js";
import { createTask, deleteTask, getTaskById, getTasks, searchTask, updateTask } from '../controllers/taskController.js';

const taskRouter = express.Router();

taskRouter.use('/', (req, res, next) => {
    const token = req.query.token;
    if (token !== "123") {
        return res.send("Unauthorized");
    }
    next();
})

taskRouter.get('/', getTasks);

taskRouter.post('/', createTask);

taskRouter.put('/:id', updateTask);

taskRouter.get('/search/:name',searchTask);

taskRouter.get('/:id', getTaskById);

taskRouter.delete('/:id', deleteTask);


export default taskRouter;