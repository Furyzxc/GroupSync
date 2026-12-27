import { UsersRound } from 'lucide-react'
import { Button } from '../../../components/ui/button.tsx'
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
import { Input } from '../../../components/ui/input.tsx'
import { Label } from '../../../components/ui/label.tsx'

export const JoinProject = () => {
	return (
		<Dialog>
			<DialogTrigger
				render={
					<Button variant='outline'>
						<UsersRound />
						Join Project
					</Button>
				}
			/>
			<DialogContent className='sm:max-w-sm'>
				<DialogHeader>
					<DialogTitle>Join Project</DialogTitle>
					<DialogDescription>
						Enter the code below to join the project.
					</DialogDescription>
				</DialogHeader>
				<div className='flex items-center gap-2'>
					<div className='grid flex-1 gap-2'>
						<Label htmlFor='link' className='sr-only'>
							Link
						</Label>
						<Input placeholder='C3S9Y6SD' className={'uppercase'} />
					</div>
				</div>
				<DialogFooter className='sm:justify-start'>
					<DialogClose render={<Button type='button'>Close</Button>} />
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
