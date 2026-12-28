import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react'
import nock from 'nock';
import { type ReactNode } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { BASE_URLS, ENDPOINTS } from '@/shared/constants/api.ts';
import { SAMPLE_DASHBOARD_RESPONSE } from '../constants/api.ts';
import { useDashboardQuery } from './api.ts';


interface Props {
	children: ReactNode
}

const queryClient = new QueryClient()
const wrapper = ({ children }: Props) => (
	<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
)

const HEADERS: nock.ReplyHeaders = {
	'Access-Control-Allow-Origin': 'http://localhost:3000',
	'Access-Control-Allow-Credentials': 'true',
}

nock(BASE_URLS.HTTPS)
	.persist()
	.defaultReplyHeaders(HEADERS)
	.get(ENDPOINTS.DASHBOARD)
	.reply(200, SAMPLE_DASHBOARD_RESPONSE)

afterEach(() => nock.cleanAll())

describe('useDashboardQuery', async () => {
	const { result } = await act(() => renderHook(() => useDashboardQuery(), { wrapper }))

	it('Request is successful and loads correct data', async () => {
		await waitFor(() => expect(result.current.isSuccess).toBe(true))
		await waitFor(() =>
			expect(result.current.data).toEqual(SAMPLE_DASHBOARD_RESPONSE)
		)
	})
})
