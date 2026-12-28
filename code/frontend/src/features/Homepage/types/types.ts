export interface TaskType {
	id:string
	name:string
	project_id: string | null
	project_name:string | null
	deadline: string
	completed: true
	description: string
	members: MemberType[] | null
	difficulty: number | null
}

export interface MemberType {
	id: string
	name: string
}

export interface ProjectType {
	id:string
	name:string
	role:string
	description:string
	module_code:string
	has_new_messages:boolean,
	progress: number
	deadline:string
	members: MemberType[]
}

export interface MeetingType {
	id: string
	name:string
	project_name:string
	location:string
	time:string
}

export interface DeadlineType {
	id: string
	name: string
	deadline: string
	project_id: string
	task_difficulty: number
}


export interface DashboardType {
	data: {
		projects: ProjectType[]
		tasks: TaskType[]
		meetings: MeetingType[]
		project_deadlines: DeadlineType[]
	}
	resultCode: number
}
