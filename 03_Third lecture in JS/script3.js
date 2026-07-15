/*for(let i=1; i<=5; i++){
    console.log("Manan", i);
} 
*/
//whiile loop
/*let i=1;
while(i<=5){
    console.log("Manan", i);
    i++;
} 
*/
/*
//for of loop
let size=0;
let str = "Manan";
for(let i of str){
    console.log("i=", i);
    size++;
}
console.log("Size of the string is:", size);
*/

//for in loop
/*
let student={
    name: "Manan",
    age: 20,
    cgpa: 9.5,
};
for(let i in student){
    console.log("key =", i, "value =", student[i]);
}
*/
//practise question 1
/*let i=1;
while(i<=100){
    if(i%2==0){
        console.log(i);
    }
    i++;
}
    */
//practis equestion 2
/* 
let guessnum = prompt("Guess the number:");
let i = prompt("Enter the number:");
while (i != guessnum) {
    console.log("You guessed the number correctly");
    let i = prompt("Enter the number:");
    if (i != guessnum) {
    console.log("You guessed the number incorrectly");
    }
    i++;
}
*/
//practise question 2 - corrected version
/*let gameNum = 25;
let guess = prompt("Enter the number:");
while (guess != gameNum) {
    guess = prompt("Wrong! Enter the number again:");
}
console.log("You guessed the number correctly");
*/
let str = "Manan\tkaneriya";
console.log(str.length); 