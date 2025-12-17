import React from 'react';
import { Card, ListGroup, Badge, Button } from 'react-bootstrap';
import type { Expense, Member } from '../types/types';

interface ExpenseListProps {
  expenses: Expense[];
  members: Member[];
  onDeleteExpense: (id: string) => void;
}

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, members, onDeleteExpense }) => {
  const getMemberName = (memberId: string): string => {
    const member = members.find((m) => m.id === memberId);
    return member ? member.name : 'Unknown';
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <Card className="mb-4 shadow-sm">
      <Card.Header className="bg-info text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">📝 Expenses</h5>
        <Badge bg="light" text="dark">
          Total: ₹{totalExpenses.toFixed(2)}
        </Badge>
      </Card.Header>
      <Card.Body>
        {expenses.length === 0 ? (
          <p className="text-muted text-center mb-0">No expenses yet.</p>
        ) : (
          <ListGroup>
            {expenses.map((expense) => (
              <ListGroup.Item
                key={expense.id}
                className="d-flex justify-content-between align-items-start"
              >
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <h6 className="mb-0">{expense.description}</h6>
                    <Badge bg="success">₹{expense.amount.toFixed(2)}</Badge>
                  </div>
                  <small className="text-muted">
                    Paid by <strong>{getMemberName(expense.paidBy)}</strong> • {formatDate(expense.date)}
                  </small>
                </div>
                <Button
                  variant="outline-danger"
                  size="sm"
                  className="ms-3"
                  onClick={() => onDeleteExpense(expense.id)}
                >
                  ×
                </Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card.Body>
    </Card>
  );
};

export default ExpenseList;