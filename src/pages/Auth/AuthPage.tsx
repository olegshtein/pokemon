import { Card, Flex, Tabs } from 'antd'
import type { TabsProps } from 'antd'

function AuthPage() {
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
          defaultActiveKey="1"
          items={tabs}
          centered
        />
      </Card>
    </Flex>
  )
}

export default AuthPage