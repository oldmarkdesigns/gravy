import React, { useState } from 'react';
import { Card, Select, Button, Table, Tag, Space, Row, Col, Descriptions } from 'antd';
import { useQuery } from 'react-query';
import { getIndicatorsForSymbol, getAvailableIndicators, getSymbols } from '../services/api';

const Indicators: React.FC = () => {
  const [selectedSymbol, setSelectedSymbol] = useState('AAPL');
  const [selectedIndicator, setSelectedIndicator] = useState<string | undefined>();

  const { data: symbols = [] } = useQuery('symbols', getSymbols);
  const { data: availableIndicators = [] } = useQuery('available-indicators', getAvailableIndicators);
  const { data: indicators = [], isLoading } = useQuery(
    ['indicators', selectedSymbol, selectedIndicator],
    () => getIndicatorsForSymbol(selectedSymbol, selectedIndicator, 50),
    { enabled: !!selectedSymbol }
  );

  const indicatorColumns = [
    {
      title: 'Indicator',
      dataIndex: 'indicator_name',
      key: 'indicator_name',
      render: (name: string) => <Tag color="blue">{name}</Tag>,
    },
    {
      title: 'Value',
      dataIndex: 'value',
      key: 'value',
      render: (value: any) => {
        if (typeof value === 'object') {
          return (
            <div>
              {Object.entries(value).map(([key, val]) => (
                <div key={key}>
                  <strong>{key}:</strong> {typeof val === 'number' ? val.toFixed(4) : val}
                </div>
              ))}
            </div>
          );
        }
        return typeof value === 'number' ? value.toFixed(4) : value;
      },
    },
    {
      title: 'Time',
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (timestamp: string) => new Date(timestamp).toLocaleString(),
    },
    {
      title: 'Metadata',
      dataIndex: 'metadata',
      key: 'metadata',
      render: (metadata: any) => (
        <div>
          {metadata && Object.entries(metadata).map(([key, val]) => (
            <div key={key}>
              <strong>{key}:</strong> {val}
            </div>
          ))}
        </div>
      ),
    },
  ];

  const indicatorOptions = availableIndicators.map(indicator => ({
    value: indicator.name,
    label: `${indicator.name} - ${indicator.description}`,
  }));

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>Technical Indicators</h2>
      
      {/* Controls */}
      <Card style={{ marginBottom: 24 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col>
            <Space>
              <span>Symbol:</span>
              <Select
                value={selectedSymbol}
                onChange={setSelectedSymbol}
                style={{ width: 120 }}
                options={symbols.map(symbol => ({ value: symbol, label: symbol }))}
              />
            </Space>
          </Col>
          <Col>
            <Space>
              <span>Indicator:</span>
              <Select
                value={selectedIndicator}
                onChange={setSelectedIndicator}
                style={{ width: 300 }}
                placeholder="All indicators"
                allowClear
                options={indicatorOptions}
              />
            </Space>
          </Col>
          <Col>
            <Button type="primary">Calculate</Button>
          </Col>
        </Row>
      </Card>

      {/* Available Indicators */}
      <Card title="Available Indicators" style={{ marginBottom: 24 }}>
        <Row gutter={[16, 16]}>
          {availableIndicators.map((indicator: any) => (
            <Col xs={24} sm={12} md={8} lg={6} key={indicator.name}>
              <Card size="small" hoverable>
                <h4>{indicator.name}</h4>
                <p style={{ color: '#666', fontSize: '12px' }}>
                  {indicator.description}
                </p>
                <Tag color="blue">{indicator.category}</Tag>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Indicator Values */}
      <Card title={`Indicator Values - ${selectedSymbol}`}>
        <Table
          columns={indicatorColumns}
          dataSource={indicators}
          loading={isLoading}
          pagination={{ pageSize: 20 }}
          size="small"
          rowKey={(record, index) => `${record.indicator_name}-${index}`}
        />
      </Card>
    </div>
  );
};

export default Indicators;

