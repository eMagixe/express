export default defineEventHandler(async (event) => {
	const directions: Direction[] = [
		{
			name: "Кумертау - Уфа",
			description: "Заказать такси из Кумертау в Уфу - Круглосуточно и комфортно.",
			time: "3 часа",
			price: 1500,
			distance: 240,
			slug: "kumertau-ufa",
			features: []
		},
		{
			name: "Мелеуз - Уфа",
			description: "Заказать такси из Мелеуза в Уфу - Круглосуточно и комфортно.",
			time: "2 часа 45 мин",
			price: 1500,
			distance: 212,
			slug: "meleuz-ufa",
			features: []
		},
		{
			name: "Салават - Уфа",
			description: "Заказать такси из Салавата в Уфу - Круглосуточно и комфортно.",
			time: "2 часа",
			price: 1300,
			distance: 163,
			slug: "salavat-ufa",
			features: []
		}
	]

	return directions
})
