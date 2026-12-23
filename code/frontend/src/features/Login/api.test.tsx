import {type ReactNode} from "react";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {afterEach, describe, expect, it} from "vitest";
import {useAuthMeQuery, useLoginMutation} from "@/features/Login/api.ts";
import {renderHook, waitFor} from "@testing-library/react";
import {BASE_URLS, ENDPOINTS} from "@/shared/constants/api.ts";
import nock from "nock";


interface Props {
  children: ReactNode
}

const queryClient = new QueryClient()
const wrapper = ({children}: Props) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
)

const SAMPLE_EMAIL = "someuser@mail.dcu.ie"

const SAMPLE_LOGIN_REQUEST_DATA = {
  email: SAMPLE_EMAIL,
  password: "somepassword",
}

const SAMPLE_LOGIN_RESPONSE = {
  data: {
    id: "1",
    email: SAMPLE_EMAIL,
  },
  resultCode: 0
}

const HEADERS: nock.ReplyHeaders = {
  "Access-Control-Allow-Origin": "http://localhost:3000",
  "Access-Control-Allow-Credentials": "true"
}

const SAMPLE_AUTH_ME_RESPONSE = SAMPLE_LOGIN_RESPONSE
//const INVALID_LOGIN_REQUEST = {email: "", password: ""}

// const INVALID_LOGIN_RESPONSE = {
//   data: {
//     message: "Invalid credentials."
//   },
//   resultCode: 1
//}


nock(BASE_URLS.HTTPS, {conditionally: () => true,})
  .persist()
  .defaultReplyHeaders(HEADERS)
  .post(ENDPOINTS.LOGIN, SAMPLE_LOGIN_REQUEST_DATA)
  .reply(200, SAMPLE_LOGIN_RESPONSE)
  //.post(ENDPOINTS.LOGIN, INVALID_LOGIN_REQUEST)
  //.reply(400, INVALID_LOGIN_RESPONSE)
  .get(ENDPOINTS.ME)
  .reply(200, SAMPLE_AUTH_ME_RESPONSE)

afterEach(() => nock.cleanAll())

describe("useLoginMutation", async () => {
  const {result} = renderHook(() => useLoginMutation(), {wrapper});

  it("Login request loads correct data", async () => {
    result.current.mutate(SAMPLE_LOGIN_REQUEST_DATA)

    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    await waitFor(() => expect(result.current.data).toEqual(SAMPLE_LOGIN_RESPONSE))
  })

  //it("Login request has state isError = true and has data of error", async () => {
  //  result.current.mutate(INVALID_LOGIN_REQUEST)
  //  await waitFor(() => expect(result.current.error).not.toBe(null))
  //  console.log(result.current.error)
    //await waitFor(() => expect(result.current.isSuccess).toBe(false))
    // await waitFor(() => expect(result.current.isError).toEqual(true))
    // console.log(result.current)
    // await waitFor(() => expect(result.current.error.status).toBe(400))
    // await waitFor(() => expect(result.current.error.response.data).toEqual(INVALID_LOGIN_RESPONSE))
  //})
})


describe("useAuthMeQuery", async () => {
  const {result} = renderHook(() => useAuthMeQuery(), {wrapper})

  it("Request is successful and loads correct data", async () => {
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    await waitFor(() => expect(result.current.data).toEqual(SAMPLE_AUTH_ME_RESPONSE))
  })
})

