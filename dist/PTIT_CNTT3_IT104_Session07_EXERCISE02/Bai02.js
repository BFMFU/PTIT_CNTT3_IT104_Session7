class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    speedUp() {
        this.speed = this.speed + 5;
        return this.speed;
    }
    slowDown() {
        if (this.speed <= 0) {
            return 0;
        }
        this.speed = this.speed - 5;
        return this.speed;
    }
    showSpeed() {
        console.log(this.speed + ` km/h`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.name = name;
        this.speed = speed;
        this.id = id;
        this.gear = gear;
    }
    printInfo() {
        console.log(`Tên xe: ${this.name}, mã định danh ${this.id}, tốc độ chạy ${this.speed}, số bánh răng ${this.gear}`);
    }
}
let bicycle = new Bicycle("Xe Đạp", 20, "001", 7);
bicycle.speedUp();
bicycle.showSpeed();
bicycle.slowDown();
bicycle.showSpeed();
bicycle.printInfo();
