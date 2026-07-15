const student ={
    fullName: "Manan Kaneriya",
    age: 22,
    cgpa: 6.5,
    isPass: true,
};

student.age = student.age +1;

student["cgpa"] = student["cgpa"] + 0.5;
 
let x;

let a = null;

console.log(student);
console.log(student.fullName);
console.log(student["age"]);
console.log(student["cgpa"]);
console.log(x);
console.log(a);