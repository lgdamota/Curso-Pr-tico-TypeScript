import { person } from "./person";
console.log(person);
let message: number = 2;

// Type Assertion
let secondMessage = "hello world"
// Let secondMessage: string = "hello world"

// Any
let welcomeMessage: any = "welcome";
welcomeMessage = 2;
welcomeMessage = [];
welcomeMessage = () => {};
welcomeMessage = "Aluno da Full Stack Weekend";

//Listas 
const ids: number [] = [2, 2, 2];
const names: string [] = ["Luan", "Arrascaeta", "Fallen"];
const booleans: Array<boolean>  = [true, false, true, false];
const anyList: any[] = [1, "Luan", false, () => {}];

//Tuplas
// const person: [number, string] = [1, "Luan"];

//Listas de Tuplas
const people: [number, string] [] =  [
[1, "Luan"],
[2, "Arrascaeta"],
[3, "Fallen"],

];

// Intersection Types
const productId: string | number = 2;

// Enums
enum ProductCategory {
   tshirts = "Camiseta",
   shoes = "Tênis",
}

enum Direction {
   up = 1,
   down = 2,
   left = 3,
}

const shoeCategory = ProductCategory.tshirts;
const left = Direction.left; //3

console.log(shoeCategory); // Camiseta

class Person {
  static sayHello() {
    console.log("Hello");
  }
}