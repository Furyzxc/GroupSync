import { Card } from '@/components/ui/card.tsx'
import { LoginFooter } from './LoginFooter.tsx'
import { LoginHeader } from './LoginHeader.tsx'
import { LoginForm } from './LoginForm.tsx'


export const Login = () => {
	return (
		<Card className='w-full max-w-90'>
			<LoginHeader />
			<LoginForm />
			<LoginFooter />
		</Card>
	)
}
