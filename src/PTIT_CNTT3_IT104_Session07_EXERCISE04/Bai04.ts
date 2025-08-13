class Person{
    name:string
    constructor(name:string){
        this.name=name;
    }
    displayInfo(){
        console.log(`Tên: ${this.name}`);
    }
}

class Student extends Person{
    id:string;
    constructor(name:string, id:string) {
        super(name);
        this.name=name;
        this.id=id;
    }
    displayInfo(): void {
        console.log(`Tên: ${this.name}, chức vụ Sinh viên, Mã sinh viên: ${this.id}`);
    }
}


class Teacher extends Person{
    subject:string;
    constructor(name:string, subject:string) {
        super(name);
        this.name=name;
        this.subject=subject;
    }
    displayInfo(): void {
        console.log(`Tên: ${this.name}, chức vụ Giáo viên, Môn học: ${this.subject}`);
    }
}

let student= new Student("Nguyen Van A", "B24DTCN392");
let teacher= new Student("Dang Dang Duong", "ReactJS");

student.displayInfo();

teacher.displayInfo();