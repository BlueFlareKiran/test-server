import arr from "../db/tasks.js";

export const getTasks = (req, res) => {
    const limit = parseInt(req.query.limit);
    if (!limit) {
        return res.status(200).json(arr);
    }
    const result = arr.slice(0, limit);
    res.status(200).json(result);
}

export const createTask = (req, res) => {
    const text = req.body.task;

    if (!text || text.trim() === "") {
        return res.status(404).json({ message: "Valid Task is required" });
    }

    if (arr.includes(text)) {
        return res.status(404).json({ message: "Task already Exist" });
    }
    arr.push(text);
    res.status(200).json({ message: "Task Added" });
}

export const updateTask = (req, res) => {
    const id = parseInt(req.params.id);
    const task = req.body.task;
    if (!arr[id - 1]) {
        return res.status(404).json({message:"task not found"});
    }
    arr[id - 1] = task;
    res.status(200).json(arr);
}

export const searchTask = (req,res) => {
    const text = req.params.name;
    if(!text || text.trim() === "") {
        return res.status(404).json({message:"task name is required"});
    }
    const result = arr.filter(a => a == text);
    res.status(200).json(result);
}

export const getTaskById =  (req, res) => {
    const id = parseInt(req.params.id);

    if (!arr[id - 1]) {
        return res.status(404).json({message:"Task not found"});
    }
    res.status(200).json(arr[id - 1]);
}

export const deleteTask = (req, res) => {
    const id = parseInt(req.params.id);

    if (!arr[id - 1]) {
        return res.send("Task not found");
    }
    res.status(200).json(arr.splice(id - 1, 1));
}