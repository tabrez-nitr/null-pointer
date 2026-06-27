"use client"
import axios from 'axios'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import NoteForm from './components/NoteForm'
import { Edit, Trash2, Plus, ChevronLeft, FileText, Sparkles } from 'lucide-react'
import api from "@/lib/axios"

type Note = {
    id: number
    title: string
    note: string
}

function Page() {
    const [notes, setNotes] = useState<Note[]>([])
    const [loading, setLoading] = useState(true)
    const [noteForm, setNoteForm] = useState(false)

    const [currTitle, setCurrTitle] = useState("")
    const [currNote, setCurrNote] = useState("")
    const [currId, setCurrId] = useState<number | null>(null)


    const getNotes = async () => {
        try {
            const response = await api.get(`/api/notes/all`)
            setNotes(response.data.notes || [])
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getNotes()
    }, [])

    const deleteNote = async (e: React.MouseEvent, id: number) => {
        e.stopPropagation() // Prevents triggering card click events
        if (!confirm("Are you sure you want to delete this note?")) return
        
        try {
            await api.delete(`/api/notes/delete/${id}`)
            getNotes()
        } catch (error) {
            console.error(error)
        }
    }

    const handleEdit = (e: React.MouseEvent, note: Note) => {
        e.stopPropagation()
        setCurrId(note.id)
        setCurrTitle(note.title)
        setCurrNote(note.note)
        setNoteForm(true)
    }

    const formatDate = () => {
        return new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    if (noteForm) {
        return (
            <NoteForm 
               title={currTitle} 
               note={currNote} 
               id={currId}
               setNoteForm={setNoteForm}
               getNotes={getNotes}
            />
        )
    }

    return (
        <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans selection:bg-indigo-100">
            {/* Top Animated Shimmer Bar */}
            <div className="fixed top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-pulse z-50" />

            <header className="max-w-6xl mx-auto px-6 pt-12 pb-6">
                {/* Back Nav */}
                <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-indigo-600 transition-colors group mb-8">
                    <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                    Back to Home
                </Link>

                {/* Hero / Header Row */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
                            My Notes <Sparkles className="w-6 h-6 text-indigo-500" />
                        </h1>
                        <p className="text-sm font-medium text-slate-400 mt-2">
                            {formatDate()}
                        </p>
                    </div>

                    {/* Header Controls */}
                    <div className="flex items-center gap-4">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-semibold text-indigo-600 shadow-sm">
                            <span className={`w-2 h-2 rounded-full ${loading ? 'bg-slate-300 animate-ping' : 'bg-indigo-600'}`} />
                            {loading ? 'Loading...' : `${notes.length} note${notes.length !== 1 ? 's' : ''}`}
                        </div>

                        <button 
                            onClick={() => {
                                setNoteForm(true)
                                setCurrId(null)
                                setCurrTitle("")
                                setCurrNote("")
                            }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-xl transition-all shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 hover:-translate-y-0.5"
                        >
                            <Plus className="w-4 h-4" /> Create New Note
                        </button>
                    </div>
                </div>

                <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent mt-8" />
            </header>

            <main className="max-w-6xl mx-auto px-6 pb-24">
                {loading ? (
                    /* Loading Skeletons */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 h-48 flex flex-col justify-between animate-pulse">
                                <div>
                                    <div className="w-8 h-8 bg-slate-200 rounded-lg mb-4" />
                                    <div className="w-2/3 h-4 bg-slate-200 rounded mb-2" />
                                    <div className="w-full h-3 bg-slate-100 rounded mb-1" />
                                    <div className="w-5/6 h-3 bg-slate-100 rounded" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : notes && notes.length > 0 ? (
                    /* Notes Grid */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {notes.map((note, index) => {
                            // Unique aesthetic color variants per card style
                            const themes = [
                                { border: 'hover:border-indigo-500/30', badge: 'bg-indigo-50 text-indigo-600', iconBg: 'bg-indigo-50 text-indigo-600' },
                                { border: 'hover:border-emerald-500/30', badge: 'bg-emerald-50 text-emerald-600', iconBg: 'bg-emerald-50 text-emerald-600' },
                                { border: 'hover:border-amber-500/30', badge: 'bg-amber-50 text-amber-600', iconBg: 'bg-amber-50 text-amber-600' },
                                { border: 'hover:border-rose-500/30', badge: 'bg-rose-50 text-rose-600', iconBg: 'bg-rose-50 text-rose-600' },
                                { border: 'hover:border-sky-500/30', badge: 'bg-sky-50 text-sky-600', iconBg: 'bg-sky-50 text-sky-600' },
                            ]
                            const theme = themes[index % themes.length]

                            return (
                                <div
                                    key={note.id}
                                    onClick={(e) => handleEdit(e, note)}
                                    className={`group bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between min-h-[200px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-100 ${theme.border} cursor-pointer`}
                                >
                                    <div>
                                        {/* Top Card Row */}
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${theme.iconBg}`}>
                                                <FileText className="w-4 h-4" />
                                            </div>
                                            <span className={`text-[10px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded-md ${theme.badge}`}>
                                                #{String(note.id).padStart(2, '0')}
                                            </span>
                                        </div>

                                        {/* Title */}
                                        <h2 className="text-lg font-semibold text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors mb-2">
                                            {note.title}
                                        </h2>

                                        {/* Note Excerpt */}
                                        <p className="text-sm leading-relaxed text-slate-500 line-clamp-3">
                                            {note.note}
                                        </p>
                                    </div>

                                    {/* Action Buttons Footer */}
                                    <div className="flex items-center justify-end gap-3 pt-4 mt-4 border-t border-slate-50">
                                        <button 
                                            onClick={(e) => handleEdit(e, note)}
                                            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                                            title="Edit note"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button 
                                            onClick={(e) => deleteNote(e, note.id)}
                                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all"
                                            title="Delete note"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    /* Empty State */
                    <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-sm mx-auto">
                        <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-5">
                            <FileText className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-1">
                            No notes yet
                        </h3>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Your notes notebook is clean and ready. Click "Create New Note" to write down your thoughts!
                        </p>
                    </div>
                )}
            </main>
        </div>
    )
}

export default Page