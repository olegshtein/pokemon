import { Card, Flex } from 'antd'
import { Outlet } from 'react-router'

function AuthPage() {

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
        <Outlet />
      </Card>
    </Flex>
  )
}

export default AuthPage