import React from 'react';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import ConfigProvider from 'antd/lib/config-provider';
import type { ThemeConfig } from 'antd';
import { App as AntdApp, theme } from 'antd';
import locale from 'antd/locale/zh_CN';
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import type { Metadata, Viewport } from 'next';
import '@ant-design/v5-patch-for-react-19';
dayjs.locale('zh-cn');
const themeConfig: ThemeConfig = {
  token: {
    colorPrimary: '#693BF0',
    colorBgContainer: '#484154',
    colorPrimaryText:'#fff',
    colorText:'#fff'
  },
  algorithm: theme.darkAlgorithm,
}
export const metadata: Metadata = {
  title: 'Fourier Arts',
  description: 'Fourier Arts',
  icons: {
    icon: '/favicon.ico',
  },
};
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const RootLayout = ({ children }: React.PropsWithChildren) => {
  return ( <html lang="en" >
    <body>
      <AntdRegistry>
          <ConfigProvider theme={themeConfig} locale={locale}>
            <AntdApp>
              {children}
            </AntdApp>
          </ConfigProvider>
      </AntdRegistry>
    </body>
  </html>)
}

export default RootLayout;
