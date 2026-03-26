import express from 'express'
const router = express.Router();

router.get('/hello', (req, res) => {
    res.send("Hello world");
})

router.get('/greet/:name', (req, res) => {
    const name = req.params.name;
    res.send(`Hello ${name}`);
})


router.get('/add/:num1/:num2', (req, res) => {
    const a = parseInt(req.params.num1);
    const b = parseInt(req.params.num2);
    if (isNaN(a) || isNaN(b)) {
        return res.send("need both numbers");
    }
    res.send(`Sum is : ${a + b}`);
})

export default router;