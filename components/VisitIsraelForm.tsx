"use client";

import { useState } from "react";

export type Audience = "church-leaders" | "young-adults" | "general";

interface VisitIsraelFormProps {
  audience?: Audience;
  className?: string;
}

export default function VisitIsraelForm({
  audience = "general",
  className = "",
}: VisitIsraelFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    church: "",
    phone: "",
    message: "",
    audience,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Replace with your actual form submission endpoint
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className={`vi-form vi-form--sent ${className}`}>
        <span className="vi-form__sent-mark" aria-hidden="true">✓</span>
        <h3 className="vi-form__sent-title">Enquiry received</h3>
        <p className="vi-form__sent-body">
          Thank you — we&apos;ll be in touch within two working days to tell you
          more about the trip.
        </p>
        <style>{formStyles}</style>
      </div>
    );
  }

  return (
    <form
      className={`vi-form ${className}`}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="vi-form__row">
        <label className="vi-form__label">
          Full name <span aria-hidden="true">*</span>
          <input
            className="vi-form__input"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            autoComplete="name"
          />
        </label>

        <label className="vi-form__label">
          Email address <span aria-hidden="true">*</span>
          <input
            className="vi-form__input"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required
            autoComplete="email"
          />
        </label>
      </div>

      <div className="vi-form__row">
        <label className="vi-form__label">
          Church / organisation
          <input
            className="vi-form__input"
            type="text"
            name="church"
            value={form.church}
            onChange={handleChange}
            placeholder="St. Mary&apos;s, Bristol"
            autoComplete="organization"
          />
        </label>

        <label className="vi-form__label">
          Phone (optional)
          <input
            className="vi-form__input"
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+44 7700 000000"
            autoComplete="tel"
          />
        </label>
      </div>

      {audience === "general" && (
        <label className="vi-form__label vi-form__label--full">
          I am joining as a…
          <select
            className="vi-form__input vi-form__select"
            name="audience"
            value={form.audience}
            onChange={handleChange}
          >
            <option value="general">Please select</option>
            <option value="church-leaders">Church leader / pastor</option>
            <option value="young-adults">Young adult (18–35)</option>
            <option value="other">Other / couple / family</option>
          </select>
        </label>
      )}

      <label className="vi-form__label vi-form__label--full">
        Your message or questions
        <textarea
          className="vi-form__input vi-form__textarea"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us a little about yourself and what draws you to Israel…"
          rows={4}
        />
      </label>

      <button
        type="submit"
        className="vi-form__submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>

      <p className="vi-form__privacy">
        Your details are kept in complete confidence and never shared.
      </p>

      <style>{formStyles}</style>
    </form>
  );
}

const formStyles = `
  .vi-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .vi-form--sent {
    text-align: center;
    padding: 3rem 2rem;
    border: 1px solid rgba(0, 56, 168, 0.18);
    border-radius: 2px;
  }

  .vi-form__sent-mark {
    display: block;
    font-size: 2rem;
    color: #0038A8;
    margin-bottom: 1rem;
  }

  .vi-form__sent-title {
    font-family: var(--font-primary), serif;
    font-size: 1.4rem;
    font-weight: 900;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #0a0a0a;
    margin: 0 0 0.75rem;
  }

  .vi-form__sent-body {
    font-family: var(--font-manrope), sans-serif;
    font-size: 0.9rem;
    font-weight: 300;
    line-height: 1.8;
    color: #555555;
    margin: 0;
  }

  .vi-form__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
  }

  .vi-form__label {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    font-family: var(--font-manrope), sans-serif;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #555555;
  }

  .vi-form__label span { color: #0038A8; }

  .vi-form__label--full {
    grid-column: 1 / -1;
  }

  .vi-form__input {
    font-family: var(--font-manrope), sans-serif;
    font-size: 0.88rem;
    font-weight: 400;
    color: #0a0a0a;
    background: #ffffff;
    border: 1.5px solid rgba(0, 0, 0, 0.18);
    border-radius: 2px;
    padding: 0.7rem 1rem;
    outline: none;
    transition: border-color 0.2s;
    width: 100%;
    box-sizing: border-box;
    appearance: none;
  }

  .vi-form__input::placeholder {
    color: #aaaaaa;
    font-weight: 300;
  }

  .vi-form__input:focus {
    border-color: #0038A8;
  }

  .vi-form__select {
    cursor: pointer;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 1rem center;
    padding-right: 2.5rem;
  }

  .vi-form__textarea {
    resize: vertical;
    min-height: 110px;
    line-height: 1.6;
  }

  .vi-form__submit {
    align-self: flex-start;
    font-family: var(--font-manrope), sans-serif;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #ffffff;
    background: #0038A8;
    border: 1.5px solid #0038A8;
    border-radius: 2px;
    padding: 0.9rem 2.5rem;
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s;
  }
  .vi-form__submit:hover:not(:disabled) {
    background: #002870;
    border-color: #002870;
  }
  .vi-form__submit:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .vi-form__privacy {
    font-family: var(--font-manrope), sans-serif;
    font-size: 0.7rem;
    font-weight: 400;
    letter-spacing: 0.1em;
    color: #aaaaaa;
    margin: 0;
  }

  @media (max-width: 580px) {
    .vi-form__row {
      grid-template-columns: 1fr;
    }
    .vi-form__submit {
      align-self: stretch;
      text-align: center;
    }
  }
`;
