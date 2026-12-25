import { ArrowUpIcon, PaperclipIcon, PlusIcon } from 'lucide-react'
import { type SubmitEventHandler, useState } from 'react'
import { CardFooter } from '@/components/ui/card.tsx'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu.tsx'
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
} from '@/components/ui/input-group.tsx'
import { useSend } from '@/features/GroupChat/hooks.ts'
import { useParams } from '@tanstack/react-router'

export const ChatInput = () => {
	const [value, setValue] = useState('')
	const { id } = useParams({from: "/_authenticated/project/$id"})

	const send = useSend()
	const onSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
		e.preventDefault()

		value && send({
			type: "text",
			content: value,
			projectId: id
		})
	}

	return (
		<CardFooter className='flex-col gap-2'>
			<form className='w-full' onSubmit={onSubmit}>
				<InputGroup>
					<div className='h-14 w-full px-3 py-2.5'>
						<InputGroupInput
							placeholder={'Type a message...'}
							value={value}
							onChange={(e) => setValue(e.target.value)}
						/>
					</div>
					<InputGroupAddon align='block-end' className='pt-1'>
						<DropdownMenu>
							<DropdownMenuTrigger
								render={
									<InputGroupButton
										aria-label='Add files'
										type='button'
										size='icon-sm'
										variant='outline'
									>
										<PlusIcon />
									</InputGroupButton>
								}
							/>
							<DropdownMenuContent align='start' side='top' className='w-44'>
								<DropdownMenuItem>
									<PaperclipIcon />
									Add Photos & Files
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
						<InputGroupButton
							type='submit'
							variant='default'
							size='icon-sm'
							// disabled={!nextMessage || isBusy}
							className='ml-auto'
						>
							<ArrowUpIcon />
							<span className='sr-only'>Send</span>
						</InputGroupButton>
					</InputGroupAddon>
				</InputGroup>
			</form>
		</CardFooter>
	)
}
