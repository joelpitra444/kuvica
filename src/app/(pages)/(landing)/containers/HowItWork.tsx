import Image from "next/image"
import { GrStatusGood } from "react-icons/gr"
import { ReactNode } from "react"
import { RefInterface } from "@/app/interfaces/RefInterface"

interface ListItemProps {
	children: ReactNode
}

function ListItem({ children }: ListItemProps) {
	return (
		<li className="flex gap-2 items-center max-lg:text-sm max-lg:text-start">
			<GrStatusGood className="text-primary max-lg:hidden" />
			{children}
		</li>
	)
}
interface SectionProps {
	title: string
	items: string[]
}

function Section({ title, items }: SectionProps) {
	return (
		<ul className="flex flex-col gap-2">
			<p className="text-lg max-lg:text-base font-medium">{title}</p>
			{items.map((item, index) => (
				<ListItem key={index}>
					<span className="lg:hidden">-</span> {item}
				</ListItem>
			))}
		</ul>
	)
}

export default function HowItWork({ externalRef }: RefInterface) {
	const contratantesItems: string[] = [
		"Publique seu pedido e descreva o que precisa.",
		"Receba propostas de profissionais qualificados ou envie solicitações.",
		"Contrate com segurança e praticidade!",
	]

	const prestadoresItems: string[] = [
		"Divulgue seus serviços para quem precisa.",
		"Receba diversos pedidos ou envie propostas diretamente.",
		"Seja contratado com segurança e aumente sua renda!",
	]

	return (
		<div
			className="content gap-20 max-lg:gap-5 max-lg:flex-col-reverse"
			ref={externalRef}
			id="how-it-work"
		>
			<div className="lg:w-1/2 flex flex-col gap-4 max-lg:gap-2 max-lg:text-center">
				<h2 className="text-2xl max-lg:text-lg font-semibold">
					Como funciona?
				</h2>

				<Section title="Contratantes:" items={contratantesItems} />
				<Section title="Prestadores de Serviço:" items={prestadoresItems} />
			</div>

			<Image
				className="lg:w-1/2 object-cover w-full max-lg:max-w-md"
				src={"/images/landing/how-it-work.png"}
				alt={""}
				width={1000}
				height={1000}
			/>
		</div>
	)
}
