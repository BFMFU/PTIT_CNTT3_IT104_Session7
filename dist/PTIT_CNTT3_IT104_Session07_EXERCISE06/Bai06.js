class Accounts {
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
class UserAccs extends Accounts {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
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
class AdminAcc extends Accounts {
    constructor(id, userName, password, isLogin, role) {
        super(id, userName, password, isLogin, role);
        this.id = id;
        this.userName = userName;
        this.setPassword(password);
        this.isLogin = isLogin;
        this.role = role;
    }
    banUser(id, user) {
        if (id === user.id) {
            user.status = "banned";
        }
    }
}
let user = new UserAccs("01", "duymanh", "user123", false, "user", "active");
let admin = new AdminAcc("02", "admin1", "admin123", true, "admin");
user.login();
user.logOut();
admin.banUser("01", user);
user.login();
