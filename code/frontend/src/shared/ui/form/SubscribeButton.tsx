import { useFormContext } from '../../hooks/useFieldContext.ts'
import { Button } from '../../../components/ui/button.tsx'

interface Props {
  label: string
  isLoading: boolean
  form: string
}

export function SubscribeButton({ label, isLoading, form }: Props) {
	const appForm = useFormContext()
	return (
		<appForm.Subscribe>
				<Button className={"w-full"} form={form} type="submit" disabled={isLoading}>
					{label}
				</Button>
		</appForm.Subscribe>
	)
}
