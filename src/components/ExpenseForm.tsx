import React, { useState } from 'react';
import { Card, Form, Button, Row, Col } from 'react-bootstrap';
import type { Member } from '../types/types';

interface ExpenseFormProps {
  members: Member[];
  onAddExpense: (description: string, amount: number, paidBy: string) => void;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ members, onAddExpense }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!description.trim() || !amount || !paidBy) {
      alert('Please fill all fields');
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    onAddExpense(description.trim(), amountNum, paidBy);
    setDescription('');
    setAmount('');
    setPaidBy('');
  };

  return (
    <Card className="mb-4 shadow-sm">
      <Card.Header className="bg-success text-white">
        <h5 className="mb-0">💸 Add Expense</h5>
      </Card.Header>
      <Card.Body>
        {members.length < 2 ? (
          <p className="text-muted mb-0">Add at least 2 members to start adding expenses.</p>
        ) : (
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={12} className="mb-3">
                <Form.Group>
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g., Dinner, Movie tickets, Groceries"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </Form.Group>
              </Col>

              <Col md={6} className="mb-3">
                <Form.Group>
                  <Form.Label>Amount (₹)</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </Form.Group>
              </Col>

              <Col md={6} className="mb-3">
                <Form.Group>
                  <Form.Label>Paid By</Form.Label>
                  <Form.Select
                    value={paidBy}
                    onChange={(e) => setPaidBy(e.target.value)}
                  >
                    <option value="">Select member...</option>
                    {members.map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Button type="submit" variant="success" className="w-100">
              Add Expense
            </Button>
          </Form>
        )}
      </Card.Body>
    </Card>
  );
};

export default ExpenseForm;