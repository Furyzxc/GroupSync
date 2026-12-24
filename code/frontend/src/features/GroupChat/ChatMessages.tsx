import { Navigate, useParams } from '@tanstack/react-router';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar.tsx';
import { Bubble, BubbleContent } from '@/components/ui/bubble.tsx';
import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerViewport } from '@/components/ui/message-scroller.tsx';
import { Message, MessageAvatar, MessageContent } from '@/components/ui/message.tsx';
import { useMessagesQuery } from '@/features/GroupChat/api.ts'
import { useAuth } from '@/app/auth.tsx'

export const ChatMessages = () => {
	const { id } = useParams({ from: '/_authenticated/project/$id'})
	if (!id) return <Navigate to={'/projects'} />
	const { data, isLoading } = useMessagesQuery(id)
	const { user } = useAuth()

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
