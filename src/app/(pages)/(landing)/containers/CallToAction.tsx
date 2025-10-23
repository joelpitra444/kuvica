import { RefInterface } from "@/app/interfaces/RefInterface"
import Link from "next/link"

export default function CallToAction({ externalRef }: RefInterface) {
	return (
		<div className="content" ref={externalRef}>
			<div className="w-full h-96 max-lg:h-fit mb-10 bg-greet bg-cover bg-center bg-no-repeat rounded-3xl">
				<div className="flex h-full flex-col gap-4 bg-black/25 justify-end max-lg:justify-center max-lg:items-center max-lg:text-center rounded-3xl p-14 text-white">
					<div className="flex flex-col max-w-2xl ">
						<h1 className="text-2xl max-lg:text-lg font-bold">
							Encontre os melhores prestadores de serviços!
						</h1>

						<p className="max-lg:text-sm">
							Descubra profissionais qualificados para atender às suas
							necessidades, com a garantia de qualidade, eficiência e confiança.
						</p>
					</div>

					<Link
						href={"#"}
						className="text-black px-6 py-2 w-fit font-semibold third-btn max-lg:text-sm"
					>
						Começar agora
					</Link>
				</div>
			</div>
		</div>
	)
}
