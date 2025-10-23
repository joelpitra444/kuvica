import { formatDescription } from "@/app/lib/formatDescription"
import { formatPrice } from "@/app/lib/formatToKz"
import Image from "next/image"

export default function ServicesCard({
	coverImg,
	title,
	description,
	startFromPrice,
	handleClickSeeMore,
}: {
	coverImg: string
	title: string
	description: string
	startFromPrice: number
	handleClickSeeMore: () => void
}) {
	return (
		<li className="flex flex-col w-1/3 max-lg:w-full max-w-80">
			<Image
				src={coverImg}
				alt={title}
				width={500}
				height={500}
				className="w-full max-h-60 h-full rounded-t-2xl object-cover"
			/>

			<div className="flex flex-col gap-3 p-6 h-64 justify-between rounded-b-2xl bg-white/80">
				<div>
					<h1 className="font-semibold text-xl max-lg:text-base">{title}</h1>
					<p className="text-sm max-lg:text-xs font-medium">
						{formatDescription(description, 50)}
					</p>
				</div>

				<div className="w-full flex flex-col gap-2">
					<div className="flex justify-between items-center gap-2 text-xs font-semibold">
						A partir de{" "}
						<span className="text-base font-medium">
							{formatPrice(startFromPrice)}
						</span>
					</div>

					<button className="primary-btn w-full" onClick={handleClickSeeMore}>
						Ver mais
					</button>
				</div>
			</div>
		</li>
	)
}
