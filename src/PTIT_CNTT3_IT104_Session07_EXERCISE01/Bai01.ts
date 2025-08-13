class Employee {
    public name:string;
    protected company:string;
    private phone:string;
    constructor(name:string, company:string, phone:string){
        this.name=name;
        this.company=company;
        this.phone=phone;
    }
    printInfo(){
        console.log(`Tên: ${this.name} , làm việc tại ${this.company}, liên lạc ${this.phone}`);
    }
    getPhone(){
        return this.phone;
    }
    setPhone(phone:string){
        this.phone=phone;   
    }
}

class Manager extends Employee{
    teamSize:number;
    constructor(name:string, company:string, phone:string, teamSize:number){
        super(name,phone,company);
        this.name=name;
        this.company=company;
        this.setPhone(phone);
        this.teamSize=teamSize;
    }
    printInfo(): void {
        console.log(`Tên: ${this.name} , làm việc tại ${this.company}, đội ngũ gồm có ${this.teamSize} thành viên, liên lạc ${this.getPhone()}`);
    }
}

let manager=new Manager("Nguyen Van A","RIKKEI","0123456789",30);
manager.printInfo();