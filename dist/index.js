"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const person_1 = require("./person");
console.log(person_1.person);
let message = 2;
// Type Assertion
let secondMessage = "hello world";
// Let secondMessage: string = "hello world"
// Any
let welcomeMessage = "welcome";
welcomeMessage = 2;
welcomeMessage = [];
welcomeMessage = () => { };
welcomeMessage = "Aluno da Full Stack Weekend";
//Listas 
const ids = [2, 2, 2];
const names = ["Luan", "Arrascaeta", "Fallen"];
const booleans = [true, false, true, false];
const anyList = [1, "Luan", false, () => { }];
//Tuplas
// const person: [number, string] = [1, "Luan"];
//Listas de Tuplas
const people = [
    [1, "Luan"],
    [2, "Arrascaeta"],
    [3, "Fallen"],
];
// Intersection Types
const productId = 2;
// Enums
var ProductCategory;
(function (ProductCategory) {
    ProductCategory["tshirts"] = "Camiseta";
    ProductCategory["shoes"] = "T\u00EAnis";
})(ProductCategory || (ProductCategory = {}));
var Direction;
(function (Direction) {
    Direction[Direction["up"] = 1] = "up";
    Direction[Direction["down"] = 2] = "down";
    Direction[Direction["left"] = 3] = "left";
})(Direction || (Direction = {}));
const shoeCategory = ProductCategory.tshirts;
const left = Direction.left; //3
console.log(shoeCategory); // Camiseta
class Person {
    static sayHello() {
        console.log("Hello");
    }
}
