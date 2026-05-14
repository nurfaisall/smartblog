import Link from "next/link";
import { LoginForm } from "./LoginForm";

export const metadata = {
  title: "Masuk — SmartBlog",
  description: "Masuk ke dashboard penulis SmartBlog.",
};

export default function LoginPage() {
  return (
    <div className="login-shell">
      <div className="login-art">
        <div className="badge">
          <span className="pulse-light" /> Bergabung dengan 1.284 penulis
        </div>
        <h2>
          Tulislah satu kali, biarkan ia <em>terhubung selamanya.</em>
        </h2>
        <p className="lede">
          Setiap kata yang Anda tulis hari ini akan menemukan tempatnya di antara semua yang
          pernah Anda tulis kemarin.
        </p>

        <div className="features">
          <div className="feature">
            <span className="num">01</span>
            <div className="body">
              <strong>Auto-link semantik</strong> — frasa di postingan baru otomatis menemukan
              rujukannya di postingan lama, dengan akurasi 87%.
            </div>
          </div>
          <div className="feature">
            <span className="num">02</span>
            <div className="body">
              <strong>Glosarium yang tumbuh sendiri</strong> — istilah teknis terdeteksi otomatis,
              definisi disisipkan sebagai tooltip pada setiap kemunculan.
            </div>
          </div>
          <div className="feature">
            <span className="num">03</span>
            <div className="body">
              <strong>Editor real-time</strong> — Tiptap dengan auto-save 30 detik, preview hidup
              di samping, dan highlight kata-kata yang akan jadi tautan.
            </div>
          </div>
        </div>

        <div className="quote">
          &ldquo;Saya menulis 6 bulan, dan SmartBlog membangun atlas dari pikiran saya tanpa diminta.&rdquo;
          <span className="quote-attrib">— Sari H., Penulis &amp; Peneliti UX</span>
        </div>
      </div>

      <div className="login-form">
        <div className="login-form-inner">
          <div className="eyebrow">Masuk · Penulis</div>
          <h2>Selamat datang kembali.</h2>
          <p className="sub">
            Belum punya akun? <Link href="/register">Daftar gratis</Link> dalam 30 detik.
          </p>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
