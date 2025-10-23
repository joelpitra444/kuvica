export const formatPrice = (amount: number, currency: string = "AOA") => {
	return new Intl.NumberFormat("pt-AO", {
		style: "currency",
		currency: "AOA",
		minimumFractionDigits: 2,
	})
		.format(amount)
		.replace("AOA", currency)
}
