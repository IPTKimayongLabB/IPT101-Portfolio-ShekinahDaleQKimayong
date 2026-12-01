export const student = {
  name: "Shekinah Dale",
  course: "bsit",
  year: "2nd Year",

  getStudentInfo(){
    return `Student who borrowed: ${this.name} is a ${this.course} year ${this.year} student.`;
  }
};