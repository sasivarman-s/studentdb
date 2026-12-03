const express  = require("express");
const app = express();

const PORT = 8000;

app.get("/",(req,res)=>{
    res.send("Ready to work...");
});

app.listen(PORT,()=>{
    console.log(`listening on PORT localhost:${PORT}`);
});