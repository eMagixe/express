import { Bot } from 'grammy'

const bot = new Bot(useRuntimeConfig().botToken)

export default defineEventHandler(async (event) => {
	const body = await readBody(event)

	try {
		await bot.api.sendMessage('-1003845009692', `URL: ${body.route}, Заявка #${body.orderUid}, Дата: ${body.date}. На номер: ${body.phone}`)
	} catch (error) {
		console.error("Ошибка при отправке:", error)
	}
})