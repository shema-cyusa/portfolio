'use client';

import { useState } from 'react';
import { Layout, Typography, Form, Input, Button, Card, Row, Col, Space, message, Divider } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined, SendOutlined } from '@ant-design/icons';
import Header from '../../components/Header'

const { Content } = Layout;
const { Title, Paragraph } = Typography;
const { TextArea } = Input;

export default function Contact() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (res.ok) {
        message.success(data.message);
        form.resetFields();
      } else {
        message.error('Failed to send message');
      }
    } catch (error) {
      message.error('An error occurred');
    }
    setLoading(false);
  };

  return (
    <Layout>
      <Header />
      <Content style={{ padding: '50px' }}>
        <Title level={1} style={{ textAlign: 'center', marginBottom: '20px' }}>Get In Touch</Title>
        <Paragraph style={{ textAlign: 'center', fontSize: '18px', marginBottom: '50px' }}>
          I'd love to hear from you. Send me a message and I'll respond as soon as possible.
        </Paragraph>

        <Row gutter={[32, 32]}>
          <Col xs={24} lg={12}>
            <Card title="Contact Information" bordered={false}>
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <MailOutlined style={{ fontSize: '20px', marginRight: '10px', color: '#1890ff' }} />
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Email</div>
                    <div>shemacyusab@gmail.com</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <PhoneOutlined style={{ fontSize: '20px', marginRight: '10px', color: '#52c41a' }} />
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Phone</div>
                    <div>+4915758343756</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <EnvironmentOutlined style={{ fontSize: '20px', marginRight: '10px', color: '#fa8c16' }} />
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Location</div>
                    <div>Bielefeld, Germany</div>
                  </div>
                </div>
              </Space>
            </Card>
          </Col>

          <Col xs={24} lg={12}>
            <Card title="Send Message" bordered={false}>
              <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                size="large"
              >
                <Form.Item
                  name="name"
                  label="Name"
                  rules={[{ required: true, message: 'Please enter your name' }]}
                >
                  <Input placeholder="Your Name" />
                </Form.Item>

                <Form.Item
                  name="email"
                  label="Email"
                  rules={[
                    { required: true, message: 'Please enter your email' },
                    { type: 'email', message: 'Please enter a valid email' }
                  ]}
                >
                  <Input placeholder="your.email@example.com" />
                </Form.Item>

                <Form.Item
                  name="message"
                  label="Message"
                  rules={[{ required: true, message: 'Please enter your message' }]}
                >
                  <TextArea
                    rows={4}
                    placeholder="Tell me about your project or just say hello..."
                  />
                </Form.Item>

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    icon={<SendOutlined />}
                    block
                  >
                    Send Message
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </Col>
        </Row>

        <Divider />

        <Row justify="center">
          <Col span={24} style={{ textAlign: 'center' }}>
            <Title level={3}>Let's Connect</Title>
            <Paragraph>
              Feel free to reach out for collaborations, job opportunities, or just to chat about technology!
            </Paragraph>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
}