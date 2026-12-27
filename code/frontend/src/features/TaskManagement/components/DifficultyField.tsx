import { useState } from 'react'
import { Label } from '../../../components/ui/label.tsx'
import { Slider } from '../../../components/ui/slider.tsx'

const difficulties = [
	'Effortless',
	'Very easy',
	'Easy',
	'Moderate',
	'Challenging',
	'Hard',
	'Difficult',
	'Very hard',
	'Extreme',
	'Brutal',
]

export const DifficultyField = () => {
	const [value, setValue] = useState([1])
	const [difficulty, setDifficulty] = useState('Effortless')
	return (
		<div className='grid w-full gap-3'>
			<Label htmlFor='difficulty-slider'>{difficulty}</Label>
			<Slider
				id='difficulty-slider'
				value={value}
				onValueChange={(value) => {
					setValue(value as number[])
					// @ts-ignore
					setDifficulty(difficulties[value[0] - 1])
				}}
				min={1}
				max={10}
				step={1}
			/>
		</div>
	)
}
