import { SkillInterface } from "@/app/interfaces/SkillInterface"
import { formatDescription } from "@/app/lib/formatDescription"
import { formatPrice } from "@/app/lib/formatToKz"
import Image from "next/image"
import { Dispatch, SetStateAction } from "react"
import { FaAngleRight, FaAngleLeft } from "react-icons/fa"
import { Autoplay, Navigation } from "swiper/modules"
import { SwiperSlide, Swiper } from "swiper/react"

export function ServicesModal({
	selectedSkill,
	setModalOpen,
}: {
	selectedSkill: SkillInterface
	setModalOpen: Dispatch<SetStateAction<boolean>>
}) {
	return (
		<div className="fixed w-screen h-screen top-0 left-0 flex items-center justify-center bg-black/45 z-50">
			<div className="bg-white w-8/12 flex max-lg:flex-col max-lg:w-full max-lg:h-full max-lg:rounded-none rounded-2xl h-96">
				<div className="w-1/2 h-96 max-lg:w-full max-lg:h-80 relative">
					<div className="swiper-button-next right-0 top-0">
						<FaAngleRight className="text-xl text-white" />
					</div>
					<div className="swiper-button-prev">
						<FaAngleLeft className="text-xl text-white" />
					</div>

					<Swiper
						autoplay={{ delay: 3000, disableOnInteraction: true }}
						navigation={{
							nextEl: ".swiper-button-next",
							prevEl: ".swiper-button-prev",
						}}
						modules={[Autoplay, Navigation]}
						className="w-full h-full"
					>
						{selectedSkill.serviceMedia.map((image, idx) => (
							<SwiperSlide key={idx}>
								<Image
									src={image}
									alt={`Imagem ${idx}`}
									className="w-full h-full object-cover rounded-l-2xl max-lg:rounded-none"
									width={1000}
									height={1000}
								/>
							</SwiperSlide>
						))}
					</Swiper>
				</div>

				<div className="w-1/2 p-8 max-lg:p-6 flex flex-col justify-between h-full max-lg:w-full">
					<div className="flex flex-col gap-2">
						<h2 className="text-3xl font-semibold max-lg:text-xl">{selectedSkill.title}</h2>
						<p>
							<span className="text-xs font-semibold">A partir de</span>{" "}
							{formatPrice(
								selectedSkill.startingPrice.amount,
								selectedSkill.startingPrice.currency
							)}
						</p>
						<p>{formatDescription(selectedSkill.description, 200)}</p>
					</div>

					<div className="flex w-full gap-2">
						<button
							onClick={() => setModalOpen(false)}
							className="primary-btn w-full"
						>
							Contratar
						</button>

						<button
							onClick={() => setModalOpen(false)}
							className="secondary-btn  w-full"
						>
							Fechar
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}
