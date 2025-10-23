import Image from "next/image"
import Link from "next/link"
import { FaInstagram } from "react-icons/fa"
import { FiFacebook } from "react-icons/fi"
import { LuYoutube } from "react-icons/lu"

export default function Footer() {
	return (
		<footer className="bg-secondary/80 text-white py-10" id="contact-us">
			<div className="layout-width flex flex-col gap-8">
				<ul className="flex flex-wrap gap-12 justify-between max-lg:text-sm">
					<li className="flex flex-col gap-4 w-72">
						<Link href={"/"}>
							<Image
								src={"/logo/main.png"}
								alt={"Kuvica"}
								width={80}
								height={34}
							/>
						</Link>

						<p>Kuvica marketplace de serviços de mão de obra.</p>

						<p>Visite nossas redes sociais.</p>

						<div className="flex gap-4 items-center text-2xl">
							<Link href={"#"}>
								<FaInstagram />
							</Link>
							<Link href={"#"}>
								<LuYoutube />
							</Link>
							<Link href={"#"}>
								<FiFacebook />
							</Link>
						</div>
					</li>

					<li>
						<ul className="flex flex-col gap-4">
							<h3 className="text-lg font-semibold text-primary">Explorar</h3>
							<li>
								<Link href={"/"}>Sobre nós</Link>
							</li>
							<li>
								<Link href={"/"}>Como funciona</Link>
							</li>
							<li>
								<Link href={"/"}>Prestadores</Link>
							</li>
							<li>
								<Link href={"/"}>Contacte-nos</Link>
							</li>
						</ul>
					</li>

					<li>
						<ul className="flex flex-col gap-4">
							<h3 className="text-lg font-semibold text-primary">Contactos</h3>
							<li>
								<Link href={"/"}>geral@kuvica.com</Link>
							</li>
							<li>
								<Link href={"/"}>+244 946 506 875</Link>
							</li>
						</ul>
					</li>

					<li className="flex flex-col gap-4 lg:w-72 max-lg:max-w-72 max-lg:w-full">
						<h3 className="text-lg font-semibold text-primary">
							Adira a nossa newsletter
						</h3>

						<p>Receba atualizações exclusivas na sua caixa de entrada.</p>

						<form className="flex rounded-full w-full">
							<input
								type="text"
								placeholder="Insira o seu email"
								className="rounded-l-full py-2 px-4 outline-none text-black max-lg:w-full"
							/>
							<button className="bg-primary py-2 px-4 rounded-r-full text-sm">
								Enviar
							</button>
						</form>
					</li>
				</ul>
				<hr />
				<p className="text-xs">© 2024 Kuvica. Todos os direitos reservados.</p>
			</div>
		</footer>
	)
}
