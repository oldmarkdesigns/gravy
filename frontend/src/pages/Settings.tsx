import React from 'react';
import { Card, Form, Input, Button, Switch, Select, Divider, Row, Col, message } from 'antd';
import { SaveOutlined, TestOutlined } from '@ant-design/icons';

const Settings: React.FC = () => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log('Settings saved:', values);
    message.success('Settings saved successfully!');
  };

  const testConnection = () => {
    message.info('Testing connection...');
    // Implement connection test
  };

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>Settings</h2>
      
      {/* Data Source Settings */}
      <Card title="Data Source Configuration" style={{ marginBottom: 24 }}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            polygon_enabled: false,
            alpaca_enabled: false,
            iex_enabled: false,
          }}
        >
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <Card size="small" title="Polygon.io">
                <Form.Item name="polygon_enabled" valuePropName="checked">
                  <Switch />
                </Form.Item>
                <Form.Item name="polygon_api_key" label="API Key">
                  <Input.Password placeholder="Enter Polygon API key" />
                </Form.Item>
              </Card>
            </Col>
            
            <Col xs={24} md={12}>
              <Card size="small" title="Alpaca">
                <Form.Item name="alpaca_enabled" valuePropName="checked">
                  <Switch />
                </Form.Item>
                <Form.Item name="alpaca_api_key" label="API Key">
                  <Input.Password placeholder="Enter Alpaca API key" />
                </Form.Item>
                <Form.Item name="alpaca_secret_key" label="Secret Key">
                  <Input.Password placeholder="Enter Alpaca secret key" />
                </Form.Item>
              </Card>
            </Col>
          </Row>
          
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <Card size="small" title="IEX Cloud">
                <Form.Item name="iex_enabled" valuePropName="checked">
                  <Switch />
                </Form.Item>
                <Form.Item name="iex_token" label="Token">
                  <Input.Password placeholder="Enter IEX Cloud token" />
                </Form.Item>
              </Card>
            </Col>
            
            <Col xs={24} md={12}>
              <Card size="small" title="Connection Test">
                <Button
                  type="dashed"
                  icon={<TestOutlined />}
                  onClick={testConnection}
                  style={{ width: '100%' }}
                >
                  Test All Connections
                </Button>
              </Card>
            </Col>
          </Row>
        </Form>
      </Card>

      {/* Alert Settings */}
      <Card title="Alert Configuration" style={{ marginBottom: 24 }}>
        <Form layout="vertical">
          <Row gutter={[16, 16]}>
            <Col xs={24} md={8}>
              <Form.Item label="Email Notifications" name="email_enabled" valuePropName="checked">
                <Switch />
              </Form.Item>
              <Form.Item label="SMTP Server" name="smtp_server">
                <Input placeholder="smtp.gmail.com" />
              </Form.Item>
              <Form.Item label="SMTP Port" name="smtp_port">
                <Input placeholder="587" />
              </Form.Item>
            </Col>
            
            <Col xs={24} md={8}>
              <Form.Item label="SMS Notifications" name="sms_enabled" valuePropName="checked">
                <Switch />
              </Form.Item>
              <Form.Item label="SMS Provider" name="sms_provider">
                <Select placeholder="Select provider">
                  <Select.Option value="twilio">Twilio</Select.Option>
                  <Select.Option value="aws_sns">AWS SNS</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            
            <Col xs={24} md={8}>
              <Form.Item label="Push Notifications" name="push_enabled" valuePropName="checked">
                <Switch />
              </Form.Item>
              <Form.Item label="Webhook URL" name="webhook_url">
                <Input placeholder="https://hooks.slack.com/..." />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>

      {/* System Settings */}
      <Card title="System Configuration">
        <Form layout="vertical">
          <Row gutter={[16, 16]}>
            <Col xs={24} md={8}>
              <Form.Item label="Default Candle Interval" name="default_interval">
                <Select defaultValue="1m">
                  <Select.Option value="1s">1 Second</Select.Option>
                  <Select.Option value="1m">1 Minute</Select.Option>
                  <Select.Option value="5m">5 Minutes</Select.Option>
                  <Select.Option value="15m">15 Minutes</Select.Option>
                  <Select.Option value="1h">1 Hour</Select.Option>
                  <Select.Option value="1d">1 Day</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            
            <Col xs={24} md={8}>
              <Form.Item label="Max Alerts Per Minute" name="max_alerts_per_minute">
                <Input type="number" defaultValue={10} min={1} max={100} />
              </Form.Item>
            </Col>
            
            <Col xs={24} md={8}>
              <Form.Item label="Data Retention (Days)" name="data_retention_days">
                <Input type="number" defaultValue={365} min={1} max={3650} />
              </Form.Item>
            </Col>
          </Row>
          
          <Divider />
          
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <Form.Item label="Redis URL" name="redis_url">
                <Input placeholder="redis://localhost:6379/0" />
              </Form.Item>
            </Col>
            
            <Col xs={24} md={12}>
              <Form.Item label="Database URL" name="database_url">
                <Input placeholder="postgresql://user:pass@localhost:5432/gravy" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>

      {/* Save Button */}
      <div style={{ textAlign: 'right', marginTop: 24 }}>
        <Button
          type="primary"
          size="large"
          icon={<SaveOutlined />}
          onClick={() => form.submit()}
        >
          Save Settings
        </Button>
      </div>
    </div>
  );
};

export default Settings;

