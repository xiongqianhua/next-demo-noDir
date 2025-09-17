'use client'
import React, { useState, useEffect } from 'react';
import '@ant-design/v5-patch-for-react-19';
import 'antd/dist/reset.css';
import { Layout, Menu, ConfigProvider, theme, Switch, Button, Breadcrumb,Watermark} from 'antd';
import { useRouter, usePathname } from 'next/navigation';
import { items } from '@/app/components/menu/menus';
import type { MenuProps } from 'antd';
import { App } from 'antd';
import styles from './page.module.css';
import { LogoutOutlined } from '@ant-design/icons';
import NET from '@/app/components/netTips/netTips';
const { Header, Content, Footer, Sider } = Layout;
interface MenuItem {
  key: string;
  label: string;
  href?: string;      
  icon?: React.ReactNode;
  children?: MenuItem[];
}
const findHref = (items: MenuItem[], key: string): string | undefined => {
  for (const item of items) {
    if (item.key === key) {
      return item.href;
    }
    if (item.children) {
      const found = findHref(item.children, key);
      if (found) return found;
    }
  }
  return undefined;
}

const findKeyPathByHref = (items: MenuItem[], href: string, path: string[] = []): string[] | undefined => {
  for (const item of items) {
    const currentPath = [...path, item.key];
    if (item.href === href) return currentPath;
    if (item.children) {
      const childResult = findKeyPathByHref(item.children, href, currentPath);
      if (childResult) return childResult;
    }
  }
  return undefined;
}
const generateBreadcrumbs = (path: string[]) => {
  const breadcrumbItems = [];
  if(path && path.length > 0) {
    const firstLevel = items.find(item => item.key == path[0]);
    if (firstLevel) {
      breadcrumbItems.push({
        title: firstLevel.label,
        key: firstLevel.key
      });
      
      if (path[1] && firstLevel.children) {
        const secondLevel = firstLevel.children.find(child => child.key === path[1]);
        if (secondLevel) {
          breadcrumbItems.push({
            title: secondLevel.label,
            key: secondLevel.key
          });
        }
      }
    }
  }
  return breadcrumbItems;
};
const RootLayout = ({ children }: React.PropsWithChildren) => {
  const url = usePathname()
  const urltokey = findKeyPathByHref(items, url);
  const [selectKey, setSelectKey] = useState(urltokey);
  const [checked, setChecked] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [user, setUser] = useState<{username: string, email: string, id: number, display_name: string}>({} as {username: string, email: string, id: number, display_name: string});
  const {
    token: { colorBgContainer, borderRadiusLG, colorText },
  } = theme.useToken();
  const router = useRouter();
  const handleMenuClick: MenuProps['onClick'] = (e) => {
    const href = findHref(items, e.key);
    if (href) {
      router.push(href);
    }
  };
  const onChange = (checked: boolean) => {
    console.log(`switch to ${checked}`);
    setChecked(checked)
  };
  useEffect(() => {
    const urltokey = findKeyPathByHref(items, url);
    if (urltokey) {
      setSelectKey(urltokey);
    }
  }, [url]);
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('login_user') || '{}');
    setUser(user);
  }, []);
  const loginout = () => {
    localStorage.removeItem('login_user');
    localStorage.removeItem('access_token');
    router.push('/login');
  }
  return (<App>
    <Watermark content={[user?.username || '']}>
      <ConfigProvider
        theme={{
          algorithm: checked ? theme.darkAlgorithm : theme.defaultAlgorithm,
          token: {
            colorPrimary: "#693BF0",
          },
        }}
      >
        <NET />
        <Layout style={{ minHeight: "100vh" }}>
          <Sider collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)}>
            <div className="demo-logo-vertical" style={{ display: 'flex', padding: 12, overflow: 'hidden', alignItems: 'center' }}>
              <div className={styles.logo}></div>
              <div className={styles.title}> Fourier Arts</div>
            </div>
            <Menu
              theme="dark"
              mode="inline"
              defaultSelectedKeys={selectKey}
              selectedKeys={selectKey}
              items={items}
              style={{ flex: 1, minWidth: 0 }}
              onClick={handleMenuClick}
            />
          </Sider>
          <Layout>
            <Header style={{ padding: 0, background: checked ? '' : colorBgContainer, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} >
              <div style={{ marginLeft: 24 }}><Breadcrumb items={generateBreadcrumbs(urltokey)} /></div>
              <div style={{ marginRight: 24, display: 'flex', alignItems: 'center' }}>
                <Switch
                  checkedChildren="暗黑"
                  unCheckedChildren="明亮"
                  defaultChecked={checked}
                  onChange={onChange}
                />
                <div style={{ margin: "0 12px" }}>
                  你好！{user?.display_name}
                </div>
                <Button type="link" icon={<LogoutOutlined />} onClick={loginout}>退出</Button>
              </div>
            </Header>
            <Content style={{ padding: "12px" }}>
              <div
                style={{
                  padding: 12,
                }}
              >
                {children}
              </div>
            </Content>
            <Footer style={{ textAlign: "center" }}>
              Fourier Arts ©{new Date().getFullYear()} Created by fourier
            </Footer>
          </Layout>
        </Layout>
      </ConfigProvider>
    </Watermark>
  </App>
  );
}

export default RootLayout;
