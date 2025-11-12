import { AccountType } from "../models/AccountType";

export class BankAccount {
  private transactions: string[] = [];

  constructor(
    public id: string,
    public name: string,
    public type: AccountType,
    private balance: number
  ) {}

  deposit(amount: number): void {
    if (amount <= 0) {
      console.log("❌ Invalid deposit amount.");
      return;
    }
    this.balance += amount;
    this.transactions.push(`Deposited ₹${amount}`);
    console.log(`✅ ₹${amount} deposited successfully!`);
  }

  withdraw(amount: number): void {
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

  getBalance(): number {
    return this.balance;
  }

  displayDetails(): void {
    console.log("\n--- Account Details ---");
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Type: ${this.type}`);
    console.log(`Balance: ₹${this.balance}`);
  }

  showTransactions(): void {
    console.log("\n--- Transaction History ---");
    if (this.transactions.length === 0) {
      console.log("No transactions yet.");
    } else {
      this.transactions.forEach((t, i) => console.log(`${i + 1}. ${t}`));
    }
  }

  calculateInterest(rate: number, years: number = 1): void {
    if (this.type !== "Savings") {
      console.log("❌ Interest can only be calculated for Savings accounts.");
      return;
    }

    const interest = (this.balance * rate * years) / 100;
    console.log(`💡 Interest for ${years} year(s) at ${rate}%: ₹${interest.toFixed(2)}`);
  }

}
