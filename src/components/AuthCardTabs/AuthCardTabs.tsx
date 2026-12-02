import { Tabs } from 'antd'
import { useNavigate } from 'react-router'
import SignUpForm from '../SignUpForm/SignUpForm'
import SignInForm from '../SignInForm/SignInForm'
import type { TabsProps } from 'antd'
import type { Props } from './AuthCardTabs.types'

const AuthCardTabs = (props: Props) => {
  const { mode } = props

  const navigate = useNavigate()

  const tabs: TabsProps['items'] = [
    {
      key: 'sign-up',
      label: 'Sign up',
      children: <SignUpForm />,
    },
    {
      key: 'sign-in',
      label: 'Sign in',
      children: <SignInForm />,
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