export interface Member {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  paidBy: string; // Member ID who paid
  date: string;
}

export interface Balance {
  memberId: string;
  memberName: string;
  balance: number; // Positive = owed to them, Negative = they owe
}

export interface Settlement {
  from: string;     // Member name
  to: string;       // Member name
  amount: number;
}