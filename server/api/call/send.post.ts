export default defineEventHandler(async (event) => {
	const body = await readBody(event)

	try {
		return $fetch(`https://api.telegram.org/bot${useRuntimeConfig().botToken}/sendMessage`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: {
				chat_id: '-1003845009692',
				text: `URL: ${body.route}, Заявка #${body.orderUid}, Дата: ${body.date}. На номер: ${body.phone}`,
				parse_mode: 'html'
			}
		}).then((data) => {
			return data
		}).catch((error) => {
			return {
				error
			}
		})
	} catch (error) {
		return {
			error
		}
	}

})