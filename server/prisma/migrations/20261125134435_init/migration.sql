-- CreateTable
CREATE TABLE "Teacher" (
    "name" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "contactNumber" TEXT NOT NULL,

    CONSTRAINT "Teacher_pkey" PRIMARY KEY ("email")
);

-- CreateTable
CREATE TABLE "Class" (
    "level" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "formTeacherEmail" TEXT NOT NULL,

    CONSTRAINT "Class_pkey" PRIMARY KEY ("name")
);

-- CreateIndex
CREATE UNIQUE INDEX "Class_formTeacherEmail_key" ON "Class"("formTeacherEmail");

-- AddForeignKey
ALTER TABLE "Class" ADD CONSTRAINT "Class_formTeacherEmail_fkey" FOREIGN KEY ("formTeacherEmail") REFERENCES "Teacher"("email") ON DELETE RESTRICT ON UPDATE CASCADE;
