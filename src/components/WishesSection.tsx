import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Info, Loader2, Mail, MailCheck, Send } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import {
  buildMailtoFallbackUrl,
  isWishesEmailConfigured,
  sendWish,
  type WishResult,
} from '../services/wishesService';
import { CornerFlourish, FloralDivider } from './Ornaments';

interface WishErrors {
  name?: string;
  message?: string;
  submit?: string;
}

export function WishesSection() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<WishErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [result, setResult] = useState<WishResult | null>(null);

  const isEmailReady = isWishesEmailConfigured();

  const validate = (): WishErrors => {
    const next: WishErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (message.trim().length < 3) {
      next.message = 'Please write a short wish or prayer for the couple.';
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSending(true);

    try {
      const response = await sendWish({
        name: name.trim(),
        message: message.trim(),
      });
      setResult(response);
    } catch (error) {
      setErrors({
        submit:
          error instanceof Error
            ? error.message
            : 'Unable to send your wish right now. Please try again.',
      });
    } finally {
      setIsSending(false);
    }
  };

  const resetForm = () => {
    setResult(null);
    setName('');
    setMessage('');
    setErrors({});
  };

  return (
    <section
      id="wishes"
      className="relative overflow-hidden bg-gradient-to-b from-parchment/50 via-blush-soft/55 to-parchment/75 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-2xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-10 text-center sm:mb-12"
        >
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.3em] text-gold-deep">
            Bless the Couple
          </p>
          <h2 className="font-serif text-4xl font-medium text-maroon-deep sm:text-5xl md:text-[3.4rem]">
            {weddingConfig.wishes.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-lg font-serif text-lg italic leading-relaxed text-muted sm:text-xl">
            {weddingConfig.wishes.subtitle}
          </p>
          <FloralDivider className="mt-5 text-gold" />
        </motion.div>

        {/* Letterpress Wishes Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-3xl border border-gold/50 bg-ivory p-2.5 shadow-[0_24px_65px_rgba(90,26,38,0.1)] sm:p-3.5"
        >
          <div className="relative rounded-2xl border border-gold/35 bg-[#FCF9F4] px-6 py-8 sm:px-10 sm:py-11">
            <CornerFlourish className="pointer-events-none absolute left-1.5 top-1.5 h-12 w-12 text-gold/55" />
            <CornerFlourish className="pointer-events-none absolute right-1.5 top-1.5 h-12 w-12 rotate-90 text-gold/55" />
            <CornerFlourish className="pointer-events-none absolute bottom-1.5 left-1.5 h-12 w-12 -rotate-90 text-gold/55" />
            <CornerFlourish className="pointer-events-none absolute bottom-1.5 right-1.5 h-12 w-12 rotate-180 text-gold/55" />

            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="wish-sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative z-10 py-4 text-center"
                >
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-blush-soft text-maroon">
                    {result.isPreviewOnly ? (
                      <Heart className="h-7 w-7 fill-rose/35" />
                    ) : (
                      <MailCheck className="h-8 w-8" />
                    )}
                  </div>

                  <h3 className="font-serif text-3xl font-medium text-maroon-deep sm:text-4xl">
                    {result.isPreviewOnly
                      ? 'Wish Previewed'
                      : 'Sent with Love!'}
                  </h3>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
                    {result.feedback}
                  </p>

                  <div className="mx-auto mt-6 max-w-md rounded-xl border border-gold/30 bg-parchment/60 p-4 text-left text-sm text-ink">
                    <p>
                      <span className="font-medium text-maroon">From:</span>{' '}
                      {result.wish.name}
                    </p>
                    <p className="mt-2 font-serif text-lg italic leading-relaxed text-maroon-deep">
                      “{result.wish.message}”
                    </p>
                  </div>

                  {result.isPreviewOnly && (
                    <div className="mx-auto mt-4 flex max-w-md flex-col items-center gap-3">
                      <a
                        href={buildMailtoFallbackUrl(result.wish)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/80 bg-maroon px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-maroon-deep"
                      >
                        <Mail className="h-4 w-4 text-gold-light" />
                        <span>Send via Email App</span>
                      </a>
                      <div className="flex items-start gap-2.5 rounded-xl border border-gold/45 bg-blush-soft/60 px-4 py-3 text-left text-xs leading-relaxed text-maroon">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                        <span>
                          <strong>One-time setup:</strong> Connect a free{' '}
                          <a
                            href="https://formspree.io"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline"
                          >
                            Formspree
                          </a>{' '}
                          URL via <code className="rounded bg-ivory px-1 py-0.5">VITE_WISHES_ENDPOINT</code>{' '}
                          to send automatically without opening the email app.
                        </span>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-7 cursor-pointer rounded-full border border-gold/70 bg-ivory px-7 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-maroon transition-colors hover:bg-parchment"
                  >
                    Send Another Wish
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="wish-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="relative z-10 space-y-5"
                >
                  {!isEmailReady && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-gold/35 bg-parchment/65 px-4 py-3 text-xs leading-relaxed text-muted">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                      <span>
                        Direct mail service is not linked yet—submitting lets you send
                        your wish in one tap via your Email app to both Irine &amp; Mevin.
                      </span>
                    </div>
                  )}

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="wish-name"
                      className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-maroon"
                    >
                      Your Name <span className="text-maroon-light">*</span>
                    </label>
                    <input
                      id="wish-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g., Thomas & Mary"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'wish-name-error' : undefined}
                      className="w-full rounded-xl border border-gold/45 bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/35"
                    />
                    {errors.name && (
                      <p id="wish-name-error" className="mt-1.5 text-xs text-maroon-light">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Wish / Prayer Message */}
                  <div>
                    <label
                      htmlFor="wish-message"
                      className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-maroon"
                    >
                      Your Wish or Prayer <span className="text-maroon-light">*</span>
                    </label>
                    <textarea
                      id="wish-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Write a blessing, prayer, or warm note for Irine & Mevin..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'wish-message-error' : undefined}
                      className="w-full resize-y rounded-xl border border-gold/45 bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/35"
                    />
                    {errors.message && (
                      <p id="wish-message-error" className="mt-1.5 text-xs text-maroon-light">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {errors.submit && (
                    <div
                      role="alert"
                      className="space-y-3 rounded-xl border border-maroon-light/30 bg-blush-soft px-4 py-3 text-xs text-maroon-deep"
                    >
                      <p>{errors.submit}</p>
                      <a
                        href={buildMailtoFallbackUrl({
                          name: name.trim(),
                          message: message.trim(),
                        })}
                        className="inline-flex items-center gap-1.5 rounded-full border border-maroon/40 bg-ivory px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-maroon transition-colors hover:bg-parchment"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send via Email App</span>
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-gold/80 bg-maroon px-8 py-4 text-xs font-medium uppercase tracking-[0.24em] text-ivory shadow-[0_12px_30px_rgba(90,26,38,0.24)] transition-all duration-300 hover:bg-maroon-deep disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-gold-light" />
                        <span>Sending Wish...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-gold-light" />
                        <span>Send Wishes</span>
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
