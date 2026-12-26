import nodemailer from "nodemailer";

/**
 * Contact form handler — enquiries info@kcomgroup.africa par jati hain
 * (client ne 2026-12-26 ko yehi mailbox choose kiya).
 *
 * Email Zoho SMTP se bheji jati hai. Credentials code me nahi hain,
 * Vercel Environment Variables me dalne hain:
 *   SMTP_USER = awaisgoraya@kcomgroup.africa
 *   SMTP_PASS = Zoho app-specific password (accounts.zoho.com > Security > App passwords)
 *
 * Testing ke liye CONTACT_TO env var set karke enquiries kisi aur
 * mailbox par bheji ja sakti hain (maslan awaisgoraya@kcomgroup.africa).
 * CONTACT_TO na ho to default info@kcomgroup.africa hai — test ke baad
 * CONTACT_TO hata kar dobara deploy karna hai.
 */
export async function POST(request: Request) {
    let body: Record<string, unknown>;
    try {
        body = (await request.json()) as Record<string, unknown>;
    } catch {
        return Response.json({ error: "Invalid request." }, { status: 400 });
    }

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const organisation = String(body.organisation ?? "").trim();
    const interest = String(body.interest ?? "").trim();
    const message = String(body.message ?? "").trim();
    const honeypot = String(body.website ?? "").trim();

    // Honeypot bhara ho to bot hai — chup chaap success de do, email na bhejo.
    if (honeypot) {
        return Response.json({ ok: true });
    }

    if (!name || !email || !interest || !message) {
        return Response.json(
            { error: "Please fill in all required fields." },
            { status: 400 },
        );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return Response.json(
            { error: "Please enter a valid email address." },
            { status: 400 },
        );
    }
    if (
        name.length > 200 ||
        email.length > 200 ||
        organisation.length > 200 ||
        interest.length > 200 ||
        message.length > 5000
    ) {
        return Response.json({ error: "Message is too long." }, { status: 400 });
    }

    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    if (!user || !pass) {
        console.error("Contact form: SMTP_USER / SMTP_PASS env vars missing.");
        return Response.json(
            { error: "Email is not configured yet. Please try again later." },
            { status: 500 },
        );
    }

    const transporter = nodemailer.createTransport({
        host: "smtp.zoho.com",
        port: 465,
        secure: true,
        auth: { user, pass },
    });

    try {
        await transporter.sendMail({
            from: `"K-Com Website" <${user}>`,
            to: process.env.CONTACT_TO || "info@kcomgroup.africa",
            replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
            subject: `Website Enquiry — ${interest}`,
            text: [
                `Name: ${name}`,
                `Email: ${email}`,
                organisation ? `Organisation / Destination: ${organisation}` : null,
                `Interested in: ${interest}`,
                "",
                "Message:",
                message,
            ]
                .filter((line) => line !== null)
                .join("\n"),
        });
    } catch (error) {
        console.error("Contact form: email send failed.", error);
        return Response.json(
            { error: "Your message could not be sent. Please try again." },
            { status: 502 },
        );
    }

    return Response.json({ ok: true });
}
