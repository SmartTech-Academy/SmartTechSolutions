import { useRef, useState } from "react";

import { postToBackend, getFormRenderedAt } from "@/helper/api";
import Honeypot from "@/my_components/_Global/Honeypot";
import FormAlert from "@/my_components/_Global/FormAlert";
import AltchaWidget from "@/my_components/_Global/AltchaWidget";

const INITIAL_FORM_STATE = {
  referrer_name: "",
  referrer_phone: "",
  business_name: "",
  business_contact: "",
};

const ReferralForm = () => {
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

    const result = await postToBackend("/referral", {
      ...formData,
      website: honeypot,
      form_rendered_at: formRenderedAt.current,
      altcha: altchaPayload,
    });

    if (result.ok) {
      setSubmitState({
        status: "success",
        message: result.message || "Thanks for the referral! Our team will reach out to them shortly.",
      });
      setFormData(INITIAL_FORM_STATE);
      setHoneypot("");
      formRenderedAt.current = getFormRenderedAt();
    } else {
      setSubmitState({ status: "error", message: result.message });
    }

    setAltchaPayload(null);
    setCaptchaKey((k) => k + 1);
  };

  const showCaptcha = Boolean(formData.business_name.trim());

  return (
    <div className="rbt-enquiry-form">
      <form className="rainbow-dynamic-form" onSubmit={handleSubmit} noValidate>
        <Honeypot value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />

        <div className="row g-4">
          <div className="col-md-6">
            <div className="form-group form-group-premium">
              <label htmlFor="referral-name" className="form-label-premium">Your Name <span className="rbt-required">*</span></label>
              <input
                name="referrer_name"
                id="referral-name"
                type="text"
                placeholder="Your full name"
                required
                value={formData.referrer_name}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="col-md-6">
            <div className="form-group form-group-premium">
              <label htmlFor="referral-phone" className="form-label-premium">Your Phone <span className="rbt-required">*</span></label>
              <input
                name="referrer_phone"
                id="referral-phone"
                type="tel"
                placeholder="2348030000000"
                required
                value={formData.referrer_phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="col-md-6">
            <div className="form-group form-group-premium">
              <label htmlFor="referral-business" className="form-label-premium">Business You&apos;re Introducing <span className="rbt-required">*</span></label>
              <input
                name="business_name"
                id="referral-business"
                type="text"
                placeholder="Business name"
                required
                value={formData.business_name}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="col-md-6">
            <div className="form-group form-group-premium">
              <label htmlFor="referral-contact" className="form-label-premium">Contact Person at That Business</label>
              <input
                name="business_contact"
                id="referral-contact"
                type="text"
                placeholder="Name (optional)"
                value={formData.business_contact}
                onChange={handleChange}
              />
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
                {submitState.status === "submitting" ? "Sending..." : "Submit Referral"}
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

export default ReferralForm;
