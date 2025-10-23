import { providersData } from "./providersData";

export const topProviders = [...providersData]
	.sort((a, b) => b.rate - a.rate)
	.slice(0, 10)
