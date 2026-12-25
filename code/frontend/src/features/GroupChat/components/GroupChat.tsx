import { MessageScrollerProvider } from '@/components/ui/message-scroller.tsx'
import { CardContent } from '@/components/ui/card.tsx'
import {ChatHeader} from "@/features/GroupChat/components/ChatHeader.tsx";
import {ChatMessages} from "@/features/GroupChat/components/ChatMessages.tsx";
import {ChatInput} from "@/features/GroupChat/components/ChatInput.tsx";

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
