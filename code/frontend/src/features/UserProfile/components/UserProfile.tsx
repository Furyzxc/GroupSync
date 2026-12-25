import { Container } from '../../../components/ui/container.tsx'
import { Navbar } from '../../Navbar/Navbar.tsx'
import { Header } from './Header.tsx'

export const UserProfile = () => {
	return (
		<div className={'w-full'}>
			<Navbar>User profile</Navbar>
			<Container>
				<Header />
			</Container>
		</div>
	)
}
