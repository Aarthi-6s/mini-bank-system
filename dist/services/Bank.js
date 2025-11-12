"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Bank = void 0;
const accountsData_1 = require("../data/accountsData");
class Bank {
    findAccountById(id) {
        return accountsData_1.accounts.find(acc => acc.id === id);
    }
    depositToAccount(id, amount) {
        const account = this.findAccountById(id);
        if (account)
            account.deposit(amount);
        else
            console.log("❌ Account not found.");
    }
    withdrawFromAccount(id, amount) {
        const account = this.findAccountById(id);
        if (account)
            account.withdraw(amount);
        else
            console.log("❌ Account not found.");
    }
    checkBalance(id) {
        const account = this.findAccountById(id);
        if (account)
            console.log(`💰 Current Balance: ₹${account.getBalance()}`);
        else
            console.log("❌ Account not found.");
    }
    showAccountDetails(id) {
        const account = this.findAccountById(id);
        if (account)
            account.displayDetails();
        else
            console.log("❌ Account not found.");
    }
    showTransactionHistory(id) {
        const account = this.findAccountById(id);
        if (account)
            account.showTransactions();
        else
            console.log("❌ Account not found.");
    }
    calculateInterest(id, rate, years) {
        const account = this.findAccountById(id);
        if (account)
            account.calculateInterest(rate, years);
        else
            console.log("❌ Account not found.");
    }
    transferFunds(senderId, receiverId, amount) {
        const sender = this.findAccountById(senderId);
        const receiver = this.findAccountById(receiverId);
        if (!sender) {
            console.log("❌ Sender account not found.");
            return;
        }
        if (!receiver) {
            console.log("❌ Receiver account not found.");
            return;
        }
        if (senderId === receiverId) {
            console.log("⚠️ Cannot transfer to the same account.");
            return;
        }
        if (amount <= 0) {
            console.log("❌ Invalid amount.");
            return;
        }
        if (amount > sender.getBalance()) {
            console.log("⚠️ Insufficient balance!");
            return;
        }
        sender.withdraw(amount);
        receiver.deposit(amount);
        console.log(`✅ ₹${amount} transferred successfully from ${sender.name} to ${receiver.name}.`);
    }
}
exports.Bank = Bank;
//# sourceMappingURL=Bank.js.map