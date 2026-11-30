import { Card, Flex, Tabs } from 'antd'
import type { TabsProps } from 'antd'

interface AuthPageProps {
  mode: 'sign-up' | 'sign-in'
}

function AuthPage(props: AuthPageProps) {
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
    <Flex
      vertical
      align="center"
      justify="center"
      gap="medium"
      style={{ height: '100vh' }}
    >
      <img
        src="src/assets/images/logo.png"
        alt=""
      />
      <Card style={{ width: 400 }}>
        <Tabs
          defaultActiveKey={getTabsDefaultActiveKey(mode)}
          items={tabs}
          centered
        />
      </Card>
    </Flex>
  )
}

export default AuthPage