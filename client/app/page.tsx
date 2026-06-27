"use client"
import Link from "next/link"
import { useEffect, useState } from "react"
import api from "@/lib/axios"

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [checking, setChecking] = useState(true)
  const [noteCount, setNoteCount] = useState<number | null>(null)
  const [urlCount, setUrlCount] = useState<number | null>(null)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const [notesRes, urlsRes] = await Promise.all([
          api.get("/api/notes/all"),
          api.get("api/url/all"),
        ])
        setIsLoggedIn(true)
        setNoteCount(notesRes.data.notes?.length ?? 0)
        setUrlCount(urlsRes.data.urls?.length ?? 0)
      } catch {
        setIsLoggedIn(false)
      } finally {
        setChecking(false)
      }
    }
    checkAuth()
  }, [])

  return (
    <div className="home-page">
      {/* Animated top bar */}
      <div className="home-topbar" />

      {/* Floating shapes (decoration) */}
      <div className="home-bg-shapes">
        <div className="home-shape home-shape-1" />
        <div className="home-shape home-shape-2" />
        <div className="home-shape home-shape-3" />
      </div>

      <div className="home-container">
        {/* Hero */}
        <header className="home-hero">
          <div className="home-logo">
            <i className="ri-quill-pen-line"></i>
          </div>
          <h1 className="home-title">
            Your Personal
            <span className="home-title-accent"> Workspace</span>
          </h1>
          <p className="home-desc">
            Capture notes, save bookmarks, and organize your digital life — all in one place.
          </p>
        </header>

        {/* Feature Cards */}
        <section className="home-cards">
          <Link href="/notes" className="home-card home-card-notes">
            <div className="home-card-icon home-card-icon-notes">
              <i className="ri-file-text-line"></i>
            </div>
            <div className="home-card-content">
              <h2 className="home-card-title">Notes</h2>
              <p className="home-card-desc">
                Write, edit, and organize your thoughts with a clean editor.
              </p>
              {noteCount !== null && (
                <span className="home-card-badge home-card-badge-notes">
                  {noteCount} note{noteCount !== 1 ? 's' : ''}
                </span>
              )}
            </div>
            <div className="home-card-arrow">
              <i className="ri-arrow-right-line"></i>
            </div>
          </Link>

          <Link href="/urls" className="home-card home-card-urls">
            <div className="home-card-icon home-card-icon-urls">
              <i className="ri-links-line"></i>
            </div>
            <div className="home-card-content">
              <h2 className="home-card-title">Bookmarks</h2>
              <p className="home-card-desc">
                Save and preview any link with rich metadata and thumbnails.
              </p>
              {urlCount !== null && (
                <span className="home-card-badge home-card-badge-urls">
                  {urlCount} link{urlCount !== 1 ? 's' : ''}
                </span>
              )}
            </div>
            <div className="home-card-arrow">
              <i className="ri-arrow-right-line"></i>
            </div>
          </Link>
        </section>

        {/* Auth Section */}
        {!checking && (
          <section className="home-auth">
            {isLoggedIn ? (
              <div className="home-auth-status">
                <div className="home-auth-dot" />
                <span>You&apos;re signed in — start creating!</span>
              </div>
            ) : (
              <div className="home-auth-actions">
                <Link href="/login" className="home-btn home-btn-primary">
                  <i className="ri-login-box-line"></i>
                  Sign In
                </Link>
                <Link href="/signup" className="home-btn home-btn-secondary">
                  <i className="ri-user-add-line"></i>
                  Create Account
                </Link>
              </div>
            )}
          </section>
        )}

        {/* Footer */}
        <footer className="home-footer">
          <p>Built with <span className="home-heart">♥</span> using Next.js & FastAPI</p>
        </footer>
      </div>

      <style jsx>{`
        /* ── Page ────────────────────────── */
        .home-page {
          min-height: 100vh;
          background: #fafafa;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
        }

        /* ── Top bar ────────────────────── */
        .home-topbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899);
          z-index: 50;
        }

        /* ── Background shapes ──────────── */
        .home-bg-shapes {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .home-shape {
          position: absolute;
          border-radius: 50%;
          opacity: 0.06;
        }
        .home-shape-1 {
          width: 500px;
          height: 500px;
          background: #6366f1;
          top: -150px;
          right: -100px;
          animation: floatShape 20s ease-in-out infinite;
        }
        .home-shape-2 {
          width: 350px;
          height: 350px;
          background: #2eaadc;
          bottom: -80px;
          left: -80px;
          animation: floatShape 16s ease-in-out infinite reverse;
        }
        .home-shape-3 {
          width: 200px;
          height: 200px;
          background: #ec4899;
          top: 40%;
          left: 60%;
          animation: floatShape 22s ease-in-out infinite 3s;
        }

        /* ── Container ──────────────────── */
        .home-container {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 640px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* ── Hero ───────────────────────── */
        .home-hero {
          text-align: center;
          margin-bottom: 40px;
          animation: heroFadeIn 0.7s ease-out;
        }
        .home-logo {
          width: 64px;
          height: 64px;
          border-radius: 20px;
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 28px;
          margin-bottom: 24px;
          box-shadow: 0 8px 30px rgba(99, 102, 241, 0.25);
        }
        .home-title {
          font-size: 36px;
          font-weight: 800;
          color: #1e1e2e;
          letter-spacing: -0.03em;
          line-height: 1.2;
          margin: 0 0 12px;
        }
        .home-title-accent {
          background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .home-desc {
          font-size: 16px;
          color: #64748b;
          line-height: 1.6;
          margin: 0;
          max-width: 460px;
          margin-inline: auto;
        }

        /* ── Feature Cards ──────────────── */
        .home-cards {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 32px;
          animation: cardsFadeIn 0.7s ease-out 0.15s both;
        }
        .home-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px 22px;
          background: #fff;
          border: 1px solid #e8e8ec;
          border-radius: 16px;
          text-decoration: none;
          color: inherit;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .home-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.06);
        }
        .home-card-notes:hover {
          border-color: rgba(99, 102, 241, 0.3);
        }
        .home-card-urls:hover {
          border-color: rgba(46, 170, 220, 0.3);
        }

        /* Card icon */
        .home-card-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          flex-shrink: 0;
          transition: transform 0.3s ease;
        }
        .home-card:hover .home-card-icon {
          transform: scale(1.08);
        }
        .home-card-icon-notes {
          background: linear-gradient(135deg, #eef2ff, #e0e7ff);
          color: #6366f1;
        }
        .home-card-icon-urls {
          background: linear-gradient(135deg, #e7f3f8, #d4ecf5);
          color: #2eaadc;
        }

        /* Card content */
        .home-card-content {
          flex: 1;
          min-width: 0;
        }
        .home-card-title {
          font-size: 16px;
          font-weight: 650;
          color: #1e1e2e;
          margin: 0 0 4px;
        }
        .home-card-desc {
          font-size: 13px;
          color: #94a3b8;
          margin: 0;
          line-height: 1.4;
        }
        .home-card-badge {
          display: inline-block;
          font-size: 11px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 6px;
          margin-top: 8px;
        }
        .home-card-badge-notes {
          background: #eef2ff;
          color: #6366f1;
        }
        .home-card-badge-urls {
          background: #e7f3f8;
          color: #1a8ab8;
        }

        /* Card arrow */
        .home-card-arrow {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          color: #94a3b8;
          flex-shrink: 0;
          transition: all 0.25s ease;
        }
        .home-card:hover .home-card-arrow {
          color: #6366f1;
          background: #eef2ff;
          transform: translateX(3px);
        }
        .home-card-urls:hover .home-card-arrow {
          color: #2eaadc;
          background: #e7f3f8;
        }

        /* ── Auth Section ───────────────── */
        .home-auth {
          width: 100%;
          animation: cardsFadeIn 0.7s ease-out 0.3s both;
          margin-bottom: 40px;
        }
        .home-auth-status {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: #64748b;
          padding: 14px;
          background: #fff;
          border: 1px solid #e8e8ec;
          border-radius: 12px;
        }
        .home-auth-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 8px rgba(74, 222, 128, 0.4);
          animation: pulse 2s ease-in-out infinite;
        }
        .home-auth-actions {
          display: flex;
          gap: 12px;
          justify-content: center;
        }
        .home-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          border: none;
          cursor: pointer;
        }
        .home-btn-primary {
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          color: #fff;
          box-shadow: 0 4px 14px rgba(99, 102, 241, 0.25);
        }
        .home-btn-primary:hover {
          box-shadow: 0 6px 20px rgba(99, 102, 241, 0.35);
          transform: translateY(-2px);
        }
        .home-btn-secondary {
          background: #fff;
          color: #475569;
          border: 1px solid #e2e8f0;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
        }
        .home-btn-secondary:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
          transform: translateY(-2px);
        }

        /* ── Footer ─────────────────────── */
        .home-footer {
          text-align: center;
          animation: cardsFadeIn 0.7s ease-out 0.45s both;
        }
        .home-footer p {
          font-size: 12px;
          color: #cbd5e1;
          margin: 0;
          font-weight: 500;
        }
        .home-heart {
          color: #f43f5e;
        }

        /* ── Animations ─────────────────── */
        @keyframes heroFadeIn {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes cardsFadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes floatShape {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(30px, -20px); }
          66% { transform: translate(-20px, 15px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        /* ── Responsive ─────────────────── */
        @media (max-width: 480px) {
          .home-title {
            font-size: 28px;
          }
          .home-desc {
            font-size: 14px;
          }
          .home-card {
            padding: 16px 18px;
          }
          .home-auth-actions {
            flex-direction: column;
          }
          .home-btn {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  )
}
