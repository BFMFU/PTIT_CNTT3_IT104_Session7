class Account {
    constructor(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    login() { }
    ;
    setPassword(password) {
        this.password = password;
    }
    logOut() {
        if (this.isLogin === true) {
            console.log(`Đăng xuất thành công`);
            this.isLogin = false;
        }
    }
}
class UserAcc extends Account {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.id = id;
        this.userName = userName;
        this.setPassword(password);
        this.isLogin = isLogin;
        this.role = role;
        this.status = status;
    }
    login() {
        if (this.status === "active" && this.isLogin === false) {
            console.log(`Đăng nhập thành công`);
            this.isLogin = true;
        }
        else if (this.status === "banned") {
            console.log(`Tài khoản đã bị khóa`);
        }
        else {
            console.log(`Tài khoản đã đăng nhập rồi`);
        }
    }
}
let user01 = new UserAcc("01", "duymanh", "user123", true, "user", "active");
let user02 = new UserAcc("02", "vankien", "user123", false, "user", "banned");
user01.login();
user01.logOut();
user01.login();
user02.login();
