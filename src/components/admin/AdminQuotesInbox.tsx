"use client";

import { useEffect, useState } from "react";
import { Loader2, Mail, Phone, ExternalLink } from "lucide-react";

interface QuoteItem {
  _id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  budgetRange?: string;
  description: string;
  referenceFiles: string[];
  status: string;
  createdAt: string;
}

interface MessageItem {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

const QUOTE_STATUSES = ["new", "contacted", "quoted", "closed"];

export default function AdminQuotesInbox() {
  const [tab, setTab] = useState<"quotes" | "messages">("quotes");
  const [quotes, setQuotes] = useState<QuoteItem[]>([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function loadData() {
    setLoading(true);
    try {
      const [quotesRes, messagesRes] = await Promise.all([
        fetch("/api/quotes"),
        fetch("/api/contact"),
      ]);
      const quotesData = await quotesRes.json();
      const messagesData = await messagesRes.json();
      setQuotes(quotesData.quotes ?? []);
      setMessages(messagesData.messages ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function updateQuoteStatus(id: string, status: string) {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/quotes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setQuotes((prev) =>
          prev.map((q) => (q._id === id ? { ...q, status } : q))
        );
      }
    } finally {
      setUpdatingId(null);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 size={24} className="animate-spin text-[var(--color-gold)]" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTab("quotes")}
          className={`px-4 py-2 text-sm border transition-colors ${
            tab === "quotes"
              ? "border-[var(--color-gold)] text-[var(--color-gold)]"
              : "border-[var(--color-hairline)] text-[var(--color-paper)]/60"
          }`}
        >
          Quote Requests ({quotes.length})
        </button>
        <button
          onClick={() => setTab("messages")}
          className={`px-4 py-2 text-sm border transition-colors ${
            tab === "messages"
              ? "border-[var(--color-gold)] text-[var(--color-gold)]"
              : "border-[var(--color-hairline)] text-[var(--color-paper)]/60"
          }`}
        >
          Contact Messages ({messages.length})
        </button>
      </div>

      {tab === "quotes" ? (
        quotes.length === 0 ? (
          <div className="border border-dashed border-[var(--color-hairline)] py-16 text-center">
            <p className="text-[var(--color-bronze)]">No quote requests yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {quotes.map((quote) => (
              <div
                key={quote._id}
                className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-5"
              >
                <div className="flex justify-between items-start flex-wrap gap-3 mb-3">
                  <div>
                    <p className="text-[var(--color-paper)] font-medium">{quote.name}</p>
                    <p className="text-xs text-[var(--color-bronze)] capitalize mt-0.5">
                      {quote.serviceType.replace("-", " ")}
                      {quote.budgetRange && ` · ${quote.budgetRange}`}
                    </p>
                  </div>
                  <select
                    value={quote.status}
                    onChange={(e) => updateQuoteStatus(quote._id, e.target.value)}
                    disabled={updatingId === quote._id}
                    className="bg-[var(--color-ink)] border border-[var(--color-hairline)] px-2.5 py-1.5 text-xs text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none appearance-none cursor-pointer capitalize"
                  >
                    {QUOTE_STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <p className="text-sm text-[var(--color-paper)]/75 mb-3 leading-relaxed">
                  {quote.description}
                </p>

                {quote.referenceFiles.length > 0 && (
                  <div className="flex gap-2 mb-3 flex-wrap">
                    {quote.referenceFiles.map((url, i) => (
                      <a
                        key={i}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[var(--color-gold)] hover:underline flex items-center gap-1"
                      >
                        Reference {i + 1} <ExternalLink size={11} />
                      </a>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-4 text-xs text-[var(--color-bronze)] pt-3 border-t border-[var(--color-hairline)]">
                  <a href={`mailto:${quote.email}`} className="flex items-center gap-1.5 hover:text-[var(--color-gold)]">
                    <Mail size={12} /> {quote.email}
                  </a>
                  <a href={`tel:${quote.phone}`} className="flex items-center gap-1.5 hover:text-[var(--color-gold)]">
                    <Phone size={12} /> {quote.phone}
                  </a>
                  <span className="ml-auto">
                    {new Date(quote.createdAt).toLocaleDateString("en-IN")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )
      ) : messages.length === 0 ? (
        <div className="border border-dashed border-[var(--color-hairline)] py-16 text-center">
          <p className="text-[var(--color-bronze)]">No messages yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-5"
            >
              <div className="flex justify-between items-start flex-wrap gap-3 mb-2">
                <div>
                  <p className="text-[var(--color-paper)] font-medium">{msg.subject}</p>
                  <p className="text-xs text-[var(--color-bronze)] mt-0.5">{msg.name}</p>
                </div>
                <span className="text-xs text-[var(--color-bronze)]">
                  {new Date(msg.createdAt).toLocaleDateString("en-IN")}
                </span>
              </div>
              <p className="text-sm text-[var(--color-paper)]/75 mb-3 leading-relaxed">
                {msg.message}
              </p>
              <div className="flex items-center gap-4 text-xs text-[var(--color-bronze)] pt-3 border-t border-[var(--color-hairline)]">
                <a href={`mailto:${msg.email}`} className="flex items-center gap-1.5 hover:text-[var(--color-gold)]">
                  <Mail size={12} /> {msg.email}
                </a>
                {msg.phone && (
                  <a href={`tel:${msg.phone}`} className="flex items-center gap-1.5 hover:text-[var(--color-gold)]">
                    <Phone size={12} /> {msg.phone}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
