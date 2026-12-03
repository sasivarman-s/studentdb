const express  = require("express");
const {PrismaClient} = require("@prisma/client");
const app = express();
const prisma = new PrismaClient();
app.use(express.json());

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

// sample get Api with params of gender checking~
app.get("/students/g/:gender",async(req,res)=>{
    const {gender} = req.params;

    const studentdatabyGender = await prisma.students.findMany({
        where : {
            gender : gender,
        },
    });

    res.send(studentdatabyGender);
});

// sample post API with body data checking...
app.post("/students",async(req,res)=>{
    const data = req.body;

    const newstudentdata = await prisma.students.create({
        data : {
            rollno : data.rollno,
            name : data.name,
            gender : data.gender,
            std : data.std,
            bldgrp : data.bldgrp,
        },
    });

    res.send("new user data created....");
});


// sample put Api with body data checking (updating)
app.put("/students",async(req,res)=>{
    const data = req.body;

    const updateduserdata = await prisma.students.update({
        where : {
            rollno : data.rollno
        },data : {
            rollno : data.rollno,
            name : data.name,
            gender : data.gender,
            std : data.std,
            bldgrp : data.bldgrp
        }
    });

    res.send("new data updated...");
});

// sample delete API with body data checking...
app.delete("/students",async(req,res)=>{
    const data = req.body;

    const deletedata = await prisma.students.delete({
        where : {
            rollno : data.rollno,
        }
    });

    res.send("data deleted from DB...");
});

app.delete("/students/del/:rollno",async (req,res)=>{
    const {rollno} = req.params;

    const pathdel = await prisma.students.delete({
        where : {
            rollno : rollno
        }
    });

    res.send("data passed through path were deleted...");
})

app.listen(PORT,()=>{
    console.log(`listening on PORT localhost:${PORT}`);
});
