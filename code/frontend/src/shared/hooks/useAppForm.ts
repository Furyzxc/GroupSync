import { createFormHook } from '@tanstack/react-form'
import { TextField } from '../ui/form/TextField.tsx'
import { fieldContext, formContext } from './useFieldContext.ts'
import { SubscribeButton } from '../ui/form/SubscribeButton.tsx'
import { CheckboxField } from '../ui/form/CheckboxField.tsx'
import { DateField } from "../ui/form/DateField.tsx";
import { TimeField } from "../ui/form/TimeField.tsx";
import { NumberField } from "../ui/form/NumberField.tsx";
import { TextareaField } from '../ui/form/TextareaField.tsx'
import { RadioGroupField } from '../ui/form/RadioGroupField.tsx'
import { DatetimeField } from '@/components/ui/shuip/tanstack-form/datetime-field';

export const { useAppForm, withForm } = createFormHook({
	fieldContext,
	formContext,
	fieldComponents: {
		TextField,
		TextareaField,
		CheckboxField,
		DateField,
		TimeField,
		NumberField,
		RadioGroupField,
    DatetimeField
	},
	formComponents: { SubscribeButton },
})
