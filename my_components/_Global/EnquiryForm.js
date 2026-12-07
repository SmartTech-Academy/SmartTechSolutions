import { useRef, useState } from "react";
import Image from "next/image";

import { postToBackend, getFormRenderedAt } from "@/helper/api";
import Honeypot from "@/my_components/_Global/Honeypot";
import FormAlert from "@/my_components/_Global/FormAlert";
import AltchaWidget from "@/my_components/_Global/AltchaWidget";

// Same list as the Service dropdown on /book-appointment
// (my_components/_BookAppointment/BookAppointment.js SERVICE_OPTIONS), kept
// in sync by hand since the two forms post to different backend shapes, but
// reordered so ERP, MVP, web and mobile (management's top 3 priorities) lead
// instead of sitting mid-list.
const NEED_OPTIONS = [
  "ERP / CRM Solution Implementation",
  "MVP Development",
  "Web Application Development",
  "Mobile Application Development",
  "AI Development and Automations",
  "Blockchain Development",
  "Product Design (UI/UX)",
  "Game Development",
  "Cybersecurity Services",
  "Audit & Consultancy",
  "Support & Maintenance",
  "Something else",
];

// Photo by Creatopy on Unsplash (free Unsplash License):
// https://unsplash.com/photos/a-group-of-people-sitting-around-a-table-with-laptops-E3LsanLgkLM
const MEDIA_IMAGE = "https://images.unsplash.com/photo-1702047149248-a6049168d2a8?q=85&w=1600&auto=format&fit=crop";

const MEDIA_POINTS = [
  "Reviewed by a senior engineer, not a sales rep",
  "A clear, itemized quote, no generic packages",
  "We reply within one business day",
];

const INITIAL_FORM_STATE = { name: "", phone: "", company: "", need: "" };

/**
 * Short, 4-field lead-capture form (Name, Phone/WhatsApp, Company, What do
 * you need?) embedded on the homepage and every /solutions and /services
 * page, a much lower-commitment alternative to the full contact form.
 * `source` identifies which page it was submitted from in the admin email.
 * `variant="split"` (homepage only) adds the photo side panel; every other
 * placement uses the plain card so mid-page sections don't balloon with a
 * full photo panel of their own.
 */
const EnquiryForm = ({ source, variant = "card" }) => {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [honeypot, setHoneypot] = useState("");
  const [submitState, setSubmitState] = useState({ status: null, message: "" });
  const [altchaPayload, setAltchaPayload] = useState(null);
  const [captchaKey, setCaptchaKey] = useState(0);
  const formRenderedAt = useRef(getFormRenderedAt());

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitState.status === "submitting") return;

    if (!altchaPayload) {
      setSubmitState({ status: "error", message: "Please complete the captcha first." });
      return;
    }

    setSubmitState({ status: "submitting", message: "" });

    const result = await postToBackend("/enquiry", {
      name: formData.name,
      phone: formData.phone,
      company: formData.company,
      need: formData.need,
      source,
      website: honeypot,
      form_rendered_at: formRenderedAt.current,
      altcha: altchaPayload,
    });

    if (result.ok) {
      setSubmitState({
        status: "success",
        message: result.message || "Thanks! Our team will get back to you within one business day.",
      });
      setFormData(INITIAL_FORM_STATE);
      setHoneypot("");
      formRenderedAt.current = getFormRenderedAt();

      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", { event_category: "engagement", event_label: source });
      }
    } else {
      setSubmitState({ status: "error", message: result.message });
    }

    setAltchaPayload(null);
    setCaptchaKey((k) => k + 1);
  };

  const showCaptcha = Boolean(formData.need);

  const formPanel = (
    <div className="rbt-enquiry-md__panel">
      <span className="rbt-enquiry-md__badge">Quick enquiry</span>
      <h3 className="rbt-enquiry-md__title">Tell us what you need, we&apos;ll reach out fast</h3>

      <form className="rbt-enquiry-md__form" onSubmit={handleSubmit} noValidate>
        <Honeypot value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />

        <div className="rbt-md-field">
          <input
            name="name"
            id={`enquiry-name-${source}`}
            type="text"
            placeholder=" "
            required
            value={formData.name}
            onChange={handleChange}
          />
          <label htmlFor={`enquiry-name-${source}`}>Name <span className="rbt-required">*</span></label>
        </div>

        <div className="rbt-enquiry-md__row">
          <div className="rbt-md-field">
            <input
              name="phone"
              id={`enquiry-phone-${source}`}
              type="tel"
              placeholder=" "
              required
              value={formData.phone}
              onChange={handleChange}
            />
            <label htmlFor={`enquiry-phone-${source}`}>Phone or WhatsApp <span className="rbt-required">*</span></label>
          </div>

          <div className="rbt-md-field">
            <input
              name="company"
              id={`enquiry-company-${source}`}
              type="text"
              placeholder=" "
              value={formData.company}
              onChange={handleChange}
            />
            <label htmlFor={`enquiry-company-${source}`}>Company</label>
          </div>
        </div>

        <div className="rbt-md-field rbt-md-field--select">
          <select
            name="need"
            id={`enquiry-need-${source}`}
            required
            value={formData.need}
            onChange={handleChange}
          >
            <option value="" disabled></option>
            {NEED_OPTIONS.map((option) => (
              <option value={option} key={option}>{option}</option>
            ))}
          </select>
          <label htmlFor={`enquiry-need-${source}`}>What do you need? <span className="rbt-required">*</span></label>
          <i className="feather-chevron-down rbt-md-field__chevron" aria-hidden="true"></i>
        </div>

        {showCaptcha && (
          <div className="rbt-enquiry-md__captcha">
            <AltchaWidget
              key={captchaKey}
              onVerified={(payload) => setAltchaPayload(payload)}
              onReset={() => setAltchaPayload(null)}
            />
          </div>
        )}

        <div className="rbt-enquiry-md__submit">
          <button
            type="submit"
            className="rbt-md-button"
            disabled={submitState.status === "submitting" || !showCaptcha || !altchaPayload}
          >
            {submitState.status === "submitting" ? "Sending..." : "Send Enquiry"}
            <i className="feather-arrow-right" aria-hidden="true"></i>
          </button>
          <FormAlert status={submitState.status} message={submitState.message} />
        </div>
      </form>
    </div>
  );

  if (variant !== "split") {
    return <div className="rbt-enquiry-md rbt-enquiry-md--card">{formPanel}</div>;
  }

  return (
    <div className="rbt-enquiry-md rbt-enquiry-md--split">
      <div className="rbt-enquiry-md__media">
        <Image
          src={MEDIA_IMAGE}
          alt="SmartTech Solutions team reviewing a project together"
          fill
          sizes="(max-width: 991px) 100vw, 50vw"
          quality={90}
          className="rbt-enquiry-md__media-img"
        />
        <span className="rbt-enquiry-md__media-overlay" aria-hidden="true" />
        <div className="rbt-enquiry-md__media-content">
          <span className="rbt-enquiry-md__media-eyebrow">Let&apos;s build something great</span>
          <ul className="rbt-enquiry-md__media-points">
            {MEDIA_POINTS.map((point) => (
              <li key={point}>
                <i className="feather-check-circle" aria-hidden="true"></i> {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {formPanel}
    </div>
  );
};

export default EnquiryForm;
