import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase, getPublicUrl } from '../lib/supabaseClient';
import PageContentTab from './PageContentTab';

const categories = [
  'Marks',
  'Past Papers',
  'Fees Structures',
  'Newsletters',
  'Other Downloads'
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const tabs = useMemo(() => ([
    { key: 'downloads', label: 'Downloads' },
    { key: 'home', label: 'Home' },
    { key: 'aboutcps', label: 'About CPS' },
    { key: 'admissions', label: 'Admissions' },
    { key: 'events', label: 'Events' },
    { key: 'mentorship', label: 'Mentorship' },
    { key: 'alumni', label: 'Alumni' },
    { key: 'ourstaff', label: 'Our Staff' },
    { key: 'studentsleadership', label: 'Student Leadership' },
    { key: 'deanacademics', label: 'Dean Academics' },
    { key: 'cpsprimary', label: 'CPS Primary' },
    { key: 'cpsjs', label: 'CPS JS' },
    { key: 'departments', label: 'Departments' },
    { key: 'cpslaboratory', label: 'Laboratory' },
    { key: 'cpsictcenter', label: 'ICT Center' },
    { key: 'cpscareers', label: 'Careers' },
    { key: 'privacypolicy', label: 'Privacy Policy' },
  ]), []);
  const [activeTab, setActiveTab] = useState('downloads');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [groupTitle, setGroupTitle] = useState('');
  const [groupSubtitle, setGroupSubtitle] = useState('');
  const [expiresOn, setExpiresOn] = useState('');
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [recent, setRecent] = useState([]);
  const [busy, setBusy] = useState(false);

  const bucket = process.env.REACT_APP_SUPABASE_STORAGE_BUCKET || 'downloads';

  useEffect(() => {
    let active = true;
    const init = async () => {
      const { data } = await supabase.auth.getSession();
      if (!active) return;
      setSession(data?.session || null);
    };
    init();
    const { data: sub } = supabase.auth.onAuthStateChange((_event, sess) => {
      if (!active) return;
      setSession(sess || null);
    });
    return () => {
      active = false;
      sub?.subscription?.unsubscribe?.();
    };
  }, []);

  const fetchRecent = async () => {
    const { data, error: err } = await supabase
      .from('downloads')
      .select('*')
      .order('uploaded_date', { ascending: false })
      .limit(10);
    if (!err) setRecent(data || []);
  };

  useEffect(() => { fetchRecent(); }, []);

  const categoryFolder = useMemo(() => {
    // map categories to storage folders
    const key = (category || '').toLowerCase();
    if (key.includes('marks')) return 'marks';
    if (key.includes('past')) return 'exams';
    if (key.includes('fee')) return 'docs';
    if (key.includes('news')) return 'docs';
    return 'docs';
  }, [category]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) { setError('Please select a file to upload'); return; }
    setBusy(true);
    setMessage('');
    setError('');
    try {
      // sanitize file name (keep extension)
      const original = file.name;
      const safeBase = original.replace(/\s+/g, '-').replace(/[^A-Za-z0-9._-]/g, '');
      const timestamp = Date.now();
      const path = `${categoryFolder}/${timestamp}-${safeBase}`;

      const { error: upErr } = await supabase.storage.from(bucket).upload(path, file, {
        cacheControl: '3600',
        upsert: true,
      });
      if (upErr) throw upErr;

      const publicUrl = getPublicUrl(bucket, path);
      if (!publicUrl) throw new Error('Could not get public URL. Ensure the bucket is public or create a signed URL.');

      const payload = {
        title,
        url: publicUrl,
        category,
        group_title: groupTitle || category,
        group_subtitle: groupSubtitle || null,
        uploaded_date: new Date().toISOString().slice(0, 10),
        expires_on: expiresOn || null,
        is_active: true,
      };
      const { error: insErr } = await supabase.from('downloads').insert(payload);
      if (insErr) throw insErr;

      setMessage('Upload successful and download record saved.');
      setTitle('');
      setGroupTitle('');
      setGroupSubtitle('');
      setExpiresOn('');
      setFile(null);
      await fetchRecent();
    } catch (err) {
      setError(err?.message || 'Upload failed');
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter pt-[120px] pb-10">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <button onClick={signOut} className="px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700">Sign Out</button>
        </div>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200 overflow-x-auto">
          <nav className="flex gap-2 pb-2 min-w-max">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === t.key ? 'bg-white border border-b-0 border-gray-200 text-gray-900 shadow-sm' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        {activeTab === 'downloads' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form onSubmit={handleUpload} className="bg-white shadow rounded-xl p-5 space-y-4">
              <h2 className="text-lg font-semibold text-gray-800">Create Download</h2>
              {message && <div className="p-3 rounded bg-green-50 text-green-700 text-sm">{message}</div>}
              {error && <div className="p-3 rounded bg-red-50 text-red-700 text-sm">{error}</div>}
              <div>
                <label className="block text-sm text-gray-700 mb-1">Title</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full border border-gray-300 rounded-lg p-2.5" placeholder="e.g., End Term 1 2025 Marks" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5">
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Group Title</label>
                <input value={groupTitle} onChange={(e) => setGroupTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5" placeholder="📊 Marks" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Group Subtitle</label>
                <input value={groupSubtitle} onChange={(e) => setGroupSubtitle(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5" placeholder="End Term 1 2025" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Expires On</label>
                <input type="date" value={expiresOn} onChange={(e) => setExpiresOn(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">File</label>
                <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="w-full" />
                <p className="text-xs text-gray-500 mt-1">Supported: PDF, DOCX, ZIP, etc.</p>
              </div>
              <button type="submit" disabled={busy} className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-60">{busy ? 'Uploading…' : 'Upload & Publish'}</button>
            </form>

            <div className="bg-white shadow rounded-xl p-5">
              <h2 className="text-lg font-semibold text-gray-800 mb-3">Recent Uploads</h2>
              <ul className="space-y-3">
                {recent.map((r) => (
                  <li key={r.id} className="p-3 rounded border border-gray-200 flex items-start justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{r.title}</p>
                      <p className="text-sm text-gray-600">{r.category} • {r.group_title || r.category}</p>
                      <a href={r.url} target="_blank" rel="noreferrer" className="text-sm text-blue-600 hover:underline break-all">{r.url}</a>
                    </div>
                  </li>
                ))}
                {!recent.length && <li className="text-gray-500 text-sm">No uploads found.</li>}
              </ul>
            </div>
          </div>
        ) : (
          <PageContentTab pageKey={activeTab} />
        )}
 
      </div>
    </div>
  );
};

export default AdminDashboard;
