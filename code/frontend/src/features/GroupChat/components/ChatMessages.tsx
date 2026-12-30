import { useParams } from '@tanstack/react-router'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar.tsx'
import { Bubble, BubbleContent } from '@/components/ui/bubble.tsx'
import {
	MessageScroller,
	MessageScrollerButton,
	MessageScrollerContent,
	MessageScrollerViewport,
} from '@/components/ui/message-scroller.tsx'
import {
	Message,
	MessageAvatar,
	MessageContent,
} from '@/components/ui/message.tsx'
import { useMessagesQuery } from '@/features/GroupChat/api/api.ts'
import { useAuth } from '@/shared/hooks/useAuth.ts'

export const ChatMessages = () => {
	const { projectId } = useParams({ from: '/_authenticated/projects/$projectId' })
	const { user } = useAuth()
	const { data, isLoading } = useMessagesQuery(projectId)

	if (isLoading) return <div>Loading...</div>
	return (
		<MessageScroller>
			<MessageScrollerViewport>
				<MessageScrollerContent
					// aria-busy={true}
					className='p-(--card-spacing)'
				>
					{data?.map((message) => (
						<Message
							key={message.id}
							align={message.sender_id == user?.id ? 'end' : 'start'}
						>
							<MessageAvatar>
								<Avatar>
									<AvatarImage
										src={message.sender_avatar || undefined}
										alt={message.sender_name}
									/>
									<AvatarFallback>
										{message.sender_name[0].toUpperCase()}
									</AvatarFallback>
								</Avatar>
							</MessageAvatar>
							<MessageContent>
								<Bubble
									variant={message.sender_id == user?.id ? undefined : 'muted'}
								>
									<BubbleContent>{message.content}</BubbleContent>
								</Bubble>
							</MessageContent>
						</Message>
					))}
				</MessageScrollerContent>
			</MessageScrollerViewport>
			<MessageScrollerButton />
		</MessageScroller>
	)
}
