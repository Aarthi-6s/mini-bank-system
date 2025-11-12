"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccount = void 0;
class BankAccount {
    constructor(id, name, type, balance) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.balance = balance;
        this.transactions = [];
    }
    deposit(amount) {
        if (amount <= 0) {
            console.log("❌ Invalid deposit amount.");
            return;
        }
        this.balance += amount;
        this.transactions.push(`Deposited ₹${amount}`);
        console.log(`✅ ₹${amount} deposited successfully!`);
    }
    withdraw(amount) {
        if (amount <= 0) {
            console.log("❌ Invalid withdrawal amount.");
            return;
        }
        if (this.balance < amount) {
            console.log("❌ Insufficient balance.");
            return;
        }
        this.balance -= amount;
        this.transactions.push(`Withdrawn ₹${amount}`);
        console.log(`✅ ₹${amount} withdrawn successfully!`);
    }
    getBalance() {
        return this.balance;
    }
    displayDetails() {
        console.log("\n--- Account Details ---");
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Type: ${this.type}`);
        console.log(`Balance: ₹${this.balance}`);
    }
    showTransactions() {
        console.log("\n--- Transaction History ---");
        if (this.transactions.length === 0) {
            console.log("No transactions yet.");
        }
        else {
            this.transactions.forEach((t, i) => console.log(`${i + 1}. ${t}`));
        }
    }
    calculateInterest(rate, years = 1) {
        if (this.type !== "Savings") {
            console.log("❌ Interest can only be calculated for Savings accounts.");
            return;
        }
        const interest = (this.balance * rate * years) / 100;
        console.log(`💡 Interest for ${years} year(s) at ${rate}%: ₹${interest.toFixed(2)}`);
    }
}
exports.BankAccount = BankAccount;
//# sourceMappingURL=BankAccount.js.map