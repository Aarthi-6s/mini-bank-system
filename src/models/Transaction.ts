// src/models/Transaction.ts

export enum TransactionType {
  DEPOSIT = "Deposit",
  WITHDRAW = "Withdraw",
}

export interface Transaction {
  transactionId: number;
  type: TransactionType;
  amount: number;
  date: Date;
  balanceAfter: number;
}
