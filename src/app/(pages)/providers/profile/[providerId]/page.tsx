"use client"

import { providersData } from "@/app/data/providersData"
import Image from "next/image"
import { use, useState } from "react"
import { RiVerifiedBadgeFill } from "react-icons/ri"
import { TbContract } from "react-icons/tb"
import ServicesCard from "./components/ServicesCard"
import { SkillInterface } from "@/app/interfaces/SkillInterface"
import { ServicesModal } from "./components/ServicesModal"
import { FaStarHalfAlt } from "react-icons/fa"

export default function ProviderProfile({
	params,
}: {
	params: Promise<{
		providerId: string
	}>
}) {
	const { providerId } = use(params)

	const [activeTab, setActiveTab] = useState("services")
	const [isModalOpen, setModalOpen] = useState(false)
	const [selectedSkill, setSelectedSkill] = useState<SkillInterface | null>(
		null
	)

	const provider = providersData.find((provider) => provider.id === providerId)

	if (!provider) {
		return <p>Provider não encontrado!</p>
	}

	const openModal = (skill: SkillInterface) => {
		setSelectedSkill(skill)
		setModalOpen(true)
	}

	return (
		<section>
			<div className="relative h-96 max-lg:h-72">
				<Image
					className="w-full h-80 max-lg:h-60 object-cover object-center bg-black/75"
					src={provider.coverImg}
					alt={provider.fullname}
					width={1000}
					height={1000}
				/>

				<div className="layout-width mx-auto absolute inset-x-0 bottom-0">
					<Image
						className="w-48 h-48 max-lg:w-32 max-lg:h-32 object-cover object-top rounded-2xl"
						src={provider.profileImg}
						alt={provider.fullname}
						width={1000}
						height={1000}
					/>
				</div>
			</div>
			<div className="flex flex-col gap-24 max-lg:gap-12 py-12 max-lg:py-5">
				<div className="layout-width flex justify-between gap-20 max-lg:gap-8 max-lg:flex-col">
					<div className="w-full flex flex-col gap-6 max-lg:gap-3">
						<div className="flex flex-col gap-2.5 max-lg:gap-1 max-lg:w-full">
							<h1 className="text-3xl max-lg:text-xl font-semibold flex gap-2 items-center">
								{provider.fullname}{" "}
								{provider.verified && (
									<RiVerifiedBadgeFill className="text-cyan-500" />
								)}
							</h1>
							<h2 className="text-2xl max-lg:text-lg font-semibold">
								{provider.occupation}
							</h2>
							<p className="flex gap-2 items-center font-medium">
								{provider.rate} <FaStarHalfAlt className="text-cyan-500" />{" "}
								Avaliações
							</p>
						</div>

						<div className="flex flex-col gap-2.5 max-lg:gap-1 max-lg:w-full">
							<h3 className="text-lg max-lg:text-base font-semibold">Bio</h3>
							<p className="font-medium max-lg:text-sm">{provider.biography}</p>
						</div>
					</div>

					<button className="primary-btn h-12 w-2/3 max-lg:w-full max-lg:text-sm">
						<TbContract className=" font-semibold flex gap-2 items-center" />{" "}
						Enviar proposta
					</button>
				</div>
				<div className="w-full border-t border-primary">
					<div className="flex w-full layout-width max-lg:px-0 h-16 font-semibold text-primary max-lg:text-sm">
						<button
							className={`${
								activeTab === "services" ? "active border-b border-primary" : ""
							} w-1/2 h-full`}
							onClick={() => setActiveTab("services")}
						>
							Serviços
						</button>
						<button
							className={`${
								activeTab === "portfolio"
									? "active border-b border-primary"
									: ""
							} w-1/2 h-full`}
							onClick={() => setActiveTab("portfolio")}
						>
							Portfólio
						</button>
					</div>

					<div className="min-h-[50vh] layout-width py-12 max-lg:pb-12 max-lg:pt-6">
						{activeTab === "services" && (
							<ul className="w-full flex flex-wrap gap-2.5 max-lg:gap-1 max-lg:justify-center justify-start">
								{provider.skills.map((skill, index) => (
									<ServicesCard
										key={index}
										coverImg={skill.image}
										title={skill.title}
										description={skill.description}
										startFromPrice={skill.startingPrice.amount}
										handleClickSeeMore={() => openModal(skill)}
									/>
								))}
							</ul>
						)}

						{activeTab === "portfolio" && (
							<div className=" flex flex-col justify-center items-center text-center">
								<p className="font-medium text-gray-500">
									Disponível brevemente.
								</p>
							</div>
						)}
					</div>
				</div>
			</div>

			{isModalOpen && selectedSkill && (
				<ServicesModal
					selectedSkill={selectedSkill}
					setModalOpen={setModalOpen}
				/>
			)}
		</section>
	)
}
