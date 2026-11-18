import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, Mail, Phone, Clock, CheckCircle2, 
  RefreshCw, Search, Trash2, Edit3, X, Check, Eye
} from 'lucide-react';
import Button from '../../components/common/Button';
import { getContactMessages, markMessageRead, updateMessageNotes, deleteMessage } from '../../services/api';

const AdminMessagesPage = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [noteText, setNoteText] = useState('');
  const [notification, setNotification] = useState(null);

  const loadMessages = async () => {
    setLoading(true);
    try {
      const params = {};
      if (dateFilter) params.date = dateFilter;
      if (searchTerm.trim()) params.search = searchTerm.trim();
      const data = await getContactMessages(params);
      setMessages(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load messages:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, [dateFilter]);

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3500);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadMessages();
  };

  const handleToggleRead = async (msg) => {
    try {
      const updated = await markMessageRead(msg.id);
      setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, is_read: !m.is_read } : m));
      showToast(msg.is_read ? 'Marked as unread' : 'Marked as handled');
    } catch (err) {
      console.error("Failed to toggle read state:", err);
    }
  };

  const handleDelete = async (msg) => {
    if (window.confirm(`Are you sure you want to delete message from "${msg.name}"?`)) {
      try {
        await deleteMessage(msg.id);
        setMessages(prev => prev.filter(m => m.id !== msg.id));
        showToast('Message deleted');
      } catch (err) {
        console.error("Failed to delete message:", err);
      }
    }
  };

  const handleSaveNotes = async (id) => {
    try {
      await updateMessageNotes(id, noteText);
      setMessages(prev => prev.map(m => m.id === id ? { ...m, internal_notes: noteText } : m));
      setEditingNoteId(null);
      showToast('Internal note saved');
    } catch (err) {
      console.error("Failed to save note:", err);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-950/90 text-emerald-300 border border-emerald-800 shadow-luxury text-xs font-medium animate-fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-luxury-border">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
            Inbound Communications
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Client Messages & Inquiries
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            General dispatch messages, executive charter questions, and concierge feedback.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={loadMessages}
            loading={loading}
            className="text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Refresh Inbox
          </Button>
        </div>
      </div>

      {/* Search & Date Filter Bar */}
      <div className="bg-luxury-surface border border-luxury-border rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-luxury">
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-luxury-textMuted absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by client name, email, or message keyword..."
            className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-2 text-xs text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[40px]"
          />
        </form>

        <div className="flex items-center gap-2">
          <span className="text-xs text-luxury-textMuted whitespace-nowrap">Filter Date:</span>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="bg-luxury-card border border-luxury-border rounded-xl px-3 py-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[40px]"
          />
          {dateFilter && (
            <button
              type="button"
              onClick={() => setDateFilter('')}
              className="p-2 text-luxury-textSecondary hover:text-luxury-textPrimary"
              title="Clear date"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Message Cards */}
      {messages.length === 0 ? (
        <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-12 text-center text-xs text-luxury-textMuted shadow-luxury">
          No contact inquiries match your criteria.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-5 rounded-2xl border shadow-luxury transition-all space-y-3 ${
                msg.is_read
                  ? 'bg-luxury-surface border-luxury-border'
                  : 'bg-luxury-surface border-luxury-gold/60 shadow-luxury-glow'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-luxury-border/60">
                <div className="flex items-center gap-2.5">
                  <span className="font-serif font-bold text-base text-luxury-textPrimary">
                    {msg.name}
                  </span>
                  {!msg.is_read ? (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-luxury-gold text-luxury-bg font-bold uppercase tracking-wider">
                      New Inquiry
                    </span>
                  ) : (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-luxury-card text-luxury-textMuted border border-luxury-border uppercase tracking-wider">
                      Handled
                    </span>
                  )}
                </div>

                <div className="text-[11px] text-luxury-textMuted flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5 text-luxury-gold/70" />
                  <span>{new Date(msg.created_at).toLocaleString()}</span>
                </div>
              </div>

              {/* Contact Info */}
              <div className="flex flex-wrap gap-4 text-xs text-luxury-textSecondary">
                <a href={`mailto:${msg.email}`} className="flex items-center gap-1.5 hover:text-luxury-gold transition-colors">
                  <Mail className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>{msg.email}</span>
                </a>
                {msg.phone && (
                  <a href={`tel:${msg.phone}`} className="flex items-center gap-1.5 hover:text-luxury-gold transition-colors">
                    <Phone className="w-3.5 h-3.5 text-luxury-gold" />
                    <span>{msg.phone}</span>
                  </a>
                )}
              </div>

              {msg.subject && (
                <div className="text-xs text-luxury-gold font-medium pt-1">
                  Subject: {msg.subject}
                </div>
              )}

              {/* Message Content */}
              <div className="text-xs text-luxury-textPrimary bg-luxury-card p-3.5 rounded-xl border border-luxury-border/60 leading-relaxed">
                {msg.message}
              </div>

              {/* Internal Notes Section */}
              <div className="bg-luxury-card/60 p-3 rounded-xl border border-luxury-border/40 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-luxury-textSecondary text-[11px] uppercase tracking-wider">
                    Internal Dispatch Notes:
                  </span>
                  {editingNoteId !== msg.id && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingNoteId(msg.id);
                        setNoteText(msg.internal_notes || '');
                      }}
                      className="text-luxury-gold hover:underline text-[11px] flex items-center gap-1 font-medium"
                    >
                      <Edit3 className="w-3 h-3" /> {msg.internal_notes ? 'Edit Note' : 'Add Note'}
                    </button>
                  )}
                </div>

                {editingNoteId === msg.id ? (
                  <div className="space-y-2 pt-1">
                    <textarea
                      rows={2}
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      placeholder="Add internal dispatch status notes..."
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg p-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingNoteId(null)}
                        className="px-2.5 py-1 rounded text-[11px] bg-luxury-surface text-luxury-textSecondary hover:text-luxury-textPrimary"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveNotes(msg.id)}
                        className="px-3 py-1 rounded text-[11px] bg-luxury-gold text-luxury-bg font-semibold hover:opacity-90"
                      >
                        Save Note
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-luxury-textMuted italic">
                    {msg.internal_notes || 'No internal notes added.'}
                  </p>
                )}
              </div>

              {/* Actions Footer */}
              <div className="pt-2 border-t border-luxury-border/50 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => handleToggleRead(msg)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                    msg.is_read
                      ? 'bg-luxury-card text-luxury-textSecondary border-luxury-border hover:text-luxury-textPrimary'
                      : 'bg-luxury-gold text-luxury-bg border-luxury-gold font-semibold'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{msg.is_read ? 'Mark as Unhandled' : 'Mark as Handled'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(msg)}
                  className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-red-400 transition-colors"
                  title="Delete Inquiry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminMessagesPage;
