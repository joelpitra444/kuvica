import { RefInterface } from "@/app/interfaces/RefInterface"
import Image from "next/image"

export default function AboutUs({ externalRef }: RefInterface) {
	return (
		<div className="content gap-20 max-lg:gap-5 max-lg:flex-col" ref={externalRef} id="about-us">
			<Image
				className="lg:w-1/2 object-cover w-full max-lg:max-w-md"
				src={"/images/landing/about-us.png"}
				alt={""}
				width={1000}
				height={1000}
			/>
			<div className="lg:w-1/2 flex flex-col gap-4 max-lg:text-center">
				<h2 className="text-2xl max-lg:text-lg font-semibold">Sobre nós</h2>

				<p className="text-sm">
					Na Kuvica conectamos você aos melhores profissionais para atender às
					suas necessidades com qualidade e confiança.{" "}
				</p>

				<p className="text-sm">
					Oferecemos uma rede de prestadores de serviços qualificados em
					diversas áreas, garantindo soluções eficazes para projetos de todos os
					tipos
				</p>
				<p className="text-sm">
					Nossa missão é tornar sua busca mais simples e segura, sempre com foco
					em excelência e transparência. <br /> Conte conosco para encontrar o
					profissional ideal para o seu próximo desafio!
				</p>
			</div>
		</div>
	)
}
