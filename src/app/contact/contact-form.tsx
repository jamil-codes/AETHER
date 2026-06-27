"use client";

import { useState } from "react";
import styles from "./page.module.css";

interface FormData {
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (submitted) {
    return (
      <div className={styles.success}>
        <h2 className={styles.successTitle}>Message sent!</h2>
        <p className={styles.successText}>
          Thanks for reaching out. We&rsquo;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <div className={styles.field}>
        <label htmlFor="name" className={styles.label}>Name *</label>
        <input
          id="name"
          type="text"
          className={styles.input}
          placeholder="Your name"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && <span id="name-error" className={styles.error}>{errors.name}</span>}
      </div>

      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>Email *</label>
        <input
          id="email"
          type="email"
          className={styles.input}
          placeholder="you@company.com"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && <span id="email-error" className={styles.error}>{errors.email}</span>}
      </div>

      <div className={styles.field}>
        <label htmlFor="company" className={styles.label}>Company</label>
        <input
          id="company"
          type="text"
          className={styles.input}
          placeholder="Your company"
          value={form.company}
          onChange={(e) => handleChange("company", e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="budget" className={styles.label}>Budget range</label>
        <select
          id="budget"
          className={`${styles.input} ${styles.select}`}
          value={form.budget}
          onChange={(e) => handleChange("budget", e.target.value)}
        >
          <option value="">Select a range</option>
          <option value="25-50k">$25K – $50K</option>
          <option value="50-100k">$50K – $100K</option>
          <option value="100-250k">$100K – $250K</option>
          <option value="250k+">$250K+</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="message" className={styles.label}>Tell us about your project *</label>
        <textarea
          id="message"
          className={`${styles.input} ${styles.textarea}`}
          placeholder="What are you building? What's the vision?"
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && <span id="message-error" className={styles.error}>{errors.message}</span>}
      </div>

      <button type="submit" className={styles.submit} disabled={submitting}>
        {submitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
