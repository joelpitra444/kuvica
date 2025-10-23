"use client"
import { formatName } from "@/app/lib/formatName"
import Image from "next/image"
import Link from "next/link"

export default function ProviderCard({
	rank,
	imgSrc,
	fullname,
	occupation,
	link,
	horizontal,
}: {
	rank: number
	imgSrc: string
	fullname: string
	occupation: string
	link: string
	horizontal?: boolean
}) {
	return (
		<li
			className={`rounded-3xl relative text-white items-center flex ${
				horizontal
					? "flex-row lg:px-12 max-lg:px-4 py-8  justify-between"
					: "flex-col p-2.5 w-60 max-lg:w-40 h-72 max-lg:h-56 justify-center"
			} gap-2.5 bg-gradient-to-b from-[#48C6EF] to-primary`}
		>
			<div
				className={`flex items-center   ${
					horizontal ? "gap-6 max-lg:gap-2" : "flex-col gap-2.5"
				}`}
			>
				<span
					className={`${
						horizontal ? "" : "absolute left-4 top-4"
					} bg-white flex items-center justify-center text-sm font-semibold w-8 h-8 max-lg:w-5 max-lg:h-5 max-lg:text-xs text-black rounded-full`}
				>
					{rank}
				</span>

				<Image
					src={imgSrc}
					alt={"Profile Picture"}
					width={500}
					height={500}
					className={`object-cover object-top rounded-full ${
						horizontal
							? "h-20 w-20 max-lg:h-10 max-lg:w-10"
							: "h-24 w-24 max-lg:w-16 max-lg:h-16"
					} `}
				/>

				<div
					className={`flex flex-col ${
						horizontal ? "text-left" : "items-center"
					}`}
				>
					<p className="text-lg max-lg:text-sm font-semibold">
						{formatName(fullname)}
					</p>

					<p className="max-lg:text-xs">{occupation}</p>
				</div>
			</div>

			<Link
				href={link}
				className="text-xs text-primary px-4 max-lg:px-2 py-2 text-center font-semibold third-btn"
			>
				Ver perfil
			</Link>
		</li>
	)
}
