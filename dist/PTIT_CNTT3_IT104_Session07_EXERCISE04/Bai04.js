class Person {
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
        console.log(`Tên: ${this.name}`);
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.name = name;
        this.id = id;
    }
    displayInfo() {
        console.log(`Tên: ${this.name}, chức vụ Sinh viên, Mã sinh viên: ${this.id}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.name = name;
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Tên: ${this.name}, chức vụ Giáo viên, Môn học: ${this.subject}`);
    }
}
let student = new Student("Nguyen Van A", "B24DTCN392");
let teacher = new Student("Dang Dang Duong", "ReactJS");
student.displayInfo();
teacher.displayInfo();
