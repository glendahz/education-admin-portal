export interface ClassRecord {
  level: string;
  name: string;
  formTeacher: { name: string };
}

export interface CreateClassInput {
  level: string;
  name: string;
  teacherEmail: string;
}
