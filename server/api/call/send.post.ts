import nodemailer from 'nodemailer'

export default defineEventHandler(async (event) => {
	const body = await readBody(event)

	const transporter = nodemailer.createTransport({
		host: 'smtp.yandex.ru',
		port: 465,
		secure: true,
		auth: {
			user: useRuntimeConfig().yuser,
			pass: useRuntimeConfig().ypass,
		}
	})

	const mailOptions = {
		from: `"taxi-express.su" <${useRuntimeConfig().yuser}>`,
		to: `${useRuntimeConfig().yuser}`,
		subject: 'Новая заявка.',
		html: `
			<b>Заявка #${body.orderUid}</b><br>
			<p>На номер: ${body.phone}</p>
			<a href="${body.route}">Url: ${body.route}</a>
			<p>Дата: ${body.date}</p>
			`,
	}

	try {
		const info = await transporter.sendMail(mailOptions);
		return {
			message: 'Письмо успешно отправлено:' +  info.messageId
		}
	} catch (error) {
		return {
			message: 'Ошибка при отправке:' +  error
		}
	}
})