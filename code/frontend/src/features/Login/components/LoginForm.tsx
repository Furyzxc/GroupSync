import { useNavigate, useSearch } from '@tanstack/react-router'
import { EyeIcon, EyeOffIcon, LockKeyhole, Mail } from 'lucide-react'
import { useEffect, useState, type SubmitEventHandler } from 'react'
import { Button } from '../../../components/ui/button.tsx'
import { CardContent } from '../../../components/ui/card.tsx'
import { Field, FieldLabel } from '../../../components/ui/field.tsx'
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from '../../../components/ui/input-group.tsx'
import { Label } from '../../../components/ui/label.tsx'
import { Spinner } from '../../../components/ui/spinner.tsx'
import { useLoginMutation } from '../api/api.ts'

export const LoginForm = () => {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [showPassword, setShowPassword] = useState(false)
	const navigate = useNavigate()
	const { redirect } = useSearch({ from: '/login' })
	const { mutate, isError, error, isPending, isSuccess } = useLoginMutation()

	const onSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
		e.preventDefault()
		if (email && password) {
			mutate({ email, password })
		}
	}

	useEffect(() => {
		if (isSuccess) {
			navigate({ to: redirect })
		}
	}, [isSuccess, navigate])

	return (
		<CardContent className='flex flex-col gap-6'>
			<form onSubmit={onSubmit} id='login-form' role='login-form'>
				<div className='flex flex-col gap-6'>
					<Field className='max-w-sm'>
						<Label htmlFor='input-field-email'>DCU email address</Label>
						<InputGroup>
							<InputGroupInput
								onChange={(e) => setEmail(e.target.value)}
								id='input-field-email'
								type='email'
								placeholder='Enter email'
							/>
							<InputGroupAddon>
								<Mail />
							</InputGroupAddon>
						</InputGroup>
					</Field>
					<Field className='max-w-sm'>
						<FieldLabel htmlFor='input-field-password'>Password</FieldLabel>
						<InputGroup>
							<InputGroupInput
								id='input-field-password'
								type={showPassword ? 'text' : 'password'}
								placeholder='Enter password'
								onChange={(e) => setPassword(e.target.value)}
							/>
							<InputGroupAddon>
								<LockKeyhole />
							</InputGroupAddon>
							<InputGroupAddon
								align='inline-end'
								onClick={() => setShowPassword((prev) => !prev)}
							>
								{showPassword ? <EyeIcon /> : <EyeOffIcon />}
							</InputGroupAddon>
						</InputGroup>
					</Field>
				</div>
			</form>
			{isError && error && <Label aria-invalid>Invalid Credentials.</Label>}
			<Button
				className='w-full'
				id={'login-submit'}
				type='submit'
				form={'login-form'}
				disabled={isPending}
				variant={isPending ? 'secondary' : undefined}
			>
				{isPending ? (
					<>
						Logging in...
						<Spinner data-icon='inline-start' />
					</>
				) : (
					'Login'
				)}
			</Button>
		</CardContent>
	)
}
