"use client"

import ProviderCard from "../../(landing)/components/ProviderCard"
import { topProviders } from "@/app/data/topProviders"

export default function ProvidersRanking() {
	return (
		<section className="layout-width py-12 flex flex-col gap-5">
			<div className="w-full">
				<h1 className="text-2xl max-lg:text-lg font-semibold">
					Top Prestadores
				</h1>
				<p className="max-lg:text-sm">
					Confira o nosso Top 10 com os prestadores de serviços mais procurados
					na Kuvica.
				</p>
			</div>

			<ul className="flex flex-col gap-2.5 w-full">
				{topProviders.map((provider, index) => (
					<ProviderCard
						key={provider.id}
						rank={index + 1}
						imgSrc={provider.profileImg}
						fullname={provider.fullname}
						occupation={provider.occupation}
						link={`/providers/profile/${provider.id}`}
						horizontal
					/>
				))}
			</ul>
		</section>
	)
}
