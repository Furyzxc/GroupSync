## Team Member 1: Serhii Ananiev

**Tool Used:** Google Gemini

### Summary
Google Gemini was used to get advice on choosing modern, appropriate tools for development, and to help identify bugs in unit test cases. No AI-generated code was copied or used in the project; all fixes were written independently after identifying the root causes.

Note: Google Gemini was also used to help structure and format this Markdown declaration file.

---

### 1. Wrong initial data in `mockReturnValue`
* **Test Case:** `Login.test.jsx` (`"Button is disabled after form submission and loading is shown"`)
* **Resolution:** Identified that passing `isPending: true` initially disabled the button before submission. Fixed independently by creating 2 separate mocks.
* **Prompt Used:**

```javascript
it("Button is disabled after form submission and loading is shown", async () => { useMutation.mockReturnValue({
mutate, isError: false, isPending: true }) const {emailField, passwordField, button, user} = setup() await
user.type(emailField, "someuser@mail.dcu.ie") await user.type(passwordField, "password123") await user.click(button)
expect(button).toBeDisabled() expect(button).toHaveTextContent("Logging in...") await waitFor(() =>
expect(mutate).toHaveBeenCalled()) })
```

---

### 2. Component did not re-render after mock update
* **Test Case:** `Login.test.jsx` (`"Button is disabled after form submission and loading is shown"`)
* **Resolution:** Identified that updating `mockReturnValue` mid-test does not trigger a React re-render. Fixed independently by splitting the test case into 2 separate tests.
* **Prompt Used:**

```javascript
it("Button is disabled after form submission and loading is shown", async () => {
    useMutation.mockReturnValue({ mutate, isError: false, isPending: false })
    const {emailField, passwordField, button, user} = setup()

    await user.type(emailField, "someuser@mail.dcu.ie")
    await user.type(passwordField, "password123")

    await user.click(button)

    expect(mutate).toHaveBeenCalledTimes(1)

    useMutation.mockReturnValue({ mutate, isError: false, isPending: true })

    expect(button).toBeDisabled()
    expect(button).toHaveTextContent("Logging in...")
  })
```
