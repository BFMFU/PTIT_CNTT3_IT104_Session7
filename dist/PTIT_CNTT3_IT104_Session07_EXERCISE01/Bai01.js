class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`Tên: ${this.name} , làm việc tại ${this.company}, liên lạc ${this.phone}`);
    }
    getPhone() {
        return this.phone;
    }
    setPhone(phone) {
        this.phone = phone;
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, phone, company);
        this.name = name;
        this.company = company;
        this.setPhone(phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        console.log(`Tên: ${this.name} , làm việc tại ${this.company}, đội ngũ gồm có ${this.teamSize} thành viên, liên lạc ${this.getPhone()}`);
    }
}
let manager = new Manager("Nguyen Van A", "RIKKEI", "0123456789", 30);
manager.printInfo();
