import { Button, Form, Input } from 'antd'
import type { Field } from './SignInForm.types'

const SignInForm = () => {
  return (
    <Form layout="vertical">
      <Form.Item<Field>
        label="Login"
        name="login"
        required
      >
        <Input placeholder="Input login" />
      </Form.Item>

      <Form.Item<Field>
        label="Password"
        name="password"
        required
      >
        <Input.Password placeholder="Input password" />
      </Form.Item>

      <Form.Item label={null}>
        <Button htmlType="submit" color="blue" block>
          Sign in
        </Button>
      </Form.Item>
    </Form>
  )
}

export default SignInForm