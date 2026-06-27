"use client"
import React from 'react'
import { useEffect, useState } from 'react'
import api from "@/lib/axios"
import UrlForm from './components/UrlForm'

interface UrlItem {
  id: string | number
  image: string
  title: string
  description: string
  url: string
  site_name: string
}

function Page() {
  const [urls, setUrls] = useState<UrlItem[]>([])
  const [loading, setLoading] = useState(true)

  const [activeUrlForm , setActiveUrlForm] = useState(false)

  const get_urls = async () => {
    try {
      setLoading(true)
      const res = await api.get("api/url/all")
      setUrls(res.data.urls)
    } catch (err: any) {
      console.log(err)
      alert(err.response?.data?.detail || "Failed to fetch URLs")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    get_urls()
  }, [])

  const getDomain = (url: string) => {
    try {
      return new URL(url).hostname.replace('www.', '')
    } catch {
      return url
    }
  }

  const getInitial = (title: string) => {
    return title ? title.charAt(0).toUpperCase() : '?'
  }

  const delete_url = async (id: string | number) => {
    try {
      await api.delete(`api/url/delete/${id}`)
      setUrls(prev => prev.filter(u => u.id !== id))
    } catch (err: any) {
      console.log(err)
      alert(err.response?.data?.detail || "Failed to delete URL")
    }
  }

  return (
    <div className="urls-page">
      {/* Header */}
      <header className="urls-header">
        <div className="urls-header-content">
          <div className="urls-header-left">
            <div className="urls-header-icon">
              <i className="ri-links-line"></i>
            </div>
            <div>
              <h1 className="urls-title">Saved Links</h1>
              <p className="urls-subtitle">
                {loading ? 'Loading...' : `${urls.length} bookmark${urls.length !== 1 ? 's' : ''}`}
              </p>
            </div>
          </div>
          <button
            className="urls-add-btn"
            onClick={() => setActiveUrlForm(true)}
          >
            <i className="ri-add-line"></i>
            Add Link
          </button>
        </div>
      </header>

      {activeUrlForm && (
        <UrlForm
          setActiveUrlForm={setActiveUrlForm}
          onUrlSaved={get_urls}
        />
      )}

      {/* Content */}
      <main className="urls-content">
        {loading ? (
          <div className="urls-grid">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="url-card url-card-skeleton">
                <div className="skeleton-image" />
                <div className="skeleton-body">
                  <div className="skeleton-line skeleton-line-title" />
                  <div className="skeleton-line skeleton-line-desc" />
                  <div className="skeleton-line skeleton-line-short" />
                </div>
              </div>
            ))}
          </div>
        ) : urls.length > 0 ? (
          <div className="urls-grid">
            {urls.map((item: UrlItem, index: number) => (
              <div
                key={item.id}
                className="url-card"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                {/* Delete Button */}
                <button
                  className="url-card-delete"
                  onClick={(e) => {
                    e.stopPropagation()
                    delete_url(item.id)
                  }}
                  title="Delete bookmark"
                  aria-label="Delete bookmark"
                >
                  <i className="ri-delete-bin-6-line"></i>
                </button>

                {/* Card Image / Preview */}
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="url-card-link"
                >
                  <div className="url-card-image-wrap">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="url-card-image"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                          (e.target as HTMLImageElement).nextElementSibling?.classList.remove('url-card-fallback-hidden');
                        }}
                      />
                    ) : null}
                    <div className={`url-card-fallback ${item.image ? 'url-card-fallback-hidden' : ''}`}>
                      <span className="url-card-fallback-letter">{getInitial(item.title)}</span>
                    </div>
                    <div className="url-card-image-overlay">
                      <span className="url-card-open-icon">
                        <i className="ri-external-link-line"></i>
                      </span>
                    </div>
                  </div>
                </a>

                {/* Card Body */}
                <div className="url-card-body">
                  <h3 className="url-card-title">{item.title || 'Untitled'}</h3>
                  {item.description && (
                    <p className="url-card-desc">{item.description}</p>
                  )}
                  <div className="url-card-meta">
                    <div className="url-card-domain-wrap">
                      <img
                        src={`https://www.google.com/s2/favicons?domain=${getDomain(item.url)}&sz=32`}
                        alt=""
                        className="url-card-favicon"
                        width={14}
                        height={14}
                      />
                      <span className="url-card-domain">{item.site_name || getDomain(item.url)}</span>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="url-card-visit"
                    >
                      Visit <i className="ri-external-link-line"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="urls-empty">
            <div className="urls-empty-icon">
              <i className="ri-bookmark-3-line"></i>
            </div>
            <h2 className="urls-empty-title">No bookmarks yet</h2>
            <p className="urls-empty-desc">
              Start saving links to see them appear here.
            </p>
          </div>
        )}
      </main>

      <style jsx>{`
        .urls-page {
          min-height: 100vh;
          background: var(--notion-bg, #ffffff);
        }

        /* ── Header ─────────────────────── */
        .urls-header {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--notion-border, #e9e9e7);
        }
        .urls-header-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .urls-header-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .urls-header-icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: linear-gradient(135deg, #2eaadc 0%, #1a8ab8 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 20px;
          box-shadow: 0 2px 8px rgba(46, 170, 220, 0.25);
        }
        .urls-title {
          font-size: 22px;
          font-weight: 700;
          color: var(--notion-text, #37352f);
          letter-spacing: -0.02em;
          margin: 0;
        }
        .urls-subtitle {
          font-size: 13px;
          color: var(--notion-text-secondary, #787774);
          margin: 2px 0 0;
        }

        /* ── Add Button ─────────────────── */
        .urls-add-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 18px;
          border-radius: 9px;
          border: none;
          background: linear-gradient(135deg, #2eaadc 0%, #1a8ab8 100%);
          color: #fff;
          font-size: 13px;
          font-weight: 500;
          font-family: inherit;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(46, 170, 220, 0.25);
          transition: all 0.2s ease;
        }
        .urls-add-btn:hover {
          box-shadow: 0 4px 14px rgba(46, 170, 220, 0.35);
          transform: translateY(-1px);
        }
        .urls-add-btn:active {
          transform: translateY(0);
        }

        /* ── Content ────────────────────── */
        .urls-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 32px;
        }

        /* ── Grid ───────────────────────── */
        .urls-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 20px;
        }

        /* ── Card ───────────────────────── */
        .url-card {
          position: relative;
          background: #fff;
          border: 1px solid var(--notion-border, #e9e9e7);
          border-radius: 14px;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          animation: cardFadeIn 0.45s ease-out both;
        }
        .url-card:hover {
          border-color: var(--notion-accent, #2eaadc);
          box-shadow:
            0 4px 24px rgba(46, 170, 220, 0.10),
            0 1.5px 6px rgba(0, 0, 0, 0.04);
          transform: translateY(-3px);
        }
        .url-card-link {
          text-decoration: none;
          color: inherit;
          display: block;
        }

        /* ── Delete Button ──────────────── */
        .url-card-delete {
          position: absolute;
          top: 10px;
          right: 10px;
          z-index: 10;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: none;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          color: var(--notion-text-secondary, #787774);
          font-size: 15px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transform: scale(0.85);
          transition: all 0.2s ease;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
        }
        .url-card:hover .url-card-delete {
          opacity: 1;
          transform: scale(1);
        }
        .url-card-delete:hover {
          background: var(--notion-red-soft, #fce4e4);
          color: var(--notion-red, #eb5757);
        }

        /* ── Visit Link ─────────────────── */
        .url-card-visit {
          font-size: 12px;
          font-weight: 500;
          color: var(--notion-accent, #2eaadc);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 3px;
          transition: opacity 0.15s ease;
        }
        .url-card-visit:hover {
          opacity: 0.75;
        }

        /* ── Card Image ─────────────────── */
        .url-card-image-wrap {
          position: relative;
          width: 100%;
          height: 180px;
          overflow: hidden;
          background: var(--notion-bg-secondary, #f7f6f3);
        }
        .url-card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .url-card:hover .url-card-image {
          transform: scale(1.04);
        }
        .url-card-fallback {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #f0f4f8 0%, #e2e8f0 100%);
        }
        .url-card-fallback-hidden {
          display: none;
        }
        .url-card-fallback-letter {
          font-size: 48px;
          font-weight: 700;
          color: var(--notion-text-tertiary, #b4b4b0);
          opacity: 0.6;
        }
        .url-card-image-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease;
        }
        .url-card:hover .url-card-image-overlay {
          background: rgba(0, 0, 0, 0.25);
        }
        .url-card-open-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.95);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: var(--notion-text, #37352f);
          opacity: 0;
          transform: scale(0.8);
          transition: all 0.3s ease;
        }
        .url-card:hover .url-card-open-icon {
          opacity: 1;
          transform: scale(1);
        }

        /* ── Card Body ──────────────────── */
        .url-card-body {
          padding: 16px 18px 18px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
        }
        .url-card-title {
          font-size: 15px;
          font-weight: 600;
          color: var(--notion-text, #37352f);
          line-height: 1.4;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .url-card-desc {
          font-size: 13px;
          color: var(--notion-text-secondary, #787774);
          line-height: 1.55;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .url-card-meta {
          margin-top: auto;
          padding-top: 10px;
          border-top: 1px solid var(--notion-border, #e9e9e7);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .url-card-domain-wrap {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .url-card-favicon {
          width: 14px;
          height: 14px;
          border-radius: 3px;
          flex-shrink: 0;
        }
        .url-card-domain {
          font-size: 12px;
          color: var(--notion-text-tertiary, #b4b4b0);
          font-weight: 500;
        }

        /* ── Empty State ────────────────── */
        .urls-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 80px 24px;
          text-align: center;
        }
        .urls-empty-icon {
          width: 72px;
          height: 72px;
          border-radius: 20px;
          background: var(--notion-bg-secondary, #f7f6f3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          color: var(--notion-text-tertiary, #b4b4b0);
          margin-bottom: 20px;
        }
        .urls-empty-title {
          font-size: 20px;
          font-weight: 600;
          color: var(--notion-text, #37352f);
          margin: 0 0 8px;
        }
        .urls-empty-desc {
          font-size: 14px;
          color: var(--notion-text-secondary, #787774);
          margin: 0;
        }

        /* ── Skeleton Loader ────────────── */
        .url-card-skeleton {
          pointer-events: none;
        }
        .skeleton-image {
          width: 100%;
          height: 180px;
          background: linear-gradient(90deg, #f0f0ef 25%, #e8e8e6 50%, #f0f0ef 75%);
          background-size: 800px 100%;
          animation: shimmer 1.8s infinite ease-in-out;
        }
        .skeleton-body {
          padding: 16px 18px 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .skeleton-line {
          height: 12px;
          border-radius: 6px;
          background: linear-gradient(90deg, #f0f0ef 25%, #e8e8e6 50%, #f0f0ef 75%);
          background-size: 800px 100%;
          animation: shimmer 1.8s infinite ease-in-out;
        }
        .skeleton-line-title {
          width: 70%;
          height: 14px;
        }
        .skeleton-line-desc {
          width: 100%;
        }
        .skeleton-line-short {
          width: 40%;
        }

        /* ── Animations ─────────────────── */
        @keyframes cardFadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes shimmer {
          0% { background-position: -400px 0; }
          100% { background-position: 400px 0; }
        }

        /* ── Responsive ─────────────────── */
        @media (max-width: 768px) {
          .urls-header-content {
            padding: 16px 20px;
          }
          .urls-content {
            padding: 20px;
          }
          .urls-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .urls-title {
            font-size: 18px;
          }
        }
      `}</style>
    </div>
  )
}

export default Page