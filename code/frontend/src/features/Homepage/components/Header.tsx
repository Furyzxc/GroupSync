import {Button} from "../../../components/ui/button.tsx";
import {PlusIcon} from "lucide-react";

interface Props {
	name: string,
}
export const Header = ({name}: Props) => {
	return <div className={"flex flex-row justify-between items-center"}>
		<div className={'text-2xl font-semibold h-8'}>
			Welcome back, {name.split(' ')[0]}
		</div>
		<Button size={"s9"} className={"gap-2 flex flex-row"}><PlusIcon data-icon='inline-start'/>Schedule meeting</Button>
	</div>
}
