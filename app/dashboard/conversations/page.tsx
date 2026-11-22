'use client'

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Loader2, MessageSquare, MoreHorizontal, Search, Send, User } from 'lucide-react';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';

interface Conversation {
  id: string;
  user: string;
  lastMessage: string;
  time: string;
  email?: string;
  visitor_ip?: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

const formatVisitorName = (conv: Conversation) => {
  if (!conv.user) return 'Visitor';
  if (conv.user.includes('${ip}')) {
    return conv.visitor_ip ? `#Visitor (${conv.visitor_ip})` : 'Visitor';
  }
  return conv.user;
};

const ConversationPage = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currentMessages, setCurrentMessages] = useState<Message[]>([]);
  const [isLoadingList, setIsLoadingList] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [replyContent, setReplyContent] = useState("");
  const [isSending, setIsSending] = useState(false);

  const messagesScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const res = await fetch("/api/conversations");
        const data = await res.json();
        setConversations(data.conversations || []);
      } catch (error) {
        console.error("Failed to fetch conversations", error);
      } finally {
        setIsLoadingList(false);
      }
    };
    fetchConversations();
  }, []);

  useEffect(() => {
    if (!selectedId) return;

    const fetchMessages = async () => {
      setIsLoadingMessages(true);
      try {
        const res = await fetch(`/api/conversations/${selectedId}/messages`);
        const data = await res.json();
        setCurrentMessages(data.messages || []);
      } catch (error) {
        console.error("Failed to fetch messages", error);
      } finally {
        setIsLoadingMessages(false);
      }
    };
    fetchMessages();
  }, [selectedId]);

  // Scroll ONLY the inner Radix ScrollArea viewport so the outer window never shifts
  useEffect(() => {
    const viewport = messagesScrollRef.current?.querySelector(
      '[data-radix-scroll-area-viewport]'
    ) as HTMLElement | null;
    if (viewport) {
      viewport.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" });
    }
  }, [currentMessages, isLoadingMessages]);

  const handleSendReply = async () => {
    if (!replyContent.trim() || !selectedId) return;
    setIsSending(true);
    try {
      const res = await fetch(`/api/conversations/${selectedId}/reply`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: replyContent }),
      });

      if (res.ok) {
        const newMsg: Message = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: replyContent,
          created_at: new Date().toISOString(),
        };
        setCurrentMessages((prev) => [...prev, newMsg]);
        setReplyContent("");

        setConversations((prev) =>
          prev.map((c) =>
            c.id === selectedId
              ? { ...c, lastMessage: replyContent, time: "Just now" }
              : c
          )
        );
      }
    } catch (error) {
      console.error("Failed to send reply", error);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendReply();
    }
  };

  const filteredConversations = conversations.filter(
    (c) =>
      c.user?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lastMessage?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedConv = conversations?.find((c) => c.id === selectedId);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-black animate-in fade-in duration-500">
      {/* Left Sidebar: Inbox List */}
      <div className="flex h-full w-[350px] md:w-[400px] shrink-0 flex-col border-r border-white/5 bg-[#050509]">
        <div className="shrink-0 space-y-4 border-b border-white/5 p-4">
          <div className="flex items-center justify-between">
            <h1 className="font-semibold text-white">Inbox</h1>
            <div className="text-xs text-zinc-500">
              {filteredConversations.length} conversations
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
            <Input
              placeholder="Search..."
              className="border-white/10 bg-[#0A0A0E] pl-9 text-sm focus-visible:ring-0"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <ScrollArea className="flex-1 min-h-0">
          <div className="flex flex-col">
            {isLoadingList ? (
              <div className="flex items-center justify-center py-10">
                <Loader2 className="h-6 w-6 animate-spin text-zinc-500" />
              </div>
            ) : filteredConversations.length === 0 ? (
              <div className="py-10 text-center text-sm text-zinc-500">
                No conversations found
              </div>
            ) : (
              filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => setSelectedId(conversation.id)}
                  className={cn(
                    "flex flex-col items-start gap-2 border-b border-white/5 p-4 text-left transition-colors hover:bg-white/[0.02]",
                    selectedId === conversation.id
                      ? "border-l-2 border-l-indigo-500 border-b-transparent bg-white/[0.04]"
                      : "border-l-2 border-l-transparent"
                  )}
                >
                  <div className="flex w-full flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "max-w-[180px] truncate text-sm font-medium",
                          selectedId === conversation.id
                            ? "text-white"
                            : "text-zinc-300"
                        )}
                      >
                        {formatVisitorName(conversation)}
                      </span>
                      <span className="shrink-0 text-[10px] text-zinc-500">
                        {conversation.time}
                      </span>
                    </div>
                    <span className="line-clamp-1 w-full text-xs text-zinc-500">
                      {conversation.lastMessage}
                    </span>
                  </div>
                </button>
              ))
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Right Pane: Active Conversation */}
      <div className="flex h-full min-w-0 flex-1 flex-col bg-[#0a0a0e]">
        {selectedConv ? (
          <>
            {/* Sticky Chat Header */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/5 bg-[#0E0E12] px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800">
                  <User className="h-4 w-4 text-zinc-400" />
                </div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-medium text-white">
                    {formatVisitorName(selectedConv)}
                  </h2>
                  {selectedConv.visitor_ip && (
                    <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-xs text-zinc-500">
                      {selectedConv.visitor_ip}
                    </span>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-zinc-400"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>

            {/* Scrollable Messages Area */}
            <div ref={messagesScrollRef} className="flex min-h-0 flex-1 flex-col">
              <ScrollArea className="flex-1 min-h-0 p-6">
                {isLoadingMessages ? (
                  <div className="flex items-center justify-center p-10">
                    <Loader2 className="h-6 w-6 animate-spin text-zinc-500" />
                  </div>
                ) : (
                  <div className="mx-auto max-w-3xl space-y-6">
                    {currentMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={cn(
                          "flex w-full gap-3",
                          msg.role === "user" ? "flex-row-reverse" : "flex-row"
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/5",
                            msg.role === "user" ? "bg-zinc-800" : "bg-indigo-600"
                          )}
                        >
                          {msg.role === "user" ? (
                            <User className="h-4 w-4 text-zinc-400" />
                          ) : (
                            <div className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border-black/10 bg-black/20">
                              <Image
                                src="https://images.unsplash.com/vector-1786096370140-b01477c0599d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                alt="Support Agent"
                                width={40}
                                height={40}
                                className="h-full w-full object-cover"
                              />
                              <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 animate-pulse rounded-full border-2 border-[#0A0A0E] bg-emerald-500" />
                            </div>
                          )}
                        </div>
                        <div
                          className={cn(
                            "flex max-w-[70%] flex-col gap-1",
                            msg.role === "user" ? "items-end" : "items-start"
                          )}
                        >
                          <div
                            className={cn(
                              "rounded-lg p-3 text-sm leading-relaxed",
                              msg.role === "user"
                                ? "bg-zinc-800 text-zinc-200"
                                : "border border-white/10 bg-[#050509] text-zinc-300"
                            )}
                          >
                            {msg.content}
                          </div>
                          <span className="px-1 text-[10px] text-zinc-600">
                            {msg.created_at
                              ? new Date(msg.created_at).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })
                              : ""}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </div>

            {/* Sticky Bottom Reply Box */}
            <div className="shrink-0 border-t border-white/5 bg-[#0e0e12] p-4">
              <div className="mx-auto flex max-w-3xl gap-2">
                <Input
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your reply..."
                  className="border-white/10 bg-zinc-900/50 text-zinc-200 placeholder:text-zinc-600"
                  disabled={isSending}
                />
                <Button
                  onClick={handleSendReply}
                  disabled={!replyContent.trim() || isSending}
                  size="icon"
                  className="bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  {isSending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 text-zinc-500">
            <MessageSquare className="h-8 w-8 text-zinc-700" />
            <p>Select a conversation to view details</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationPage;