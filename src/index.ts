import * as readlineSync from "readline-sync";
import { AccountType } from "./models/AccountType";
import { BankAccount } from "./services/BankAccount";
import { accounts } from "./data/accountsData";
import { Bank } from "./services/Bank";

function generateAccountId(): string {
  return "AC" + (1000 + accounts.length + 1);
}

const bank = new Bank();

console.log("----------------------------------------");
console.log(" Welcome to Mini Bank Account System 🏦 ");
console.log("----------------------------------------");

let mainChoice: number;
do {
  console.log("\n1. Create New Account");
  console.log("2. Login to Existing Account");
  console.log("3. Exit");

  mainChoice = readlineSync.questionInt("Enter your choice: ");

  switch (mainChoice) {
    case 1: {
      const name = readlineSync.question("Enter your full name: ");
      const initialDeposit = readlineSync.questionFloat("Enter initial deposit amount: ");

      console.log("Select account type:");
      console.log("1. Savings");
      console.log("2. Current");
      const typeChoice = readlineSync.questionInt("Enter your choice (1/2): ");
      const accountType = typeChoice === 1 ? AccountType.SAVINGS : AccountType.CURRENT;

      const newAccount = new BankAccount(generateAccountId(), name, accountType, initialDeposit);
      accounts.push(newAccount);

      console.log("\n✅ Account created successfully!");
      console.log(`Account ID: ${newAccount.id}`);
      console.log(`Account Type: ${newAccount.type}`);
      console.log(`Balance: ₹${newAccount.getBalance()}`);

      handleAccountMenu(newAccount.id);
      break;
    }

    case 2: {
      const accId = readlineSync.question("Enter your Account ID: ");
      const existingAccount = bank.findAccountById(accId);
      if (!existingAccount) {
        console.log("❌ Account not found!");
      } else {
        console.log(`\nWelcome back, ${existingAccount.name}!`);
        handleAccountMenu(accId);
      }
      break;
    }

    case 3:
      console.log("👋 Exiting... Thank you for using Mini Bank!");
      break;

    default:
      console.log("❌ Invalid choice. Please try again.");
  }
} while (mainChoice !== 3);

// ------------------------------
// Sub-menu for logged-in user
// ------------------------------
function handleAccountMenu(accountId: string): void {
  let choice: number;
  do {
    console.log("\n----------------------------------------");
    console.log("1. Check Balance");
    console.log("2. Deposit Money");
    console.log("3. Withdraw Money");
    console.log("4. View Transaction History");
    console.log("5. Calculate Interest");
    console.log("6. Transfer Money");
    console.log("7. Logout");
    console.log("----------------------------------------");

    choice = readlineSync.questionInt("Enter your choice: ");

    switch (choice) {
      case 1:
        bank.checkBalance(accountId);
        break;
      case 2:
        const depAmt = readlineSync.questionFloat("Enter amount to deposit: ");
        bank.depositToAccount(accountId, depAmt);
        break;
      case 3:
        const withAmt = readlineSync.questionFloat("Enter amount to withdraw: ");
        bank.withdrawFromAccount(accountId, withAmt);
        break;
      case 4:
        bank.showTransactionHistory(accountId);
        break;
      case 5:
        const rate = readlineSync.questionFloat("Enter annual interest rate (%): ");
        const years = readlineSync.questionInt("Enter number of years (press 0 for default 1 year): ");
        bank.calculateInterest(accountId, rate, years === 0 ? undefined : years);
        break;
      case 6:
        const receiverId = readlineSync.question("Enter recipient Account ID: ");
        const amount = readlineSync.questionFloat("Enter amount to transfer: ");
        bank.transferFunds(accountId, receiverId, amount);
        break;
      case 7:
        console.log("👋 Logging out...");
        break;
      default:
        console.log("❌ Invalid choice.");
    }
  } while (choice !== 7);
}
