import {Field} from "@/components/ui/field.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Button} from "@/components/ui/button.tsx";

export const Login = () => {
    return <form className="max-w-120 m-auto pt-50 grid gap-5">
        <Field>
            <Label htmlFor="input-field-username">Username</Label>
            <Input
                id="input-field-username"
                type="email"
                placeholder="Enter your email"
            />
        </Field>
        <Field>
            <Label htmlFor="input-field-password">Password</Label>
            <Input
                id="input-field-password"
                type="password"
                placeholder="Enter your password"
            />
        </Field>
        <Button>Submit</Button>
    </form>
}