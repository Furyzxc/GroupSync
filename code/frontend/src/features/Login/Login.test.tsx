import {describe, it, expect} from "vitest"
import {render} from "@testing-library/react";
import {Login} from "@/features/Login/Login.tsx";
import {screen} from "@testing-library/react";
import {userEvent} from "@testing-library/user-event";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import type {ReactNode} from "react";

interface Props {
  children: ReactNode
}

const queryClient = new QueryClient()
const wrapper = ({children}: Props) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
)


describe('Login', async () => {
  render(<Login/>, {
    wrapper
  })
  const emailField: HTMLInputElement = screen.getByPlaceholderText("Enter your email")
  const passwordField: HTMLInputElement = screen.getByPlaceholderText("Enter your password")
  const button: HTMLButtonElement = screen.getByRole("button", { name: "Login"})

  it("Fields are empty in the beginning", () => {
    expect(emailField.value).toEqual("")
    expect(passwordField.value).toEqual("")
  })

  it("Button is enabled in the beginning with text Login", () => {
    expect(button.disabled).toEqual(false)
    expect(button.textContent).toEqual("Login")
  })

  it("Button is disabled after form submission and loading is shown", async () => {
    await userEvent.click(emailField)
    await userEvent.paste("someuser@mail.dcu.ie")
    await userEvent.click(passwordField)
    await userEvent.paste("password123")

    await userEvent.click(button)
    expect(button.disabled).toEqual(true)
    expect(button.textContent).toEqual("Logging in...")

    await userEvent.clear(emailField)
    await userEvent.clear(passwordField)
  })

  it("Button is enabled after trying to send empty email with filled password", async () => {
    await userEvent.click(passwordField)
    await userEvent.paste("password123")

    await userEvent.click(button)
    expect(button.disabled).toEqual(false)

    await userEvent.clear(passwordField)
  })

  it("Button is enabled after trying to send empty password with filled email", async () => {
    await userEvent.click(emailField)
    await userEvent.paste("someuser@mail.dcu.ie")

    await userEvent.click(button)
    expect(button.disabled).toEqual(false)

    await userEvent.clear(emailField)
  })

  it("Button is enabled after trying to submit empty form", async () => {
    await userEvent.click(button)

    expect(button.disabled).toEqual(false)
  })
});
