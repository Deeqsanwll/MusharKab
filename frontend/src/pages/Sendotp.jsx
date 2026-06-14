import React, { useState, useRef, useEffect } from "react";
import authhooks from "../hooks/Useauth";
import Token from "../store/Token";
import { useLocation } from "react-router-dom";
import { formattime } from "../services/ExactTime";
import Custombtn from "../components/Custombtn";
export default function VerificationPage() {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendTimer, setResendTimer] = useState(59);
  const [canResend, setCanResend] = useState(false);
  const [expiretoken, setexpiretoken] = useState(null);
  const [otptoken, setotptoken] = useState(null);
  const inputRefs = useRef([]);
  const { Verifyotp, signup } = authhooks();
  let data = useLocation().state;
  // Countdown timer logic for Resend Button
  useEffect(() => {
    inputRefs.current[0]?.focus();
    let interval = setInterval(() => {
      let { decoded, currentTime } = Token(data.sendotptoken) || null;
      let otptoken = decoded.exp - currentTime;
      if (otptoken) setotptoken(otptoken);

      let expiretoken = Token(data.expiretoken);
      let expireotp = expiretoken.decoded.exp - expiretoken.currentTime;
      if (expireotp) setexpiretoken(expireotp);
    }, 1000);
    return () => clearInterval(interval);
  }, [data]);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto-focus next input field
    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0 && inputRefs.current[index - 1]) {
        inputRefs.current[index - 1].focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1].focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    for (let i = 0; i < 6; i++) {
      if (pastedData[i]) newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);

    const focusIndex = Math.min(pastedData.length, 5);
    if (inputRefs.current[focusIndex]) {
      inputRefs.current[focusIndex].focus();
    }
  };

  const handleVerify = async (e, resend) => {
    e.preventDefault();
    const fullCode = otp.join("");
    if (!resend && fullCode.length < 6) return;

    let obj = { ...data, otp: Number(fullCode), resend };
    if (resend) {
      await signup(obj);
    } else {
      setIsSubmitting(true);
      await Verifyotp(obj);
    }

    setTimeout(() => {
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 antialiased font-sans px-4">
      {/* Main card wrapper */}
      <div className="relative z-10 w-full max-w-md bg-white border border-slate-100 rounded-3xl shadow-xl shadow-slate-200/50 p-5 sm:p-10">
        {/* Decorative Key Icon Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="h-14 w-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-4 shadow-inner">
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Two-step verification
          </h1>
          <p className="text-sm text-slate-500 mt-2 max-w-[280px]">
            We sent a 6-digit verification security code to your email address.
          </p>
        </div>

        {/* Verification Form */}
        <form onSubmit={handleVerify} className="space-y-6">
          <div className="flex justify-between gap-2 sm:gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                pattern="\d*"
                maxLength={1}
                value={digit}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={handlePaste}
                disabled={isSubmitting}
                className="w-full h-14 text-center text-xl font-bold bg-slate-50 border border-slate-200 text-slate-800 rounded-xl shadow-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:opacity-50 transition-all duration-200"
              />
            ))}
          </div>

          {/* Action Button */}
          <Custombtn
            keyboard="Verify Code"
            disable={isSubmitting || expiretoken <= 1}
            loading={isSubmitting}
            Input="Verifying..."
            space="h-[52px] rounded-xl text-xl font-medium "
          />
        </form>
        {/* Footer Text */}
        <div className="text-center mt-8 pt-6 border-t border-slate-100">
          <p className="text-sm text-slate-500">
            {expiretoken <= 1
              ? "Your OTP has expired. Please try again?"
              : "Didn't receive the code?"}{" "}
            {otptoken <= 1 ? (
              <button
                onClick={(e) => handleVerify(e, "resend")}
                className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline transition-colors focus:outline-none"
              >
                Resend code
              </button>
            ) : (
              <span className="font-medium text-slate-400">
                Resend in{" "}
                <span className="font-mono">{formattime(otptoken)}</span>
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
