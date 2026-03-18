'use client'

import { Layout, Typography, Row, Col, Card, Progress, Tag, Divider } from 'antd'
import { CodeOutlined, DatabaseOutlined, ToolOutlined } from '@ant-design/icons'
import Header from '../../components/Header'

const { Content } = Layout
const { Title, Paragraph } = Typography

interface Skill {
  name: string;
  level: number;
  category: string;
}

export default function Skills() {
  const skills: Skill[] = [
    { name: 'JavaScript', level: 40, category: 'Frontend' },
    { name: 'React', level: 45, category: 'Frontend' },
    { name: 'React Native', level: 45, category: 'Frontend' },
    { name: 'Expo', level: 40, category: 'Frontend' },
    { name: 'TypeScript', level: 20, category: 'Frontend' },
    { name: 'Node.js', level: 35, category: 'Backend' },
    { name: 'MongoDB', level: 30, category: 'Database' },
    { name: 'Python', level: 10, category: 'Backend' }
  ]

  const categories = ['Frontend', 'Backend', 'Database']

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Frontend': return <CodeOutlined />
      case 'Backend': return <CodeOutlined />
      case 'Database': return <DatabaseOutlined />
      default: return <ToolOutlined />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Frontend': return 'blue'
      case 'Backend': return 'green'
      case 'Database': return 'orange'
      default: return 'default'
    }
  }

  return (
    <Layout>
      <Header />
      <Content style={{ padding: '50px' }}>
        <Title level={1} style={{ textAlign: 'center', marginBottom: '20px' }}>My Skills</Title>
        <Paragraph style={{ textAlign: 'center', fontSize: '18px', marginBottom: '50px' }}>
          Here are the technologies and tools I work with. I'm always learning and expanding my skill set.
        </Paragraph>

        {categories.map(category => (
          <div key={category} style={{ marginBottom: '40px' }}>
            <Title level={2} style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              {getCategoryIcon(category)}
              <span style={{ marginLeft: '10px' }}>{category}</span>
            </Title>
            <Row gutter={[16, 16]}>
              {skills.filter(skill => skill.category === category).map(skill => (
                <Col xs={24} sm={12} md={8} key={skill.name}>
                  <Card size="small" style={{ height: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <span style={{ fontWeight: 'bold' }}>{skill.name}</span>
                      <Tag color={getCategoryColor(category)}>{skill.level}%</Tag>
                    </div>
                    <Progress percent={skill.level} status="active" strokeColor={getCategoryColor(category)} />
                  </Card>
                </Col>
              ))}
            </Row>
            <Divider />
          </div>
        ))}

        <Row justify="center" style={{ marginTop: '50px' }}>
          <Col span={24} style={{ textAlign: 'center' }}>
            <Title level={3}>Continuous Learning</Title>
            <Paragraph>
              I'm passionate about staying up-to-date with the latest technologies and best practices.
              Currently exploring AI/ML integration and advanced cloud architectures.
            </Paragraph>
          </Col>
        </Row>
      </Content>
    </Layout>
  )
}