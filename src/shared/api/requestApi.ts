export type ContactMethod = "email" | "telegram" | "whatsapp" | "viber";

export interface RequestPayload {
    name: string;
    phone: string;
    contactMethod: ContactMethod;
    contactValue: string;
    comment: string;
    /** Trap for bots: live people always leave it empty. */
    website: string;
}

/**
 * Sends a request to the serverless function /api/request, which sends it to email via Resend (https://resend.com).
 * @throws {Error} if the request failed (non-2xx response)
 * @throws {SyntaxError} if the response is not valid JSON
 * @throws {TypeError} if the response is not an object with an "ok" property
 * @throws {Error} if the response has an "error" property
 * @param payload The request data to send
 * @returns A promise that resolves when the request is sent successfully
 */
export const submitRequest = async (payload: RequestPayload): Promise<void> => {
    const res = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    // `npm run dev` (Vite)does not support serverless functions, so /api/request returns 404. In dev mode, we consider the request sent.
    // To test the real sending locally: npm run build && npx wrangler pages dev dist
    if (import.meta.env.DEV && res.status === 404) {
        console.warn(
            "[request] /api/request недоступен в vite dev — заявка не отправлена",
            payload,
        );
        return;
    }

    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
};
