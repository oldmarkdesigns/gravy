import React from 'react';
import { Row, Col, Card, Statistic, Table, Tag, Space } from 'antd';
import {
  RiseOutlined,
  FallOutlined,
  BellOutlined,
  ApiOutlined,
} from '@ant-design/icons';
import { useQuery } from 'react-query';
import { getRecentAlerts, getSignalStats } from '../services/api';

const Dashboard: React.FC = () => {
  const { data: alerts = [] } = useQuery('recent-alerts', getRecentAlerts, {
    retry: false,
    refetchOnWindowFocus: false,
  });
  const { data: stats = {} } = useQuery('signal-stats', getSignalStats, {
    retry: false,
    refetchOnWindowFocus: false,
  });

  // Mock data for demonstration when API is not available
  const mockAlerts = [
    { id: 1, symbol: 'AAPL', message: 'Price crossed above 200-day moving average', severity: 'medium', timestamp: new Date().toISOString() },
    { id: 2, symbol: 'TSLA', message: 'Volume spike detected', severity: 'high', timestamp: new Date().toISOString() },
    { id: 3, symbol: 'GOOGL', message: 'RSI overbought condition', severity: 'low', timestamp: new Date().toISOString() },
  ];

  const displayAlerts = alerts.length > 0 ? alerts : mockAlerts;
  const displayStats = Object.keys(stats).length > 0 ? stats : { total_signals_today: 0, active_rules: 0 };

  const alertColumns = [
    {
      title: 'Symbol',
      dataIndex: 'symbol',
      key: 'symbol',
      render: (symbol: string) => <Tag color="blue">{symbol}</Tag>,
    },
    {
      title: 'Message',
      dataIndex: 'message',
      key: 'message',
    },
    {
      title: 'Severity',
      dataIndex: 'severity',
      key: 'severity',
      render: (severity: string) => (
        <Tag color={
          severity === 'critical' ? 'red' :
          severity === 'high' ? 'orange' :
          severity === 'medium' ? 'yellow' : 'green'
        }>
          {severity.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Time',
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (timestamp: string) => new Date(timestamp).toLocaleTimeString(),
    },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>Dashboard</h2>
      
      {/* Statistics Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Active Symbols"
              value={12}
              prefix={<RiseOutlined />}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Signals Today"
              value={displayStats.total_signals_today || 0}
              prefix={<ApiOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Alerts Today"
              value={15}
              prefix={<BellOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Active Rules"
              value={displayStats.active_rules || 0}
              prefix={<FallOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Recent Alerts */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="Recent Alerts" extra={<a href="/alerts">View All</a>}>
            <Table
              columns={alertColumns}
              dataSource={displayAlerts.slice(0, 5)}
              pagination={false}
              size="small"
              rowKey="id"
            />
          </Card>
        </Col>
        
        <Col xs={24} lg={8}>
          <Card title="Quick Actions">
            <Space direction="vertical" style={{ width: '100%' }}>
              <a href="/market">View Market Data</a>
              <a href="/signals">Manage Signals</a>
              <a href="/alerts">Configure Alerts</a>
              <a href="/indicators">Technical Indicators</a>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;

