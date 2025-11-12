"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readlineSync = __importStar(require("readline-sync"));
const AccountType_1 = require("./models/AccountType");
const BankAccount_1 = require("./services/BankAccount");
const accountsData_1 = require("./data/accountsData");
const Bank_1 = require("./services/Bank");
function generateAccountId() {
    return "AC" + (1000 + accountsData_1.accounts.length + 1);
}
const bank = new Bank_1.Bank();
console.log("----------------------------------------");
console.log(" Welcome to Mini Bank Account System 🏦 ");
console.log("----------------------------------------");
let mainChoice;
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
            const accountType = typeChoice === 1 ? AccountType_1.AccountType.SAVINGS : AccountType_1.AccountType.CURRENT;
            const newAccount = new BankAccount_1.BankAccount(generateAccountId(), name, accountType, initialDeposit);
            accountsData_1.accounts.push(newAccount);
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
            }
            else {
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
function handleAccountMenu(accountId) {
    let choice;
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
//# sourceMappingURL=index.js.map