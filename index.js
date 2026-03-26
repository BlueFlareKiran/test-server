import express from "express";
import router from "./routes/generalRoutes.js";
import taskRouter from "./routes/taskRoutes.js";

const app = express();
app.use(express.json());

app.use('/',router);
app.use('/tasks',taskRouter);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});



