import { Transaction } from "../models/Transaction";
import { BankAccount } from "./BankAccount";

export class TransactionService<T extends Transaction> {
  private transactions: T[] = [];

  public addTransaction(transaction: T): void {
    this.transactions.push(transaction);
  }

  public getAllTransactions(): T[] {
    return this.transactions;
  }

  public displayTransactions(): void {
    if (this.transactions.length === 0) {
      console.log("📭 No transactions yet.");
      return;
    }

    console.log("\n📒 Transaction History:");
    this.transactions.forEach((txn) => {
      console.log(
        `${txn.transactionId}. ${txn.type} - ₹${txn.amount} on ${txn.date.toLocaleString()} (Balance: ₹${txn.balanceAfter})`
      );
    });
    console.log();
  }

  // ✅ Correct generic summary method
  public static generateSummary(accounts: BankAccount[]): void {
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
