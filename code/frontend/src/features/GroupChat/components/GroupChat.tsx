import { MessageScrollerProvider } from '@/components/ui/message-scroller.tsx'
import { CardContent } from '@/components/ui/card.tsx'
import {ChatHeader} from "@/features/GroupChat/components/ChatHeader.tsx";
import {ChatMessages} from "@/features/GroupChat/components/ChatMessages.tsx";
import {ChatInput} from "@/features/GroupChat/components/ChatInput.tsx";
import { Container } from '../../../components/ui/container.tsx'
import { GeneralHeader } from '../../GeneralHeader'

export const GroupChat = () => {
	return (
		<div className="h-screen">
			<GeneralHeader>Group Chat</GeneralHeader>
			<Container>
		<MessageScrollerProvider autoScroll>
			<div className="flex flex-col full">
				<ChatHeader title={'UI UX Design Group 12'} />
				<CardContent className='flex items-center justify-center min-h-full grow'>
				<ChatMessages />
				</CardContent>
				<ChatInput />
			</div>
		</MessageScrollerProvider>
			</Container>
		</div>
	)
}
