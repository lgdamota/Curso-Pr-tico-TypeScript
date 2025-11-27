abstract class Animal {
    protected name: string;

    constructor(name: string) {
        this.name = name;
    }
    abstract makeSound(): void;
    move(): void {

        console.log('Moving...');
    }
}

class Dog extends Animal {
    constructor(name: string) {
        super(name);
    }
    makeSound(): void {
        console.log('Woof!');
        this.name
    }
}

class Product {
    constructor(private price: number, private discountPercentage: number) {}

    getPriceWithDiscount(): number {
        return this.price * (1 - this.discountPercentage / 100);
    }
}

const product = new Product(100, 10);
product.getPriceWithDiscount();

class Cat extends Animal {
    makeSound(): void {
        console.log('Meow!');
    }
}

const dog = new Dog("Rex");
dog.makeSound();
dog.move();

class Person {
  //Só consigo mudar no construtor
 protected readonly id: string;
  protected readonly name: string;
  protected readonly age: number;
  constructor(id: string, name: string, age: number) {
   this.id = id;
    this.name = name;
    this.age = age;
   
  }
  getId(): string {
    return this.id;
  }
}
//const person = new Person('1', 'Luan', 26);
//person.getId();