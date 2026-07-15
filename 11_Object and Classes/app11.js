/*
class ToyotaCar {
    constructor () {
        console.log("creating new object");
    }
    start() {
        console.log("Engine Started");
    }

    stop() {
        console.log("Engine Stoppped");
    }

    setBrand (brand) {
        this.brandName = brand;
    }
}

let  fortuner = new ToyotaCar();
fortuner.setBrand("fortuner");
let lexus = new ToyotaCar();
lexus.setBrand("lexus");
*/

/*
class ToyotaCar {
    constructor (brand) {
        this.brand = brand;
    }
    start() {
        console.log("Engine Started");
    }

    stop() {
        console.log("Engine Stoppped");
    }

    
}

let  fortuner = new ToyotaCar("fortuner");

let lexus = new ToyotaCar("lexus");
*/

/*
class Parent {
    hello() {
        console.log("Hello form the Parents.");
    }
}

class Child extends Parent {}

let obj = new Child();
*/

class Person{
    constructor() {
        this.species = "homo sapiens";
    }

    eat() {
        console.log("eat");
    }

     sleep() {
        console.log("sleep");
    }
}

class Engineering extends Person{
    constructor(branch) {
        super();
        this.branch = branch;
    }
    work() {
        console.log("Work at night adn build some projects.");
    }
}

//let mananObj = new Engineering(); 
let engObj = new Engineering("chemicle Engineering");