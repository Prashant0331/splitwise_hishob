import React, { useState } from 'react';
import { Card, Form, Button, ListGroup, Badge } from 'react-bootstrap';
import type { Member } from '../types/types';

interface MemberListProps {
  members: Member[];
  onAddMember: (name: string) => void;
  onRemoveMember: (id: string) => void;
}

const MemberList: React.FC<MemberListProps> = ({ members, onAddMember, onRemoveMember }) => {
  const [newMemberName, setNewMemberName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMemberName.trim()) {
      onAddMember(newMemberName.trim());
      setNewMemberName('');
    }
  };

  return (
    <Card className="mb-4 shadow-sm">
      <Card.Header className="bg-primary text-white">
        <h5 className="mb-0">👥 Group Members</h5>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit} className="mb-3">
          <Form.Group className="d-flex gap-2">
            <Form.Control
              type="text"
              placeholder="Enter member name..."
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
            />
            <Button type="submit" variant="primary">
              Add
            </Button>
          </Form.Group>
        </Form>

        {members.length === 0 ? (
          <p className="text-muted text-center mb-0">No members yet. Add someone to start!</p>
        ) : (
          <ListGroup>
            {members.map((member) => (
              <ListGroup.Item
                key={member.id}
                className="d-flex justify-content-between align-items-center"
              >
                <span>{member.name}</span>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => onRemoveMember(member.id)}
                >
                  Remove
                </Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}

        {members.length > 0 && (
          <div className="mt-3">
            <Badge bg="secondary">Total Members: {members.length}</Badge>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default MemberList;