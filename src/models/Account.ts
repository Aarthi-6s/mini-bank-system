// src/models/Account.ts
import { AccountType } from "./AccountType";

export interface Account {
  id: string;          // unique account ID
  name: string;        // customer name
  balance: number;     // current balance
  type: AccountType;   // account type (enum)
  createdAt: Date;     // account creation date
}
