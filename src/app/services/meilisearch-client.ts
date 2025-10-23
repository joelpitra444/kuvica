import { MeiliSearch } from "meilisearch"
import { ProviderInterface } from "../interfaces/ProviderInterface"

const meiliClient = new MeiliSearch({
	host: process.env.NEXT_PUBLIC_MEILISEARCH_HOST || "http://localhost:7700",
	apiKey: process.env.NEXT_PUBLIC_MEILISEARCH_KEY || "minha-chave-secreta",
})

const indexName = "service_providers"

async function createIndexIfNotExists() {
	try {
		const indexes = await meiliClient.getIndexes()
		const exists = indexes.results.some((index) => index.uid === indexName)

		if (!exists) {
			await meiliClient.createIndex(indexName, { primaryKey: "id" })
			console.log("Índice criado com sucesso!")
		} else {
			console.log("Índice já existe.")
		}
	} catch (error) {
		console.error("Erro ao verificar/criar índice:", error)
	}
}

export async function addProvidersToMeili(providersData: ProviderInterface[]) {
	await createIndexIfNotExists()

	const index = meiliClient.index(indexName)

	const formattedProviders = providersData.map((provider) => ({
		id: provider.id,
		fullname: provider.fullname,
		category: provider.occupation,
		occupation: provider.occupation,
		address: provider.address,
		profileImg: provider.profileImg,
		verified: provider.verified,
		rate: provider.rate,
	}))

	await index.addDocuments(formattedProviders)
	console.log("Dados adicionados ao Meilisearch!")
}

export { meiliClient }
