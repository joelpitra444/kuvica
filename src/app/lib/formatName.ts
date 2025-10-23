export function formatName(fullname: string) {
	if (!fullname) return ""

	const names = fullname.trim().split(/\s+/)
	return names.length > 1 ? `${names[0]} ${names[1]}` : names[0]
}
