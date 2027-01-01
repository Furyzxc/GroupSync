// export useFieldContext for use in your custom components
import { createFormHookContexts } from '@tanstack/react-form'

export const { fieldContext, formContext, useFieldContext, useFormContext } =
	createFormHookContexts()
