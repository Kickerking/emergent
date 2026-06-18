import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { toast } from "sonner";
import { Seo } from "@/lib/seo";
import PageHero from "@/components/common/PageHero";
import Reveal from "@/components/common/Reveal";
import { PROFILE } from "@/data/site";
import IMG from "@/data/images";
import { Mail, Phone, MapPin, CheckCircle2, Loader2, Send } from "lucide-react";

const API = process.env.REACT_APP_BACKEND_URL;

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  organization: z.string().optional(),
  phone: z.string().optional(),
  inquiry_type: z.enum(["general", "media", "business", "other"]),
  subject: z.string().min(2, "Please add a subject"),
  message: z.string().min(10, "Please provide at least a few details (10+ characters)"),
});

const INQUIRY_TYPES = [
  { value: "general", label: "General Inquiry" },
  { value: "media", label: "Media Inquiry" },
  { value: "business", label: "Business Proposal" },
  { value: "other", label: "Other" },
];

const fieldCls =
  "w-full rounded-sm border border-sand/15 bg-ink-800 px-4 py-3 text-sm text-sand placeholder:text-mist/50 transition-colors focus:border-gold focus:outline-none";
const labelCls = "mb-2 block text-xs uppercase tracking-[0.16em] text-mist";
const errCls = "mt-1.5 text-xs text-coral";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { inquiry_type: "general" },
  });

  const onSubmit = async (data) => {
    try {
      await axios.post(`${API}/api/contact`, data);
      setSubmitted(true);
      reset();
      toast.success("Message sent — thank you. We will be in touch.");
    } catch (e) {
      toast.error("Something went wrong. Please try again or email us directly.");
    }
  };

  return (
    <>
      <Seo
        title="Contact"
        description="Contact the office of Abdulla Jabir for general inquiries, media requests, business proposals and partnerships."
      />
      <PageHero
        image={IMG.darkWater}
        eyebrow="Contact"
        title="Begin a conversation"
        lead="For general inquiries, media requests, business proposals and partnerships — the office welcomes your message."
        breadcrumb={[{ label: "Contact" }]}
      />

      <section className="bg-ink py-24 md:py-32" data-testid="contact-section">
        <div className="lux-container grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          {/* Form */}
          <Reveal>
            {submitted ? (
              <div
                className="flex h-full flex-col items-center justify-center rounded-sm border border-gold/30 bg-ink-800 p-12 text-center"
                data-testid="contact-success"
              >
                <CheckCircle2 className="h-14 w-14 text-gold" />
                <h2 className="mt-6 font-serif text-3xl font-light text-sand">Thank you</h2>
                <p className="mt-3 max-w-md text-mist">
                  Your message has been received. A member of the office will respond as
                  soon as possible.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-xs uppercase tracking-[0.18em] text-gold underline underline-offset-8 hover:text-gold-soft"
                  data-testid="contact-send-another"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" data-testid="contact-form" noValidate>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelCls}>Full Name *</label>
                    <input id="name" className={fieldCls} placeholder="Your name" data-testid="contact-name" {...register("name")} />
                    {errors.name && <p className={errCls} data-testid="error-name">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className={labelCls}>Email *</label>
                    <input id="email" type="email" className={fieldCls} placeholder="you@example.com" data-testid="contact-email" {...register("email")} />
                    {errors.email && <p className={errCls} data-testid="error-email">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="organization" className={labelCls}>Organization</label>
                    <input id="organization" className={fieldCls} placeholder="Company / outlet" data-testid="contact-organization" {...register("organization")} />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelCls}>Phone</label>
                    <input id="phone" className={fieldCls} placeholder="+960 ..." data-testid="contact-phone" {...register("phone")} />
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry_type" className={labelCls}>Type of Inquiry *</label>
                  <select id="inquiry_type" className={fieldCls} data-testid="contact-inquiry-type" {...register("inquiry_type")}>
                    {INQUIRY_TYPES.map((t) => (
                      <option key={t.value} value={t.value} className="bg-ink-800">{t.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="subject" className={labelCls}>Subject *</label>
                  <input id="subject" className={fieldCls} placeholder="How can we help?" data-testid="contact-subject" {...register("subject")} />
                  {errors.subject && <p className={errCls} data-testid="error-subject">{errors.subject.message}</p>}
                </div>

                <div>
                  <label htmlFor="message" className={labelCls}>Message *</label>
                  <textarea id="message" rows={6} className={`${fieldCls} resize-none`} placeholder="Your message..." data-testid="contact-message" {...register("message")} />
                  {errors.message && <p className={errCls} data-testid="error-message">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-testid="contact-submit"
                  className="group inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 text-xs md:text-sm uppercase tracking-[0.18em] font-medium text-ink transition-all duration-300 hover:bg-gold-soft disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>

          {/* Contact details */}
          <Reveal delay={0.1}>
            <div className="space-y-8">
              <div>
                <span className="eyebrow">Direct</span>
                <ul className="mt-5 space-y-4">
                  <li className="flex items-start gap-4">
                    <Mail className="mt-1 h-5 w-5 text-gold" />
                    <div>
                      <p className="text-sm text-sand">General</p>
                      <a href={`mailto:${PROFILE.email}`} className="text-sm text-mist hover:text-gold">{PROFILE.email}</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Mail className="mt-1 h-5 w-5 text-gold" />
                    <div>
                      <p className="text-sm text-sand">Media</p>
                      <a href={`mailto:${PROFILE.mediaEmail}`} className="text-sm text-mist hover:text-gold">{PROFILE.mediaEmail}</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Phone className="mt-1 h-5 w-5 text-gold" />
                    <div>
                      <p className="text-sm text-sand">Telephone</p>
                      <span className="text-sm text-mist">{PROFILE.phone}</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="hairline" />

              <div>
                <span className="eyebrow">Office Locations</span>
                <div className="mt-5 space-y-6">
                  {PROFILE.offices.map((o) => (
                    <div key={o.city} className="flex items-start gap-4">
                      <MapPin className="mt-1 h-5 w-5 text-gold" />
                      <div>
                        <p className="text-sm text-sand">{o.city} — {o.label}</p>
                        <p className="text-sm leading-relaxed text-mist">{o.lines.join(", ")}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
