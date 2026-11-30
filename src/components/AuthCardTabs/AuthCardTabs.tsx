import { Tabs } from 'antd'
import type { TabsProps } from 'antd'
import { useNavigate } from 'react-router'

interface Props {
  mode: 'sign-up' | 'sign-in'
}

const AuthCardTabs = (props: Props) => {
  const { mode } = props

  const navigate = useNavigate()

  const tabs: TabsProps['items'] = [
    {
      key: 'sign-up',
      label: 'Sign up',
      children: 'Форма регистрации',
    },
    {
      key: 'sign-in',
      label: 'Sign in',
      children: 'Форма авторизации',
    },
  ]

  return (
    <Tabs
      activeKey={mode}
      onChange={(key) => navigate(`/auth/${key}`)}
      items={tabs}
      centered
    />
  )
}

export default AuthCardTabs