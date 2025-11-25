import { Handler } from '@netlify/functions';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export const handler: Handler = async (event) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        const body = JSON.parse(event.body || '{}');
        const { name, email, message, captchaToken } = body;

        if (!name || !email || !message || !captchaToken) {
            return { statusCode: 400, body: 'Missing required fields' };
        }

        const verifyResponse = await fetch(`https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${captchaToken}`, {
            method: 'POST',
        });
        const verifyData = await verifyResponse.json() as { success: boolean };

        if (!verifyData.success) {
            return { statusCode: 400, body: 'Invalid captcha' };
        }

        const data = await resend.emails.send({
            from: 'Webfabrik Contact Form <onboarding@resend.dev>', // Use verified domain in prod
            to: ['maarten@webfabrik.nl'],
            subject: `New message from ${name}`,
            html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
        });

        return {
            statusCode: 200,
            body: JSON.stringify(data),
        };
    } catch (error) {
        console.error('Error sending email:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Failed to send email' }),
        };
    }
};
