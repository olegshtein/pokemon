import { Tabs } from 'antd'
import type { TabsProps } from 'antd'

interface Props {
  mode: 'sign-up' | 'sign-in'
}

const AuthCardTabs = (props: Props) => {
  const { mode } = props

  const tabs: TabsProps['items'] = [
    {
      key: '1',
      label: 'Sign up',
      children: 'Форма регистрации',
    },
    {
      key: '2',
      label: 'Sign in',
      children: 'Форма авторизации',
    },
  ]

  const getTabsDefaultActiveKey = (mode: 'sign-up' | 'sign-in') => {
    switch (mode) {
      case 'sign-up':
        return '1'

      case 'sign-in':
        return '2'

      default:
        throw new Error('mode is unknown')
    }
  }

  return (
    <Tabs
      defaultActiveKey={getTabsDefaultActiveKey(mode)}
      items={tabs}
      centered
    />
  )
}

export default AuthCardTabs