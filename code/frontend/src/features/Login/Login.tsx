import {Field, FieldLabel} from "@/components/ui/field.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Spinner} from "@/components/ui/spinner.tsx";
import {type SubmitEventHandler, useState} from "react";
import {useLoginMutation} from "./api.ts";
import {InputGroup, InputGroupAddon, InputGroupInput} from "@/components/ui/input-group.tsx";
import {EyeIcon, EyeOffIcon} from "lucide-react";

export const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const { mutate, isError, error, isPending } = useLoginMutation()

    const onSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();
        email && password && mutate({email, password})
    }

    return <form role={"login-form"} onSubmit={onSubmit} className="max-w-120 m-auto pt-50 grid gap-5 pl-5 pr-5">
        <Field className="max-w-sm">
            <Label htmlFor="input-field-email">Email</Label>
            <Input
                onChange={(e) => setEmail(e.target.value)}
                id="input-field-email"
                type="email"
                placeholder="Enter email"
            />
        </Field>
      <Field className="max-w-sm">
        <FieldLabel htmlFor="input-field-password">Password</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="input-field-password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <InputGroupAddon align="inline-end" onClick={() => setShowPassword(prev => !prev)}>
            {showPassword ? <EyeIcon /> : <EyeOffIcon /> }
          </InputGroupAddon>
        </InputGroup>
      </Field>
        {isError && error && <Label aria-invalid>Invalid Credentials.</Label> }
        <Button className="max-w-sm" id={"login-submit"} type="submit" disabled={isPending} variant={isPending ? "secondary" : undefined}>
            {
                isPending
                ? <>
                        Logging in...<Spinner data-icon="inline-start" />
                    </>  : "Login"
            }
        </Button>
    </form>
}
