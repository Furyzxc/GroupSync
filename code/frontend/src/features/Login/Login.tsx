import {Field} from "@/components/ui/field.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Spinner} from "@/components/ui/spinner.tsx";
import {type SubmitEventHandler, useState} from "react";
import {useLoginMutation} from "./api.ts";

export const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const login = useLoginMutation()

    const onSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();
        email && password && login.mutate({email, password})
    }

    return <form role={"login-form"} onSubmit={onSubmit} className="max-w-120 m-auto pt-50 grid gap-5 pl-5 pr-5">
        <Field>
            <Label htmlFor="input-field-email">Email</Label>
            <Input
                onChange={(e) => setEmail(e.target.value)}
                id="input-field-email"
                type="email"
                placeholder="Enter your email"
            />
        </Field>
        <Field>
            <Label htmlFor="input-field-password">Password</Label>
            <Input
                onChange={(e) => setPassword(e.target.value)}
                id="input-field-password"
                type="password"
                placeholder="Enter your password"
            />
        </Field>
        {login.isError && <Label aria-invalid>Invalid Credentials.</Label> }
        <Button id={"login-submit"} type="submit" disabled={login.isPending} variant={login.isPending ? "secondary" : undefined}>
            {
                login.isPending
                ? <>
                        Logging in...<Spinner data-icon="inline-start" />
                    </>  : "Login"
            }
        </Button>
    </form>
}
