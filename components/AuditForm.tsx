"use client";

import { FormEvent, useEffect, useState, useSyncExternalStore } from "react";
import {
  FORM_TIMEOUT_MS,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
  getIndustry,
  industries,
  isIndustryId,
  parseBudget,
  site,
} from "@/lib/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormState = {
  name: string;
  company: string;
  email: string;
  category: string;
  businessType: string;
  serviceArea: string;
  budget: string;
  notes: string;
  honey: string;
};

const emptyForm: FormState = {
  name: "",
  company: "",
  email: "",
  category: "",
  businessType: "",
  serviceArea: "",
  budget: "",
  notes: "",
  honey: "",
};

function readPrefill(category: string | null, budget: string | null) {
  const parsedBudget = parseBudget(budget);
  return {
    category: category && isIndustryId(category) ? category : "",
    budget: parsedBudget ? String(parsedBudget) : "",
  };
}

function Field({
  label,
  name,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  hint,
  required = true,
  textarea = false,
}: {
  label: string;
  name: keyof FormState;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  hint?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const id = `audit-${name}`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {textarea ? (
        <textarea
          id={id}
          name={name}
          rows={4}
          required={required}
          value={value}
          aria-invalid={error ? true : undefined}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          value={value}
          aria-invalid={error ? true : undefined}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {hint ? <p className="hint">{hint}</p> : null}
      {error ? <p className="field-error">{error}</p> : null}
    </div>
  );
}

export function AuditForm() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);
  const [prefilled, setPrefilled] = useState(false);
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = readPrefill(params.get("category"), params.get("budget"));
    if (initial.category || initial.budget) {
      setForm((current) => ({
        ...current,
        category: initial.category || current.category,
        budget: initial.budget || current.budget,
      }));
      setPrefilled(true);
    }

    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<{ category?: string; budget?: string }>).detail;
      const next = readPrefill(detail?.category ?? null, detail?.budget ?? null);
      setForm((current) => ({
        ...current,
        category: next.category || current.category,
        budget: next.budget || current.budget,
      }));
      if (next.category || next.budget) setPrefilled(true);
    };

    window.addEventListener("metroreach:prefill", onPrefill);
    return () => window.removeEventListener("metroreach:prefill", onPrefill);
  }, []);

  const update = (name: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (form.honey.trim() !== "") {
      setStatus("sent");
      return;
    }

    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    const name = form.name.trim();
    const company = form.company.trim();
    const email = form.email.trim();
    const category = form.category.trim();
    const businessType = form.businessType.trim();
    const serviceArea = form.serviceArea.trim();
    const notes = form.notes.trim();

    if (name.length < 2) nextErrors.name = "Enter your name.";
    else if (name.length > 80) nextErrors.name = "Name is too long.";
    if (company.length < 2) nextErrors.company = "Enter your company name.";
    else if (company.length > 120) nextErrors.company = "Company name is too long.";
    if (!EMAIL_RE.test(email) || email.length > 120) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!isIndustryId(category)) nextErrors.category = "Choose a business category.";
    if (businessType.length < 2) nextErrors.businessType = "Enter your industry or business type.";
    else if (businessType.length > 120) nextErrors.businessType = "Business type is too long.";
    if (serviceArea.length < 2) nextErrors.serviceArea = "Enter the cities or market you serve.";
    else if (serviceArea.length > 120) nextErrors.serviceArea = "Service area is too long.";
    if (form.budget.trim() !== "" && parseBudget(form.budget) === null) {
      nextErrors.budget = "Enter a monthly ad budget from $500 to $20,000, or leave it blank.";
    }
    if (notes.length > 1200) nextErrors.notes = "Keep notes under 1,200 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), FORM_TIMEOUT_MS);
    const categoryName = getIndustry(category)?.name ?? category;

    try {
      const formData = new FormData();
      formData.set("access_key", WEB3FORMS_ACCESS_KEY);
      formData.set("subject", "MetroReach Group written audit request");
      formData.set("from_name", name);
      formData.set("name", name);
      formData.set("company", company);
      formData.set("email", email);
      formData.set("category", categoryName);
      formData.set("businessType", businessType);
      formData.set("serviceArea", serviceArea);
      formData.set("monthlyAdBudget", form.budget.trim() || "Not specified");
      formData.set("notes", notes);
      formData.set(
        "message",
        [
          `Company: ${company}`,
          `Category: ${categoryName}`,
          `Business type: ${businessType}`,
          `Service area: ${serviceArea}`,
          `Monthly ad budget: ${form.budget.trim() || "Not specified"}`,
          `Work wanted: ${notes || "Not specified"}`,
        ].join("\n"),
      );
      formData.set("botcheck", form.honey);

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
        signal: controller.signal,
      });
      const result = (await response.json().catch(() => null)) as
        | { success?: boolean | string }
        | null;
      if (!(response.ok && (result?.success === true || result?.success === "true"))) {
        throw new Error("Web3Forms rejected the request");
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  }

  if (status === "sent") {
    return (
      <div className="success" role="status">
        <p className="eyebrow">Request received</p>
        <h2>The audit request was sent.</h2>
        <p>
          MetroReach Group replies by email within 24 hours. There is no sales call. If you
          need to add a detail, write to {site.email}.
        </p>
      </div>
    );
  }

  return (
    <form
      className="form-card"
      id="audit-form"
      action={WEB3FORMS_ENDPOINT}
      method="POST"
      onSubmit={onSubmit}
      noValidate={hydrated}
    >
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
      <input type="hidden" name="subject" value="MetroReach Group written audit request" />
      <div className="hp" aria-hidden="true">
        <label htmlFor="company-website">Company website</label>
        <input
          id="company-website"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          value={form.honey}
          onChange={(event) => update("honey", event.target.value)}
        />
      </div>
      {prefilled ? (
        <p className="prefill-banner">
          Planner details are filled in below. You can change the category or budget before
          sending.
        </p>
      ) : null}
      <div className="form-row">
        <Field
          label="Your name"
          name="name"
          value={form.name}
          error={errors.name}
          autoComplete="name"
          onChange={(value) => update("name", value)}
        />
        <Field
          label="Company"
          name="company"
          value={form.company}
          error={errors.company}
          autoComplete="organization"
          onChange={(value) => update("company", value)}
        />
      </div>
      <Field
        label="Email"
        name="email"
        type="email"
        value={form.email}
        error={errors.email}
        autoComplete="email"
        onChange={(value) => update("email", value)}
      />
      <div className="form-row">
        <div className="field">
          <label htmlFor="audit-category">Business category</label>
          <select
            id="audit-category"
            name="category"
            required
            value={form.category}
            aria-invalid={errors.category ? true : undefined}
            onChange={(event) => update("category", event.target.value)}
          >
            <option value="">Choose a category</option>
            {industries.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
          {errors.category ? <p className="field-error">{errors.category}</p> : null}
        </div>
        <Field
          label="Monthly ad budget"
          name="budget"
          value={form.budget}
          error={errors.budget}
          hint="Optional. $500 to $20,000 if you already have a figure."
          required={false}
          onChange={(value) => update("budget", value)}
        />
      </div>
      <Field
        label="Industry or business type"
        name="businessType"
        value={form.businessType}
        error={errors.businessType}
        hint="Write it in your own words. For example, commercial cleaning, family law, or fleet maintenance."
        onChange={(value) => update("businessType", value)}
      />
      <Field
        label="Service area"
        name="serviceArea"
        value={form.serviceArea}
        error={errors.serviceArea}
        hint="Cities, counties, regions, or the market you actually serve."
        onChange={(value) => update("serviceArea", value)}
      />
      <Field
        label="Work you want more of"
        name="notes"
        value={form.notes}
        error={errors.notes}
        required={false}
        textarea
        onChange={(value) => update("notes", value)}
      />
      {status === "error" ? (
        <div className="form-alert" role="alert">
          <p>
            The request did not go through. Email {site.email} directly and include the
            business type and service area.
          </p>
          <div className="email-copy">
            <code>{site.email}</code>
            <button
              className="button button-ghost"
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(site.email);
                  setCopied(true);
                } catch {
                  setCopied(false);
                }
              }}
            >
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>
        </div>
      ) : null}
      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <span className="spinner" aria-hidden="true" />
            Sending request
          </>
        ) : (
          "Request the written audit"
        )}
      </button>
      <p className="hint">No sales calls. Written audits in 24 hours.</p>
    </form>
  );
}
