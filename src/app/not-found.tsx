import type { Metadata } from "next"

export const metadata: Metadata = {
	title: "Página não encontrada",
	description: "O marketplace de serviços de mão de obra em Angola.",
}

export default function NotFound() {
	return <section>Estás perdido?</section>
}
