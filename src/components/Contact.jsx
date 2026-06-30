import { Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

const initialFormData = {
  name: "",
  email: "",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(initialFormData);
  const [submitState, setSubmitState] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    if (!endpoint) {
      setSubmitState("error");
      setStatusMessage(
        "The contact form is not configured yet. Please email me directly.",
      );
      return;
    }

    setSubmitState("submitting");
    setStatusMessage("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          _subject: `Portfolio contact from ${formData.name}`,
        }),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setFormData(initialFormData);
      setSubmitState("success");
      setStatusMessage("Thanks! Your message has been sent successfully.");
    } catch {
      setSubmitState("error");
      setStatusMessage(
        "I could not send your message. Please try again or email me directly.",
      );
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 bg-white py-24">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Get In Touch
            </h2>
            <div className="mx-auto mb-6 h-1 w-20 bg-emerald-500"></div>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              Have a full-time opportunity, project, or collaboration in mind?
              Feel free to reach out.
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h3 className="mb-6 text-2xl font-bold text-slate-900">
                Contact Information
              </h3>

              <div className="mb-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100">
                    <Mail className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold text-slate-900">Email</h4>
                    <a
                      href="mailto:beereddyvenugopalreddy2@gmail.com"
                      className="break-all text-slate-600 transition-colors hover:text-emerald-600"
                    >
                      beereddyvenugopalreddy2@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100">
                    <MapPin className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold text-slate-900">
                      Location
                    </h4>
                    <p className="text-slate-600">
                      Andhra Pradesh, India (Open to Remote)
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-8 text-white">
                <h4 className="mb-3 text-xl font-bold">
                  Let&apos;s Build Something Meaningful
                </h4>
                <p className="text-emerald-50">
                  I&apos;m actively looking for full-time software engineering
                  roles across frontend, full-stack, and backend development.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-slate-900"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-slate-900"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-slate-900"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="Tell me about the opportunity..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 py-3 font-medium text-white transition-all hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-5 w-5" />
                  {submitState === "submitting"
                    ? "Sending..."
                    : "Send Message"}
                </button>

                {statusMessage && (
                  <p
                    className={`text-sm ${
                      submitState === "success"
                        ? "text-emerald-700"
                        : "text-red-600"
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {statusMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
