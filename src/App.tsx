import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Navbar, Button } from 'react-bootstrap';
import MemberList from './components/MemberList';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import SettlementComponent from './components/Settlement';
import CategorySummaryComponent from './components/CategorySummary';
import { exportToPDF } from './utils/pdfExport';
import type { Member, Expense, Balance, Settlement, CategorySummary } from './types/types';

const App: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [balances, setBalances] = useState<Balance[]>([]);
  const [settlements, setSettlements] = useState<Settlement[]>([]);
  const [categorySummary, setCategorySummary] = useState<CategorySummary[]>([]);

  // Calculate balances and category summary whenever expenses or members change
  useEffect(() => {
    calculateBalances();
    calculateCategorySummary();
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
    const hasExpenses = expenses.some((exp) => exp.paidBy === id);
    if (hasExpenses) {
      alert('Cannot remove member with expenses. Delete their expenses first.');
      return;
    }
    setMembers(members.filter((m) => m.id !== id));
  };

  // Add expense
  const handleAddExpense = (
    description: string,
    amount: number,
    paidBy: string,
    category: string
  ) => {
    const newExpense: Expense = {
      id: Date.now().toString(),
      description,
      amount,
      paidBy,
      category,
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

    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const perPersonShare = totalExpenses / members.length;

    const paidByPerson: { [key: string]: number } = {};
    members.forEach((member) => {
      paidByPerson[member.id] = 0;
    });
    expenses.forEach((expense) => {
      paidByPerson[expense.paidBy] += expense.amount;
    });

    const newBalances: Balance[] = members.map((member) => ({
      memberId: member.id,
      memberName: member.name,
      balance: paidByPerson[member.id] - perPersonShare,
    }));

    setBalances(newBalances);
    calculateSettlements(newBalances);
  };

  // Calculate settlements
  const calculateSettlements = (balances: Balance[]) => {
    const creditors = balances.filter((b) => b.balance > 0.01).map((b) => ({ ...b }));
    const debtors = balances.filter((b) => b.balance < -0.01).map((b) => ({ ...b }));

    const newSettlements: Settlement[] = [];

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

  // Calculate category summary
  const calculateCategorySummary = () => {
    if (expenses.length === 0) {
      setCategorySummary([]);
      return;
    }

    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    // Group by category
    const categoryTotals: { [key: string]: number } = {};
    expenses.forEach((expense) => {
      if (!categoryTotals[expense.category]) {
        categoryTotals[expense.category] = 0;
      }
      categoryTotals[expense.category] += expense.amount;
    });

    // Convert to array and calculate percentages
    const summary: CategorySummary[] = Object.entries(categoryTotals)
      .map(([category, total]) => ({
        category,
        total,
        percentage: (total / totalExpenses) * 100,
      }))
      .sort((a, b) => b.total - a.total); // Sort by total descending

    setCategorySummary(summary);
  };

  // Export to PDF
  const handleExportPDF = () => {
    if (expenses.length === 0) {
      alert('No expenses to export!');
      return;
    }
    exportToPDF(members, expenses, balances, settlements, categorySummary);
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand>
            <h3 className="mb-0">💰 Expense Splitter - Hishob</h3>
          </Navbar.Brand>
          {expenses.length > 0 && (
            <Button variant="outline-light" onClick={handleExportPDF}>
              📄 Export to PDF
            </Button>
          )}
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
            <CategorySummaryComponent categorySummary={categorySummary} />
            <SettlementComponent balances={balances} settlements={settlements} />
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default App;