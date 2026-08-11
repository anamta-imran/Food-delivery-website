import { useState } from "react";
import SectionHeading, { PrimaryButton } from "../components/ui";

const Contact = () => {
  const [status, setStatus] = useState("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inputClass =
    "w-full p-4 rounded-xl border border-line bg-surface outline-none focus:ring-2 focus:ring-chili/20 focus:border-chili/40 transition placeholder:text-muted/70";

  return (
    <section className="pb-20 pt-8 md:pt-12">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Say hello"
          title="Contact Biya's Kitchen"
          description="Questions, catering, or feedback — we'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="relative overflow-hidden rounded-2xl min-h-[220px] border border-line">
              <img
                src="/logo.png"
                alt="Biya's Kitchen"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-ink/55" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-gold text-xs tracking-[0.2em] uppercase">
                  Visit & call
                </p>
                <h3 className="font-display text-3xl text-cream mt-1">
                  We&apos;re here for you
                </h3>
              </div>
            </div>

            {[
              {
                label: "Address",
                value: "Karachi, Pakistan",
                href: null,
              },
              {
                label: "Phone",
                value: "+92 300 1234567",
                href: "tel:+923001234567",
              },
              {
                label: "Email",
                value: "hello@biyaskitchen.com",
                href: "mailto:hello@biyaskitchen.com",
              },
              {
                label: "Hours",
                value: "Daily · 11:00 AM – 11:00 PM",
                href: null,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-surface border border-line rounded-2xl p-5"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-chili font-medium">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-2 block text-lg text-ink hover:text-chili transition"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 text-lg text-ink">{item.value}</p>
                )}
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-surface border border-line rounded-2xl p-6 md:p-8 shadow-[0_12px_40px_-24px_rgba(20,17,15,0.35)]">
            <h2 className="font-display text-3xl text-ink mb-2">Send a message</h2>
            <p className="text-muted text-sm mb-8">
              We typically reply within a few hours during kitchen hours.
            </p>

            <form className="space-y-5" onSubmit={onSubmit} noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    type="text"
                    placeholder="Your name"
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    type="email"
                    placeholder="you@email.com"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" htmlFor="subject">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={onChange}
                  type="text"
                  placeholder="Reservation, catering, feedback..."
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows="6"
                  placeholder="Write your message..."
                  className={`${inputClass} resize-none`}
                  required
                />
              </div>

              {status === "error" ? (
                <p className="text-sm text-chili" role="alert">
                  Please fill in your name, email, and message.
                </p>
              ) : null}

              {status === "success" ? (
                <p className="text-sm text-olive" role="status">
                  Thank you — your message has been received. We&apos;ll be in touch soon.
                </p>
              ) : null}

              <PrimaryButton type="submit" className="w-full sm:w-auto rounded-xl">
                Send Message
              </PrimaryButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
