import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabaseClient';

// Icons from Lucide React (simulated for direct HTML output)
// In a real React app, you would import them like:
// import { Download, FileText, CalendarDays, Hourglass, X } from 'lucide-react';

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-download">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </svg>
);
const FileTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-text">
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </svg>
);
const CalendarDaysIcon = () => (
  // Corrected: Removed extra '=' from xmlns attribute
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucude-calendar-days">
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M3 10h18" />
    <path d="M8 14h.01" />
    <path d="M12 14h.01" />
    <path d="M16 14h.01" />
    <path d="M8 18h.01" />
    <path d="M12 18h.01" />
    <path d="M16 18h.01" />
  </svg>
);
const HourglassIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-hourglass">
    <path d="M5 22h14" />
    <path d="M5 2h14" />
    <path d="M17 22v-4.172a2 2 0 0 0-.59-1.409L12 12l-4.41-4.41A2 2 0 0 0 7 6.172V2" />
    <path d="M7 2v4.172a2 2 0 0 0 .59 1.409L12 12l4.41 4.41a2 2 0 0 0 .59 1.409V22" />
  </svg>
);
const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);


// Helper function to calculate days remaining
const getDaysRemaining = (expiryDate) => {
  const now = new Date();
  const expiry = new Date(expiryDate);
  const diffTime = expiry.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
};

// Built-in fallback data for downloads (used when Supabase isn't configured or reachable)
const initialDownloads = [
  {
    id: 'marks-1',
    title: 'All Grades - End Term 1 2025 Marks',
    url: '/downloads/marks/end-term-1-2025.zip', // Placeholder URL
    category: 'Marks',
    groupTitle: '📊 Marks',
    groupSubtitle: 'End Term 1 2025',
    uploadedDate: '2025-04-15',
    expiresOn: '2025-10-30',
  },
  {
    id: 'past-papers-1',
    title: 'Grade 7 Term 1 exams - KIS',
    url: '/downloads/exams/GRADE 7 KIS MIDTERM 1 EXAM.pdf',
    category: 'Past Papers',
    groupTitle: '📊 Past Papers',
    uploadedDate: '2024-03-01',
    expiresOn: '2025-12-31',
  },
  {
    id: 'past-papers-2',
    title: 'KJSEA Integrated Science Paper 2',
    url: '/downloads/exams/GRADE 7 KIS MIDTERM 1 EXAM.pdf',
    category: 'Past Papers',
    groupTitle: '📊 Past Papers',
    uploadedDate: '2024-06-20',
    expiresOn: '2026-06-30',
  },
  {
    id: 'fee-1',
    title: 'Revised Primary Section Fee Structure - 2025',
    url: '/downloads/docs/FeeStructureForPry.pdf',
    category: 'Fees Structures',
    groupTitle: '💸 Fees Structures',
    uploadedDate: '2025-01-10',
    expiresOn: '2025-12-31',
  },
  {
    id: 'fee-2',
    title: 'Revised Junior School Fee Structure - 2025',
    url: '/downloads/docs/FeeStructureForJs.pdf',
    category: 'Fees Structures',
    groupTitle: '💸 Fees Structures',
    uploadedDate: '2025-01-10',
    expiresOn: '2025-12-31',
  },
  {
    id: 'news-1',
    title: 'End of Term 3 Newsletter - 2024',
    url: '/downloads/docs/CPS-NEWSLETTER 2024.pdf',
    category: 'Newsletters',
    groupTitle: '📰 Newsletters',
    uploadedDate: '2024-11-25',
    expiresOn: '2025-07-01',
  },
  {
    id: 'news-2',
    title: 'End of Term 1 Newsletter- 2025',
    url: '/downloads/docs/CPS-NEWSLETTER TERM I 2025 v.1.pdf',
    category: 'Newsletters',
    groupTitle: '📰 Newsletters',
    uploadedDate: '2025-03-30',
    expiresOn: '2025-09-30',
  },
  {
    id: 'other-1',
    title: 'Football Match Term 1 2025',
    url: '/downloads/docs/FootBall Match Poster.pdf',
    category: 'Other Downloads',
    groupTitle: '📎 Other Downloads',
    uploadedDate: '2025-02-18',
    expiresOn: '2025-05-15', // Event passed, but download might still be relevant for archive
  },
  {
    id: 'other-2',
    title: 'Volleyball camp Dec 2024 Holiday',
    url: '/downloads/docs/VOLLEYBALL TRAINING CAMP 2024 - December Holiday.pdf',
    category: 'Other Downloads',
    groupTitle: '📎 Other Downloads',
    uploadedDate: '2024-10-05',
    expiresOn: '2025-03-31',
  },
  {
    id: 'other-3',
    title: 'Uniform Requirements & Guidelines',
    url: 'https://placehold.co/600x400/90EE90/000000?text=Dummy+Uniform+Doc',
    category: 'Other Downloads',
    groupTitle: '📎 Other Downloads',
    uploadedDate: '2023-08-10',
    expiresOn: '2028-12-31', // Long-term document
  },
];

// Resolve asset URLs from the public folder so they work in production and when the app
// is served from a subpath (e.g., GitHub Pages). External URLs are returned unchanged.
const resolveAssetUrl = (url) => {
  if (!url) return url;
  if (/^https?:\/\//i.test(url)) return url; // external link
  // normalize leading './' to '/'
  const normalized = url.replace(/^\.\//, '/');
  const resolved = `${process.env.PUBLIC_URL || ''}${normalized}`;
  return encodeURI(resolved);
};

// Extract a safe filename (with extension) from a URL for the download attribute
const getFileNameFromUrl = (url) => {
  try {
    const u = new URL(url, window.location.origin);
    const base = u.pathname.split('/').pop();
    return decodeURIComponent(base || 'download');
  } catch (e) {
    const base = (url || '').split('?')[0].split('/').pop();
    return decodeURIComponent(base || 'download');
  }
};

// Helper function to format date
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

// Download Confirmation Modal Component
const ConfirmationModal = ({ download, onConfirm, onCancel }) => {
  if (!download) return null;

  const daysRemaining = getDaysRemaining(download.expiresOn);
  const isExpired = daysRemaining === 0 && new Date() > new Date(download.expiresOn);

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50 font-inter">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md transform transition-all duration-300 scale-95 opacity-0 animate-scaleIn">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Confirm Download</h2>
          <button onClick={onCancel} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <XIcon className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        <div className="space-y-3 text-gray-700 mb-6">
          <p className="flex items-center gap-2">
            <FileTextIcon className="h-5 w-5 text-indigo-500" />
            <span className="font-semibold">{download.title}</span>
          </p>
          <p className="flex items-center gap-2">
            <CalendarDaysIcon className="h-5 w-5 text-green-500" />
            Uploaded: {formatDate(download.uploadedDate)}
          </p>
          <p className="flex items-center gap-2">
            <HourglassIcon className="h-5 w-5 text-amber-500" />
            Expires On: {formatDate(download.expiresOn)}
          </p>
          <p className={`text-sm ${isExpired ? 'text-red-600 font-bold' : 'text-gray-600'}`}>
            {isExpired
              ? 'This download has expired.'
              : `(Will stay for approximately ${daysRemaining} day${daysRemaining !== 1 ? 's' : ''})`}
          </p>
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-5 py-2 rounded-lg bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors duration-200 shadow"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isExpired}
            className={`px-5 py-2 rounded-lg text-white font-medium transition-all duration-200 shadow-md ${
              isExpired ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800'
            }`}
          >
            Confirm Download
          </button>
        </div>
      </div>
    </div>
  );
};


const DownloadsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [selectedDownload, setSelectedDownload] = useState(null);
  const [message, setMessage] = useState('');
  const [downloads, setDownloads] = useState(initialDownloads);
  const [loading, setLoading] = useState(true);

  // Load downloads from Supabase if configured
  useEffect(() => {
    let ignore = false;
    const load = async () => {
      try {
        if (!process.env.REACT_APP_SUPABASE_URL || !process.env.REACT_APP_SUPABASE_ANON_KEY) {
          setLoading(false);
          return; // keep fallback
        }
        const { data, error } = await supabase
          .from('downloads')
          .select('*')
          .eq('is_active', true)
          .order('uploaded_date', { ascending: false })
          .limit(100);
        if (error) throw error;
        const mapped = (data || []).map((d) => ({
          id: d.id,
          title: d.title,
          url: d.url,
          category: d.category,
          groupTitle: d.group_title || d.category,
          groupSubtitle: d.group_subtitle || undefined,
          uploadedDate: d.uploaded_date || null,
          expiresOn: d.expires_on || null,
        }));
        if (!ignore && mapped.length) setDownloads(mapped);
      } catch (e) {
        // keep fallback on errors
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    load();
    return () => { ignore = true; };
  }, []);

  // Get unique categories for the filter buttons from current dataset
  const categories = ['All', ...new Set(downloads.map(d => d.category))];

  // Filter downloads based on search term and active category
  const filteredDownloads = downloads.filter(download => {
    const matchesSearch = download.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || download.category === activeCategory;
    return matchesSearch && matchesCategory;
  }).reduce((acc, current) => {
      // Group downloads by their groupTitle
      if (!acc[current.groupTitle]) {
          acc[current.groupTitle] = {
              groupTitle: current.groupTitle,
              groupSubtitle: current.groupSubtitle,
              items: []
          };
      }
      acc[current.groupTitle].items.push(current);
      return acc;
  }, {});

  const handleDownloadClick = (download) => {
    setSelectedDownload(download);
    setShowConfirmationModal(true);
    setMessage(''); // Clear any previous messages
  };

  const confirmDownload = () => {
    if (selectedDownload) {
      const url = resolveAssetUrl(selectedDownload.url);
      // Use anchor with download when supported; otherwise fall back to opening in a new tab
      const supportsDownload = 'download' in HTMLAnchorElement.prototype;
      if (supportsDownload) {
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', getFileNameFromUrl(url)); // Preserve file extension
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        window.open(url, '_blank');
      }

      setMessage(`"${selectedDownload.title}" download initiated successfully!`);
      setShowConfirmationModal(false);
      setSelectedDownload(null);
    }
  };

  const cancelDownload = () => {
    setShowConfirmationModal(false);
    setSelectedDownload(null);
    setMessage('Download cancelled.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-start justify-center p-4 sm:p-6 lg:p-8 font-inter text-gray-800">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl overflow-hidden animate-fadeInUp">
        <header className="p-6 pb-4 sm:p-8 sm:pb-5 bg-indigo-700 text-white text-center rounded-t-3xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2 leading-tight">
            <span role="img" aria-label="folder">📂</span> School Downloads
          </h1>
          <p className="text-indigo-100 text-md sm:text-lg">Everything you need—organized and just a click away.</p>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <div className="search-bar mb-6">
            <input
              type="text"
              placeholder="Search reports, fees, letters... try 'Term 2 report'"
              className="w-full p-3 pl-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition-all duration-200 text-gray-700 shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="categories flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full font-medium text-sm transition-all duration-200 shadow-md
                  ${activeCategory === category
                    ? 'bg-indigo-600 text-white ring-2 ring-indigo-400 ring-offset-2'
                    : 'bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-700'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {message && (
            <div className="p-3 mb-6 rounded-lg bg-indigo-100 text-indigo-800 font-medium text-center shadow-sm">
              {message}
            </div>
          )}

          <div className="downloads space-y-8">
            {loading && (
              <div className="text-center text-gray-500 py-10 text-lg">Loading downloads…</div>
            )}
            {Object.keys(filteredDownloads).length === 0 ? (
              <div className="text-center text-gray-500 py-10 text-lg">
                No downloads found matching your criteria.
              </div>
            ) : (
              Object.values(filteredDownloads).map((group, index) => (
                <div key={group.groupTitle || index} className="download-group bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
                  <h2 id={group.groupTitle.toLowerCase().replace(/\s/g, '-').replace(/[^\w-]/g, '')} className="text-2xl font-bold text-gray-700 mb-2">
                    {group.groupTitle}
                  </h2>
                  {group.groupSubtitle && <p className="text-gray-500 mb-4 text-sm">{group.groupSubtitle}</p>}
                  <div className="space-y-3">
                    {group.items.map(item => (
                      <div key={item.id} className="item flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors duration-200 shadow-sm">
                        <div className="flex-grow mb-2 sm:mb-0">
                          <span className="title font-semibold text-gray-900 flex items-center gap-2">
                            <FileTextIcon className="h-5 w-5 text-indigo-500 flex-shrink-0" />
                            {item.title}
                          </span>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600 mt-1 sm:mt-0 ml-7 sm:ml-0">
                            <span className="flex items-center gap-1">
                              <CalendarDaysIcon className="h-4 w-4 text-green-500" />
                              Uploaded: {formatDate(item.uploadedDate)}
                            </span>
                            <span className="flex items-center gap-1">
                              <HourglassIcon className="h-4 w-4 text-amber-500" />
                              Expires: {formatDate(item.expiresOn)}
                              <span className="ml-1 text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                                {getDaysRemaining(item.expiresOn) > 0 ? `${getDaysRemaining(item.expiresOn)} days left` : 'Expired'}
                              </span>
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDownloadClick(item)}
                          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500 text-white font-medium hover:bg-indigo-600 active:bg-indigo-700 transition-all duration-200 shadow-md text-sm whitespace-nowrap"
                          aria-label={`Download ${item.title}`}
                          disabled={getDaysRemaining(item.expiresOn) === 0 && new Date() > new Date(item.expiresOn)}
                        >
                          <DownloadIcon className="h-4 w-4" />
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </main>
      </div>

      <ConfirmationModal
        download={selectedDownload}
        onConfirm={confirmDownload}
        onCancel={cancelDownload}
      />

      <style jsx>{`
        .animate-fadeInUp {
          animation: fadeInUp 0.7s ease-out forwards;
          opacity: 0;
          transform: translateY(20px);
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out forwards;
        }

        @keyframes scaleIn {
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* Inter font import for consistent styling */
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        body {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
      <script src="https://cdn.tailwindcss.com"></script>
    </div>
  );
};

export default DownloadsPage;
