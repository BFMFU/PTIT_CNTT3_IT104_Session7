class Acc {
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

class SavingAccount extends Acc{
    interetRate:number;
    constructor(accountNumber:string, balance:number, history:string, status:string, interestRate:number){
        super(accountNumber,balance,history,status);
        this.interetRate=interestRate;
    }
}


let account1= new SavingAccount( "0344762838",1000000, " ", "active", 0.6);
account1.deposit(1000000);
account1.showbalance();
account1.withdraw(2000000);
account1.showbalance();
account1.showHistory();