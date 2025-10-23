"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Image from "next/image"
import { ProviderInterface } from "@/app/interfaces/ProviderInterface"
import { IoIosSearch } from "react-icons/io"
import { useRouter } from "next/navigation"
import { FaAngleLeft, FaAngleRight, FaStarHalfAlt } from "react-icons/fa"
import { RiMenuSearchLine } from "react-icons/ri"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import { providersData } from "@/app/data/providersData"
import { formatName } from "@/app/lib/formatName"

const INDEX_NAME = "service_providers"

export default function SearchProviders() {
	const [query, setQuery] = useState("")
	const [suggestions, setSuggestions] = useState<ProviderInterface[]>([])
	const [loading, setLoading] = useState(false)
	const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
	const [isFilterOpen, setFilterOpen] = useState(false)
	const [selectedCategory, setSelectedCategory] = useState<string>("")
	const [selectedLocation, setSelectedLocation] = useState<string>("")
	const [selectedGender, setSelectedGender] = useState<string>("")
	const [sortOrder, setSortOrder] = useState<string>("A-Z")
	const router = useRouter()
	const containerRef = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				containerRef.current &&
				!containerRef.current.contains(event.target as Node)
			) {
				setSuggestions([])
				setSelectedIndex(null)
			}
		}
		document.addEventListener("click", handleClickOutside)
		return () => document.removeEventListener("click", handleClickOutside)
	}, [])

	const fetchResults = useCallback(async (searchTerm: string) => {
		if (!searchTerm.trim()) {
			setSuggestions([])
			return
		}

		setLoading(true)
		try {
			const response = await fetch(
				`${
					process.env.NEXT_PUBLIC_MEILISEARCH_HOST || "http://localhost:7700"
				}/indexes/${INDEX_NAME}/search`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${
							process.env.NEXT_PUBLIC_MEILISEARCH_KEY || "minha_chave_secreta"
						}`,
					},
					body: JSON.stringify({
						q: searchTerm,
						limit: 10,
						attributesToHighlight: [],
					}),
				}
			)

			if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`)

			const data = await response.json()
			setSuggestions(data.hits || [])
		} catch (error) {
			console.error("Erro ao buscar dados do Meilisearch:", error)
		} finally {
			setLoading(false)
		}
	}, [])

	useEffect(() => {
		const timeout = setTimeout(() => {
			fetchResults(query)
		}, 300)
		return () => clearTimeout(timeout)
	}, [query, fetchResults])

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "ArrowDown") {
			setSelectedIndex((prev) =>
				prev === null || prev >= suggestions.length - 1 ? 0 : prev + 1
			)
		} else if (e.key === "ArrowUp") {
			setSelectedIndex((prev) =>
				prev === null || prev <= 0 ? suggestions.length - 1 : prev - 1
			)
		} else if (e.key === "Enter" && selectedIndex !== null) {
			router.push(`/providers/profile/${suggestions[selectedIndex].id}`)
		}
	}

	const applyFilters = () => {
		let filteredProviders = providersData

		if (selectedCategory === "Todos") {
			return filteredProviders
		}

		if (selectedCategory) {
			filteredProviders = filteredProviders.filter(
				(provider) => provider.occupation === selectedCategory
			)
		}
		if (selectedLocation) {
			filteredProviders = filteredProviders.filter((provider) =>
				provider.address.includes(selectedLocation)
			)
		}
		if (selectedGender) {
			filteredProviders = filteredProviders.filter(
				(provider) => provider.gender === selectedGender
			)
		}
		if (sortOrder === "A-Z") {
			filteredProviders.sort((a, b) => a.fullname.localeCompare(b.fullname))
		} else {
			filteredProviders.sort((a, b) => b.fullname.localeCompare(a.fullname))
		}

		return filteredProviders
	}

	return (
		<section>
			<div
				className="w-full flex flex-col items-center bg-search bg-cover bg-center"
				id="search"
			>
				<div
					className="flex flex-col w-full p-10 gap-4 max-w-6xl autocomplete-container h-80 items-center justify-center"
					ref={containerRef}
				>
					<h1 className="text-3xl font-semibold text-white max-lg:text-base text-center">
						Encontre os melhores prestadores de serviços!
					</h1>

					<p className=" text-white text-center max-lg:text-sm">
						Conecte-se rapidamente aos melhores prestadores de serviço de forma
						simples e eficiente. Encontre exatamente o que precisa em poucos
						cliques!
					</p>

					<div className="relative w-full flex h-10">
						<div className="flex w-full px-4 py-2 bg-white rounded-md gap-2 items-center border border-gray-300">
							<IoIosSearch className=" text-gray-400" />
							<input
								type="text"
								placeholder="Buscar prestador de serviço..."
								value={query}
								onChange={(e) => setQuery(e.target.value)}
								onKeyDown={handleKeyDown}
								className="w-full outline-none max-lg:text-sm"
								aria-label="Buscar prestador de serviço"
							/>
						</div>

						{(loading || suggestions.length > 0 || query.trim() !== "") && (
							<ul className="absolute flex flex-col top-full w-full z-40 max-w-[1072px] bg-white border border-gray-300 rounded-md shadow-lg max-h-80 overflow-auto">
								{suggestions.length > 0 &&
									suggestions.map((suggestion, index) => (
										<li
											key={suggestion.id || index}
											className={`flex items-center gap-3 p-2 cursor-pointer hover:bg-gray-100 ${
												selectedIndex === index ? "bg-gray-200" : ""
											}`}
											onMouseEnter={() => setSelectedIndex(index)}
											onClick={() =>
												router.push(`/providers/profile/${suggestion.id}`)
											}
										>
											<Image
												src={suggestion.profileImg || "/default-avatar.png"}
												alt={suggestion.fullname}
												width={40}
												height={40}
												className="object-cover object-top h-14 w-14 rounded-md"
												loading="lazy"
											/>
											<div className="flex flex-col gap-0 justify-center">
												<p className="font-semibold">{suggestion.fullname}</p>
												<p className="text-gray-500 text-sm">
													{suggestion.occupation} - {suggestion.address}
												</p>
												<p className="text-gray-500 text-sm flex items-center gap-1">
													{suggestion.rate}{" "}
													<FaStarHalfAlt className="text-cyan-500" />
												</p>
											</div>
										</li>
									))}
							</ul>
						)}
					</div>
				</div>
			</div>

			<div className="w-full flex flex-col gap-4 items-center py-10 bg-black/20">
				<div className="w-full max-w-6xl px-10 h-10 flex items-center justify-center gap-4">
					<div className="flex items-center gap-4 w-4/5 h-full">
						<div className="swiper-button-prev-categories">
							<FaAngleLeft className="" />
						</div>

						<Swiper
							slidesPerView={1}
							spaceBetween={12}
							navigation={{
								nextEl: ".swiper-button-next-categories",
								prevEl: ".swiper-button-prev-categories",
							}}
							modules={[Navigation]}
							breakpoints={{
								1024: {
									slidesPerView: 6,
								},
							}}
							className="w-full h-full"
						>
							{" "}
							{["Todos", "Pedreiro", "Electricista", "Pintor"].map(
								(item, index) => (
									<SwiperSlide key={index}>
										<div className="flex w-full justify-center">
											<button
												className="bg-white px-4 py-2 rounded-md w-full"
												onClick={() => setSelectedCategory(item)}
											>
												{item}
											</button>
										</div>
									</SwiperSlide>
								)
							)}
						</Swiper>

						<div className="swiper-button-next-categories">
							<FaAngleRight className="" />
						</div>
					</div>

					<div className="w-1/5 h-full relative">
						<button
							onClick={() => setFilterOpen(!isFilterOpen)}
							className={`bg-white hover:bg-white/75 lg:px-4 px-2 py-2  w-full flex items-center gap-2 justify-center h-full ${
								isFilterOpen ? "rounded-t-md" : "rounded-md"
							}`}
						>
							{" "}
							<RiMenuSearchLine className="max-lg:text-xl" />
							<span className="font-medium max-lg:hidden">Filtros</span>
						</button>

						{isFilterOpen && (
							<div className="filters absolute max-lg:text-xs	 right-0 max-lg:shadow-md max-lg:border max-lg:rounded-tl-md lg:w-full max-lg:w-44 bg-white p-2 rounded-b-md flex flex-col gap-2">
								<select
									className="w-full "
									onChange={(e) => setSelectedCategory(e.target.value)}
								>
									<option value="">Categoria</option>
									<option value="Pedreiro">Pedreiro</option>
									<option value="Electricista">Electricista</option>
								</select>

								<select
									className="w-full"
									onChange={(e) => setSelectedLocation(e.target.value)}
								>
									<option value="">Localização</option>
									<option value="Luanda">Luanda</option>
								</select>

								<select
									className="w-full"
									onChange={(e) => setSelectedGender(e.target.value)}
								>
									<option value="">Gênero</option>
									<option value="Masculino">Masculino</option>
									<option value="Feminino">Feminino</option>
								</select>

								<select
									className="w-full"
									onChange={(e) => setSortOrder(e.target.value)}
								>
									<option value="A-Z">A-Z</option>
									<option value="Z-A">Z-A</option>
								</select>
							</div>
						)}
					</div>
				</div>

				<ul className="max-w-6xl flex flex-wrap gap-x-14 gap-y-8 px-10 justify-start w-full">
					{applyFilters().map((item) => (
						<li
							key={item.id}
							className="max-w-80 rounded-xl w-full shadow shadow-black/25"
						>
							<Image
								src={item.profileImg}
								alt={item.fullname}
								width={500}
								height={500}
								className="rounded-t-md w-full object-cover h-52 object-top"
							/>
							<div className="p-5 bg-white flex flex-col gap-2 rounded-b-md">
								<div className="text-sm text-gray-500">
									<div className="flex gap-2 items-center w-full justify-between ">
										<h2 className="font-semibold text-lg text-black">
											{formatName(item.fullname)}
										</h2>

										<p className="flex items-center gap-2 text-sm max-lg:text-xs">
											{item.rate}{" "}
											<span className="flex gap-2 items-center">
												<FaStarHalfAlt className="text-cyan-500" /> Avaliações
											</span>
										</p>
									</div>
									<p>{item.occupation}</p>

									<p>{item.address}</p>
								</div>

								<p className="text-sm">{item.biography}</p>

								<button
									className="primary-btn w-full"
									onClick={() => router.push(`/providers/profile/${item.id}`)}
								>
									Ver Perfil
								</button>
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>
	)
}
