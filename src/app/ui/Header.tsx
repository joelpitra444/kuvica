"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { MdKeyboardArrowRight } from "react-icons/md"
import { handleScrollToSection } from "../lib/handleScrollTo"
import { useState } from "react"
import { TfiMenu } from "react-icons/tfi"
import { IoMdClose } from "react-icons/io"

export default function Header() {
	const [isMenuOpen, setMenuOpen] = useState(false)
	const pathname = usePathname()
	const router = useRouter()

	const navLinks = [
		{
			onClick: () =>
				handleScrollToSection("about-us", pathname, router, setMenuOpen),
			title: "Sobre nós",
		},
		{
			onClick: () =>
				handleScrollToSection("how-it-work", pathname, router, setMenuOpen),
			title: "Como funciona",
		},
		{
			onClick: () => {
				router.push("/providers/search")
				setMenuOpen(false)
			},
			title: "Prestadores",
		},
		{
			onClick: () =>
				handleScrollToSection("contact-us", pathname, router, setMenuOpen),
			title: "Contacte-nos",
		},
	]

	return (
		<header className="bg-white/90 sticky top-0 left-0 z-50">
			<div className="layout-width py-5  flex items-center justify-between text-sm">
				<div className="max-lg:flex gap-2">
					<Link href={"/"}>
						<Image
							src={"/logo/main.png"}
							alt={"Kuvica"}
							width={80}
							height={34}
							className="max-lg:hidden"
						/>
						<Image
							src={"/logo/imagotipo.png"}
							alt={"Kuvica"}
							width={30}
							height={30}
							className="lg:hidden"
						/>
					</Link>

					<button
						onClick={() => setMenuOpen(true)}
						className={`lg:hidden text-2xl text-primary ${
							isMenuOpen && "hidden"
						}`}
					>
						<TfiMenu />
					</button>

					<button
						onClick={() => setMenuOpen(false)}
						className={`lg:hidden text-3xl text-primary ${
							!isMenuOpen && "hidden"
						}`}
					>
						<IoMdClose />
					</button>
				</div>

				<nav
					className={`flex items-center  lg:max-w-lg w-full  max-lg:absolute max-lg:flex-col max-lg:rounded-b-lg left-0 max-lg:-bottom-[195px] max-lg:pb-5 max-lg:bg-white/90 transition-all duration-500 ease-in-out transform ${
						isMenuOpen
							? "max-lg:translate-y-0 max-lg:opacity-100 max-lg:visible"
							: "max-lg:-translate-y-5 max-lg:opacity-0 max-lg:invisible"
					}`}
				>
					<ul className="flex items-center w-full max-lg:flex-col justify-between font-medium">
						{navLinks.map((item, index) => (
							<li key={index} className="nav-link max-lg:py-3 max-lg:w-full">
								<button onClick={item.onClick}>{item.title}</button>
							</li>
						))}
					</ul>
				</nav>

				<div className="flex items-center gap-2">
					<Link href={"https://kuvica-webapp.vercel.app"} className="primary-btn max-lg:text-xs">
						Começar <MdKeyboardArrowRight />
					</Link>
				</div>
			</div>
		</header>
	)
}
