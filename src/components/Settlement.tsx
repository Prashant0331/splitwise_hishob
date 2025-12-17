import React from 'react';
import { Card, ListGroup, Badge, Alert } from 'react-bootstrap';
import type { Balance, Settlement } from '../types/types';

interface SettlementProps {
  balances: Balance[];
  settlements: Settlement[];
}

const SettlementComponent: React.FC<SettlementProps> = ({ balances, settlements }) => {
  return (
    <>
      {/* Individual Balances */}
      <Card className="mb-4 shadow-sm">
        <Card.Header className="bg-warning text-dark">
          <h5 className="mb-0">💰 Individual Balances</h5>
        </Card.Header>
        <Card.Body>
          {balances.length === 0 ? (
            <p className="text-muted mb-0">No expenses to calculate.</p>
          ) : (
            <ListGroup>
              {balances.map((balance) => (
                <ListGroup.Item
                  key={balance.memberId}
                  className="d-flex justify-content-between align-items-center"
                >
                  <span>{balance.memberName}</span>
                  {balance.balance > 0 ? (
                    <Badge bg="success">Gets back ₹{balance.balance.toFixed(2)}</Badge>
                  ) : balance.balance < 0 ? (
                    <Badge bg="danger">Owes ₹{Math.abs(balance.balance).toFixed(2)}</Badge>
                  ) : (
                    <Badge bg="secondary">Settled</Badge>
                  )}
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Card.Body>
      </Card>

      {/* Settlement Suggestions */}
      <Card className="shadow-sm">
        <Card.Header className="bg-danger text-white">
          <h5 className="mb-0">🔄 Settlement Plan</h5>
        </Card.Header>
        <Card.Body>
          {settlements.length === 0 ? (
            <Alert variant="success" className="mb-0">
              🎉 All settled up! No payments needed.
            </Alert>
          ) : (
            <ListGroup>
              {settlements.map((settlement, index) => (
                <ListGroup.Item
                  key={index}
                  className="d-flex justify-content-between align-items-center"
                >
                  <div>
                    <strong>{settlement.from}</strong> pays <strong>{settlement.to}</strong>
                  </div>
                  <Badge bg="danger" pill>
                    ₹{settlement.amount.toFixed(2)}
                  </Badge>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Card.Body>
      </Card>
    </>
  );
};

export default SettlementComponent;