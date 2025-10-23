"use client"

import AboutUs from "./containers/AboutUs"
import Banner from "./containers/Banner"
import CallToAction from "./containers/CallToAction"
import HowItWork from "./containers/HowItWork"
import TopProviders from "./containers/TopProviders"
import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import ScrollTrigger from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Landing() {
	const sectionsRef = useRef<(HTMLDivElement | null)[]>([])

	useGSAP(() => {
		sectionsRef.current.forEach((section) => {
			if (section) {
				gsap.fromTo(
					section,
					{ opacity: 0, y: 50 },
					{
						opacity: 1,
						y: 0,
						duration: 1,
						ease: "power2.out",
						scrollTrigger: {
							trigger: section,
							start: "top 80%",
							end: "bottom 20%",
							toggleActions: "play none none reverse",
						},
					}
				)
			}
		})
	}, {})

	return (
		<section className="layout-width">
			<Banner externalRef={(el) => (sectionsRef.current[0] = el)} />
			<AboutUs externalRef={(el) => (sectionsRef.current[1] = el)} />
			<HowItWork externalRef={(el) => (sectionsRef.current[2] = el)} />
			<TopProviders externalRef={(el) => (sectionsRef.current[3] = el)} />
			<CallToAction externalRef={(el) => (sectionsRef.current[4] = el)} />
		</section>
	)
}
