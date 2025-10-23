import Footer from "../ui/Footer"
import Header from "../ui/Header"

import "swiper/css"
import "swiper/css/effect-fade"

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<div className="bg-hero bg-no-repeat bg-cover min-h-screen">
			<Header />
			<main>{children}</main>
			<Footer />
		</div>
	)
}
