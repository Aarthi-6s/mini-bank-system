import { BankAccount } from "./BankAccount";
import { accounts } from "../data/accountsData";

export class Bank {
  findAccountById(id: string): BankAccount | undefined {
    return accounts.find(acc => acc.id === id);
  }

  depositToAccount(id: string, amount: number): void {
    const account = this.findAccountById(id);
    if (account) account.deposit(amount);
    else console.log("❌ Account not found.");
  }

  withdrawFromAccount(id: string, amount: number): void {
    const account = this.findAccountById(id);
    if (account) account.withdraw(amount);
    else console.log("❌ Account not found.");
  }

  checkBalance(id: string): void {
    const account = this.findAccountById(id);
    if (account) console.log(`💰 Current Balance: ₹${account.getBalance()}`);
    else console.log("❌ Account not found.");
  }

  showAccountDetails(id: string): void {
    const account = this.findAccountById(id);
    if (account) account.displayDetails();
    else console.log("❌ Account not found.");
  }

  showTransactionHistory(id: string): void {
    const account = this.findAccountById(id);
    if (account) account.showTransactions();
    else console.log("❌ Account not found.");
  }
  calculateInterest(id: string, rate: number, years?: number): void {
    const account = this.findAccountById(id);
    if (account) account.calculateInterest(rate, years);
    else console.log("❌ Account not found.");
  }
  transferFunds(senderId: string, receiverId: string, amount: number): void {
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
