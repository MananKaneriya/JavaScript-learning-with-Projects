/*
setTimeout(() => {
    console.log("hello")
}, 2000);f
*/
 

// Synchronous Program
/*
function sum(a,b){
     console.log(a+b);
}

function calculator(a,b, sumCallback) {
     sumCallback(a,b);
}

calculator (1, 2, (a,b) => {
    console.log(a+b);
});
*/

//Asynchronous program
/*
const hello = () => {
    console.log("Hello");
}
setTimeout(hello,2000);
*/

//Callback 
/*
 function getData(dataId , getNextData) {
    
    setTimeout(() => {
        console.log("Data",dataId);
        if(getNextData){
            getNextData();
        }
    }, 2000);
 }

 //
 //Callback Hell
 getData (1 ,() =>{
    getData(2, () => {
        getData(3, () => {

        });
    });
 });
 */

 //Promise
 /*
 let promise = new Promise ((resolve,reject) => {
    console.log("Hello");
    reject("Some Error has occured");
 });
*/
/*
function getData(dataId , getNextData) {
    return new Promise((resolve,reject) => {
    setTimeout(() => {
        console.log("Data",dataId);
        resolve("Data has been Verified");
        if(getNextData){
            getNextData();
        }
    }, 2000);
    });
 }
    */
/*
 const getPromise = () => {
    return new Promise((resolve,reject) =>{
        console.log("Promise has been Made");
    // resolve("Succcess");
     reject("Netwrok Error");
    });
 };

 let promise = getPromise();
 promise.then((res) =>{
    console.log("Promise has been executed successfully");
 });
 promise.catch((err) =>{
    console.log("Promise has been executed Unsuccessfully");
 });
*/

//Promise Chaining
/*
function asyncFunc1() {
    return new Promise ((resolve,reject) =>{
        setTimeout(() => {
            console.log("Data");
            resolve("Success");
        }, 2000);
    });
}

function asyncFunc2() {
    return new Promise ((resolve,reject) =>{
        setTimeout(() => {
            console.log("Data");
            resolve("Success");
        }, 2000);
    });
}
    */


/*
console.log("Fetching Data.....");
let p1 = asyncFunc1();
p1.then((res) =>{
    console.log("Fetching Data.....");
    let p2 = asyncFunc2();
    p2.then((res) =>{

    });
});
*/

//more easy aligned promises chaining will be like this
/*
console.log("Fetching Data.....");
asyncFunc1().then((res) => {
    console.log("Fetching Data.....");
    asyncFunc2().then((res) =>{} );
});
*/

//Async-Await
/*
function api() {
    return new Promise ((resolve,reject) =>{
        setTimeout(() => {
            console.log("Weather data");
            resolve("200");
        }, 1000);
    });
}

async function getWeatherData() {
    await api();
    await api();
}
*/

function getData(dataId) {
    return new Promise((resolve,reject) => {
    setTimeout(() => {
        console.log("Data",dataId);
        resolve("Data has been Verified");
    }, 2000);
    });
 }

 /*
 async function getAllData() {
    console.log("Fetching Data 1....");
    await getData(1);
     console.log("Fetching Data 2....");
    await getData(2);
     console.log("Fetching Data 3....");
    await getData(3);
     console.log("Fetching Data 4....");
    await getData(4);
     console.log("Fetching Data 5....");
    await getData(5);
     console.log("Fetching Data 6....");
    await getData(6);
 }
 getAllData();
 */

 // IIFE(Immedietly invoked Function Expression)
 (async function (){
    console.log("Fetching Data 1....");
    await getData(1);
     console.log("Fetching Data 2....");
    await getData(2);
     console.log("Fetching Data 3....");
    await getData(3);
     console.log("Fetching Data 4....");
    await getData(4);
     console.log("Fetching Data 5....");
    await getData(5);
     console.log("Fetching Data 6....");
    await getData(6);
 })();

