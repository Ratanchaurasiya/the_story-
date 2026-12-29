import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Download,
  FileText,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import Breadcrumbs from '../components/ui/breadcrumbs';
import { PROJECT_INFO } from '../data/artefino.data';
import {
  deleteBrochureEnquiryRecord,
  deleteSiteVisitRecord,
  downloadRecordsCsv,
  listBrochureEnquiryRecords,
  listSiteVisitRecords,
} from '../services/enquiry.service';

const TAB_CONFIG = {
  visits: {
    id: 'visits',
    label: 'Site Visits',
    csvFilename: 'the-stories-naranpura-site-visits.csv',
  },
  enquiries: {
    id: 'enquiries',
    label: 'Brochure Enquiries',
    csvFilename: 'the-stories-naranpura-enquiries.csv',
  },
};

function formatTimestamp(value) {
  if (!value) return '—';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getRecordProject(item, activeTab) {
  if (activeTab === 'visits') {
    return item.project || 'THE STORIES | NARANPURA';
  }
  return item.projectName || item.project || 'THE STORIES | NARANPURA';
}

function getRecordPreference(item, activeTab) {
  if (activeTab === 'visits') {
    const parts = [item.bhk, item.budget].filter(Boolean);
    return parts.length ? parts.join(' · ') : '—';
  }
  const parts = [item.interestedIn, item.budget].filter(Boolean);
  return parts.length ? parts.join(' · ') : item.brochureName || '—';
}

function getRecordDate(item, activeTab) {
  if (activeTab === 'visits') {
    return item.visitDate || formatTimestamp(item.createdAt || item.ts);
  }
  return formatTimestamp(item.submittedAt || item.ts);
}

function buildWhatsAppUrl(item, activeTab) {
  const digits = String(item.mobile || '').replace(/\D/g, '');
  if (!digits) return null;
  const phone = digits.length === 10 ? `91${digits}` : digits;
  const greeting =
    activeTab === 'visits'
      ? `Namaste ${item.fullName || 'Guest'}, thank you for scheduling a site visit for THE STORIES | NARANPURA (Ref: ${item.referenceId || ''}). How may we assist you today?`
      : `Namaste ${item.fullName || 'Guest'}, thank you for enquiring about THE STORIES | NARANPURA (Ref: ${item.referenceId || ''}). Would you like to schedule a site visit?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(greeting)}`;
}

export default function LogsPage({ onShowToast }) {
  const [activeTab, setActiveTab] = useState('visits');
  const [visits, setVisits] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [confirmRef, setConfirmRef] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [projectFilter, setProjectFilter] = useState('all');

  const refreshLogs = useCallback(() => {
    setVisits(listSiteVisitRecords());
    setEnquiries(listBrochureEnquiryRecords());
  }, []);

  // localStorage is only available after mount (pages are pre-rendered at build time)
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    refreshLogs();
  }, [refreshLogs]);

  const currentItems = activeTab === 'visits' ? visits : enquiries;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return currentItems.filter((item) => {
      const projectName = getRecordProject(item, activeTab);
      if (projectFilter === 'artefino' && !projectName.toLowerCase().includes('stories')) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.referenceId,
        item.fullName,
        item.mobile,
        item.email,
        item.bhk,
        item.interestedIn,
        item.budget,
        item.visitDate,
        item.message,
        projectName,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [currentItems, activeTab, projectFilter, searchQuery]);

  const artefinoLeadsCount = useMemo(() => {
    const all = [...visits, ...enquiries];
    return all.filter((item) => {
      const name = String(item.project || item.projectName || '').toLowerCase();
      return name.includes('stories');
    }).length;
  }, [visits, enquiries]);

  const handleExportCsv = () => {
    const cfg = TAB_CONFIG[activeTab];
    downloadRecordsCsv(filteredItems, activeTab, cfg.csvFilename);
    onShowToast?.(`Exported ${filteredItems.length} ${cfg.label} rows to CSV.`, 'success');
  };

  const handleDelete = (referenceId) => {
    if (!referenceId) return;
    if (confirmRef !== referenceId) {
      setConfirmRef(referenceId);
      return;
    }

    if (activeTab === 'visits') {
      setVisits(deleteSiteVisitRecord(referenceId));
    } else {
      setEnquiries(deleteBrochureEnquiryRecord(referenceId));
    }
    setConfirmRef(null);
    onShowToast?.(`Deleted entry ${referenceId}.`, 'success');
  };

  const statCards = [
    {
      label: 'Site Visit Bookings',
      value: visits.length,
      icon: Calendar,
      accent: 'text-fg',
    },
    {
      label: 'Brochure Enquiries',
      value: enquiries.length,
      icon: FileText,
      accent: 'text-fg',
    },
    {
      label: `${PROJECT_INFO.name} Leads`,
      value: artefinoLeadsCount,
      icon: Users,
      accent: 'text-accent-soft',
    },
    {
      label: 'Filtered Records',
      value: filteredItems.length,
      icon: Search,
      accent: 'text-fg',
    },
  ];

  return (
    <section className="min-h-screen bg-transparent pt-28 sm:pt-32 pb-20">
      <div className="shell">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-line">
          <div className="space-y-3">
            <Breadcrumbs items={[{ label: 'Enquiry & Visit Logs' }]} />
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-[15px] text-accent-soft hover:text-fg font-normal mb-2 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Website
              </Link>
            </div>
            <p className="text-[15px] text-accent-soft font-normal">
              {PROJECT_INFO.name} · Static Browser Records
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-fg mt-1">
              Enquiry &amp; Site Visit Logs
            </h1>
            <p className="text-base text-fg-soft mt-2 max-w-2xl">
              Review, search, export CSV, and manage site visit bookings and brochure download enquiries saved in this browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={refreshLogs}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface border border-line text-[15px] font-normal text-fg hover:border-accent transition-colors shadow-xs cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-soft text-on-accent text-[15px] font-normal hover:bg-accent-hover transition-colors shadow-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-accent-soft" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {statCards.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.label}
                className="bg-surface border border-line p-5 shadow-xs flex items-center justify-between"
              >
                <div>
                  <p className="text-[15px] text-muted font-normal">
                    {card.label}
                  </p>
                  <p className={`font-serif text-3xl mt-1.5 ${card.accent}`}>{card.value}</p>
                </div>
                <div className="w-11 h-11 bg-accent/15 border border-line flex items-center justify-center">
                  <IconComponent className="w-5 h-5 text-accent-soft" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls: Tabs + Search + Project Filter */}
        <div className="mt-8 bg-surface border border-line p-4 sm:p-5 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="inline-flex p-1 bg-canvas border border-line self-start">
              {Object.values(TAB_CONFIG).map((tab) => {
                const count = tab.id === 'visits' ? visits.length : enquiries.length;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setConfirmRef(null);
                    }}
                    className={`px-4 py-2 text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                      active
                        ? 'bg-accent-soft text-on-accent shadow-xs'
                        : 'text-fg-soft hover:text-fg'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[15px] ${
                        active ? 'bg-accent text-on-accent' : 'bg-fg/[0.08] text-fg'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1 lg:max-w-xl justify-end">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, phone, email, reference ID..."
                  className="w-full pl-10 pr-4 py-2.5 bg-fg/[0.04] border border-line text-base text-fg placeholder:text-muted/70 focus:outline-none focus:border-accent"
                />
              </div>

              <select
                aria-label="Filter by project"
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                className="px-3.5 py-2.5 bg-fg/[0.04] border border-line text-[15px] font-normal text-fg focus:outline-none focus:border-accent cursor-pointer"
              >
                <option value="all">All Projects</option>
                <option value="artefino">THE STORIES | NARANPURA Only</option>
              </select>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            {filteredItems.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-serif text-xl text-fg">No matching log records found</p>
                <p className="text-[15px] text-muted mt-1">
                  {searchQuery || projectFilter !== 'all'
                    ? 'Try clearing your search or project filter.'
                    : `Submit a ${activeTab === 'visits' ? 'site visit booking' : 'brochure enquiry'} on the site to see it logged here.`}
                </p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse min-w-[820px]">
                <thead>
                  <tr className="border-b border-line text-[15px] text-muted">
                    <th className="py-3 px-3 font-normal">Ref &amp; Project</th>
                    <th className="py-3 px-3 font-normal">Visitor / Lead</th>
                    <th className="py-3 px-3 font-normal">Unit / Budget</th>
                    <th className="py-3 px-3 font-normal">
                      {activeTab === 'visits' ? 'Visit Date' : 'Submitted'}
                    </th>
                    <th className="py-3 px-3 font-normal">Notes</th>
                    <th className="py-3 px-3 font-normal text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-base">
                  {filteredItems.map((item, idx) => {
                    const refId = item.referenceId || `row-${idx}`;
                    const projectName = getRecordProject(item, activeTab);
                    const isArtefino = projectName.toLowerCase().includes('stories');
                    const whatsappUrl = buildWhatsAppUrl(item, activeTab);
                    const isConfirming = confirmRef === item.referenceId;

                    return (
                      <tr key={refId} className="hover:bg-fg/[0.07] transition-colors align-top">
                        <td className="py-4 px-3">
                          <div className="font-mono text-[15px] font-normal text-fg">
                            {item.referenceId || '—'}
                          </div>
                          <span
                            className={`inline-block mt-1.5 px-2 py-0.5 rounded-full text-[15px] font-semibold ${
                              isArtefino
                                ? 'bg-accent/15 text-accent-soft'
                                : 'bg-canvas text-muted'
                            }`}
                          >
                            {projectName}
                          </span>
                        </td>

                        <td className="py-4 px-3">
                          <div className="font-normal text-fg">
                            {item.fullName || 'Unnamed Lead'}
                          </div>
                          <div className="flex flex-wrap items-center gap-3 mt-1 text-[15px] text-fg-soft">
                            {item.mobile && (
                              <a
                                href={`tel:${item.mobile}`}
                                className="inline-flex items-center gap-1 hover:text-fg"
                              >
                                <Phone className="w-3 h-3 text-accent" />
                                {item.mobile}
                              </a>
                            )}
                            {item.email && (
                              <a
                                href={`mailto:${item.email}`}
                                className="inline-flex items-center gap-1 hover:text-fg"
                              >
                                <Mail className="w-3 h-3 text-accent" />
                                {item.email}
                              </a>
                            )}
                          </div>
                        </td>

                        <td className="py-4 px-3 text-[15px] text-fg font-medium">
                          {getRecordPreference(item, activeTab)}
                        </td>

                        <td className="py-4 px-3 text-[15px] text-fg-soft">
                          <div>{getRecordDate(item, activeTab)}</div>
                          {activeTab === 'visits' && item.createdAt && (
                            <div className="text-[15px] text-muted mt-1">
                              Logged: {formatTimestamp(item.createdAt)}
                            </div>
                          )}
                        </td>

                        <td className="py-4 px-3 text-[15px] text-fg-soft max-w-xs">
                          <p className="line-clamp-3 break-words">{item.message || '—'}</p>
                        </td>

                        <td className="py-4 px-3">
                          <div className="flex items-center justify-end gap-2">
                            {whatsappUrl && (
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Message on WhatsApp"
                                className="p-2 border border-line text-emerald-700 hover:bg-emerald-50 transition-colors"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                              </a>
                            )}

                            {item.referenceId && (
                              <button
                                type="button"
                                onClick={() => handleDelete(item.referenceId)}
                                onBlur={() => {
                                  if (isConfirming) setConfirmRef(null);
                                }}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 border text-[15px] font-semibold transition-colors cursor-pointer ${
                                  isConfirming
                                    ? 'bg-red-600 border-red-600 text-cream hover:bg-red-700'
                                    : 'border-line text-muted hover:border-red-300 hover:text-red-600'
                                }`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                {isConfirming ? 'Confirm' : 'Delete'}
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
