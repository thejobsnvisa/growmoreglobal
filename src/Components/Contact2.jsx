import img from "../assets/img20.png";
import { useState, useRef } from "react";

import {
  getCountries,
  getCountryCallingCode,
} from "react-phone-number-input";

import PhoneInput from "react-phone-number-input/input";
import en from "react-phone-number-input/locale/en";
import flags from "react-phone-number-input/flags";

import ReCAPTCHA from "react-google-recaptcha";
import { ChevronDown } from "lucide-react";
import { toast } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import "react-phone-number-input/style.css";

/* =========================================================
   CUSTOM COUNTRY SELECT
   ========================================================= */

const CountrySelect = ({ value, onChange }) => {
  const selectedCountry = value || "IN";
  const Flag = flags[selectedCountry];

  return (
    <div className="relative h-full w-full">
      <select
        value={selectedCountry}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Select country"
        className="absolute inset-0 z-20 h-full w-full cursor-pointer appearance-none opacity-0"
      >
        {getCountries().map((country) => (
          <option key={country} value={country}>
            {en[country]} +{getCountryCallingCode(country)}
          </option>
        ))}
      </select>

      <div className="pointer-events-none flex h-full w-full items-center gap-2 px-3">
        {Flag && (
          <Flag
            title={en[selectedCountry]}
            className="h-[16px] w-[24px] shrink-0 overflow-hidden rounded-[2px] object-cover"
          />
        )}

        <span className="whitespace-nowrap text-[12px] font-medium text-[#333]">
          +{getCountryCallingCode(selectedCountry)}
        </span>

        <ChevronDown
          size={14}
          className="ml-auto shrink-0 text-[#34506d]"
        />
      </div>
    </div>
  );
};

/* =========================================================
   COMPONENT
   ========================================================= */

const Contact2 = () => {
  const recaptchaRef = useRef(null);

  // Detect React Snap / headless prerendering.
  const isPrerendering =
    typeof navigator !== "undefined" &&
    /ReactSnap|HeadlessChrome/i.test(navigator.userAgent);

  const recaptchaSiteKey =
    import.meta.env.VITE_RECAPTCHA_SITE_KEY ||
    "6LdQnKYtAAAAAJkOhWSSnhScrzUBMtq-k_REKsc3";

  const initialFormData = {
    name: "",
    email: "",
    phone: "",
    phoneCountry: "IN",
    inquiry: "",
    country: "",
    comments: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [statusMessage, setStatusMessage] = useState({
    type: "",
    text: "",
  });

  /* =========================================================
     INPUT HANDLERS
     ========================================================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePhoneCountryChange = (newCountry) => {
    setFormData((prev) => ({
      ...prev,
      phoneCountry: newCountry,
      phone: "",
    }));
  };

  const handlePhoneChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      phone: value || "",
    }));
  };

  /* =========================================================
     CAPTCHA HANDLER
     ========================================================= */

  const handleCaptchaChange = (token) => {
    if (token) {
      setStatusMessage({
        type: "",
        text: "",
      });
    }
  };

  /* =========================================================
     FORM SUBMIT
     ========================================================= */

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatusMessage({
      type: "",
      text: "",
    });

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      toast.error(
        "Please fill in your name, email and contact number."
      );
      return;
    }

    if (
      !formData.inquiry.trim() ||
      !formData.country.trim()
    ) {
      toast.error(
        "Please select an inquiry type and destination country."
      );
      return;
    }

    /* =======================================================
       RECAPTCHA
       ======================================================= */

    const captchaToken = recaptchaRef.current
      ? recaptchaRef.current.getValue()
      : null;

    if (recaptchaSiteKey && !captchaToken) {
      toast.warn("Please verify the captcha");
      return;
    }

    setIsSubmitting(true);

    try {
      /* =====================================================
         PHONE NUMBER
         ===================================================== */

      const callingCode =
        getCountryCallingCode(
          formData.phoneCountry
        );

      const fullPhoneNumber = formData.phone
        ? `+${callingCode}${formData.phone.replace(
            `+${callingCode}`,
            ""
          )}`
        : "";

      /* =====================================================
         API PAYLOAD
         ===================================================== */

      const payload = {
        name: formData.name,
        email: formData.email,
        phone: fullPhoneNumber,
        visaType:
          formData.inquiry || "General Inquiry",
        message:
          `[Destination Country: ${
            formData.country || "Not Specified"
          }] ${formData.comments}`.trim(),
        captchaToken,
        source: "Website Hero Form",
      };

      const apiBaseUrl =
        "https://global-nine-orpin.vercel.app";

      const response = await fetch(
        `${apiBaseUrl}/api/lead`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      /* =====================================================
         RESPONSE
         ===================================================== */

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
          result.error ||
          "Submission failed"
        );
      }

      /* =====================================================
         SUCCESS
         ===================================================== */

      // Send GA4 event only after successful API submission
      if (typeof window.gtag === "function") {
        window.gtag("event", "form_submit", {
          form_name: "Website Hero Form",
          form_type: "lead_form",
          visa_type: formData.inquiry,
        });
      }

      alert("Thank you! Our team will contact you shortly.");

      e.target.reset();
      setFormData(initialFormData);
      recaptchaRef.current?.reset();
    } catch (err) {
      console.error(
        "Form Submission Error:",
        err
      );

      const message =
        err.message ||
        "An error occurred while submitting your request. Please try again later.";

      toast.error(message);

      setStatusMessage({
        type: "error",
        text: message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================================================
     JSX
     ========================================================= */

  return (
    <div
      className="flex w-full min-h-[727px] items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-12 sm:px-6 md:min-h-[900px] lg:min-h-[900px]"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)), url(${img})`,
      }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        {/* FAQ SECTION */}

        <section className="w-full max-w-[600px]" aria-labelledby="faq-heading">
          <h2
            id="faq-heading"
            className="mb-3 mt-[-250px] w-[320px] text-[40px] leading-tight text-cyan-700 sm:text-[34px]"
          >
            <span className="text-[40px] text-cyan-700">Frequently Ask</span> <span className="text-[#5B9E7D] font-semibold text-[60px]">Question</span>
          </h2>

          <div className="space-y-3">
            <details className="group rounded-[12px] border border-white/80 bg-white/70 px-5 py-4 backdrop-blur-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14px] font-semibold text-[#214c83]">
                Which country is best for studying abroad?
                <ChevronDown
                  size={18}
                  className="shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="pt-3 text-[13px] leading-6 text-[#34506d]">
                It depends on your course, budget, marks and career plan. We compare countries such as Australia, Canada, the UK, New Zealand, Germany, France, Dubai and the USA for your profile before you choose.
              </p>
            </details>

            <details className="group rounded-[12px] border border-white/80 bg-white/70 px-5 py-4 backdrop-blur-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14px] font-semibold text-[#214c83]">
                What documents do I need for a student visa?
                <ChevronDown
                  size={18}
                  className="shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="pt-3 text-[13px] leading-6 text-[#34506d]">
                Most countries ask for a passport, an offer or enrolment letter, academic records, English results, proof of funds and a statement about your study plan. The exact list changes by country.
              </p>
            </details>

            <details className="group rounded-[12px] border border-white/80 bg-white/70 px-5 py-4 backdrop-blur-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14px] font-semibold text-[#214c83]">
                Can I study abroad with a study gap or low marks?
                <ChevronDown
                  size={18}
                  className="shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="pt-3 text-[13px] leading-6 text-[#34506d]">
                Often, yes. Many institutions accept applicants with a gap or lower marks if the gap is explained and supported with documents. Your counsellor will tell you which options are realistic.
              </p>
            </details>

            <details className="group rounded-[12px] border border-white/80 bg-white/70 px-5 py-4 backdrop-blur-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14px] font-semibold text-[#214c83]">
                When should I start my application?
                <ChevronDown
                  size={18}
                  className="shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="pt-3 text-[13px] leading-6 text-[#34506d]">
                Start 6 to 9 months before your intake. That gives you time for the English test, offers, funds and the visa application.
              </p>
            </details>
          </div>
        </section>

        <div
          className="w-full max-w-[456px] rounded-[20px] p-[16px] sm:p-[30px] lg:mt-[-200px] lg:mb-0 mb-40"
          style={{
            backgroundColor: "#FFFFFFA8",
            boxShadow: "0px 0px 24px 4px #B2AFAF40",
            backdropFilter: "blur(4px)",
          }}
        >
          <h2 className="mb-4 text-center text-[16px] font-bold text-teal-800 sm:text-[18px]">
            Still have doubt ? Get in touch with us
          </h2>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-3"
          >
          {/* NAME AND EMAIL */}

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="h-[36px] w-full rounded-[9px] border border-[#e0e4e8] bg-white px-4 text-[12px] text-sky-800 outline-none transition placeholder:text-gray-400 focus:border-[#69b99e]"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="h-[36px] w-full rounded-[9px] border border-[#e0e4e8] bg-white px-4 text-[12px] text-sky-800 outline-none transition placeholder:text-gray-400 focus:border-[#69b99e]"
            />
          </div>

          {/* PHONE NUMBER */}

          <div className="flex w-full gap-2">
            <div className="h-[36px] w-[115px] shrink-0 rounded-[9px] border border-[#e0e4e8] bg-white sm:w-[120px]">
              <CountrySelect
                value={formData.phoneCountry}
                onChange={handlePhoneCountryChange}
              />
            </div>

            <div className="min-w-0 flex-1">
              <PhoneInput
                country={formData.phoneCountry}
                value={formData.phone}
                onChange={handlePhoneChange}
                placeholder="Contact Number"
                required
                className="phone-number-input h-[36px] w-full rounded-[9px] border border-[#e0e4e8] bg-white px-4 text-[12px] text-[#333] outline-none transition placeholder:text-gray-400 focus:border-[#69b99e]"
              />
            </div>
          </div>

          {/* INQUIRY TYPE */}

          <div className="relative">
            <select
              name="inquiry"
              value={formData.inquiry}
              onChange={handleChange}
              required
              className={`h-[36px] w-full appearance-none rounded-[9px] border border-[#e0e4e8] bg-white px-4 text-[12px] outline-none focus:border-[#69b99e] ${
                formData.inquiry
                  ? "text-sky-800"
                  : "text-gray-400"
              }`}
            >
              <option value="">Inquiry for</option>
              <option value="Student Visa">Student Visa</option>
              <option value="Work Visa">Work Visa</option>
              <option value="Visitor Visa">Visitor Visa</option>
              <option value="Migration">Migration</option>
            </select>

            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#34506d]"
            />
          </div>

          {/* DESTINATION COUNTRY */}

          <div className="relative">
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
              className={`h-[36px] w-full appearance-none rounded-[9px] border border-[#e0e4e8] bg-white px-4 text-[12px] outline-none focus:border-[#69b99e] ${
                formData.country
                  ? "text-sky-800"
                  : "text-gray-400"
              }`}
            >
              <option value="">Country</option>
              <option value="Australia">Australia</option>
              <option value="New Zealand">New Zealand</option>
              <option value="Dubai">Dubai</option>
              <option value="Germany">Germany</option>
              <option value="USA">USA</option>
              <option value="Georgia">Georgia</option>
              <option value="Russia">Russia</option>
              <option value="France">France</option>
              <option value="Europe">Europe</option>
              <option value="Singapore">Singapore</option>
              <option value="Canada">Canada</option>
              <option value="United Kingdom">United Kingdom</option>
            </select>

            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#34506d]"
            />
          </div>

          {/* COMMENTS */}

          <textarea
            name="comments"
            placeholder="Your Comments"
            value={formData.comments}
            onChange={handleChange}
            rows="2"
            className="min-h-[60px] w-full resize-none rounded-[10px] border border-[#e0e4e8] bg-white px-4 py-2 text-[12px] text-sky-800 outline-none placeholder:text-gray-400 focus:border-[#69b99e]"
          />

          {/* RECAPTCHA - DISABLED DURING PRERENDERING */}

          {!isPrerendering && (
            <div className="flex justify-center overflow-x-auto py-1">
              <ReCAPTCHA
                sitekey={recaptchaSiteKey}
                ref={recaptchaRef}
                onChange={handleCaptchaChange}
              />
            </div>
          )}

          {/* STATUS MESSAGE */}

          {statusMessage.text && (
            <div
              className={`rounded-md p-2 text-center text-[12px] font-medium ${
                statusMessage.type === "success"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {statusMessage.text}
            </div>
          )}

          {/* SUBMIT BUTTON */}

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="pointer-events-auto flex h-[42px] w-[140px] items-center justify-center rounded-full bg-[#214c83] text-[14px] font-semibold text-white transition hover:bg-[#173f68] disabled:cursor-not-allowed disabled:opacity-70 sm:h-[45px] sm:w-[150px]"
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
};

export default Contact2;