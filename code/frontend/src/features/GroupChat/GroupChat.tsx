import { MessageScrollerProvider } from '@/components/ui/message-scroller.tsx'
import { ChatHeader } from '@/features/GroupChat/ChatHeader.tsx'
import { ChatInput } from '@/features/GroupChat/ChatInput.tsx'
import { ChatMessages } from '@/features/GroupChat/ChatMessages.tsx'
import { CardContent } from '@/components/ui/card.tsx'

export const GroupChat = () => {
	return (
		<MessageScrollerProvider autoScroll>
			<div className='h-screen'>
				<ChatHeader title={'UI UX Design Group 12'} />
				<CardContent className='flex-1 overflow-hidden p-0 h-80'>
				<ChatMessages />
				</CardContent>
				<ChatInput />
			</div>
		</MessageScrollerProvider>
	)
}
