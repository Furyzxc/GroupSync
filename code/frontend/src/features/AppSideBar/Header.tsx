import logo from '../../assets/logo.svg'
import { SidebarHeader } from '../../components/ui/sidebar.tsx'

export const Header = () => {
	return (
		<SidebarHeader className={"mb-3 mt-2"}>
			<div className='flex pl-4 gap-2'>
				<img className={"inline-7"} src={logo} alt='logo' />
				<span className={"font-semibold text-sm mt-1"}>
					GroupSync
				</span>
			</div>
		</SidebarHeader>
	)
}
