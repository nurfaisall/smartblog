"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons/IconSprite";

export function LoginForm() {
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      alert("Demo: form login disubmit. Integrasi auth nyata belum diimplementasikan.");
    }, 600);
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="email">
          Alamat email <span className="req">*</span>
        </label>
        <div className="input-wrap">
          <input type="email" id="email" name="email" placeholder="andra@contoh.id" required autoComplete="email" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="pass">
          Kata sandi <span className="req">*</span>
        </label>
        <div className="input-wrap">
          <input
            type={showPass ? "text" : "password"}
            id="pass"
            name="pass"
            placeholder="••••••••••"
            required
            autoComplete="current-password"
          />
          <button
            type="button"
            className="show-pass"
            aria-label={showPass ? "Sembunyikan sandi" : "Tampilkan sandi"}
            onClick={() => setShowPass((v) => !v)}
          >
            <Icon name="eye" size={16} />
          </button>
        </div>
      </div>

      <div className="form-row">
        <label className="checkbox">
          <input type="checkbox" defaultChecked /> Ingat saya selama 30 hari
        </label>
        <Link href="/forgot" className="form-link">Lupa sandi?</Link>
      </div>

      <button className="btn btn-primary" type="submit" disabled={submitting}>
        {submitting ? "Memproses…" : "Masuk ke Dashboard"}
        <Icon name="arrow-right" size={14} />
      </button>

      <div className="divider-text">atau lanjutkan dengan</div>

      <div className="sso-buttons">
        <button type="button" className="sso-btn">
          <span className="ico" style={{ background: "#fff", border: "1px solid var(--rule)" }} />
          Google
        </button>
        <button type="button" className="sso-btn">
          <span className="ico">
            <Icon name="github" size={10} />
          </span>
          GitHub
        </button>
      </div>

      <p style={{ textAlign: "center", fontSize: 11.5, color: "var(--ink-3)", marginTop: 24, fontFamily: "var(--font-mono)", letterSpacing: ".04em" }}>
        Dengan masuk, Anda menyetujui <Link href="/terms" className="form-link">Ketentuan</Link> &{" "}
        <Link href="/privacy" className="form-link">Privasi</Link>
      </p>
    </form>
  );
}
