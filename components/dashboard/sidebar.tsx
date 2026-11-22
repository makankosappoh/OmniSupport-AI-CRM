'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    BookOpen,
    Bot,
    Layers,
    LayoutDashboard,
    MessageSquare,
    Settings,
    ChevronsUpDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/hooks/useUser';

const SIDEBAR_GROUPS = [
    {
        title: 'Overview',
        items: [
            { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        ],
    },
    {
        title: 'Build',
        items: [
            { label: 'Knowledge', href: '/dashboard/knowledge', icon: BookOpen },
            { label: 'Sections', href: '/dashboard/sections', icon: Layers },
            { label: 'Chatbot', href: '/dashboard/chatbot', icon: Bot },
        ],
    },
    {
        title: 'Support',
        items: [
            { label: 'Conversations', href: '/dashboard/conversations', icon: MessageSquare },
            { label: 'Settings', href: '/dashboard/settings', icon: Settings },
        ],
    },
];

const Sidebar = () => {
    const pathname = usePathname();
    const { email } = useUser();
    const [metadata, setMetadata] = useState<any>();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchMetadata = async () => {
            const response = await fetch('/api/metadata/fetch');
            const res = await response.json();
            setMetadata(res.data);
            setIsLoading(false);
        };
        fetchMetadata();
    }, []);

    // "/dashboard" must match exactly; other pages also match their sub-routes
    const isItemActive = (href: string) =>
        href === '/dashboard' ? pathname === href : pathname.startsWith(href);

    const businessName = metadata?.business_name;

    return (
        <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col overflow-hidden border-r border-blue-200/70 bg-white/85 backdrop-blur-xl md:flex">
            {/* Soft sky-blue ambient glow circles inside the sidebar */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
                <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-blue-400/15 blur-3xl" />
                <div className="absolute -right-20 top-1/2 h-52 w-52 -translate-y-1/2 rounded-full bg-sky-300/15 blur-3xl" />
                <div className="absolute -bottom-20 -left-10 h-60 w-60 rounded-full bg-indigo-300/15 blur-3xl" />
            </div>

            {/* Logo */}
            <div className="relative z-10 flex h-16 items-center border-b border-blue-100 px-5">
                <Link href="/" className="group flex items-center gap-2.5">
                    <div className="flex h-8 w-8 select-none items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 p-[1.5px] shadow-md shadow-blue-500/20 transition-transform group-hover:scale-105">
                        <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-gradient-to-br from-blue-600 to-indigo-700">
                            <span className="text-[10px] font-black leading-none tracking-tighter text-white">
                                Ox
                            </span>
                        </div>
                    </div>
                    <span className="text-[15px] font-semibold tracking-tight text-slate-900">
                        OmniSupport{' '}
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            AI
                        </span>
                    </span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="relative z-10 flex-1 space-y-6 overflow-y-auto px-3 py-5">
                {SIDEBAR_GROUPS.map((group) => (
                    <div key={group.title}>
                        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            {group.title}
                        </p>
                        <div className="space-y-0.5">
                            {group.items.map((item) => {
                                const active = isItemActive(item.href);
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
                                            active
                                                ? 'bg-gradient-to-r from-blue-500/15 via-blue-500/5 to-transparent text-blue-700 font-semibold'
                                                : 'text-slate-600 hover:bg-blue-50/80 hover:text-slate-900',
                                        )}
                                    >
                                        {/* Active blue indicator bar */}
                                        {active && (
                                            <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-blue-600 shadow-[0_0_10px_1px_rgba(37,99,235,0.45)]" />
                                        )}
                                        <item.icon
                                            className={cn(
                                                'h-4 w-4 transition-colors',
                                                active
                                                    ? 'text-blue-600'
                                                    : 'text-slate-400 group-hover:text-blue-600',
                                            )}
                                        />
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* Status pill */}
            <div className="relative z-10 px-4 pb-3">
                <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/90 px-3 py-2 text-xs font-medium text-emerald-700">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    AI assistant online
                </div>
            </div>

            {/* Profile / workspace */}
            <div className="relative z-10 border-t border-blue-100 p-3">
                <div className="group flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-blue-50/70">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-xs font-semibold text-white shadow-sm shadow-blue-500/20 ring-2 ring-blue-100">
                        {businessName?.slice(0, 2).toUpperCase() || '..'}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-sm font-medium text-slate-800 group-hover:text-slate-950">
                            {isLoading
                                ? 'Loading...'
                                : businessName
                                  ? `${businessName}'s Workspace`
                                  : 'My Workspace'}
                        </span>
                        <span className="truncate text-xs text-slate-500">{email}</span>
                    </div>
                    <ChevronsUpDown className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-slate-600" />
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;