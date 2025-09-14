import React, { useEffect, useMemo, useState } from 'react';
import { supabase, getPublicUrl } from '../lib/supabaseClient';

const ASSETS_BUCKET = 'assets';

const PageContentTab = ({ pageKey }) => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [selectedId, setSelectedId] = useState('new');
  const [title, setTitle] = useState('');
  const [sectionKey, setSectionKey] = useState('');
  const [orderIndex, setOrderIndex] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [contentJson, setContentJson] = useState('{}');
  const [mediaUrls, setMediaUrls] = useState([]);
  const [files, setFiles] = useState([]);

  const loadSections = async () => {
    setLoading(true);
    setError('');
    try {
      const { data, error: err } = await supabase
        .from('page_sections')
        .select('*')
        .eq('page_key', pageKey)
        .order('order_index', { ascending: true });
      if (err) throw err;
      const rows = data || [];
      setSections(rows);
      // If there are existing sections and none is selected yet, preselect the first and populate the form
      if (!editingId && rows.length && selectedId === 'new') {
        startEdit(rows[0]);
        setSelectedId(rows[0].id);
      }
    } catch (e) {
      setError(e?.message || 'Failed to load sections');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSections();
    // reset form when changing tabs
    onReset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageKey]);

  const onReset = () => {
    setEditingId(null);
    setSelectedId('new');
    setTitle('');
    setSectionKey('');
    setOrderIndex(0);
    setIsActive(true);
    setContentJson('{}');
    setMediaUrls([]);
    setFiles([]);
    setMessage('');
    setError('');
  };

  const startEdit = (row) => {
    setEditingId(row.id);
    setTitle(row.title || '');
    setSectionKey(row.section_key || '');
    setOrderIndex(row.order_index || 0);
    setIsActive(!!row.is_active);
    setContentJson(JSON.stringify(row.content || {}, null, 2));
    setMediaUrls(Array.isArray(row.media_urls) ? row.media_urls : []);
    setFiles([]);
    setMessage('');
    setError('');
  };

  const uploadFiles = async () => {
    const uploadedUrls = [];
    for (const file of files) {
      const safe = file.name.replace(/\s+/g, '-').replace(/[^A-Za-z0-9._-]/g, '');
      const path = `${pageKey}/${Date.now()}-${safe}`;
      const { error: upErr } = await supabase.storage.from(ASSETS_BUCKET).upload(path, file, {
        cacheControl: '3600',
        upsert: true,
      });
      if (upErr) throw upErr;
      const url = getPublicUrl(ASSETS_BUCKET, path);
      if (url) uploadedUrls.push(url);
    }
    return uploadedUrls;
  };

  const onSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');
    try {
      // parse content JSON
      let parsed = {};
      try {
        parsed = contentJson ? JSON.parse(contentJson) : {};
      } catch (je) {
        throw new Error('Content must be valid JSON');
      }
      // upload new files if any
      const newUrls = files.length ? await uploadFiles() : [];
      const allUrls = [...(mediaUrls || []), ...newUrls];

      const payload = {
        page_key: pageKey,
        section_key: sectionKey || null,
        title: title || null,
        content: parsed,
        media_urls: allUrls,
        order_index: Number(orderIndex) || 0,
        is_active: !!isActive,
      };

      if (editingId) {
        const { error: updErr } = await supabase
          .from('page_sections')
          .update(payload)
          .eq('id', editingId);
        if (updErr) throw updErr;
        setMessage('Section updated');
      } else {
        const { error: insErr } = await supabase
          .from('page_sections')
          .insert(payload);
        if (insErr) throw insErr;
        setMessage('Section added');
      }
      await loadSections();
      onReset();
    } catch (e) {
      setError(e?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm('Delete this section?')) return;
    try {
      const { error: delErr } = await supabase
        .from('page_sections')
        .delete()
        .eq('id', id);
      if (delErr) throw delErr;
      setMessage('Section deleted');
      await loadSections();
      if (editingId === id) onReset();
    } catch (e) {
      setError(e?.message || 'Delete failed');
    }
  };

  const removeMediaUrl = (idx) => {
    setMediaUrls(prev => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="bg-white shadow rounded-xl p-5">
      <h2 className="text-lg font-semibold text-gray-800 mb-3 capitalize">{pageKey} content</h2>
      {message && <div className="mb-3 p-3 rounded bg-green-50 text-green-700 text-sm">{message}</div>}
      {error && <div className="mb-3 p-3 rounded bg-red-50 text-red-700 text-sm">{error}</div>}

      {/* Section picker */}
      <div className="mb-4 flex items-center gap-3">
        <label className="text-sm text-gray-700">Select section</label>
        <select
          value={selectedId}
          onChange={(e) => {
            const val = e.target.value;
            setSelectedId(val);
            if (val === 'new') {
              onReset();
            } else {
              const row = sections.find(s => s.id === val);
              if (row) startEdit(row);
            }
          }}
          className="border border-gray-300 rounded-lg p-2 text-sm"
        >
          <option value="new">+ New section</option>
          {sections.map((s) => (
            <option key={s.id} value={s.id}>{(s.title || s.section_key || 'Untitled') + ` (#${s.order_index})`}</option>
          ))}
        </select>
      </div>

      <form onSubmit={onSave} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5" placeholder="Section title" />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Section Key</label>
            <input value={sectionKey} onChange={(e) => setSectionKey(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5" placeholder="e.g., hero, intro, cards" />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Order</label>
            <input type="number" value={orderIndex} onChange={(e) => setOrderIndex(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5" />
          </div>
          <div className="flex items-center gap-2 mt-6">
            <input id="is_active" type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
            <label htmlFor="is_active" className="text-sm text-gray-700">Active</label>
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Content (JSON)</label>
          <textarea value={contentJson} onChange={(e) => setContentJson(e.target.value)} rows={6} className="w-full border border-gray-300 rounded-lg p-2.5 font-mono text-sm" placeholder='{"heading":"...","body":"..."}' />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">Add Media Files</label>
          <input type="file" multiple onChange={(e) => setFiles(Array.from(e.target.files || []))} />
          {!!mediaUrls.length && (
            <div className="mt-2 text-xs text-gray-600 space-y-1">
              <div className="font-medium">Existing Media URLs:</div>
              {mediaUrls.map((u, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="truncate flex-1">{u}</div>
                  <button type="button" onClick={() => removeMediaUrl(i)} className="px-2 py-0.5 rounded bg-red-100 text-red-700 hover:bg-red-200">Remove</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60">{editingId ? 'Save Changes' : 'Add Section'}</button>
          <button type="button" onClick={onReset} className="px-4 py-2 rounded-lg bg-gray-100 text-gray-800 hover:bg-gray-200">Reset</button>
        </div>
      </form>

      <div className="mt-6">
        <h3 className="text-md font-semibold text-gray-800 mb-2">Existing Sections</h3>
        {loading ? (
          <div className="text-gray-500">Loading…</div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {sections.map((s) => (
              <li key={s.id} className="py-3 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="font-medium text-gray-900 truncate">{s.title || s.section_key || 'Untitled'} <span className="text-xs text-gray-500">#{s.order_index}</span></div>
                  <div className="text-xs text-gray-500 truncate">{s.section_key || '(no section key)'} • {s.is_active ? 'Active' : 'Inactive'}</div>
                </div>
                <div className="flex-shrink-0 flex gap-2">
                  <button onClick={() => startEdit(s)} className="px-3 py-1 rounded bg-indigo-600 text-white text-sm hover:bg-indigo-700">Edit</button>
                  <button onClick={() => onDelete(s.id)} className="px-3 py-1 rounded bg-red-600 text-white text-sm hover:bg-red-700">Delete</button>
                </div>
              </li>
            ))}
            {!sections.length && <li className="py-3 text-sm text-gray-500">No sections created yet.</li>}
          </ul>
        )}
      </div>
    </div>
  );
};

export default PageContentTab;
