'use client'
import React, { Suspense, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { AlertCircle, ChevronDown, MessageCircle, Send } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Textarea } from '@/components/ui/textarea'

interface ChatBotMetadata {
    id: string
    color: string
    welcome_message: string
}

interface Section {
    id: string
    name: string
    source_ids: string[]
}

const AVATAR_URL =
    'https://images.unsplash.com/vector-1786096370140-b01477c0599d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'

const Avatar = ({
    color,
    className,
    inHeader = false,
}: {
    color: string
    className?: string
    inHeader?: boolean
}) => {
    const [failed, setFailed] = useState(false)

    return (
        <div
            className={cn(
                'relative flex shrink-0 items-center justify-center rounded-full text-white',
                inHeader ? 'ring-2 ring-white/40' : 'border border-[var(--brand-border)] shadow-xs',
                className
            )}
            style={{ backgroundColor: failed ? color : '#ffffff' }}
        >
            {failed ? (
                <MessageCircle className="h-1/2 w-1/2" />
            ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={AVATAR_URL}
                    alt="Support Agent"
                    onError={() => setFailed(true)}
                    className="h-full w-full rounded-full object-cover"
                />
            )}
            <div
                className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 bg-emerald-500"
                style={{ borderColor: inHeader ? color : '#ffffff' }}
            />
        </div>
    )
}

const EmbedContent = () => {
    const searchParams = useSearchParams()
    const token = searchParams.get('token')

    const [metadata, setMetadata] = useState<ChatBotMetadata | null>(null)
    const [sections, setSections] = useState<Section[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [isOpen, setIsOpen] = useState(false)

    const [messages, setMessages] = useState<any[]>([])
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const [activeSection, setActiveSection] = useState<string | null>(null)
    const messagesContainerRef = useRef<HTMLDivElement>(null)

    const canType = sections.length === 0 || !!activeSection

    const resizeParent = (width: string, height: string, borderRadius: string) => {
        if (typeof window !== 'undefined') {
            window.parent.postMessage({ type: 'resize', width, height, borderRadius }, '*')
        }
    }

    useEffect(() => {
        document.body.style.backgroundColor = 'transparent'
        document.documentElement.style.backgroundColor = 'transparent'
        document.documentElement.style.overflow = 'hidden'
        document.body.style.overflow = 'hidden'
        resizeParent('60px', '60px', '30px')
    }, [])

    const toggleOpen = () => {
        const newState = !isOpen
        setIsOpen(newState)
        if (newState) {
            window.parent.postMessage(
                {
                    type: 'resize',
                    width: '380px',
                    height: '520px',
                    borderRadius: '16px',
                    boxShadow: '0 12px 32px rgba(15, 23, 42, 0.16)',
                },
                '*'
            )
        } else {
            window.parent.postMessage(
                {
                    type: 'resize',
                    width: '60px',
                    height: '60px',
                    borderRadius: '30px',
                    boxShadow: 'none',
                },
                '*'
            )
        }
    }

    useEffect(() => {
        if (!token) {
            setError('Missing session token')
            setLoading(false)
            return
        }

        const fetchConfig = async () => {
            try {
                const res = await fetch(`/api/widgets/config?token=${encodeURIComponent(token)}`)
                if (!res.ok) throw new Error('Failed to load widget configuration')

                const data = await res.json()
                setMetadata(data.metadata)
                setSections(data.sections || [])

                setMessages([
                    {
                        role: 'assistant',
                        content: data.metadata?.welcome_message || 'Hi there! How can I help you today?',
                        isWelcome: true,
                        section: null,
                    },
                ])
            } catch (err) {
                console.error(err)
                setError('Unable to load chat. Please try again later.')
            } finally {
                setLoading(false)
            }
        }
        fetchConfig()
    }, [token])

    // Sync human agent replies from the dashboard Inbox in real time
    useEffect(() => {
        if (!token || !isOpen || isTyping) return

        const syncMessages = async () => {
            try {
                const res = await fetch('/api/widgets/messages', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                })
                if (!res.ok) return

                const data = await res.json()
                const serverMessages = data.messages || []

                if (serverMessages.length === 0) return

                setMessages((prev) => {
                    // Preserve the initial welcome bubble and local section prompts
                    const localPrefix = prev.filter((m) => m.isWelcome || m.isLocal)

                    const formatted = serverMessages.map((m: any) => ({
                        id: m.id,
                        role: m.role,
                        content: m.content,
                        section: null,
                    }))

                    const nextMessages = [...localPrefix, ...formatted]
                    const lastPrev = prev[prev.length - 1]
                    const lastNext = nextMessages[nextMessages.length - 1]

                    if (
                        nextMessages.length !== prev.length ||
                        lastPrev?.content !== lastNext?.content
                    ) {
                        return nextMessages
                    }
                    return prev
                })
            } catch (err) {
                console.error('Failed to sync widget messages:', err)
            }
        }

        syncMessages()
        const interval = setInterval(syncMessages, 2500)
        return () => clearInterval(interval)
    }, [token, isOpen, isTyping])

    useEffect(() => {
        const el = messagesContainerRef.current
        if (el) {
            el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
        }
    }, [messages, isTyping, isOpen])

    const handleSend = async () => {
        if (!input.trim() || !token) return

        const currentSection = sections.find((s) => s.name === activeSection)
        const sourceIds = currentSection?.source_ids || []

        const userMsg = { role: 'user', content: input, section: activeSection }
        setMessages((prev) => [...prev, userMsg])
        setInput('')
        setIsTyping(true)

        try {
            const res = await fetch('/api/chat/public', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    messages: [...messages, userMsg],
                    knowledge_source_ids: sourceIds,
                }),
            })

            if (res.ok) {
                const data = await res.json()
                setMessages((prev) => [
                    ...prev,
                    { role: 'assistant', content: data.response, section: null },
                ])
            } else {
                setMessages((prev) => [
                    ...prev,
                    {
                        role: 'assistant',
                        content: "I'm having trouble connecting right now. Please try again.",
                        section: null,
                    },
                ])
            }
        } catch (err) {
            console.error(err)
            setMessages((prev) => [
                ...prev,
                {
                    role: 'assistant',
                    content: "I'm having trouble connecting right now. Please try again.",
                    section: null,
                },
            ])
        } finally {
            setIsTyping(false)
        }
    }

    const handleSectionClick = (sectionName: string) => {
        setActiveSection(sectionName)
        const userMsg = { role: 'user', content: sectionName, section: null, isLocal: true }
        setMessages((prev) => [...prev, userMsg])
        setInput('')
        setIsTyping(true)

        setTimeout(() => {
            setIsTyping(false)
            const aiMsg = {
                role: 'assistant',
                content: `You can ask me any question related to "${sectionName}"`,
                section: sectionName,
                isLocal: true,
            }
            setMessages((prev) => [...prev, aiMsg])
        }, 800)
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    const primaryColor = metadata?.color || '#4f39f6'

    const themeVars = {
        '--brand': primaryColor,
        '--brand-soft': `color-mix(in srgb, ${primaryColor} 14%, white)`,
        '--brand-border': `color-mix(in srgb, ${primaryColor} 35%, transparent)`,
    } as React.CSSProperties

    if (loading) return null

    if (error && isOpen) {
        return (
            <div
                style={themeVars}
                className="fixed inset-0 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 text-center text-sm text-slate-700"
            >
                <AlertCircle className="mb-2 h-10 w-10 text-[var(--brand)]" />
                <p>{error}</p>
            </div>
        )
    }

    if (!isOpen) {
        return (
            <button
                onClick={toggleOpen}
                className="flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-all hover:brightness-110"
                style={{ backgroundColor: primaryColor }}
                aria-label="Open chat"
            >
                <MessageCircle className="h-7 w-7" />
            </button>
        )
    }

    return (
        <div
            style={themeVars}
            className="fixed inset-0 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
        >
            {/* Sticky Top Banner */}
            <header
                style={{ backgroundColor: primaryColor }}
                className="z-20 flex h-16 shrink-0 items-center justify-between px-4 text-white shadow-xs"
            >
                <div className="flex items-center gap-3">
                    <Avatar color={primaryColor} className="h-9 w-9" inHeader />
                    <div>
                        <h1 className="text-base font-semibold leading-tight text-white">
                            Support Assistant
                        </h1>
                        <span className="text-[11px] font-medium text-white/80">Online</span>
                    </div>
                </div>
                <button
                    onClick={toggleOpen}
                    className="rounded-lg p-1.5 text-white/90 transition-colors hover:bg-white/15 hover:text-white"
                    aria-label="Minimize Chat"
                >
                    <ChevronDown className="h-5 w-5" />
                </button>
            </header>

            {/* Scrollable Middle Messages */}
            <div
                ref={messagesContainerRef}
                className="min-h-0 flex-1 overflow-y-auto bg-[#FAFBFD] px-4 py-4"
            >
                <div className="space-y-4 pb-2">
                    {messages.map((msg, i) => (
                        <div
                            key={msg.id || i}
                            className={cn(
                                'flex w-full flex-col',
                                msg.role === 'user' ? 'items-end' : 'items-start'
                            )}
                        >
                            <div
                                className={cn(
                                    'flex max-w-[85%] items-start gap-2.5',
                                    msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                                )}
                            >
                                {msg.role !== 'user' && (
                                    <Avatar color={primaryColor} className="mt-0.5 h-8 w-8" />
                                )}
                                <div className="space-y-2">
                                    <div
                                        className={cn(
                                            'rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-2xs',
                                            msg.role === 'user'
                                                ? 'rounded-tr-xs border border-[var(--brand-border)] bg-[var(--brand-soft)] text-slate-900'
                                                : 'rounded-tl-xs bg-[#F1F3F5] text-slate-900'
                                        )}
                                    >
                                        {msg.content}
                                    </div>

                                    {msg.isWelcome && sections.length > 0 && (
                                        <div className="flex flex-wrap gap-2 pt-1">
                                            {sections.map((section) => (
                                                <button
                                                    key={section.id}
                                                    onClick={() => handleSectionClick(section.name)}
                                                    className="rounded-full border border-[var(--brand-border)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--brand)] transition-colors hover:bg-[var(--brand-soft)]"
                                                >
                                                    {section.name}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex w-full justify-start">
                            <div className="flex max-w-[85%] flex-row items-start gap-2.5">
                                <Avatar color={primaryColor} className="mt-0.5 h-8 w-8" />
                                <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-xs bg-[#F1F3F5] px-4 py-3.5 text-slate-800">
                                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:0.3s]" />
                                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:0.15s]" />
                                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Sticky Bottom Input Box */}
            <footer className="z-20 shrink-0 border-t border-[var(--brand-border)] bg-white px-4 pt-3 pb-2.5">
                <div className="relative flex items-center">
                    <Textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={!canType}
                        rows={1}
                        placeholder={canType ? 'Type something...' : 'Select a topic above...'}
                        className="max-h-24 min-h-[42px] resize-none rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-11 pl-3.5 text-sm text-slate-900 shadow-none outline-none placeholder:text-slate-400 focus-visible:border-[var(--brand)] focus-visible:ring-1 focus-visible:ring-[var(--brand-border)] disabled:cursor-not-allowed disabled:opacity-50"
                    />
                    <button
                        type="button"
                        onClick={handleSend}
                        disabled={!canType || !input.trim()}
                        aria-label="Send message"
                        className={cn(
                            'absolute right-2 flex h-8 w-8 items-center justify-center rounded-lg transition-colors',
                            canType && input.trim()
                                ? 'text-[var(--brand)] hover:bg-[var(--brand-soft)]'
                                : 'cursor-not-allowed text-slate-300'
                        )}
                    >
                        <Send className="h-4 w-4 fill-current" />
                    </button>
                </div>
                <div className="mt-2 text-center">
                    <Link
                        href="/"
                        target="_blank"
                        style={{ color: primaryColor }}
                        className="text-[11px] font-medium transition-opacity hover:opacity-80"
                    >
                        Powered by OmniSupport AI
                    </Link>
                </div>
            </footer>
        </div>
    )
}

export default function EmbedPage() {
    return (
        <Suspense fallback={null}>
            <EmbedContent />
        </Suspense>
    )
}