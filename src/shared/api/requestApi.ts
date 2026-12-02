export type ContactMethod = "email" | "telegram" | "whatsapp" | "viber";

export interface RequestPayload {
    name: string;
    phone: string;
    contactMethod: ContactMethod;
    contactValue: string;
    comment: string;
}

/**
 * Submits a new request.
 * TODO: Implement actual submission to backend.
 */
export const submitRequest = async (payload: RequestPayload): Promise<void> => {
    console.info("[request] new request", payload);
    await new Promise((resolve) => setTimeout(resolve, 600));
};
