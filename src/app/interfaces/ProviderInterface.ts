import { SkillInterface } from "./SkillInterface"


export interface ProviderInterface {
	id: string
	coverImg: string
	verified: boolean
	gender: string,
	profileImg: string
	fullname: string
	email: string
	phoneNumber: string
	address: string
	biography: string
	category: string
	occupation: string
	rate: number
	skills: SkillInterface[]
}
