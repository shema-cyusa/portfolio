'use client';

import { useEffect, useState } from 'react';
import { Layout, Typography, Row, Col, Card, Button, Spin, Tag } from 'antd';
import { GithubOutlined, GlobalOutlined, CalendarOutlined } from '@ant-design/icons';
import Header from '../../components/Header'

const { Content } = Layout;
const { Title } = Typography;

interface Project {
  id: number;
  title: string;
  description: string;
  technologies?: string[];
  github?: string;
  demo?: string;
  date?: string;
  collaboration?: string;
  role?: string;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        setProjects(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Layout>
        <Content style={{ padding: '50px', textAlign: 'center', minHeight: '80vh' }}>
          <Spin size="large" />
        </Content>
      </Layout>
    );
  }

  return (
    <Layout>
      <Header />
      <Content style={{ padding: '50px' }}>
        <Title level={1} style={{ textAlign: 'center', marginBottom: '50px' }}>My Projects</Title>

        <Row gutter={[24, 24]}>
          {projects.map(project => (
            <Col xs={24} sm={12} lg={8} key={project.id}>
              <Card
                hoverable
                cover={<img alt={project.title} src={`https://via.placeholder.com/400x250?text=${encodeURIComponent(project.title)}`} />}
                actions={[
                  project.github && (
                    <Button key="github" type="link" icon={<GithubOutlined />} href={project.github} target="_blank">
                      Code
                    </Button>
                  ),
                  project.demo && (
                    <Button key="demo" type="link" icon={<GlobalOutlined />} href={project.demo} target="_blank">
                      Demo
                    </Button>
                  )
                ].filter(Boolean)}
              >
                <Card.Meta
                  title={project.title}
                  description={
                    <>
                      <p style={{ marginBottom: '10px' }}>{project.description}</p>
                      {project.technologies && (
                        <div style={{ marginBottom: '10px' }}>
                          {project.technologies.map(tech => (
                            <Tag key={tech} color="blue" style={{ marginRight: '5px', marginBottom: '5px' }}>
                              {tech}
                            </Tag>
                          ))}
                        </div>
                      )}
                      {project.collaboration && (
                        <p style={{ marginBottom: '5px' }}><strong>{project.collaboration}</strong></p>
                      )}
                      {project.role && (
                        <p style={{ marginBottom: '10px', fontStyle: 'italic' }}><em>My role:</em> {project.role}</p>
                      )}
                      {project.date && (
                        <p style={{ fontSize: '12px', color: '#666' }}>
                          <CalendarOutlined style={{ marginRight: '5px' }} />
                          {project.date}
                        </p>
                      )}
                    </>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>

        {projects.length === 0 && (
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <Title level={3}>No projects found</Title>
            <p>Check back later for updates!</p>
          </div>
        )}
      </Content>
    </Layout>
  );
}