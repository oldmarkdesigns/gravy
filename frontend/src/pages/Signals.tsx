import React, { useState } from 'react';
import { Card, Select, Button, Table, Tag, Space, Row, Col, Modal, Form, Input, InputNumber } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { getSignalRules, getRecentSignals, getRuleTemplates, createSignalRule, deleteSignalRule } from '../services/api';

const Signals: React.FC = () => {
  const [selectedSymbol, setSelectedSymbol] = useState<string | undefined>();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRule, setEditingRule] = useState<any>(null);
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  const { data: symbols = [] } = useQuery('symbols', () => ['AAPL', 'GOOGL', 'MSFT', 'TSLA']);
  const { data: rules = [], isLoading: rulesLoading } = useQuery(
    ['signal-rules', selectedSymbol],
    () => getSignalRules(selectedSymbol)
  );
  const { data: signals = [], isLoading: signalsLoading } = useQuery(
    ['recent-signals', selectedSymbol],
    () => getRecentSignals(selectedSymbol, undefined, 50)
  );
  const { data: templates = [] } = useQuery('rule-templates', getRuleTemplates);

  const createRuleMutation = useMutation(createSignalRule, {
    onSuccess: () => {
      queryClient.invalidateQueries('signal-rules');
      setIsModalVisible(false);
      form.resetFields();
    },
  });

  const deleteRuleMutation = useMutation(deleteSignalRule, {
    onSuccess: () => {
      queryClient.invalidateQueries('signal-rules');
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
      title: 'Conditions',
      dataIndex: 'conditions',
      key: 'conditions',
      render: (conditions: any[]) => (
        <div>
          {conditions.map((condition, index) => (
            <div key={index}>
              {condition.indicator} {condition.operator} {condition.value}
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Type',
      dataIndex: 'signal_type',
      key: 'signal_type',
      render: (type: string) => (
        <Tag color={
          type === 'buy' ? 'green' :
          type === 'sell' ? 'red' :
          type === 'alert' ? 'orange' : 'default'
        }>
          {type.toUpperCase()}
        </Tag>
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

  const signalColumns = [
    {
      title: 'Symbol',
      dataIndex: 'symbol',
      key: 'symbol',
      render: (symbol: string) => <Tag color="blue">{symbol}</Tag>,
    },
    {
      title: 'Type',
      dataIndex: 'signal_type',
      key: 'signal_type',
      render: (type: string) => (
        <Tag color={
          type === 'buy' ? 'green' :
          type === 'sell' ? 'red' :
          type === 'alert' ? 'orange' : 'default'
        }>
          {type.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Strength',
      dataIndex: 'strength',
      key: 'strength',
      render: (strength: number) => `${(strength * 100).toFixed(1)}%`,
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

  const handleTemplateSelect = (template: any) => {
    form.setFieldsValue({
      name: template.name,
      conditions: template.conditions,
      signal_type: template.signal_type,
      severity: template.severity,
    });
  };

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>Signal Rules</h2>
      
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
              Create Rule
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Rule Templates */}
      <Card title="Rule Templates" style={{ marginBottom: 24 }}>
        <Row gutter={[16, 16]}>
          {templates.map((template: any) => (
            <Col xs={24} sm={12} md={8} lg={6} key={template.name}>
              <Card
                size="small"
                hoverable
                onClick={() => handleTemplateSelect(template)}
                style={{ cursor: 'pointer' }}
              >
                <h4>{template.name}</h4>
                <p style={{ color: '#666', fontSize: '12px' }}>
                  {template.description}
                </p>
                <Tag color="blue">{template.category}</Tag>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Rules Table */}
      <Card title="Signal Rules" style={{ marginBottom: 24 }}>
        <Table
          columns={ruleColumns}
          dataSource={rules}
          loading={rulesLoading}
          pagination={{ pageSize: 10 }}
          size="small"
          rowKey="id"
        />
      </Card>

      {/* Recent Signals */}
      <Card title="Recent Signals">
        <Table
          columns={signalColumns}
          dataSource={signals}
          loading={signalsLoading}
          pagination={{ pageSize: 10 }}
          size="small"
          rowKey="id"
        />
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        title={editingRule ? 'Edit Rule' : 'Create Rule'}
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
            name="signal_type"
            label="Signal Type"
            rules={[{ required: true, message: 'Please select signal type' }]}
          >
            <Select
              options={[
                { value: 'buy', label: 'Buy' },
                { value: 'sell', label: 'Sell' },
                { value: 'alert', label: 'Alert' },
                { value: 'hold', label: 'Hold' },
              ]}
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

export default Signals;

