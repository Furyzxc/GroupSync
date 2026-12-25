import { ShieldCheck } from 'lucide-react'
import { Alert, AlertDescription } from '../../../components/ui/alert.tsx'
import { CardFooter } from '../../../components/ui/card.tsx'

export const LoginFooter = () => (
	<CardFooter>
		<Alert>
			<ShieldCheck />
			<AlertDescription>
				Access is restricted to Dublin City University students and staff with
				an active <b>mail.dcu.ie</b> or <b>dcu.ie</b> account.
			</AlertDescription>
		</Alert>
	</CardFooter>
)
