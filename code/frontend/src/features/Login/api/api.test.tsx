import { QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react'
import nock from 'nock';
import { type ReactNode } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { useAuthMeQuery, useLoginMutation } from '@/features/Login/api/api.ts';
import { BASE_URLS, ENDPOINTS } from '@/shared/constants/api.ts';
import { queryClient } from '../../../shared/api/api.ts';


interface Props {
	children: ReactNode
}

const wrapper = await act(() => ({ children }: Props) => (
	<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
))

const SAMPLE_EMAIL = 'someuser@mail.dcu.ie'

const SAMPLE_LOGIN_REQUEST_DATA = {
	email: SAMPLE_EMAIL,
	password: 'somepassword',
}

const SAMPLE_LOGIN_RESPONSE = {
	data: {
		id: '1',
		email: SAMPLE_EMAIL,
	},
	resultCode: 0,
}

const HEADERS: nock.ReplyHeaders = {
	'Access-Control-Allow-Origin': 'http://localhost:3000',
	'Access-Control-Allow-Credentials': 'true',
}

const SAMPLE_AUTH_ME_RESPONSE = SAMPLE_LOGIN_RESPONSE

nock(BASE_URLS.HTTPS)
	.persist()
	.defaultReplyHeaders(HEADERS)
	.post(ENDPOINTS.AUTH.LOGIN, SAMPLE_LOGIN_REQUEST_DATA)
	.reply(200, SAMPLE_LOGIN_RESPONSE)
	.get(ENDPOINTS.AUTH.ME)
	.reply(200, SAMPLE_AUTH_ME_RESPONSE)

afterEach(() => nock.cleanAll())

describe('useLoginMutation', async () => {
	const { result } = await act(() =>renderHook(() => useLoginMutation(), { wrapper }))

	it('Login request loads correct data', async () => {
		act(() => result.current.mutate(SAMPLE_LOGIN_REQUEST_DATA))

		await waitFor(() => act(() => expect(result.current.isSuccess).toBe(true)))
		await waitFor(() =>
			act(() => expect(result.current.data).toEqual(SAMPLE_LOGIN_RESPONSE))
		)
	})
})

describe('useAuthMeQuery', async () => {
	const { result } = await act(() => renderHook(() => useAuthMeQuery(), { wrapper }))

	it('Request is successful and loads correct data', async () => {
		await waitFor(() => act(() => expect(result.current.isSuccess).toBe(true)))
		await waitFor(() =>
			act(() => expect(result.current.data).toEqual(SAMPLE_AUTH_ME_RESPONSE))
		)
	})
})
