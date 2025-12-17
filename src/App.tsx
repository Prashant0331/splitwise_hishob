import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Navbar } from 'react-bootstrap';
import MemberList from './components/MemberList';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import SettlementComponent from './components/Settlement';
import type { Member, Expense, Balance, Settlement } from './types/types';

const App: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [balances, setBalances] = useState<Balance[]>([]);
  const [settlements, setSettlements] = useState<Settlement[]>([]);

  // Calculate balances whenever expenses or members change
  useEffect(() => {
    calculateBalances();
  }, [expenses, members]);

  // Add member
  const handleAddMember = (name: string) => {
    const newMember: Member = {
      id: Date.now().toString(),
      name: name,
    };
    setMembers([...members, newMember]);
  };

  // Remove member
  const handleRemoveMember = (id: string) => {
    // Check if member has any expenses
    const hasExpenses = expenses.some((exp) => exp.paidBy === id);
    if (hasExpenses) {
      alert('Cannot remove member with expenses. Delete their expenses first.');
      return;
    }
    setMembers(members.filter((m) => m.id !== id));
  };

  // Add expense
  const handleAddExpense = (description: string, amount: number, paidBy: string) => {
    const newExpense: Expense = {
      id: Date.now().toString(),
      description,
      amount,
      paidBy,
      date: new Date().toISOString(),
    };
    setExpenses([...expenses, newExpense]);
  };

  // Delete expense
  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  // Calculate balances and settlements
  const calculateBalances = () => {
    if (members.length === 0 || expenses.length === 0) {
      setBalances([]);
      setSettlements([]);
      return;
    }

    // Calculate total and per person share
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const perPersonShare = totalExpenses / members.length;

    // Calculate how much each person paid
    const paidByPerson: { [key: string]: number } = {};
    members.forEach((member) => {
      paidByPerson[member.id] = 0;
    });
    expenses.forEach((expense) => {
      paidByPerson[expense.paidBy] += expense.amount;
    });

    // Calculate balance for each person
    const newBalances: Balance[] = members.map((member) => ({
      memberId: member.id,
      memberName: member.name,
      balance: paidByPerson[member.id] - perPersonShare,
    }));

    setBalances(newBalances);

    // Calculate settlements
    calculateSettlements(newBalances);
  };

  // Calculate who pays whom
  const calculateSettlements = (balances: Balance[]) => {
    // Separate creditors (positive balance) and debtors (negative balance)
    const creditors = balances.filter((b) => b.balance > 0.01).map((b) => ({ ...b }));
    const debtors = balances.filter((b) => b.balance < -0.01).map((b) => ({ ...b }));

    const newSettlements: Settlement[] = [];

    // Match debtors with creditors
    let i = 0,
      j = 0;
    while (i < debtors.length && j < creditors.length) {
      const debt = Math.abs(debtors[i].balance);
      const credit = creditors[j].balance;

      const settleAmount = Math.min(debt, credit);

      newSettlements.push({
        from: debtors[i].memberName,
        to: creditors[j].memberName,
        amount: settleAmount,
      });

      debtors[i].balance += settleAmount;
      creditors[j].balance -= settleAmount;

      if (Math.abs(debtors[i].balance) < 0.01) i++;
      if (Math.abs(creditors[j].balance) < 0.01) j++;
    }

    setSettlements(newSettlements);
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand>
            <h3 className="mb-0">💰 Expense Splitter</h3>
          </Navbar.Brand>
        </Container>
      </Navbar>

      <Container>
        <Row>
          <Col lg={4} className="mb-4">
            <MemberList
              members={members}
              onAddMember={handleAddMember}
              onRemoveMember={handleRemoveMember}
            />
            <ExpenseForm members={members} onAddExpense={handleAddExpense} />
          </Col>

          <Col lg={8}>
            <ExpenseList
              expenses={expenses}
              members={members}
              onDeleteExpense={handleDeleteExpense}
            />
            <SettlementComponent balances={balances} settlements={settlements} />
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default App;