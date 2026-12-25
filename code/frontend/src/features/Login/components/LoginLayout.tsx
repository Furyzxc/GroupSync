import logo from "@/assets/logo.svg"
import { Login } from './Login.tsx'

export const LoginLayout = () => {
	return (
		<div className={"flex flex-col items-center justify-center pt-30 gap-5"}>
			<div className='flex items-center justify-center gap-2'>
				<img src={logo} alt="logo" />
				<span className={"font-medium"}>
					GroupSync
				</span>
			</div>
			<Login />
		</div>
	)
}
