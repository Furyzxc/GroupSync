import { Input } from "@/components/ui/input";
import { Label } from '@/components/ui/label'
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '../../../components/ui/dialog.tsx'
import { Button } from "@/components/ui/button";


export const JoinGroup = () => {
	return  <Dialog>
		<DialogTrigger render={<Button variant="outline">Join Project</Button>} />
		<DialogContent className="sm:max-w-sm">
			<DialogHeader>
				<DialogTitle>Join Project</DialogTitle>
				<DialogDescription>
					Enter the code below to join the project.
				</DialogDescription>
			</DialogHeader>
			<div className="flex items-center gap-2">
				<div className="grid flex-1 gap-2">
					<Label htmlFor="link" className="sr-only">
						Link
					</Label>
					<Input
						placeholder="C3S9Y6SD"
						className={"uppercase"}
					/>
				</div>
			</div>
			<DialogFooter className="sm:justify-start">
				<DialogClose render={<Button type="button">Close</Button>} />
			</DialogFooter>
		</DialogContent>
	</Dialog>
}
