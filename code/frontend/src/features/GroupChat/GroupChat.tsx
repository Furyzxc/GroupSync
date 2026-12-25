import { MessageScrollerProvider } from '@/components/ui/message-scroller.tsx'
import { ChatHeader } from '@/features/GroupChat/ChatHeader.tsx'
import { ChatInput } from '@/features/GroupChat/ChatInput.tsx'
import { ChatMessages } from '@/features/GroupChat/ChatMessages.tsx'
import { CardContent } from '@/components/ui/card.tsx'

export const GroupChat = () => {
	return (
		<MessageScrollerProvider autoScroll>
			<div>
				<ChatHeader title={'UI UX Design Group 12'} />
				<CardContent className='flex items-center justify-center min-h-full'>
				<ChatMessages />
				</CardContent>
				<ChatInput />
			</div>
		</MessageScrollerProvider>
	)
}
