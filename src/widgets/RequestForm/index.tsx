import { useEffect, useRef, useState, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { CircleCheck, X } from "lucide-react";
import { closeRequestForm } from "../../store/slices/requestFormSlice";
import { submitRequest, type ContactMethod } from "../../shared/api/requestApi";
import type { RootState } from "../../store";

const METHODS: ContactMethod[] = ["email", "telegram", "whatsapp", "viber"];

type Status = "idle" | "sending" | "success" | "error";

const fieldClass =
    "w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-400 transition focus:border-colorAccent focus:outline-none focus:ring-2 focus:ring-colorAccent/25";
const labelClass = "mb-1.5 block text-sm font-medium text-ink";

export const RequestFormModal = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const open = useSelector((state: RootState) => state.requestForm.open);
    const dialogRef = useRef<HTMLDialogElement>(null);

    const [method, setMethod] = useState<ContactMethod>("telegram");
    const [status, setStatus] = useState<Status>("idle");

    // Open/close dialog when open state changes
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    const close = () => dispatch(closeRequestForm());

    // Reset status when closing the dialog
    const handleClose = () => {
        close();
        setStatus("idle");
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);

        setStatus("sending");
        try {
            await submitRequest({
                name: String(data.get("name")).trim(),
                phone: String(data.get("phone")).trim(),
                contactMethod: method,
                contactValue: String(data.get("contactValue")).trim(),
                comment: String(data.get("comment")).trim(),
                website: String(data.get("website") ?? ""),
            });
            form.reset();
            setStatus("success");
        } catch {
            setStatus("error");
        }
    };

    return (
        <dialog
            ref={dialogRef}
            onClose={handleClose}
            // Close when clicking outside the dialog
            onClick={(e) => e.target === e.currentTarget && close()}
            aria-labelledby="request-form-title"
            className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-cream p-0 text-left shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
        >
            <div className="relative p-6 sm:p-8">
                <button
                    type="button"
                    onClick={close}
                    aria-label={t("requestForm.close")}
                    className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full text-stone-500 transition hover:bg-white hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-colorAccent/40"
                >
                    <X className="size-5" />
                </button>

                {status === "success" ? (
                    <div className="py-8 text-center">
                        <CircleCheck
                            className="mx-auto size-14 text-colorAccent"
                            strokeWidth={1.5}
                        />
                        <h2
                            id="request-form-title"
                            className="mt-5 font-serif text-3xl font-semibold text-ink"
                        >
                            {t("requestForm.success_title")}
                        </h2>
                        <p className="mt-3 text-sm text-stone-500">
                            {t("requestForm.success_text")}
                        </p>
                        <button
                            type="button"
                            onClick={close}
                            className="mt-8 inline-flex h-11 items-center rounded-full bg-colorAccent px-8 text-sm font-semibold text-white transition hover:bg-[#c47f5b]"
                        >
                            {t("requestForm.close")}
                        </button>
                    </div>
                ) : (
                    <>
                        <h2
                            id="request-form-title"
                            className="pr-8 font-serif text-3xl font-semibold text-ink"
                        >
                            {t("requestForm.title")}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-stone-500">
                            {t("requestForm.subtitle")}
                        </p>

                        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                            {/* trap for spam bots: hidden from users and screen readers */}
                            <input
                                type="text"
                                name="website"
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                className="absolute -left-[9999px] h-px w-px opacity-0"
                            />
                            <div>
                                <label htmlFor="rf-name" className={labelClass}>
                                    {t("requestForm.name")}{" "}
                                    <span className="text-colorAccent">*</span>
                                </label>
                                <input
                                    id="rf-name"
                                    name="name"
                                    autoFocus
                                    required
                                    autoComplete="name"
                                    placeholder={t("requestForm.name_ph")}
                                    className={fieldClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="rf-phone" className={labelClass}>
                                    {t("requestForm.phone")}{" "}
                                    <span className="text-colorAccent">*</span>
                                </label>
                                <input
                                    id="rf-phone"
                                    name="phone"
                                    type="tel"
                                    required
                                    autoComplete="tel"
                                    inputMode="tel"
                                    pattern="[+0-9\s()\-]{6,}"
                                    placeholder={t("requestForm.phone_ph")}
                                    className={fieldClass}
                                />
                            </div>

                            <fieldset>
                                <legend className={labelClass}>
                                    {t("requestForm.other")}{" "}
                                    <span className="font-normal text-stone-400">
                                        ({t("requestForm.optional")})
                                    </span>
                                </legend>
                                <div className="flex flex-wrap gap-2">
                                    {METHODS.map((m) => (
                                        <label
                                            key={m}
                                            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-colorAccent/40 ${
                                                method === m
                                                    ? "border-colorAccent bg-colorAccent text-white"
                                                    : "border-stone-300 bg-white text-stone-600 hover:border-colorAccent"
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="contactMethod"
                                                value={m}
                                                checked={method === m}
                                                onChange={() => setMethod(m)}
                                                className="sr-only"
                                            />
                                            {t(`requestForm.methods.${m}`)}
                                        </label>
                                    ))}
                                </div>
                                <input
                                    name="contactValue"
                                    type={method === "email" ? "email" : "text"}
                                    aria-label={t(`requestForm.methods.${method}`)}
                                    placeholder={t(`requestForm.other_ph.${method}`)}
                                    className={`${fieldClass} mt-2`}
                                />
                            </fieldset>

                            <div>
                                <label htmlFor="rf-comment" className={labelClass}>
                                    {t("requestForm.comment")}
                                </label>
                                <textarea
                                    id="rf-comment"
                                    name="comment"
                                    rows={4}
                                    placeholder={t("requestForm.comment_ph")}
                                    className={`${fieldClass} resize-y`}
                                />
                            </div>

                            {status === "error" && (
                                <p role="alert" className="text-sm text-red-600">
                                    {t("requestForm.error")}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={status === "sending"}
                                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-colorAccent text-sm font-semibold text-white transition hover:bg-[#c47f5b] disabled:opacity-60"
                            >
                                {status === "sending"
                                    ? t("requestForm.sending")
                                    : t("requestForm.submit")}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </dialog>
    );
};
