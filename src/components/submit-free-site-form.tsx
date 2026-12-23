"use client";

import { FormEvent, useState } from "react";

const ALLFEEDS_ENDPOINT = "https://allfeeds.com/api/submit";
const NETLIFY_FORMS_ENDPOINT = "/__forms.html";

type Status = "idle" | "sending" | "ok" | "fallback";

function encodeForm(data: Record<string, string>) {
  return new URLSearchParams(data).toString();
}

export function SubmitFreeSiteForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const honeypot = String(data.get("bot-field") || "").trim();
    if (honeypot) {
      setStatus("ok");
      return;
    }

    const siteUrl = String(data.get("site-url") || "").trim();
    const freeAbout = String(data.get("free-about") || "").trim();
    const email = String(data.get("email") || "").trim();

    if (!siteUrl || !freeAbout) {
      setStatus("fallback");
      return;
    }

    setStatus("sending");

    const payload: Record<string, string> = {
      source_site: "freesites.com",
      site_url: siteUrl,
      free_about: freeAbout,
    };
    if (email) payload.email = email;

    let allfeedsOk = false;
    try {
      const response = await fetch(ALLFEEDS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      allfeedsOk = response.ok;
    } catch {
      allfeedsOk = false;
    }

    let netlifyOk = false;
    try {
      const netlifyBody: Record<string, string> = {
        "form-name": "submit-free-site",
        "bot-field": "",
        "site-url": siteUrl,
        "free-about": freeAbout,
        email,
        "source-site": "freesites.com",
      };
      const response = await fetch(NETLIFY_FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeForm(netlifyBody),
      });
      netlifyOk = response.ok;
    } catch {
      netlifyOk = false;
    }

    if (allfeedsOk || netlifyOk) {
      setStatus("ok");
      form.reset();
      return;
    }

    setStatus("fallback");
  }

  if (status === "ok") {
    return (
      <div className="submit-status" role="status">
        <h2>Thanks. Your FREE site is in for review.</h2>
        <p>
          FreeSites will look at the site and what is FREE about it. If you left an email, we will use it only to follow up on this submission.
        </p>
      </div>
    );
  }

  return (
    <form
      className="submit-form"
      name="submit-free-site"
      method="POST"
      onSubmit={onSubmit}
      noValidate
    >
      <input type="hidden" name="form-name" value="submit-free-site" />
      <p className="honeypot" aria-hidden="true">
        <label>
          Leave this empty if you are human
          <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="field">
        <label htmlFor="site-url">Site URL</label>
        <input
          id="site-url"
          name="site-url"
          type="url"
          inputMode="url"
          required
          placeholder="https://"
          autoComplete="url"
        />
      </div>

      <div className="field">
        <label htmlFor="free-about">What is FREE about it?</label>
        <textarea
          id="free-about"
          name="free-about"
          required
          rows={4}
          placeholder="Tell us what visitors can use for FREE."
        />
      </div>

      <div className="field">
        <label htmlFor="email">
          Email <span className="opt">(optional)</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
        />
      </div>

      <p className="consent-line">
        If you share an email, it is used only to follow up on this submission.
      </p>

      <button className="btn btn-block" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit a FREE site"}
      </button>

      {status === "fallback" && (
        <p className="submit-fallback" role="alert">
          We could not send that automatically just now. Please try again in a moment, or email{" "}
          <a href="mailto:admin@freesites.com">admin@freesites.com</a> with the site URL and what is FREE about it.
        </p>
      )}
    </form>
  );
}
