'use client'

import { Layout, Typography, Row, Col, Card, Avatar, Progress, Space } from 'antd'
import { UserOutlined, BookOutlined, HeartOutlined } from '@ant-design/icons'
import Header from '../../components/Header'

const { Content } = Layout
const { Title, Paragraph } = Typography

export default function About() {
  return (
    <Layout>
      <Header />
      <Content style={{ padding: '50px', minHeight: '80vh' }}>
        <Row justify="center">
          <Col span={24} style={{ textAlign: 'center', marginBottom: '50px' }}>
            <Avatar size={150} src="/profile.png" style={{ marginBottom: '20px' }} />
            <Title level={1}>About Blaise Pascal Shema Cyusa</Title>
            <Paragraph style={{ fontSize: '18px', maxWidth: '800px', margin: '0 auto' }}>
              Hi, I'm Blaise Pascal Shema Cyusa, a passionate fullstack developer with experience in React, React Native, and Node.js.
              I love creating innovative applications that solve real-world problems.
            </Paragraph>
          </Col>
        </Row>

        <Row gutter={[32, 32]}>
          <Col xs={24} md={12}>
            <Card title={<><BookOutlined /> Education</>} bordered={false}>
              <Paragraph>
                <strong>Software Engineering Studies</strong><br />
                2024 – 2025 | AUCA University, Rwanda<br />
                Studies discontinued – career focus shifted toward practical IT training in Germany
              </Paragraph>
              <Paragraph>
                <em>Relevant focus:</em>
                <ul>
                  <li>Programming fundamentals</li>
                  <li>Software development concepts</li>
                </ul>
              </Paragraph>
              <hr />
              <Paragraph>
                <strong>Secondary School Diploma</strong><br />
                2016 – 2022 | College Saint Jean Nyarusange, Rwanda
              </Paragraph>
              <Paragraph>
                <em>Main academic focus:</em>
                <ul>
                  <li>Mathematics (analytical and problem-solving skills)</li>
                  <li>Chemistry</li>
                  <li>Biology</li>
                </ul>
              </Paragraph>
            </Card>
          </Col>


        </Row>

        <Row style={{ marginTop: '50px' }}>
          <Col span={24}>
            <Title level={2} style={{ textAlign: 'center', marginBottom: '30px' }}>Skills Proficiency</Title>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12} md={8}>
                <Card size="small">
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <span>React</span>
                    <Progress percent={45} status="active" />
                  </Space>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Card size="small">
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <span>React Native</span>
                    <Progress percent={45} status="active" />
                  </Space>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Card size="small">
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <span>Expo</span>
                    <Progress percent={40} status="active" />
                  </Space>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Card size="small">
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <span>Node.js</span>
                    <Progress percent={35} status="active" />
                  </Space>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Card size="small">
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <span>MongoDB</span>
                    <Progress percent={30} status="active" />
                  </Space>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Card size="small">
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <span>TypeScript</span>
                    <Progress percent={20} status="active" />
                  </Space>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>

        <Row justify="center" style={{ marginTop: '50px' }}>
          <Col span={24} style={{ textAlign: 'center' }}>
            <Card title={<><HeartOutlined /> Interests</>} bordered={false} style={{ maxWidth: '600px', margin: '0 auto' }}>
              <Paragraph>
                When I'm not coding, I enjoy hiking, reading tech blogs, 
                and exploring new technologies. I'm currently focused on 
                deepening my JavaScript skills and Python learning.
              </Paragraph>
            </Card>
          </Col>
        </Row>
      </Content>
    </Layout>
  )
}