import express from "express";
const app = express();
import { add } from '@repo/common/add';

console.log(add(1, 2));

app.get("/", (req, res) => {
    res.json({
        message: "hello world"
    });
})

app.listen(5000, ()=>{
    console.log("running on port 5000");
})