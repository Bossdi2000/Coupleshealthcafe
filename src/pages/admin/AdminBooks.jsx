import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Save } from 'lucide-react';
import { pageTransition, buttonMotion } from '../../animations/motionVariants';
import { getBooks, resetBooks, saveBooks } from '../../data/booksStore';

export default function AdminBooks() {
  const [items, setItems] = useState(() => getBooks());
  const [selectedId, setSelectedId] = useState(() => getBooks()[0]?.id || '');
  const [msg, setMsg] = useState('');

  const selected = useMemo(() => items.find((b) => b.id === selectedId) || items[0], [items, selectedId]);

  const updateField = (key, value) => {
    setItems((prev) => prev.map((b) => (b.id === selected.id ? { ...b, [key]: value } : b)));
  };

  const save = () => {
    try {
      saveBooks(items);
      setMsg('Saved (demo). Stored in browser (localStorage). For real persistence, connect a database.');
      setTimeout(() => setMsg(''), 4000);
    } catch {
      setMsg('Could not save (localStorage blocked).');
    }
  };

  const resetToDefaults = () => {
    try {
      resetBooks();
    } catch {
      // ignore
    }
    const fresh = getBooks();
    setItems(fresh);
    setSelectedId(fresh[0]?.id || '');
    setMsg('Reset to default books from src/data/books.js');
    setTimeout(() => setMsg(''), 4000);
  };

  if (!selected) {
    return (
      <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit" className="rounded-[2rem] glass-panel p-6">
        <p className="text-sm text-[#654558]">No books found.</p>
      </motion.div>
    );
  }

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit" className="space-y-6">
      <div className="rounded-[2rem] glass-panel p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">Content</p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#301024]">Books</h1>
          <p className="mt-2 text-sm text-[#654558]">Edit book details (demo). Changes are saved to your browser only.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={resetToDefaults} className="rounded-full bg-white/70 border border-[#FDB6E2]/70 px-5 py-2.5 text-sm font-semibold text-[#780247] hover:bg-white transition-colors">
            Reset
          </button>
          <motion.button type="button" onClick={save} {...buttonMotion} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-5 py-2.5 text-sm font-semibold text-white shadow-md">
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>Save</span>
          </motion.button>
        </div>
      </div>

      {msg ? <p className="text-sm text-[#780247] bg-white/70 border border-[#FDB6E2]/60 rounded-2xl px-4 py-3">{msg}</p> : null}

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        <div className="rounded-[2rem] glass-panel p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">Catalog</p>
          <div className="mt-4 space-y-2">
            {items.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedId(b.id)}
                className={`w-full text-left rounded-2xl px-4 py-3 border transition-colors ${
                  b.id === selected.id ? 'bg-white/80 border-[#E90078]/30 text-[#780247]' : 'bg-white/40 border-[#FDB6E2]/40 text-[#301024] hover:bg-white/70'
                }`}
              >
                <p className="text-sm font-semibold">{b.title}</p>
                <p className="text-[11px] text-[#654558] mt-1">{b.category}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] glass-panel p-5 sm:p-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-[#780247]">Title</label>
              <input value={selected.title || ''} onChange={(e) => updateField('title', e.target.value)} className="mt-1 w-full rounded-2xl bg-white/70 border border-[#FDB6E2]/70 px-4 py-3 text-sm outline-none" />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#780247]">Category</label>
              <input value={selected.category || ''} onChange={(e) => updateField('category', e.target.value)} className="mt-1 w-full rounded-2xl bg-white/70 border border-[#FDB6E2]/70 px-4 py-3 text-sm outline-none" />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#780247]">Short description</label>
            <textarea value={selected.shortDescription || ''} onChange={(e) => updateField('shortDescription', e.target.value)} rows={3} className="mt-1 w-full rounded-2xl bg-white/70 border border-[#FDB6E2]/70 px-4 py-3 text-sm outline-none resize-none" />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#780247]">Cover image URL</label>
            <input value={selected.coverImage || ''} onChange={(e) => updateField('coverImage', e.target.value)} className="mt-1 w-full rounded-2xl bg-white/70 border border-[#FDB6E2]/70 px-4 py-3 text-sm outline-none" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-[#780247]">Price (NGN)</label>
              <input value={selected.priceNgn ?? ''} onChange={(e) => updateField('priceNgn', e.target.value === '' ? '' : Number(e.target.value))} type="number" className="mt-1 w-full rounded-2xl bg-white/70 border border-[#FDB6E2]/70 px-4 py-3 text-sm outline-none" />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#780247]">Download URL (after verified payment)</label>
              <input value={selected.downloadUrl || ''} onChange={(e) => updateField('downloadUrl', e.target.value)} className="mt-1 w-full rounded-2xl bg-white/70 border border-[#FDB6E2]/70 px-4 py-3 text-sm outline-none" placeholder="https://..." />
            </div>
          </div>

          <p className="text-[11px] text-[#654558]">
            Note: To make edits visible on the public site for all users, we’ll need to store books in a backend/database (recommended). This admin editor is a starting UI.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
