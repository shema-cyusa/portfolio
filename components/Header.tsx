'use client'

import { usePathname } from 'next/navigation'
import { Menu } from 'antd'
import { HomeOutlined, UserOutlined, ProjectOutlined, ToolOutlined, MailOutlined } from '@ant-design/icons'
import Link from 'next/link'

export default function Header() {
  const pathname = usePathname()

  const getSelectedKey = () => {
    if (pathname === '/') return 'home'
    if (pathname.startsWith('/about')) return 'about'
    if (pathname.startsWith('/projects')) return 'projects'
    if (pathname.startsWith('/skills')) return 'skills'
    if (pathname.startsWith('/contact')) return 'contact'
    return 'home'
  }

  const menuItems = [
    {
      key: 'home',
      icon: <HomeOutlined />,
      label: <Link href="/">Home</Link>,
    },
    {
      key: 'about',
      icon: <UserOutlined />,
      label: <Link href="/about">About</Link>,
    },
    {
      key: 'projects',
      icon: <ProjectOutlined />,
      label: <Link href="/projects">Projects</Link>,
    },
    {
      key: 'skills',
      icon: <ToolOutlined />,
      label: <Link href="/skills">Skills</Link>,
    },
    {
      key: 'contact',
      icon: <MailOutlined />,
      label: <Link href="/contact">Contact</Link>,
    },
  ]

  return (
    <div style={{ background: '#001529', padding: '0 50px' }}>
      <div className="logo" style={{ float: 'left', color: 'white', fontSize: '20px', fontWeight: 'bold' }}>
        My Portfolio
      </div>
      <Menu
        theme="dark"
        mode="horizontal"
        selectedKeys={[getSelectedKey()]}
        items={menuItems}
        style={{ float: 'right', borderBottom: 'none' }}
      />
    </div>
  )
}