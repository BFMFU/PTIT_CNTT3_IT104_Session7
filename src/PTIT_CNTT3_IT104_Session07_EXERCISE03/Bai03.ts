abstract class Animal{
    name:string;
    constructor(name:string){
        this.name=name;
    }
    abstract makeNoise():string;
    printName(){
        console.log(this.name);
    }
}

class Dog extends Animal{
    constructor(name:string){
        super(name);
        this.name=name;
    }
    makeNoise(): string {
        return "Gâu Gâu";
    }
}

class Cat extends Animal{
    constructor(name:string){
        super(name);
        this.name=name;
    }
    makeNoise(): string {
        return "Meo Meo";
    }
}

let cat =new Cat("Mèo");
let dog =new Dog("Chó");

cat.printName();
console.log(cat.makeNoise());


dog.printName();
console.log(dog.makeNoise());
