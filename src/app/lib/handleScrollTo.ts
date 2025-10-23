import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime"
import { scrollToSection } from "./scrollTo"
import { SetStateAction } from "react"

export const handleScrollToSection = (
	section: string,
	pathname: string,
	router: AppRouterInstance,
	setMenuOpen: (value: SetStateAction<boolean>) => void
) => {
	if (pathname !== "/") {
		router.push(`/#${section}`)
	} else {
		scrollToSection(section)
	}

	setMenuOpen(false)
}
