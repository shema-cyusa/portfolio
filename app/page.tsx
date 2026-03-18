'use client'

import { Layout, Menu, Typography, Button, Row, Col, Card, Avatar, Space } from 'antd'
import { HomeOutlined, UserOutlined, ProjectOutlined, ToolOutlined, MailOutlined, GithubOutlined } from '@ant-design/icons'
import Link from 'next/link'
import Header from '../components/Header'

const { Content, Footer } = Layout
const { Title, Paragraph } = Typography

export default function Home() {
  return (
    <Layout className="min-h-screen">
      <Header />
      <Content style={{ padding: '0 50px' }}>
        {/* Hero Section */}
        <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '100px 0', textAlign: 'center', color: 'white' }}>
          <Row justify="center" align="middle">
            <Col span={24}>
              <Avatar size={120} src="/profile.png" style={{ marginBottom: '20px' }} />
              <Title level={1} style={{ color: 'white', marginBottom: '10px' }}>Blaise Pascal Shema Cyusa</Title>
              <Title level={3} style={{ color: 'white', marginBottom: '20px' }}>Fullstack Developer</Title>
              <Paragraph style={{ fontSize: '18px', maxWidth: '600px', margin: '0 auto 30px' }}>
                Passionate about creating innovative web applications with modern technologies.
                Experienced in React, Node.js, and cloud solutions.
              </Paragraph>
              <Space>
                <Button type="primary" size="large" icon={<GithubOutlined />}>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>GitHub</a>
                </Button>
                <Button type="primary" size="large">
                  <Link href="/contact">Contact Me</Link>
                </Button>
              </Space>
            </Col>
          </Row>
        </div>

        {/* Featured Projects */}
        <div style={{ padding: '50px 0' }}>
          <Title level={2} style={{ textAlign: 'center', marginBottom: '40px' }}>Featured Projects</Title>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} lg={8}>
              <Card
                hoverable
                cover={<img alt="KigaliFreshBites" src="https://via.placeholder.com/300x200?text=KigaliFreshBites" />}
                actions={[
                  <Button key="github" type="link" icon={<GithubOutlined />} href="https://github.com/Wade250/KIGALIFRESHBITES" target="_blank">
                    GitHub
                  </Button>,
                  <Button key="demo" type="link" disabled>
                    Demo (Mobile App)
                  </Button>
                ]}
              >
                <Card.Meta
                  title="KigaliFreshBites"
                  description={<div style={{ lineHeight: '1.6' }}>
                    <p>A React Native mobile app built with Expo, designed to connect local farmers and suppliers in Kigali with customers for seamless ordering, delivery, and management of fresh produce.</p>
                    <p><strong>🤝 Collaborative Learning Project</strong></p>
                    <p><em>My role:</em> Learned mobile app structure, navigation, and how frontend components connect together.</p>
                  </div>}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={8}>
              <Card
                hoverable
                cover={<img alt="Medicare" src="https://via.placeholder.com/300x200?text=Medicare" />}
                actions={[
                  <Button key="github" type="link" icon={<GithubOutlined />} href="https://github.com/Wade250/MEDICARE" target="_blank">
                    GitHub
                  </Button>,
                  <Button key="demo" type="link" disabled>
                    Demo (Web Platform)
                  </Button>
                ]}
              >
                <Card.Meta
                  title="Medicare Management Platform"
                  description={<div style={{ lineHeight: '1.6' }}>
                    <p>A comprehensive Medicare management platform featuring therapist, lab, and admin portals. Includes appointment scheduling, assessment tools, and telehealth support.</p>
                    <p><strong>🤝 Collaborative Learning Project</strong></p>
                    <p><em>My role:</em> Learned fullstack architecture, REST APIs, and how frontend connects to backend and database.</p>
                  </div>}
                />
              </Card>
            </Col>
          </Row>
        </div>

        {/* Skills Preview */}
        <div style={{ padding: '50px 0', background: '#f5f5f5' }}>
          <Title level={2} style={{ textAlign: 'center', marginBottom: '40px' }}>Skills & Technologies</Title>
          <Row gutter={[16, 16]} justify="center">
            <Col><Button type="primary" shape="round" size="large">React</Button></Col>
            <Col><Button type="primary" shape="round" size="large">React Native</Button></Col>
            <Col><Button type="primary" shape="round" size="large">Expo</Button></Col>
            <Col><Button type="primary" shape="round" size="large">Node.js</Button></Col>
            <Col><Button type="primary" shape="round" size="large">TypeScript</Button></Col>
            <Col><Button type="primary" shape="round" size="large">MongoDB</Button></Col>
            <Col><Button type="primary" shape="round" size="large">Express</Button></Col>
          </Row>
        </div>
      </Content>

      <Footer style={{ textAlign: 'center' }}>
        Portfolio ©2026 Created with Ant Design
      </Footer>
    </Layout>
  )
}