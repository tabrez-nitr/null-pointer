"use client"
import React from 'react'
import api from "@/lib/axios"
import { useState } from 'react'

interface UrlFormProps {
  setActiveUrlForm: (active: boolean) => void
  onUrlSaved?: () => void
}

function UrlForm({ setActiveUrlForm, onUrlSaved }: UrlFormProps) {
  const [url, setUrl] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const saveUrl = async () => {
    if (!url.trim()) {
      setError("Please enter a URL")
      return
    }
    setError("")
    setSaving(true)
    try {
      const res = await api.post("/api/url/new", { "url": url })
      console.log(res.data)
      setUrl("")
      onUrlSaved?.()
      setActiveUrlForm(false)
    } catch (err: any) {
      console.log(err)
      const detail = err.response?.data?.detail
      if (typeof detail === 'string') {
        setError(detail)
      } else if (Array.isArray(detail)) {
        setError(detail.map((d: any) => d.msg || JSON.stringify(d)).join(', '))
      } else {
        setError("Failed to save URL")
      }
    } finally {
      setSaving(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !saving) saveUrl()
    if (e.key === 'Escape') setActiveUrlForm(false)
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="urlform-backdrop"
        onClick={() => setActiveUrlForm(false)}
      />

      {/* Modal */}
      <div className="urlform-modal">
        <div className="urlform-header">
          <div className="urlform-header-icon">
            <i className="ri-link-m"></i>
          </div>
          <h2 className="urlform-title">Save a Link</h2>
          <button
            className="urlform-close"
            onClick={() => setActiveUrlForm(false)}
            aria-label="Close"
          >
            <i className="ri-close-line"></i>
          </button>
        </div>

        <div className="urlform-body">
          <label className="urlform-label" htmlFor="url-input">URL</label>
          <div className={`urlform-input-wrap ${error ? 'urlform-input-error' : ''}`}>
            <i className="ri-global-line urlform-input-icon"></i>
            <input
              id="url-input"
              type="url"
              className="urlform-input"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => { setUrl(e.target.value); setError("") }}
              onKeyDown={handleKeyDown}
              autoFocus
              disabled={saving}
            />
          </div>
          {error && <p className="urlform-error">{error}</p>}
        </div>

        <div className="urlform-footer">
          <button
            className="urlform-btn urlform-btn-cancel"
            onClick={() => setActiveUrlForm(false)}
            disabled={saving}
          >
            Cancel
          </button>
          <button
            className="urlform-btn urlform-btn-save"
            onClick={saveUrl}
            disabled={saving || !url.trim()}
          >
            {saving ? (
              <>
                <span className="urlform-spinner"></span>
                Saving…
              </>
            ) : (
              <>
                <i className="ri-save-line"></i>
                Save Link
              </>
            )}
          </button>
        </div>
      </div>

      <style jsx>{`
        /* ── Backdrop ───────────────────── */
        .urlform-backdrop {
          position: fixed;
          inset: 0;
          z-index: 99;
          background: rgba(0, 0, 0, 0.35);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          animation: backdropIn 0.2s ease-out;
        }

        /* ── Modal ──────────────────────── */
        .urlform-modal {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 100;
          width: 90%;
          max-width: 480px;
          background: #fff;
          border-radius: 16px;
          box-shadow:
            0 24px 80px rgba(0, 0, 0, 0.15),
            0 8px 24px rgba(0, 0, 0, 0.08);
          animation: modalIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
        }

        /* ── Header ─────────────────────── */
        .urlform-header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 20px 24px 0;
        }
        .urlform-header-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, #2eaadc 0%, #1a8ab8 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 18px;
          flex-shrink: 0;
        }
        .urlform-title {
          font-size: 17px;
          font-weight: 600;
          color: var(--notion-text, #37352f);
          margin: 0;
          flex: 1;
        }
        .urlform-close {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: var(--notion-text-secondary, #787774);
          font-size: 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s ease;
        }
        .urlform-close:hover {
          background: var(--notion-bg-hover, #efefef);
          color: var(--notion-text, #37352f);
        }

        /* ── Body ───────────────────────── */
        .urlform-body {
          padding: 20px 24px;
        }
        .urlform-label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: var(--notion-text-secondary, #787774);
          margin-bottom: 8px;
        }
        .urlform-input-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1.5px solid var(--notion-border, #e9e9e7);
          border-radius: 10px;
          padding: 0 14px;
          transition: all 0.2s ease;
          background: var(--notion-bg, #fff);
        }
        .urlform-input-wrap:focus-within {
          border-color: var(--notion-accent, #2eaadc);
          box-shadow: 0 0 0 3px rgba(46, 170, 220, 0.12);
        }
        .urlform-input-error {
          border-color: var(--notion-red, #eb5757) !important;
          box-shadow: 0 0 0 3px rgba(235, 87, 87, 0.1) !important;
        }
        .urlform-input-icon {
          color: var(--notion-text-tertiary, #b4b4b0);
          font-size: 18px;
          flex-shrink: 0;
        }
        .urlform-input {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          font-size: 14px;
          padding: 12px 0;
          color: var(--notion-text, #37352f);
          font-family: inherit;
        }
        .urlform-input::placeholder {
          color: var(--notion-text-tertiary, #b4b4b0);
        }
        .urlform-error {
          font-size: 12px;
          color: var(--notion-red, #eb5757);
          margin: 8px 0 0;
        }

        /* ── Footer ─────────────────────── */
        .urlform-footer {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          padding: 0 24px 20px;
        }
        .urlform-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 18px;
          border-radius: 9px;
          font-size: 13px;
          font-weight: 500;
          font-family: inherit;
          cursor: pointer;
          border: none;
          transition: all 0.15s ease;
        }
        .urlform-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .urlform-btn-cancel {
          background: var(--notion-bg-secondary, #f7f6f3);
          color: var(--notion-text-secondary, #787774);
        }
        .urlform-btn-cancel:hover:not(:disabled) {
          background: var(--notion-bg-hover, #efefef);
        }
        .urlform-btn-save {
          background: linear-gradient(135deg, #2eaadc 0%, #1a8ab8 100%);
          color: #fff;
          box-shadow: 0 2px 6px rgba(46, 170, 220, 0.25);
        }
        .urlform-btn-save:hover:not(:disabled) {
          box-shadow: 0 4px 12px rgba(46, 170, 220, 0.35);
          transform: translateY(-1px);
        }

        /* ── Spinner ────────────────────── */
        .urlform-spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }

        /* ── Animations ─────────────────── */
        @keyframes backdropIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalIn {
          from {
            opacity: 0;
            transform: translate(-50%, -48%) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  )
}

export default UrlForm