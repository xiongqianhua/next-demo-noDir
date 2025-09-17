import { FundOutlined,AlertOutlined,RiseOutlined,ToolOutlined,BoxPlotOutlined,ApartmentOutlined,PieChartOutlined,ProjectOutlined, SettingOutlined,LineChartOutlined,FieldTimeOutlined,TagsOutlined} from '@ant-design/icons';

export const items = [
  {
    key: '1',
    label: '首页',
    href: '/index',
    icon: <ProjectOutlined />
  },
  {
    key: '2',
    label: '数据管理',
    href: '/dataManager',
    icon: <SettingOutlined />,
    children: [
      {
        key: '2-1',
        label: '数据列表',
        icon: <RiseOutlined />,
        href: '/dataManager/episodes',
      },
      {
        key: '2-2',
        label: '任务管理',
        icon: <BoxPlotOutlined />,
        href: '/dataManager/tasks',
      },
      {
        key: '2-3',
        label: '站点排班',
        icon: <ToolOutlined />,
        href: '/dataManager/station',
      },
    ]
  },
  {
    key: '3',
    label: '站点作业',
    href: '/siteJob',
    icon: <LineChartOutlined />,
    children: [
      {
        key: '3-1',
        label: '数据采集',
        icon: <FundOutlined />,
        href: '/siteJob/dataCollect',
      },
      {
        key: '3-2',
        label: '数据质检',
        icon: <ApartmentOutlined />,
        href: '/siteJob/quality',
      },
    ],
  },
]
