import React from 'react';
import { Card, ProgressBar, Row, Col } from 'react-bootstrap';
import type { CategorySummary } from '../types/types';

interface CategorySummaryProps {
  categorySummary: CategorySummary[];
}

const CategorySummaryComponent: React.FC<CategorySummaryProps> = ({ categorySummary }) => {
  // Category colors
  const getCategoryColor = (category: string): string => {
    const colors: { [key: string]: string } = {
      Food: 'success',
      Travel: 'info',
      Entertainment: 'warning',
      Shopping: 'danger',
      Hotel: 'primary',
      Kirkol: 'secondary',
      Other: 'dark',
    };
    return colors[category] || 'primary';
  };

  // Category emoji
  const getCategoryEmoji = (category: string): string => {
    const emojis: { [key: string]: string } = {
      Food: '🍽️',
      Travel: '✈️',
      Entertainment: '🎬',
      Shopping: '🛍️',
      Hotel: '🏨',
      Kirkol: '📄',
      Other: '📦',
    };
    return emojis[category] || '💰';
  };

  return (
    <Card className="mb-4 shadow-sm">
      <Card.Header className="bg-primary text-white">
        <h5 className="mb-0">📊 Spending by Category</h5>
      </Card.Header>
      <Card.Body>
        {categorySummary.length === 0 ? (
          <p className="text-muted text-center mb-0">No expenses to categorize.</p>
        ) : (
          <>
            {categorySummary.map((item) => (
              <div key={item.category} className="mb-3">
                <Row className="mb-1">
                  <Col>
                    <strong>
                      {getCategoryEmoji(item.category)} {item.category}
                    </strong>
                  </Col>
                  <Col className="text-end">
                    <strong>₹{item.total.toFixed(2)}</strong>
                    <small className="text-muted ms-2">({item.percentage.toFixed(1)}%)</small>
                  </Col>
                </Row>
                <ProgressBar
                  now={item.percentage}
                  variant={getCategoryColor(item.category)}
                  style={{ height: '8px' }}
                />
              </div>
            ))}
          </>
        )}
      </Card.Body>
    </Card>
  );
};

export default CategorySummaryComponent;