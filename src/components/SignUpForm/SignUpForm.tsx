import { Button, Form, Input } from 'antd'
import type { Field } from './SignUpForm.types'

const SignUpForm = () => {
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

      <Form.Item<Field>
        label="Password confirmation"
        name="confirmPassword"
        required
      >
        <Input.Password placeholder="Input password again" />
      </Form.Item>

      <Form.Item label={null}>
        <Button htmlType="submit" color="blue" block>
          Sign up
        </Button>
      </Form.Item>
    </Form>
  )
}

export default SignUpForm