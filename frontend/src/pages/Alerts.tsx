import React, { useState } from 'react';
import { Card, Select, Button, Table, Tag, Space, Row, Col, Modal, Form, Input, InputNumber } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, BellOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { getAlertRules, getRecentAlerts, createAlertRule, deleteAlertRule } from '../services/api';

const Alerts: React.FC = () => {
  const [selectedSymbol, setSelectedSymbol] = useState<string | undefined>();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRule, setEditingRule] = useState<any>(null);
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  const { data: symbols = [] } = useQuery('symbols', () => ['AAPL', 'GOOGL', 'MSFT', 'TSLA']);
  const { data: rules = [], isLoading: rulesLoading } = useQuery(
    ['alert-rules', selectedSymbol],
    () => getAlertRules(selectedSymbol)
  );
  const { data: alerts = [], isLoading: alertsLoading } = useQuery(
    ['recent-alerts', selectedSymbol],
    () => getRecentAlerts(selectedSymbol, 50)
  );

  const createRuleMutation = useMutation(createAlertRule, {
    onSuccess: () => {
      queryClient.invalidateQueries('alert-rules');
      setIsModalVisible(false);
      form.resetFields();
    },
  });

  const deleteRuleMutation = useMutation(deleteAlertRule, {
    onSuccess: () => {
      queryClient.invalidateQueries('alert-rules');
    },
  });

  const ruleColumns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Symbol',
      dataIndex: 'symbol',
      key: 'symbol',
      render: (symbol: string) => <Tag color="blue">{symbol}</Tag>,
    },
    {
      title: 'Condition',
      dataIndex: 'condition',
      key: 'condition',
      render: (condition: string) => (
        <code style={{ fontSize: '12px', background: '#f5f5f5', padding: '2px 4px', borderRadius: '3px' }}>
          {condition}
        </code>
      ),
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
      title: 'Cooldown',
      dataIndex: 'cooldown_minutes',
      key: 'cooldown_minutes',
      render: (minutes: number) => `${minutes}m`,
    },
    {
      title: 'Status',
      dataIndex: 'enabled',
      key: 'enabled',
      render: (enabled: boolean) => (
        <Tag color={enabled ? 'green' : 'red'}>
          {enabled ? 'ENABLED' : 'DISABLED'}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record: any) => (
        <Space>
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          />
        </Space>
      ),
    },
  ];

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
      render: (timestamp: string) => new Date(timestamp).toLocaleString(),
    },
  ];

  const handleCreate = () => {
    setEditingRule(null);
    setIsModalVisible(true);
  };

  const handleEdit = (rule: any) => {
    setEditingRule(rule);
    form.setFieldsValue(rule);
    setIsModalVisible(true);
  };

  const handleDelete = (ruleId: string) => {
    deleteRuleMutation.mutate(ruleId);
  };

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      createRuleMutation.mutate(values);
    });
  };

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>Alert Management</h2>
      
      {/* Controls */}
      <Card style={{ marginBottom: 24 }}>
        <Row gutter={[16, 16]} align="middle" justify="space-between">
          <Col>
            <Space>
              <span>Symbol:</span>
              <Select
                value={selectedSymbol}
                onChange={setSelectedSymbol}
                style={{ width: 120 }}
                placeholder="All symbols"
                allowClear
                options={symbols.map(symbol => ({ value: symbol, label: symbol }))}
              />
            </Space>
          </Col>
          <Col>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
              Create Alert Rule
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Alert Rules */}
      <Card title="Alert Rules" style={{ marginBottom: 24 }}>
        <Table
          columns={ruleColumns}
          dataSource={rules}
          loading={rulesLoading}
          pagination={{ pageSize: 10 }}
          size="small"
          rowKey="id"
        />
      </Card>

      {/* Recent Alerts */}
      <Card title="Recent Alerts" extra={<BellOutlined />}>
        <Table
          columns={alertColumns}
          dataSource={alerts}
          loading={alertsLoading}
          pagination={{ pageSize: 10 }}
          size="small"
          rowKey="id"
        />
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        title={editingRule ? 'Edit Alert Rule' : 'Create Alert Rule'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Rule Name"
            rules={[{ required: true, message: 'Please enter rule name' }]}
          >
            <Input />
          </Form.Item>
          
          <Form.Item
            name="symbol"
            label="Symbol"
            rules={[{ required: true, message: 'Please select symbol' }]}
          >
            <Select
              options={symbols.map(symbol => ({ value: symbol, label: symbol }))}
            />
          </Form.Item>
          
          <Form.Item
            name="condition"
            label="Condition"
            rules={[{ required: true, message: 'Please enter condition' }]}
          >
            <Input.TextArea
              rows={3}
              placeholder="e.g., RSI(14) < 30"
            />
          </Form.Item>
          
          <Form.Item
            name="severity"
            label="Severity"
            rules={[{ required: true, message: 'Please select severity' }]}
          >
            <Select
              options={[
                { value: 'low', label: 'Low' },
                { value: 'medium', label: 'Medium' },
                { value: 'high', label: 'High' },
                { value: 'critical', label: 'Critical' },
              ]}
            />
          </Form.Item>
          
          <Form.Item
            name="cooldown_minutes"
            label="Cooldown (minutes)"
            rules={[{ required: true, message: 'Please enter cooldown' }]}
          >
            <InputNumber min={0} max={1440} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Alerts;

