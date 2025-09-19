import React, { useState } from 'react';
import { Card, Select, Button, Table, Tag, Space, Row, Col, Statistic } from 'antd';
import { useQuery } from 'react-query';
import { getCandles, getTicks, getSymbols } from '../services/api';

const MarketData: React.FC = () => {
  const [selectedSymbol, setSelectedSymbol] = useState('AAPL');
  const [selectedInterval, setSelectedInterval] = useState('1m');

  const { data: symbols = [] } = useQuery('symbols', getSymbols);
  const { data: candles = [], isLoading: candlesLoading } = useQuery(
    ['candles', selectedSymbol, selectedInterval],
    () => getCandles(selectedSymbol, selectedInterval, 50),
    { enabled: !!selectedSymbol }
  );
  const { data: ticks = [], isLoading: ticksLoading } = useQuery(
    ['ticks', selectedSymbol],
    () => getTicks(selectedSymbol, 20),
    { enabled: !!selectedSymbol }
  );

  const candleColumns = [
    {
      title: 'Time',
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (timestamp: string) => new Date(timestamp).toLocaleString(),
    },
    {
      title: 'Open',
      dataIndex: 'open',
      key: 'open',
      render: (value: number) => `$${value.toFixed(2)}`,
    },
    {
      title: 'High',
      dataIndex: 'high',
      key: 'high',
      render: (value: number) => `$${value.toFixed(2)}`,
    },
    {
      title: 'Low',
      dataIndex: 'low',
      key: 'low',
      render: (value: number) => `$${value.toFixed(2)}`,
    },
    {
      title: 'Close',
      dataIndex: 'close',
      key: 'close',
      render: (value: number) => `$${value.toFixed(2)}`,
    },
    {
      title: 'Volume',
      dataIndex: 'volume',
      key: 'volume',
      render: (value: number) => value.toLocaleString(),
    },
  ];

  const tickColumns = [
    {
      title: 'Time',
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (timestamp: string) => new Date(timestamp).toLocaleTimeString(),
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (value: number) => `$${value.toFixed(2)}`,
    },
    {
      title: 'Size',
      dataIndex: 'size',
      key: 'size',
      render: (value: number) => value.toLocaleString(),
    },
    {
      title: 'Side',
      dataIndex: 'side',
      key: 'side',
      render: (side: string) => (
        <Tag color={side === 'B' ? 'green' : 'red'}>
          {side === 'B' ? 'Buy' : 'Sell'}
        </Tag>
      ),
    },
    {
      title: 'Exchange',
      dataIndex: 'exchange',
      key: 'exchange',
    },
  ];

  const intervals = [
    { value: '1s', label: '1 Second' },
    { value: '1m', label: '1 Minute' },
    { value: '5m', label: '5 Minutes' },
    { value: '15m', label: '15 Minutes' },
    { value: '1h', label: '1 Hour' },
    { value: '1d', label: '1 Day' },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>Market Data</h2>
      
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
              <span>Interval:</span>
              <Select
                value={selectedInterval}
                onChange={setSelectedInterval}
                style={{ width: 150 }}
                options={intervals}
              />
            </Space>
          </Col>
          <Col>
            <Button type="primary">Subscribe</Button>
          </Col>
        </Row>
      </Card>

      {/* Statistics */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Current Price"
              value={candles[0]?.close || 0}
              prefix="$"
              precision={2}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="24h Change"
              value={2.5}
              prefix="$"
              precision={2}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="24h Volume"
              value={1234567}
              precision={0}
            />
          </Card>
        </Col>
      </Row>

      {/* Data Tables */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title={`Candles - ${selectedSymbol}`} extra={`${selectedInterval} interval`}>
            <Table
              columns={candleColumns}
              dataSource={candles}
              loading={candlesLoading}
              pagination={{ pageSize: 10 }}
              size="small"
              rowKey="timestamp"
            />
          </Card>
        </Col>
        
        <Col xs={24} lg={12}>
          <Card title={`Recent Ticks - ${selectedSymbol}`}>
            <Table
              columns={tickColumns}
              dataSource={ticks}
              loading={ticksLoading}
              pagination={{ pageSize: 10 }}
              size="small"
              rowKey="timestamp"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default MarketData;

