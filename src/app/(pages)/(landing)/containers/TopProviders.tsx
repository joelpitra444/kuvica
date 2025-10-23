"use client"

import Link from "next/link"
import { PiRanking } from "react-icons/pi"
import ProviderCard from "../components/ProviderCard"
import { providersData } from "@/app/data/providersData"
import { RefInterface } from "@/app/interfaces/RefInterface"

export default function TopProviders({ externalRef }: RefInterface) {
	return (
		<div className="content flex-col gap-10" ref={externalRef} id="top-providers">
			<nav className="w-full flex justify-between items-center max-lg:flex-col gap-5">
				<div className="max-lg:text-center">
					<h1 className="text-2xl max-lg:text-lg font-semibold">Top Prestadores</h1>
					<p className="max-lg:text-sm">Veja a lista prestadores de serviços mais procurados da Kuvica.</p>
				</div>

				<Link
					href={"/providers/ranking"}
					className="flex items-center gap-2 px-4 py-2 rounded-xl border border-black hover:border-white hover:bg-white/80 transition-colors duration-300 max-lg:text-sm"
				>
					<PiRanking />
					Ver classificação
				</Link>
			</nav>

			<ul className="flex flex-wrap max-lg:justify-center justify-between items-center gap-5 w-full">
				{providersData.slice(0, 8).map((provider, index) => (
					<ProviderCard
						key={index}
						rank={index + 1}
						imgSrc={provider.profileImg}
						fullname={provider.fullname}
						occupation={provider.occupation}
						link={`/providers/profile/${provider.id}`}
					/>
				))}
			</ul>
		</div>
	)
}
