import { Card } from '@/components/ui/card.tsx'
import { MessageScrollerProvider } from '@/components/ui/message-scroller.tsx'
import { ChatHeader } from '@/features/GroupChat/ChatHeader.tsx'
import { ChatInput } from '@/features/GroupChat/ChatInput.tsx'
import { ChatMessages } from '@/features/GroupChat/ChatMessages.tsx'

export const GroupChat = () => {
	return (
		<MessageScrollerProvider autoScroll>
			<div className='relative flex flex-col gap-4'>
				<Card className='mx-auto w-full max-w-sm gap-0'>
					<ChatHeader />
					<ChatMessages />
					<ChatInput />
				</Card>
			</div>
		</MessageScrollerProvider>
	)
}
