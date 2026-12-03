-- CreateTable
CREATE TABLE "students" (
    "rollno" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "std" TEXT NOT NULL,
    "bldgrp" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "students_rollno_key" ON "students"("rollno");
