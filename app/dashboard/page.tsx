'use client';

import React, { useEffect, useState } from 'react';
import InitialForm from '@/components/dashboard/initialform';
import { BookOpen, Sparkles } from 'lucide-react';

const Page = () => {
  const [isMetaDataAvailable, setIsMetaDataAvailable] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const response = await fetch('/api/metadata/fetch');
        const data = await response.json();
        setIsMetaDataAvailable(data.exists);
      } catch (error) {
        console.error('Failed to fetch metadata:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMetadata();
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-1 w-full items-center justify-center p-4 min-h-[calc(100vh-4rem)]" />
    );
  }

  return (
    <div className="flex-1 flex w-full">
      {!isMetaDataAvailable ? (
        <div className="w-full flex items-center justify-center p-4 min-h-[calc(100vh-4rem)]">
          <InitialForm />
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center min-h-[calc(100vh-4rem)]">
          {/* Top Status Pill */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Workspace active & ready
          </div>

          {/* Main Centered Headline */}
          <h1 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.15]">
            <span className="text-white block">Your AI Support Workspace,</span>
            <span className="text-zinc-500 block mt-1">
              centralized and ready to deploy.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed">
            Train your assistant on custom documentation, configure widget appearance,
            and manage live customer conversations from one unified dashboard.
          </p>

          {/* Highlighted Non-Working Callout Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 select-none">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_25px_rgba(255,255,255,0.15)] cursor-default">
              <BookOpen className="h-4 w-4 text-zinc-800" />
              Go to Knowledge Page to start
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-300 cursor-default">
              <Sparkles className="h-4 w-4 text-zinc-400" />
              Use sidebar to explore modules
            </div>
          </div>

          {/* Minimal Dashboard Quick-Guide Footer Strip */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl w-full text-left">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <p className="text-xs font-semibold text-zinc-200">1. Knowledge Base</p>
              <p className="mt-1 text-xs text-zinc-500">
                Upload PDFs, URLs, or text snippets to ground your AI responses.
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <p className="text-xs font-semibold text-zinc-200">2. Widget Sections</p>
              <p className="mt-1 text-xs text-zinc-500">
                Customize tone, quick prompts, and embed script settings.
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <p className="text-xs font-semibold text-zinc-200">3. Live Conversations</p>
              <p className="mt-1 text-xs text-zinc-500">
                Monitor user queries and test RAG retrieval accuracy in real time.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;