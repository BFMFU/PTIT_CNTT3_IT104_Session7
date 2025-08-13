class BankAcc {
    accountNumber:string;
    protected balance:number;
    protected history:string[];
    protected status:string;
    constructor(accountNumber:string, balance:number, history:string, status:string){
        this.accountNumber=accountNumber;
        this.history=[];
        this.balance=balance;
        this.history.push(history);
        this.status=status;
    }
    deposit(balance){
        this.history.push("Nạp tiền");
        this.balance=this.balance+balance
    }
    withdraw(balance){
        if(balance>this.balance){
            console.log(`Số dư không đủ để rút`);
            return;
        }
        this.balance=this.balance-balance;
        this.history.push("Rút tiền");
    }
    showHistory(){
        this.history.forEach(s=>console.log(s));
    }
    showbalance(){
        console.log(this.balance);
    }
}

class SavingAcc extends BankAcc{
    interetRate:number;
    constructor(accountNumber:string, balance:number, history:string, status:string, interestRate:number){
        super(accountNumber,balance,history,status);
        this.interetRate=interestRate;
    }
}

class CheckingAccount extends BankAcc{
    overdraftLimit:number;
    constructor(accountNumber:string, balance:number, history:string, status:string, overdraftLimit:number){
        super(accountNumber,balance,history,status);
        this.overdraftLimit=overdraftLimit
    }
    withdraw(balance: number): void {
        if(balance>this.balance+this.overdraftLimit){
            console.log(`Số tiền rút vượt quá khả năng`);
            return;
        }
        this.balance=this.balance-balance;
        this.history.push("Rút tiền");
    }
}

let account= new CheckingAccount( "0344762838",1000000, " ", "active", 10000000);
account.showbalance();
account.deposit(1000000);
account.showbalance();
account.withdraw(3000000);
account.showbalance();
account.withdraw(2000000);
account.showbalance()
account.showHistory();