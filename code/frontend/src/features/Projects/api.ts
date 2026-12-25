import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import useWebSocketModule from 'react-use-websocket'
import type {
	MessageContentType,
	MessageType,
} from '@/features/GroupChat/api.ts'
import { api } from '@/shared/api/api.ts'
import { QUERY_KEYS } from '@/shared/api/queryKeys.ts'
import { BASE_URLS, ENDPOINTS } from '@/shared/constants/api.ts'

const { default: useWebSocket = useWebSocketModule } =
	useWebSocketModule as unknown as {
		default: typeof useWebSocketModule
	}
export interface ProjectType {
	project_id: string
	project_name: string
	project_photo: string | null // string | null
	has_new_messages: boolean
	last_message: string | null
	last_message_created_at: string | null
}

export const useProjectsQuery = () =>
	useQuery({
		queryFn: async () => {
			const res = await api.get<ProjectType[]>(ENDPOINTS.PROJECTS)
			return res.data
		},
		queryKey: [QUERY_KEYS.PROJECTS],
	})

type MessageContent = string | File

interface SendMessage {
	channel: string
	event: 'project.msg_sent'
	data: {
		type: MessageContentType
		content: MessageContent
	}
}

type EventResponseType = 'project.msg_created'
type DataResponseType = MessageType

interface ResponseType {
	channel: string
	event: EventResponseType
	data: DataResponseType
}

export interface SendArgs {
	content: MessageContent
	type: MessageContentType
	projectId: string
}

export const useProjects = () => {
	const client = useQueryClient()

	const { sendJsonMessage, lastJsonMessage } = useWebSocket<ResponseType>(
		BASE_URLS.WSS
	)

	useEffect(() => {
		console.log(1)
		if (lastJsonMessage && lastJsonMessage.event === 'project.msg_created') {
			console.log(2)
			const [_, id] = lastJsonMessage.channel.split(':')
			client.setQueriesData(
				{
					queryKey: [`PROJECT/${id}/MESSAGES`],
				},
				(oldMessages: MessageType[]) => [...oldMessages, lastJsonMessage.data]
			)
		}
	}, [lastJsonMessage])

	const send = async ({ projectId, ...data }: SendArgs) => {
		sendJsonMessage({
			channel: `project.${projectId}`,
			event: 'project.msg_sent',
			data,
		} as SendMessage)
	}

	return { send }
}
