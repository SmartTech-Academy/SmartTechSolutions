import { useRef, useState } from "react";

import { postToBackend, getFormRenderedAt } from "@/helper/api";
import Honeypot from "@/my_components/_Global/Honeypot";
import FormAlert from "@/my_components/_Global/FormAlert";
import AltchaWidget from "@/my_components/_Global/AltchaWidget";

const NEED_OPTIONS = [
  "ERP (Odoo or Dynamics 365)",
  "MVP",
  "Web or mobile app",
  "Other",
];

const INITIAL_FORM_STATE = { name: "", phone: "", company: "", need: "" };

/**
 * Short, 4-field lead-capture form (Name, Phone/WhatsApp, Company, What do
 * you need?) embedded on the homepage and every /solutions and /services
 * page, a much lower-commitment alternative to the full contact form.
 * `source` identifies which page it was submitted from in the admin email.
 */
const EnquiryForm = ({ source }) => {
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

  return (
    <div className="rbt-enquiry-form">
      <div className="rbt-enquiry-form__head">
        <span className="rbt-enquiry-form__badge">Quick enquiry</span>
        <h4 className="title">Tell us what you need, we&apos;ll reach out fast</h4>
      </div>

      <form className="rainbow-dynamic-form" onSubmit={handleSubmit} noValidate>
        <Honeypot value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />

        <div className="row g-4">
          <div className="col-md-6">
            <div className="form-group form-group-premium">
              <label htmlFor={`enquiry-name-${source}`} className="form-label-premium">Name <span className="rbt-required">*</span></label>
              <input
                name="name"
                id={`enquiry-name-${source}`}
                type="text"
                placeholder="Your full name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="col-md-6">
            <div className="form-group form-group-premium">
              <label htmlFor={`enquiry-phone-${source}`} className="form-label-premium">Phone or WhatsApp <span className="rbt-required">*</span></label>
              <input
                name="phone"
                id={`enquiry-phone-${source}`}
                type="tel"
                placeholder="2348030000000"
                required
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="col-md-6">
            <div className="form-group form-group-premium">
              <label htmlFor={`enquiry-company-${source}`} className="form-label-premium">Company</label>
              <input
                name="company"
                id={`enquiry-company-${source}`}
                type="text"
                placeholder="Your company (optional)"
                value={formData.company}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="col-md-6">
            <div className="form-group form-group-premium">
              <label htmlFor={`enquiry-need-${source}`} className="form-label-premium">What do you need? <span className="rbt-required">*</span></label>
              <select
                name="need"
                id={`enquiry-need-${source}`}
                required
                value={formData.need}
                onChange={handleChange}
              >
                <option value="" disabled>Select one</option>
                {NEED_OPTIONS.map((option) => (
                  <option value={option} key={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {showCaptcha && (
          <div className="d-flex justify-content-start mt--20">
            <AltchaWidget
              key={captchaKey}
              onVerified={(payload) => setAltchaPayload(payload)}
              onReset={() => setAltchaPayload(null)}
            />
          </div>
        )}

        <div className="form-submit-group mt--20">
          <button
            type="submit"
            className="rbt-btn btn-md btn-gradient hover-icon-reverse"
            disabled={submitState.status === "submitting" || !showCaptcha || !altchaPayload}
          >
            <span className="icon-reverse-wrapper">
              <span className="btn-text">
                {submitState.status === "submitting" ? "Sending..." : "Send Enquiry"}
              </span>
              <span className="btn-icon"><i className="feather-arrow-right"></i></span>
              <span className="btn-icon"><i className="feather-arrow-right"></i></span>
            </span>
          </button>
          <FormAlert status={submitState.status} message={submitState.message} />
        </div>
      </form>
    </div>
  );
};

export default EnquiryForm;
