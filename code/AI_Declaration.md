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

* **Response received:**

Your test has a logical conflict: mocking isPending: true from the start disables the button immediately upon render, preventing user.click(button) from firing mutate.
  To test both the submission and the loading state properly, you should simulate the state transition or test the states separately.

Approach 1: Simulate the state transition (Recommended)

Start with isPending: false so the user can actually click the button, then trigger a re-render with isPending: true to verify the disabled/loading UI.
javascript
it("disables button and shows loading state after form submission", async () => {
// 1. Start in the idle state so the button is clickable
useMutation.mockReturnValue({ mutate, isError: false, isPending: false });
const { emailField, passwordField, button, user, rerender } = setup();

await user.type(emailField, "someuser@mail.dcu.ie");
await user.type(passwordField, "password123");
await user.click(button);

// 2. Verify submission happened
expect(mutate).toHaveBeenCalledTimes(1);

// 3. Simulate TanStack Query entering the pending state
useMutation.mockReturnValue({ mutate, isError: false, isPending: true });
rerender(<YourLoginComponent />); // Pass your component here

expect(button).toBeDisabled();
expect(button).toHaveTextContent("Logging in...");
});
Use code with caution.

Approach 2: Mock mutate to trigger a state change

If you don't want to manually call rerender (or if your setup() helper doesn't expose it), you can make the mock mutate implementation update the hook's return value, though you will still need a way to trigger a React re-render—which is usually easiest by splitting this into two focused unit tests:
javascript
it("calls mutate with form data on submit", async () => {
useMutation.mockReturnValue({ mutate, isError: false, isPending: false });
const { emailField, passwordField, button, user } = setup();

await user.type(emailField, "someuser@mail.dcu.ie");
await user.type(passwordField, "password123");
await user.click(button);

expect(mutate).toHaveBeenCalledWith({
email: "someuser@mail.dcu.ie",
password: "password123",
});
});

it("disables button and shows loading text when mutation is pending", () => {
useMutation.mockReturnValue({ mutate, isError: false, isPending: true });
const { button } = setup();

expect(button).toBeDisabled();
expect(button).toHaveTextContent("Logging in...");
});
Use code with caution.

Key Takeaways

• user.click() respects disabled: Unlike fireEvent.click(), @testing-library/user-event simulates real browser behaviour and will not trigger onSubmit or onClick handlers on a disabled button.
• waitFor isn't needed for synchronous mocks: Because mutate is a synchronous Jest/Vitest mock function, expect(mutate).toHaveBeenCalled() can be asserted directly after await user.click(button).
If you share your setup() helper or component code, I can tailor the rerender call or check if your form validation needs specific assertions.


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

* **Response received:**

Calling useMutation.mockReturnValue(...) mid-test does not trigger a React re-render. Your component only reads the return value of useMutation when it renders, so button stays in its initial (isPending: false) state.
You have two clean ways to fix this:

Option 1: Trigger a re-render with rerender (Keep one test)

Expose rerender from your setup() helper and call it after updating the mock return value so React reads the new isPending: true state.
javascript
it("Button is disabled after form submission and loading is shown", async () => {
useMutation.mockReturnValue({ mutate, isError: false, isPending: false });
const { emailField, passwordField, button, user, rerender } = setup();

await user.type(emailField, "someuser@mail.dcu.ie");
await user.type(passwordField, "password123");
await user.click(button);

expect(mutate).toHaveBeenCalledTimes(1);

// Update the mock AND force React to re-render the component
useMutation.mockReturnValue({ mutate, isError: false, isPending: true });
rerender(<LoginForm />); // Replace with your actual component JSX

expect(button).toBeDisabled();
expect(button).toHaveTextContent("Logging in...");
});
Use code with caution.

Option 2: Test the real useMutation hook with a never-resolving promise (Recommended)

Instead of mocking useMutation at all, wrap your test in a QueryClientProvider and mock your API call to return a pending promise. This tests the real TanStack Query state transition automatically without needing rerender.
javascript
it("Button is disabled after form submission and loading is shown", async () => {
// Mock your login API function to stay pending indefinitely
loginApi.mockImplementation(() => new Promise(() => {}));

const { emailField, passwordField, button, user } = setup();

await user.type(emailField, "someuser@mail.dcu.ie");
await user.type(passwordField, "password123");
await user.click(button);

expect(button).toBeDisabled();
expect(button).toHaveTextContent("Logging in...");
});
Use code with caution.
If you share your setup() function, I can show you the exact edit needed to expose rerender or wrap it in a QueryClientProvider.

