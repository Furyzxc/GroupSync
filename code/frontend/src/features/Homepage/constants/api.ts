export const SAMPLE_DASHBOARD_RESPONSE = {
	data: {
		projects: [
			{
				id: "somerandomid",
				name: "UI UX Design Group 12",
				description: "GroupSync smart campus coordination & scheduling platform.",
				module_code: "CSC1012",
				has_new_messages: false,
				deadline: "Tue Dec 27 2026 00:22:47 GMT+0100 (Central European Standard Time)",
				progress: 1,
				role: "admin",
				members: [
					{
						id: "u1",
						name: "Ibrahim Khan"
					},
					{
						id: "dljl212313",
						name: "Serhii Ananiev"
					},
					{
						id: "u2",
						name: "Khabib Nurmagomedov"
					}
				]
			},
			{
				id: "4535",
				name: "Software Development",
				role: "member",
				description: "GroupSync smart campus coordination & scheduling platform.",
				module_code: "CSC1042",
				has_new_messages: false,
				deadline: "Tue Dec 30 2026 00:22:47 GMT+0100 (Central European Standard Time)",
				progress: 0.52,
				members: [
					{
						id: "u1",
						name: "Ibrahim Khan"
					},
					{
						id: "dljl212313",
						name: "Serhii Ananiev"
					},
					{
						id: "u2",
						name: "Khabib Nurmagomedov"
					}
				]
			},
			{
				id: "pdk223jdsk",
				name: "Digital Innovation",
				role: "member",
				description: "GroupSync smart campus coordination & scheduling platform.",
				module_code: "CSC1002",
				has_new_messages: false,
				deadline: "Tue Jan 22 2027 00:22:47 GMT+0100 (Central European Standard Time)",
				progress: 0.33,
				members: [
					{
						id: "u1",
						name: "Ibrahim Khan"
					},
					{
						id: "dljl212313",
						name: "Serhii Ananiev"
					},
					{
						id: "u2",
						name: "Khabib Nurmagomedov"
					}
				]
			}
		],
			tasks: [
			{
				id: "sometaskid",
				name: "Design database schema",
				project_name: "Software Development",
				deadline: "Tue Dec 27 2026 00:22:47 GMT+0100 (Central European Standard Time)",
				completed: true
			},
			{
				id: "sometaqskid2",
				name: "Review authentication pull request",
				project_name: "Software Development",
				deadline: "Tue Dec 22 2026 00:22:47 GMT+0100 (Central European Standard Time)",
				completed: false
			},
			{
				id: "sometaskid2",
				name: "Benchmark TCP packet loss",
				project_name: "Networks 2",
				deadline: "Tue Dec 22 2026 00:22:47 GMT+0100 (Central European Standard Time)",
				completed: false
			},
			{
				id: "somekid2",
				name: "Some TCP packet loss",
				project_name: "Networks 2",
				deadline: "Tue Dec 22 2026 00:22:47 GMT+0100 (Central European Standard Time)",
				completed: false
			}
		],
			meetings: [
			{
				id: "somemeeting",
				name: "Sprint 3 architecture review",
				project_name: "Software development",
				location: "McNulty L1.14",
				time: "Tue Dec 26 2026 14:00:00 GMT+0100 (Central European Standard Time)"
			},
			{
				id: "somemeeting2",
				name: "UI critique and Figma handover",
				project_name: "Networks 2",
				location: "McNulty L1.14",
				time: "Tue Dec 28 2026 10:00:00 GMT+0100 (Central European Standard Time)"
			}
		],
			project_deadlines: [
			{
				id: "d1",
				name: "Create interface mockups",
				time: "Tue Dec 28 2026 10:00:00 GMT+0100 (Central European Standard Time)"
			},
			{
				id: "d2",
				name: "UI design project submission",
				time: "Tue Jan 1 2027 10:00:00 GMT+0100 (Central European Standard Time)"
			},
			{
				id: "d3",
				name: "Networks 2 lab report",
				time: "Tue Jan 12 2027 10:00:00 GMT+0100 (Central European Standard Time)"
			}
		]
	},
	resultCode: 0
}
