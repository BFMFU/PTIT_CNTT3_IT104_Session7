class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(this.name);
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name);
        this.name = name;
    }
    makeNoise() {
        return "Gâu Gâu";
    }
}
class Cat extends Animal {
    constructor(name) {
        super(name);
        this.name = name;
    }
    makeNoise() {
        return "Meo Meo";
    }
}
let cat = new Cat("Mèo");
let dog = new Dog("Chó");
cat.printName();
console.log(cat.makeNoise());
dog.printName();
console.log(dog.makeNoise());
