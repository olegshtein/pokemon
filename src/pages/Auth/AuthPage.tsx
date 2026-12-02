import { Card, Flex } from 'antd'
import { Outlet } from 'react-router'
import styles from './AuthPage.module.css'

function AuthPage() {

  return (
    <Flex
      className={styles.flex}
      align="center"
      justify="center"
      gap="medium"
      vertical
    >
      <img
        src="/src/assets/images/logo.png"
        alt=""
      />
      <Card className={styles.card}>
        <Outlet />
      </Card>
    </Flex>
  )
}

export default AuthPage