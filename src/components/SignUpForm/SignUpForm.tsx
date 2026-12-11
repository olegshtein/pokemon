import { Button, Form, Input } from 'antd'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signUpSchema } from '../../schemas/sign-up.schema'
import type { Field } from './SignUpForm.types'
import type { SignUpFormValues } from '../../schemas/sign-up.schema'

const SignUpForm = () => {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    defaultValues: {
      login: '',
      password: '',
      confirmPassword: '',
    },
    resolver: zodResolver(signUpSchema),
    mode: 'onBlur',
  })

  const onSubmit = async () => {
    setError('login', {
      type: 'server',
      message: 'Этот email уже зарегистрирован',
    })
  }

  return (
    <Form
      layout="vertical"
      onFinish={handleSubmit(onSubmit)}
    >
      <Form.Item<Field>
        label="Login"
        validateStatus={errors.login ? 'error' : ''}
        help={errors.login?.message}
        required
      >
        <Controller
          name="login"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Input login"
            />
          )}
        />
      </Form.Item>

      <Form.Item<Field>
        label="Password"
        validateStatus={errors.password ? 'error' : ''}
        help={errors.password?.message}
        required
      >
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <Input.Password
              {...field}
              placeholder="Input password"
            />
          )}
        />
      </Form.Item>

      <Form.Item<Field>
        label="Password confirmation"
        validateStatus={errors.confirmPassword ? 'error' : ''}
        help={errors.confirmPassword?.message}
        required
      >
        <Controller
          name="confirmPassword"
          control={control}
          render={({ field }) => (
            <Input.Password
              {...field}
              placeholder="Input password again"
            />
          )}
        />
      </Form.Item>

      <Form.Item label={null}>
        <Button
          htmlType="submit"
          color="blue"
          loading={isSubmitting}
          block
        >
          Sign up
        </Button>
      </Form.Item>
    </Form>
  )
}

export default SignUpForm