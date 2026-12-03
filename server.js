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

// sample get API with params in path checking
app.get("/students/:rollno",async(req,res)=>{
    const {rollno} = req.params;

    const studentdatabyId = await prisma.students.findUnique({
        where : {
            rollno : rollno,
        },
    });

    res.send(studentdatabyId);
})

// sample get Api with params of gender checking
app.get("/students/g/:gender",async(req,res)=>{
    const {gender} = req.params;

    const studentdatabyGender = await prisma.students.findMany({
        where : {
            gender : gender,
        },
    });

    res.send(studentdatabyGender);
});

app.listen(PORT,()=>{
    console.log(`listening on PORT localhost:${PORT}`);
});
