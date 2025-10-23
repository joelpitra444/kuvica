"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { TbFlag } from "react-icons/tb"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectFade } from "swiper/modules"

import { RefInterface } from "@/app/interfaces/RefInterface"
import Link from "next/link"

const stats = [
	{ label: "Profissões", target: 100 },
	{ label: "Contratantes", target: 500 },
	{ label: "Prestadores", target: 1500 },
]

export default function Banner({ externalRef }: RefInterface) {
	const [counts, setCounts] = useState(stats.map(() => 0))

	useEffect(() => {
		const intervals = stats.map((stat, index) => {
			return setInterval(() => {
				setCounts((prev) => {
					const newCounts = [...prev]
					if (newCounts[index] < stat.target) {
						newCounts[index] += Math.ceil(stat.target / 50)
					}
					return newCounts
				})
			}, 30)
		})

		return () => intervals.forEach(clearInterval)
	}, [])

	return (
		<div
			className="content gap-20 max-lg:gap-5 max-lg:flex-col-reverse"
			ref={externalRef}
		>
			<div className="flex flex-col gap-5 lg:w-1/2 w-full">
				<div className="flex flex-col gap-2 max-lg:text-center">
					<h1 className="text-2xl max-lg:text-lg font-semibold">
						Contrate com Facilidade ou Ganhe Dinheiro Com Seu Talento
					</h1>

					<p className="text-sm">
						Publique seus serviços, receba pedidos e comece a ganhar dinheiro
						hoje mesmo!
					</p>
				</div>

				<Link href={"https://kuvica-webapp.vercel.app"} className="primary-btn">
					<TbFlag /> Quero começar agora
				</Link>

				<ul className="flex max-lg:flex-wrap max-lg:gap-4 max-lg:justify-center justify-between font-medium">
					{stats.map((stat, index) => (
						<li key={stat.label}>
							<p className="text-center text-lg max-lg:text-base">
								+{counts[index]}
							</p>
							<p className="text-center max-lg:text-sm">{stat.label}</p>
						</li>
					))}
				</ul>
			</div>

			<div className="lg:w-1/2 w-full max-lg:max-w-md">
				<Swiper
					className="w-full"
					slidesPerView={1}
					loop
					speed={2000}
					autoplay={{
						delay: 3000,
						disableOnInteraction: false,
					}}
					effect="fade"
					modules={[Autoplay, EffectFade]}
				>
					<SwiperSlide>
						<Image
							src="/images/landing/canalizador.jpg"
							alt=""
							width={1000}
							height={1000}
							className="w-full h-full rounded-3xl object-cover"
						/>
					</SwiperSlide>

					<SwiperSlide>
						<Image
							src="/images/landing/electricista.jpg"
							alt=""
							width={1000}
							height={1000}
							className="w-full h-full rounded-3xl object-cover"
						/>
					</SwiperSlide>

					<SwiperSlide>
						<Image
							src="/images/landing/pedreiro.jpg"
							alt=""
							width={1000}
							height={1000}
							className="w-full h-full rounded-3xl object-cover"
						/>
					</SwiperSlide>

					<SwiperSlide>
						<Image
							src="/images/landing/pintor.jpg"
							alt=""
							width={1000}
							height={1000}
							className="w-full h-full rounded-3xl object-cover"
						/>
					</SwiperSlide>
				</Swiper>
			</div>
		</div>
	)
}
