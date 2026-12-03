const express  = require("express");
const {PrismaClient} = require("@prisma/client");
const app = express();
const prisma = new PrismaClient();

const PORT = 8000;

app.get("/",(req,res)=>{
    res.send("Ready to work...");
});

//sample get API checking
app.get("/students", async(req,res)=>{
    const allstudentdata = await prisma.students.findMany();
    res.send(allstudentdata);
})

app.listen(PORT,()=>{
    console.log(`listening on PORT localhost:${PORT}`);
});