/**
 * Cloudflare Pages Function: POST /api/request
 * Recieves a request from the website and sends it to email via Resend (https://resend.com).
 *
 * Environment Variables (Cloudflare Pages → Settings → Variables and Secrets):
 *   RESEND_API_KEY      — secret key from Resend (https://resend.com/docs/api/overview)
 *   REQUEST_EMAIL_TO    — where to send requests. Can be a single email or a comma-separated list.
 *   REQUEST_EMAIL_FROM  — sender. While the domain is not verified in Resend, use
 *                         onboarding@resend.dev — then emails will only be delivered to the email
 *                         associated with the Resend account.
 */

interface Env {
    RESEND_API_KEY?: string;
    REQUEST_EMAIL_TO?: string;
    REQUEST_EMAIL_FROM?: string;
}

interface PagesContext {
    request: Request;
    env: Env;
}

const DEFAULT_TO = "catsputnikchisinau@gmail.com";
const DEFAULT_FROM = "КотоСпутник <onboarding@resend.dev>";

const METHODS = ["email", "telegram", "whatsapp", "viber"] as const;
type ContactMethod = (typeof METHODS)[number];

const METHOD_LABELS: Record<ContactMethod, string> = {
    email: "Email",
    telegram: "Telegram",
    whatsapp: "WhatsApp",
    viber: "Viber",
};

const LIMITS = { name: 100, phone: 30, contactValue: 200, comment: 2000 };
const PHONE_RE = /^[+0-9\s()-]{6,30}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (status: number, body: Record<string, unknown>) =>
    new Response(JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json; charset=utf-8" },
    });

const str = (value: unknown, max: number) =>
    typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeHtml = (s: string) =>
    s.replace(
        /[&<>"']/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
    );

export const onRequestPost = async ({ request, env }: PagesContext): Promise<Response> => {
    let body: Record<string, unknown>;
    try {
        body = await request.json();
    } catch {
        return json(400, { error: "invalid_json" });
    }

    // Trap bots: if the hidden field is filled, assume it's a bot and return 200 OK without sending an email.
    if (typeof body.website !== "string") return json(400, { error: "validation" });
    if (body.website.trim() !== "") return json(200, { ok: true });

    // Validate and sanitize fields
    if (
        typeof body.name !== "string" ||
        typeof body.phone !== "string" ||
        typeof body.contactValue !== "string" ||
        typeof body.comment !== "string" ||
        typeof body.contactMethod !== "string"
    ) {
        return json(400, { error: "validation" });
    }

    // If the hidden field is filled, assume it's a bot and return 200 OK without sending an email.
    if (str(body.website, 200)) return json(200, { ok: true });

    const name = str(body.name, LIMITS.name);
    const phone = str(body.phone, LIMITS.phone);
    const contactValue = str(body.contactValue, LIMITS.contactValue);
    const comment = str(body.comment, LIMITS.comment);
    const contactMethod = METHODS.includes(body.contactMethod as ContactMethod)
        ? (body.contactMethod as ContactMethod)
        : "telegram";

    if (!name || !PHONE_RE.test(phone)) return json(400, { error: "validation" });

    if (!env.RESEND_API_KEY) {
        console.error("[request] RESEND_API_KEY is not configured");
        return json(500, { error: "not_configured" });
    }

    const rows: [string, string][] = [
        ["Имя", name],
        ["Телефон", phone],
        [`Доп. связь (${METHOD_LABELS[contactMethod]})`, contactValue || "—"],
        ["Комментарий", comment || "—"],
    ];

    const html = `
        <h2 style="font-family:sans-serif;color:#1C1B1A">Новая заявка с сайта КотоСпутник</h2>
        <table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">
            ${rows
                .map(
                    ([k, v]) => `<tr>
                <td style="padding:6px 16px 6px 0;color:#78716c;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td>
                <td style="padding:6px 0;color:#1C1B1A;white-space:pre-wrap">${
                    k === "Телефон"
                        ? `<a href="tel:${escapeHtml(phone.replace(/[^+0-9]/g, ""))}">${escapeHtml(v)}</a>`
                        : escapeHtml(v)
                }</td>
            </tr>`,
                )
                .join("")}
        </table>`;

    const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

    const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            from: env.REQUEST_EMAIL_FROM || DEFAULT_FROM,
            to: [env.REQUEST_EMAIL_TO || DEFAULT_TO],
            // if the contact method is email and the value looks like an email, set it as reply-to
            reply_to:
                contactMethod === "email" && EMAIL_RE.test(contactValue) ? contactValue : undefined,
            subject: `Новая заявка: ${name.replace(/[\r\n]+/g, " ")}, ${phone}`,
            html,
            text,
        }),
    });

    if (!res.ok) {
        console.error("[request] Resend error", res.status, await res.text());
        return json(502, { error: "send_failed" });
    }

    return json(200, { ok: true });
};
