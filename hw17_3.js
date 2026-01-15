class BankAccount {
#balance
    constructor(balance) {
        this.#balance = balance
    }
    deposit(amount){
        this.#balance += amount
    }
    withdraw(amount){
        this.#balance -= amount
    }
    getBalance() {
        return this.#balance
    }

}

const account1 = new BankAccount(1000);

console.log(account1.getBalance());

account1.deposit(500);

console.log(account1.getBalance());

account1.withdraw(200);

console.log(account1.getBalance());