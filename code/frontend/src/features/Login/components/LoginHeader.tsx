import {
	CardDescription,
	CardHeader,
	CardTitle,
} from '../../../components/ui/card.tsx'


export const LoginHeader = () => <CardHeader>
	<CardTitle className={'text-lg'}>Welcome back</CardTitle>
	<CardDescription>
		Sign in with your Dublin City University credentials to continue.
	</CardDescription>
</CardHeader>
