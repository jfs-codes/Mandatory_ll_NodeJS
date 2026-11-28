import nodemailer from 'nodemailer';

const testAccount = await nodemailer.createTestAccount();

const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: {
        user: testAccount.user,
        pass: testAccount.pass,
    },
});

export async function sendWelcomeEmail(email) {
    const info = await transporter.sendMail({
        from: '"Auth Project - Mandatory II" <noreply@example.com>',
        to: email,
        subject: "Welcome!",
        text: "<b>Congrats on signing up!<b> <p>Your account has been created<p>",
    });

    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
}