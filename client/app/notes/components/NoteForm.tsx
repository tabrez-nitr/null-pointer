"use client"

import React, { useState } from 'react'
import axios from 'axios'
import { ArrowLeft, Sparkles, Save } from 'lucide-react'
import api from "@/lib/axios"

type NoteFormProps = {
    title: string
    note: string
    id: number | null
    setNoteForm: React.Dispatch<React.SetStateAction<boolean>>
    getNotes: () => void
}

function NoteForm({ title, note, id, setNoteForm, getNotes }: NoteFormProps) {
  const api_url = process.env.NEXT_PUBLIC_API_URL
  const [editTitle, setEditTitle] = useState(title ?? "")
  const [editNote, setEditNote] = useState(note ?? "")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleUpdate = async () => {
    if (!editTitle.trim() && !editNote.trim()) return // Don't save completely empty notes
    
    setIsSubmitting(true)
    try {
      if (id) {
        await api.put(`/api/notes/edit/${id}`, {
          title: editTitle,
          note: editNote
        })
        console.log("Updated Successfully")
      } else {
        await api.post(`/api/notes/new`, {
          title: editTitle,
          note: editNote
        })
        console.log("Note created successfully")
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsSubmitting(false)
      getNotes()
      setNoteForm(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col items-center justify-center p-4 sm:p-6 selection:bg-indigo-100">
      {/* Top Accent Shimmer Line */}
      <div className="fixed top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 z-50" />

      <div className="w-full max-w-5xl bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-100 p-6 sm:p-8 relative">
        
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={() => setNoteForm(false)} 
            className="inline-flex items-center justify-center p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 hover:border-indigo-100 transition-all group"
            title="Go back"
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-0.5" />
          </button>

          <h1 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
            {id ? "Edit Note" : "Create Note"} 
            <Sparkles className="w-5 h-5 text-indigo-500" />
          </h1>

          <div className="w-9 h-9" /> {/* Visual spacer balancing the layout */}
        </div>

        {/* Input Fields */}
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Title
            </label>
            <input 
              type='text' 
              placeholder='Give your note a title...' 
              value={editTitle} 
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Note Body
            </label>
            <textarea 
              placeholder='Start typing your ideas here...'
              value={editNote} 
              onChange={(e) => setEditNote(e.target.value)}
              rows={14}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all resize-none leading-relaxed text-sm"
            />
          </div>
        </div>

        {/* Form Submission Button */}
        <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end">
          <button 
            onClick={handleUpdate}
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-medium rounded-xl transition-all shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Save className="w-4 h-4" />
            {isSubmitting ? "Saving..." : id ? "Update Note" : "Save Note"}
          </button>
        </div>

      </div>
    </div>
  )
}

export default NoteForm