import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Stash | Your Personal Link Intelligence",
  description: "AI-powered link aggregator for the modern knowledge worker.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="nav-container glass">
          <div className="nav-content">
            <div className="logo">Stash.</div>
            <div className="nav-links">
              <a href="/#features">Features</a>
              <a href="/login" className="btn-secondary">Sign In</a>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <style dangerouslySetInnerHTML={{
          __html: `
          .nav-container {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            width: 90%;
            max-width: 1200px;
            z-index: 100;
            padding: 0.75rem 2rem;
            border-radius: 16px;
          }
          .nav-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .logo {
            font-size: 1.5rem;
            font-weight: 800;
            background: linear-gradient(to right, #fff, #6366f1);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .nav-links {
            display: flex;
            gap: 2rem;
            align-items: center;
          }
          .nav-links a {
            font-size: 0.95rem;
            font-weight: 500;
            color: #94a3b8;
          }
          .nav-links a:hover {
            color: #fff;
          }
          main {
            padding-top: 120px;
          }
        ` }} />
      </body>
    </html>
  );
}
