"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionService = void 0;
class TransactionService {
    constructor() {
        this.transactions = [];
    }
    addTransaction(transaction) {
        this.transactions.push(transaction);
    }
    getAllTransactions() {
        return this.transactions;
    }
    displayTransactions() {
        if (this.transactions.length === 0) {
            console.log("📭 No transactions yet.");
            return;
        }
        console.log("\n📒 Transaction History:");
        this.transactions.forEach((txn) => {
            console.log(`${txn.transactionId}. ${txn.type} - ₹${txn.amount} on ${txn.date.toLocaleString()} (Balance: ₹${txn.balanceAfter})`);
        });
        console.log();
    }
    // ✅ Correct generic summary method
    static generateSummary(accounts) {
        console.log("\n--- 🧾 Bank Account Summary ---");
        if (accounts.length === 0) {
            console.log("No accounts found.");
            return;
        }
        accounts.forEach(acc => {
            console.log(`• ${acc.name} (${acc.type}) - Balance: ₹${acc.getBalance()}`);
        });
    }
}
exports.TransactionService = TransactionService;
//# sourceMappingURL=TransactionService.js.map