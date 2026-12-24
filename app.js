/* ប្រព័ន្ធលើកទឹកចិត្ត ស.ត.ម. (១៨ វិស័យ) — SME CU Portal UI (MV3 CSP-Safe) */
(function () {
  'use strict';

  const DATA = window.SME_DATA;
  const MODE = document.body.dataset.mode || 'fulltab';
  const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1-NemASi31Ze-RvoHPLwJo1iCuIpIFoFDtUXDDFJrQxg/edit?gid=376090532#gid=376090532';

  const EN_SECTOR_SHORT = {
    1: 'Clean Water Production & Supply',
    2: 'Agriculture & Agro-Industry',
    3: 'Fertilizer, Pesticides & Seeds',
    4: 'Food Production & Processing',
    5: 'Beverage Manufacturing',
    6: 'Waste Recycling & Tourism Goods',
    7: 'Supporting Inputs & Components',
    8: 'Export-Oriented Goods',
    9: 'IT R&D, Innovation & Digital',
    10: 'Cleaning Supplies Manufacturing',
    11: 'Pharmaceutical Manufacturing',
    12: 'Packaging Materials',
    13: 'Construction Materials',
    14: 'Creative Industries',
    15: 'SME Cluster Enterprises',
    16: 'Restaurants & Eateries',
    17: 'Hotels & Accommodation',
    18: 'Tour Operators & Travel Agents'
  };

  const AGENCY_LABELS = {
    'GDT': 'GDT (អគ្គនាយកដ្ឋានពន្ធដារ)',
    'GDCE': 'GDCE (អគ្គនាយកដ្ឋានគយ)',
    'MISTI': 'MISTI (ក្រសួងឧស្សាហកម្ម)',
    'SME Bank': 'SME Bank (ធនាគារ SME)',
    'CGCC': 'CGCC (ធានាឥណទាន)',
    'SDF': 'SDF (មូលនិធិអភិវឌ្ឍន៍ជំនាញ)',
    'Khmer Enterprise': 'Khmer Enterprise (សហគ្រិនខ្មែរ)',
    'MoH': 'MoH (ក្រសួងសុខាភិបាល)',
    'MOT': 'MOT (ក្រសួងទេសចរណ៍)',
    'MEF': 'MEF (ក្រសួងសេដ្ឋកិច្ច)',
    'Techo Startup': 'Techo Startup (មជ្ឈមណ្ឌល តេជោ)',
    'MAFF': 'MAFF (ក្រសួងកសិកម្ម)',
    'MPTC': 'MPTC (ក្រសួងប្រៃសណីយ៍)',
    'MOC': 'MOC (ក្រសួងពាណិជ្ជកម្ម)',
    'CDC': 'CDC (ក្រុមប្រឹក្សាអភិវឌ្ឍន៍)',
    'ARDB': 'ARDB (ធនាគារ ARDB)',
    'MOE': 'MOE (ក្រសួងបរិស្ថាន)',
    'MCFA': 'MCFA (ក្រសួងវប្បធម៌)',
    'MLMUPC': 'MLMUPC (ក្រសួងរៀបចំដែនដី)',
    'MME/EDC': 'MME / EDC (ថាមពល)',
    'NBC': 'NBC (ធនាគារជាតិ)',
    'អ.ស.ត.ម.': 'អ.ស.ត.ម. (SME Coord. Unit)'
  };

  const NOTE_STATUSES = {
    none: { km: 'គ្មានស្លាក', en: 'No Tag', cls: '' },
    priority: { km: 'សំខាន់', en: 'Priority', cls: 'status-chip-priority' },
    followup: { km: 'កំពុងតាមដាន', en: 'Follow-up', cls: 'status-chip-followup' },
    done: { km: 'រួចរាល់', en: 'Done', cls: 'status-chip-done' }
  };

  // Crisp inline SVG Icons (no external icon CDN needed)
  const ICONS = {
    building: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>',
    hero: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
    calc: '<svg width="68" height="68" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="10" width="42" height="56" rx="7" fill="#bae6fd" stroke="#0f172a" stroke-width="2.4"/><rect x="19" y="16" width="30" height="12" rx="3" fill="#0c4a6e" stroke="#0f172a" stroke-width="1.8"/><text x="44" y="25" text-anchor="end" fill="#fde047" font-size="9.5" font-weight="800" font-family="Inter,sans-serif">S·M%</text><rect x="19" y="33" width="8" height="7" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/><rect x="30" y="33" width="8" height="7" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/><rect x="41" y="33" width="8" height="7" rx="2" fill="#6ee7b7" stroke="#0f172a" stroke-width="1.7"/><rect x="19" y="43" width="8" height="7" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/><rect x="30" y="43" width="8" height="7" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/><rect x="41" y="43" width="8" height="7" rx="2" fill="#fda4af" stroke="#0f172a" stroke-width="1.7"/><rect x="19" y="53" width="19" height="7" rx="2" fill="#38bdf8" stroke="#0f172a" stroke-width="1.7"/><rect x="41" y="53" width="8" height="7" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="1.7"/><ellipse cx="56" cy="64" rx="12" ry="4" fill="#eab308" stroke="#0f172a" stroke-width="2.2"/><ellipse cx="56" cy="59" rx="12" ry="4" fill="#facc15" stroke="#0f172a" stroke-width="2.2"/><circle cx="56" cy="48" r="12" fill="#fde047" stroke="#0f172a" stroke-width="2.4"/><text x="56" y="53" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="900" font-family="Inter,sans-serif">$</text></svg>',
    clipboard: '<svg width="68" height="68" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="11" y="11" width="26" height="26" rx="6" fill="#7dd3fc" stroke="#0f172a" stroke-width="2.3"/><path d="M17 31 V23 L21.5 26 V23 L26 26 V18 H31 V31 Z" fill="#0c4a6e" stroke="#0f172a" stroke-width="1.5" stroke-linejoin="round"/><rect x="43" y="11" width="26" height="26" rx="6" fill="#6ee7b7" stroke="#0f172a" stroke-width="2.3"/><path d="M50 30 C50 22 57 17 63 18 C62 24 58 29 50 30 Z" fill="#16a34a" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/><path d="M50 30 L57 23" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round"/><rect x="11" y="43" width="26" height="26" rx="6" fill="#fda4af" stroke="#0f172a" stroke-width="2.3"/><path d="M17 63 V53 H31 V63 M20 53 V49 H28 V53" fill="#ffe4e6" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/><rect x="22" y="57" width="4" height="6" fill="#0f172a"/><rect x="43" y="43" width="26" height="26" rx="6" fill="#fde047" stroke="#0f172a" stroke-width="2.3"/><text x="56" y="61" text-anchor="middle" fill="#0f172a" font-size="14.5" font-weight="900" font-family="Inter,sans-serif">18</text></svg>',
    doc: '<svg width="68" height="68" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="11" y="10" width="38" height="50" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="2.3"/><rect x="11" y="10" width="38" height="10" rx="4" fill="#0c4a6e" stroke="#0f172a" stroke-width="2.1"/><line x1="17" y1="26" x2="43" y2="26" stroke="#64748b" stroke-width="2.4" stroke-linecap="round"/><line x1="17" y1="33" x2="38" y2="33" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/><line x1="17" y1="40" x2="33" y2="40" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/><path d="M21 53 L18 62 L23 59 L28 62 L25 53 Z" fill="#fb7185" stroke="#0f172a" stroke-width="1.5" stroke-linejoin="round"/><circle cx="23" cy="50" r="6.5" fill="#fde047" stroke="#0f172a" stroke-width="1.9"/><rect x="35" y="29" width="34" height="39" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="2.3"/><rect x="41" y="51" width="6" height="11" rx="1.5" fill="#facc15" stroke="#0f172a" stroke-width="1.3"/><rect x="49" y="45" width="6" height="17" rx="1.5" fill="#4ade80" stroke="#0f172a" stroke-width="1.3"/><rect x="57" y="39" width="6" height="23" rx="1.5" fill="#38bdf8" stroke="#0f172a" stroke-width="1.3"/><path d="M40 44 L48 39 L55 42 L63 34" stroke="#f43f5e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 34 H63 V39" stroke="#f43f5e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    home: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
  };

  // ==================== STORAGE ====================
  const STORAGE_KEYS = {
    bookmarks: 'sme_bookmarks',
    sectorNotes: 'sme_sector_notes',
    generalNotes: 'sme_general_notes',
    checklists: 'sme_req_checks',
    prefs: 'sme_prefs',
    pendingSearch: 'sme_pending_search'
  };

  const hasChromeStorage = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;

  function storageGet(keys) {
    if (hasChromeStorage) {
      return new Promise(resolve => chrome.storage.local.get(keys, res => resolve(res || {})));
    }
    const out = {};
    keys.forEach(k => {
      try {
        const v = localStorage.getItem(k);
        if (v !== null) out[k] = JSON.parse(v);
      } catch (_) {}
    });
    return Promise.resolve(out);
  }

  function storageSet(obj) {
    if (hasChromeStorage) {
      return new Promise(resolve => chrome.storage.local.set(obj, () => resolve()));
    }
    Object.entries(obj).forEach(([k, v]) => {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
    });
    return Promise.resolve();
  }

  function storageRemove(key) {
    if (hasChromeStorage) {
      return new Promise(resolve => chrome.storage.local.remove(key, () => resolve()));
    }
    try { localStorage.removeItem(key); } catch (_) {}
    return Promise.resolve();
  }

  // ==================== STATE ====================
  const state = {
    view: 'home', // 'home' | 'wizard' | 'explorer' | 'matrix' | 'notes'
    theme: 'light',
    bilingual: false, // Authentic Khmer default like sme-cu-docs (1-click toggle to ខ្មែរ + EN)
    matrixSubTab: 'table', // 'table' | 'analytics' | 'laws'
    chartMode: 'compare',
    search: '',
    filterGroup: 'all',
    filterTax: 'all',
    filterCustoms: 'all',
    filterAgency: 'all',
    filterBookmarked: false,
    filtersExpanded: MODE === 'fulltab',
    matrixSort: 'id',
    lawFilter: 'all',
    notesFilterStatus: 'all',
    notesSearch: '',
    activeSectorId: null,
    bookmarks: [],
    sectorNotes: {},
    generalNotes: [],
    checklists: {},
    wiz: {
      staff: '25',
      turnover: '800000000',
      sectorId: 1,
      fw: 'draft',
      stage: 'both',
      local: true,
      staffGrowth: false,
      cluster: false,
      entityForm: 'eligible',
      khmerMajority: true
    }
  };

  let toastTimer = null;
  let noteSaveTimer = null;
  let wfTimer = null;
  const wfState = { step: 1, playing: true, sectorId: 1 };

  function showToast(msg) {
    let el = document.getElementById('app-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'app-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function t(km, en) {
    return state.bilingual ? `${km} · ${en}` : km;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtNum(n) {
    const num = Number(String(n || '').replace(/[^\d.]/g, ''));
    if (!Number.isFinite(num) || String(n || '').trim() === '') return '';
    return Math.round(num).toLocaleString('en-US');
  }

  function fmtDate(ts) {
    if (!ts) return '';
    try {
      const d = new Date(ts);
      return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) +
        ' ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    } catch (_) {
      return '';
    }
  }

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t('បានចម្លងអត្ថបទជោគជ័យ ✓', 'Copied to clipboard ✓'));
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(t('បានចម្លងអត្ថបទជោគជ័យ ✓', 'Copied to clipboard ✓'));
    }
  }

  // ==================== DATA HELPERS ====================
  function getDraftYears(s) {
    return s.groupNum === 1
      ? { startup: 3, growth: 2, bonus: 2, max: 7 }
      : { startup: 2, growth: 1, bonus: 2, max: 5 };
  }

  function getTaxStatusMeta(status) {
    switch (status) {
      case 'direct124': return { km: 'អនុក្រឹត្យ ១២៤ (៣–៥ ឆ្នាំ)', en: 'Sub-Decree 124 (3–5y)', color: 'var(--chart-1)' };
      case 'cond124': return { km: 'អនុក្រឹត្យ ១២៤ (មានលក្ខខណ្ឌ)', en: 'Sub-Decree 124 (Cond.)', color: 'var(--chart-5)' };
      case 'new2026': return { km: 'បញ្ចូលថ្មី (ព្រាង ២០២៦)', en: 'New in 2026 Draft', color: 'var(--chart-2)' };
      case 'mixed272': return { km: 'អនុក្រឹត្យ ២៧២ / ១២៤', en: 'Sub-Decree 272 / 124', color: 'var(--chart-4)' };
      case 'sub272': return { km: 'អនុក្រឹត្យ ២៧២ (២ ឆ្នាំ)', en: 'Sub-Decree 272 (2y)', color: 'var(--chart-4)' };
      case 'prakas119': return { km: 'ប្រកាស ១១៩ (ទេសចរណ៍)', en: 'Prakas 119 (Tourism)', color: 'var(--chart-6)' };
      default: return { km: status, en: status, color: 'var(--text-muted)' };
    }
  }

  function getCustomsMeta(s) {
    if (s.groupNum === 2) {
      return { km: 'មិនលើកលែងគយ (ក្រុម ២)', en: 'No Customs (G2)', eligible: false };
    }
    if (s.exCusStatus === 'direct50') {
      return { km: 'គយ ០% → គយ + អាករ + VAT', en: '0% → Duty + ST + VAT', eligible: true };
    }
    return { km: 'គយ ០% (លក្ខខណ្ឌ) → ពេញលេញ', en: 'Cond. 0% → Full', eligible: true };
  }

  function getFullTaxText(s) {
    return {
      existing: s.taxEx,
      draft: s.groupNum === 1 ? DATA.templates.taxDraftG1 : DATA.templates.taxDraftG2
    };
  }

  function getFullCustomsText(s) {
    return s.groupNum === 2
      ? { existing: s.cusEx, draft: null }
      : { existing: s.cusEx, draft: DATA.templates.cusDraftG1 };
  }

  function getFullNonTaxText(s) {
    return {
      baseExisting: DATA.templates.nonTaxBaseEx,
      sectorExtra: s.ntExtra,
      draft: DATA.templates.nonTaxDraft
    };
  }

  function getFullRequirementsList(s) {
    const raw = s.reqIsG1Base
      ? (s.reqExtra ? DATA.templates.reqBaseG1 + '\n\n' + s.reqExtra : DATA.templates.reqBaseG1)
      : s.reqExtra;
    return raw.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
  }

  function getSectorRefs(s) {
    const byId = Object.fromEntries(DATA.refs.map(r => [r.id, r]));
    return s.refIds.map(id => byId[id]).filter(Boolean);
  }

  function computeAgencyCounts() {
    const counts = {};
    DATA.sectors.forEach(s => {
      s.agencyTags.forEach(a => {
        if (a === 'អ.ស.ត.ម.') return;
        counts[a] = (counts[a] || 0) + 1;
      });
    });
    return Object.entries(counts)
      .map(([code, count]) => ({ code, count, label: AGENCY_LABELS[code] || code }))
      .sort((a, b) => b.count - a.count || a.code.localeCompare(b.code));
  }

  // SME Scale Classification (Matches Draft Business Lifecycle SD Arts. 7–8 & Prakas 009/025)
  function classifyEnterprise(staffRaw, turnoverRaw, sectorOrGroup, fw, entityForm) {
    const staff = Number(String(staffRaw || '').replace(/[^\d]/g, ''));
    const turnover = Number(String(turnoverRaw || '').replace(/[^\d]/g, ''));
    const hasInput = String(staffRaw || '').trim() !== '' || String(turnoverRaw || '').trim() !== '';
    const isDraft = fw !== 'existing';
    const entForm = entityForm || 'eligible';

    const sectorId = Number(sectorOrGroup) > 2 ? Number(sectorOrGroup) : (Number(sectorOrGroup) === 2 ? 16 : 1);
    const sObj = DATA.sectors.find(x => x.id === sectorId);
    const groupNum = sObj ? sObj.groupNum : (Number(sectorOrGroup) === 2 ? 2 : 1);
    const isServices = groupNum === 2;
    const isAgri = isDraft && (sectorId === 2 || sectorId === 3);

    let entityWarning = '';
    if (entForm === 'qip') {
      entityWarning = t(
        'មាត្រា ៨ វដ្ដអាជីវកម្ម៖ គម្រោង QIP មិនត្រូវបានចាត់ថ្នាក់ជា ស.ត.ម. ទេ (ទទួលការលើកទឹកចិត្តក្រោមអនុក្រឹត្យ ១៣៩)។',
        'Art. 8 Exclusion: QIP projects cannot be classified as SMEs (use Sub-Decree 139).'
      );
    } else if (isDraft && entForm === 'ineligible') {
      entityWarning = t(
        'មាត្រា ៨ វដ្ដអាជីវកម្ម៖ ការចាត់ថ្នាក់ ស.ត.ម. ថ្មីអនុវត្តតែចំពោះ «សហគ្រាសឯកបុគ្គល» ឬ «ក្រុមហ៊ុនសហកម្មសិទ្ធិ» ប៉ុណ្ណោះ (មិនរាប់ Co., Ltd., ឯកបុគ្គលទទួលខុសត្រូវមានកម្រិត ឬសាខាបរទេសឡើយ)។',
        'Art. 8 Exclusion: Draft SME classification applies ONLY to Sole Proprietorships & Partnerships (excludes Co., Ltd., single-member LLCs & foreign branches).'
      );
    }

    if (!hasInput) {
      return {
        tier: 'waiting',
        label: t('រង់ចាំការបញ្ចូលទិន្នន័យ', 'Waiting for input'),
        detail: t('បញ្ចូលចំនួនបុគ្គលិក និងផលរបរប្រចាំឆ្នាំ ដើម្បីកំណត់ខ្នាត ស.ត.ម.', 'Enter staff & annual turnover to classify SME scale'),
        tieNote: '',
        entityWarning,
        cls: ''
      };
    }

    // Thresholds:
    // Manufacturing / Industry: Small 250M–1,600M, Medium >1,600M–8,000M
    // Services & Commerce: Small 250M–1,000M, Medium >1,000M–6,000M
    // Agriculture (Draft Lifecycle Art. 7): Small 250M–1,000M, Medium >1,000M–4,000M
    const minSmall = 250000000;
    const maxSmall = (isServices || isAgri) ? 1000000000 : 1600000000;
    const maxMed = isServices ? 6000000000 : (isAgri ? 4000000000 : 8000000000);
    const sectorType = isServices
      ? t('វិស័យសេវាកម្ម និងទេសចរណ៍', 'Services & Tourism')
      : (isAgri ? t('វិស័យកសិកម្ម (មាត្រា ៧)', 'Agriculture (Art. 7)') : t('វិស័យកម្មន្តសាល / ឧស្សាហកម្ម', 'Manufacturing / Industry'));

    const hasStaff = String(staffRaw || '').trim() !== '';
    const staffTier = !hasStaff ? null : (staff < 5 ? 'micro' : (staff <= 49 ? 'small' : (staff <= 199 ? 'medium' : 'large')));

    if (turnover > 0) {
      let tTier = 'large';
      if (turnover < minSmall) tTier = 'micro';
      else if (turnover <= maxSmall) tTier = 'small';
      else if (turnover <= maxMed) tTier = 'medium';

      let tieNote = '';
      if (staffTier && staffTier !== tTier) {
        tieNote = t(
          `វិធានមាត្រា ៧ (ករណីទី ២)៖ បុគ្គលិក (${staff} នាក់) និងផលរបរមិនមានសង្គតិភាព → កំណត់ចំណាត់ថ្នាក់តាមផលរបរប្រចាំឆ្នាំ។`,
          `Art. 7 Tie-Breaker: Staff (${staff}) and turnover diverge → Annual turnover governs final classification.`
        );
      }

      if (tTier === 'small') {
        return {
          tier: 'small',
          label: t('ចំណាត់ថ្នាក់ទី ១៖ សហគ្រាសធុនតូច', 'Small Enterprise (សហគ្រាសធុនតូច)'),
          detail: `${sectorType} • ផលរបរ ${fmtNum(turnover)} ៛ (≈ $${fmtNum(turnover / 4000)}) • បុគ្គលិក ${hasStaff ? staff : '—'} នាក់`,
          tieNote,
          entityWarning,
          cls: 'scale-box-small'
        };
      }
      if (tTier === 'medium') {
        return {
          tier: 'medium',
          label: t('ចំណាត់ថ្នាក់ទី ២៖ សហគ្រាសធុនមធ្យម', 'Medium Enterprise (សហគ្រាសធុនមធ្យម)'),
          detail: `${sectorType} • ផលរបរ ${fmtNum(turnover)} ៛ (≈ $${fmtNum(turnover / 4000)}) • បុគ្គលិក ${hasStaff ? staff : '—'} នាក់`,
          tieNote,
          entityWarning,
          cls: 'scale-box-medium'
        };
      }
      return {
        tier: 'outside',
        label: tTier === 'micro'
          ? t('ចំណាត់ថ្នាក់ទី ៣៖ សហគ្រាសធុនមីក្រូ (<២៥០ លានរៀល)', 'Micro Enterprise (<250M KHR)')
          : t('ចំណាត់ថ្នាក់ទី ៣៖ ក្រៅខ្នាត ស.ត.ម. (ធុនធំ)', 'Outside SME Threshold (Large)'),
        detail: tTier === 'micro'
          ? t('ផលរបរក្រោម ២៥០ លានរៀល — អនុវត្តតាមលិខិតបទដ្ឋានដោយឡែក និងអាចពិនិត្យអនុក្រឹត្យ ២៧២/២៨៩ (សេដ្ឋកិច្ចក្រៅប្រព័ន្ធ)', 'Turnover below 250M KHR (Micro — governed separately / SD 272 & 289)')
          : `${sectorType} • ផលរបរលើស ${fmtNum(maxMed / 1000000)} លានរៀល (ធុនធំ — អាចពិនិត្យគម្រោង QIP ក្រោមអនុក្រឹត្យ ១៣៩)`,
        tieNote,
        entityWarning,
        cls: 'scale-box-outside'
      };
    }

    if (staff >= 5 && staff <= 199) {
      return {
        tier: staff <= 49 ? 'small' : 'medium',
        label: staff <= 49
          ? t('ស្ថិតក្នុងជួរបុគ្គលិកធុនតូច (៥–៤៩ នាក់)', 'Small Staff Band (5–49)')
          : t('ស្ថិតក្នុងជួរបុគ្គលិកធុនមធ្យម (៥០–១៩៩ នាក់)', 'Medium Staff Band (50–199)'),
        detail: t('សូមបញ្ចូលផលរបរប្រចាំឆ្នាំ ដើម្បីផ្ទៀងផ្ទាត់ច្បាស់ (វិធានមាត្រា ៧ យកផលរបរជាគោល)', 'Add annual turnover to confirm final scale per Art. 7'),
        tieNote: '',
        entityWarning,
        cls: staff <= 49 ? 'scale-box-small' : 'scale-box-medium'
      };
    }
    return {
      tier: 'outside',
      label: staff < 5 ? t('ជួរបុគ្គលិកធុនមីក្រូ (<៥ នាក់)', 'Micro Staff Range (<5)') : t('ចំនួនបុគ្គលិកក្រៅជួរ ៥–១៩៩ នាក់', 'Staff count outside 5–199 range'),
      detail: t('សម្គាល់៖ ប្រសិនបើបុគ្គលិក និងផលរបរមិនស៊ីគ្នា ត្រូវកំណត់តាមផលរបរប្រចាំឆ្នាំ (មាត្រា ៧)', 'Tie-breaker: annual turnover determines final scale (Art. 7)'),
      tieNote: '',
      entityWarning,
      cls: 'scale-box-outside'
    };
  }

  function isBookmarked(sectorId) { return state.bookmarks.includes(sectorId); }
  function getSectorNote(sectorId) { return state.sectorNotes[String(sectorId)] || null; }

  function getTotalSavedCount() {
    const nc = Object.values(state.sectorNotes).filter(n => n && (n.text || (n.status && n.status !== 'none'))).length;
    return state.bookmarks.length + nc + state.generalNotes.length;
  }

  async function toggleBookmark(sectorId) {
    const idx = state.bookmarks.indexOf(sectorId);
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
      showToast(t('បានដកចេញពីបញ្ជីរក្សាទុក', 'Removed from Bookmarks'));
    } else {
      state.bookmarks.push(sectorId);
      state.bookmarks.sort((a, b) => a - b);
      showToast(t('បានរក្សាទុកវិស័យ ★', 'Bookmarked ★'));
    }
    await storageSet({ [STORAGE_KEYS.bookmarks]: state.bookmarks });
    renderAll();
  }

  async function saveSectorNote(sectorId, text, status, silent) {
    const trimmed = text.trim();
    const key = String(sectorId);
    if (!trimmed && (!status || status === 'none')) {
      delete state.sectorNotes[key];
    } else {
      state.sectorNotes[key] = { text: trimmed, status: status || 'none', updatedAt: Date.now() };
    }
    await storageSet({ [STORAGE_KEYS.sectorNotes]: state.sectorNotes });
    renderHeader();
    if (!silent) showToast(t('បានរក្សាទុកកំណត់ចំណាំ ✓', 'Note Saved ✓'));
  }

  async function saveGeneralNotes() {
    await storageSet({ [STORAGE_KEYS.generalNotes]: state.generalNotes });
    renderHeader();
  }

  async function saveChecklists() {
    await storageSet({ [STORAGE_KEYS.checklists]: state.checklists });
  }

  async function savePrefs() {
    await storageSet({ [STORAGE_KEYS.prefs]: { theme: state.theme, bilingual: state.bilingual } });
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
  }

  function openFullTab() {
    if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.create && chrome.runtime && chrome.runtime.getURL) {
      chrome.tabs.create({ url: chrome.runtime.getURL('dashboard.html') });
    } else {
      window.open('dashboard.html', '_blank', 'noopener');
    }
  }

  // ==================== BUILD COPYABLE SUMMARY TEXT ====================
  function buildSummaryText(sectorId, includeWizardScale) {
    const s = DATA.sectors.find(x => x.id === sectorId) || DATA.sectors[0];
    const dy = getDraftYears(s);
    const tax = getFullTaxText(s);
    const cus = getFullCustomsText(s);
    const nt = getFullNonTaxText(s);
    const reqs = getFullRequirementsList(s);
    const refs = getSectorRefs(s);
    const note = getSectorNote(s.id);

    const lines = [];
    lines.push('==================================================');
    lines.push('សេចក្តីសង្ខេបការលើកទឹកចិត្ត ស.ត.ម. (អ.ស.ត.ម. / SME CU)');
    lines.push('==================================================');
    lines.push(`វិស័យអាទិភាព៖ ${s.fullName}`);
    lines.push(`ក្រុមអាទិភាព៖ ក្រុមអាទិភាពទី ${s.groupNum === 1 ? '១ (ផលិតកម្ម/កសិកម្ម/បច្ចេកវិទ្យា)' : '២ (ទេសចរណ៍ និងសេវាកម្ម)'}`);
    if (includeWizardScale) {
      const cls = classifyEnterprise(state.wiz.staff, state.wiz.turnover, s.id, state.wiz.fw, state.wiz.entityForm);
      const entMap = {
        eligible: 'សហគ្រាសឯកបុគ្គល ឬក្រុមហ៊ុនសហកម្មសិទ្ធិ (មានសិទ្ធិចាត់ថ្នាក់ ស.ត.ម. មាត្រា ៨)',
        ineligible: 'ក្រុមហ៊ុនមូលធន / មានកម្រិត / សាខាបរទេស (មិនចាត់ថ្នាក់ ស.ត.ម. ក្រោមមាត្រា ៨)',
        qip: 'គម្រោង QIP (អនុក្រឹត្យ ១៣៩)'
      };
      lines.push(`ទម្រង់នីតិបុគ្គល៖ ${entMap[state.wiz.entityForm] || entMap.eligible}`);
      lines.push(`សញ្ជាតិខ្មែរ ≥ ៥១%៖ ${state.wiz.khmerMajority ? 'បាទ/ចាស (មានសិទ្ធិឥណទានអនុគ្រោះ SME Bank/ARDB/CGCC)' : 'ទេ (មិនគ្រប់លក្ខខណ្ឌមាត្រា ១៧.៤)'}`);
      lines.push(`ខ្នាតសហគ្រាសប៉ាន់ស្មាន៖ ${cls.label}`);
      lines.push(`ព័ត៌មានបញ្ចូល៖ ${cls.detail}`);
      if (cls.tieNote) lines.push(`សម្គាល់៖ ${cls.tieNote}`);
      if (cls.entityWarning) lines.push(`ព្រមាន៖ ${cls.entityWarning}`);
    }
    lines.push(`រយៈពេលលើកលែងពន្ធ (សេចក្តីព្រាង ២០២៦)៖ ${dy.startup} ឆ្នាំ (ចាប់ផ្តើម) + ${dy.growth} ឆ្នាំ (រីកចម្រើន) + ${dy.bonus} ឆ្នាំ (មាត្រា ៩) = សរុបដល់ ${dy.max} ឆ្នាំ`);
    lines.push('');
    lines.push('១. ការលើកទឹកចិត្តផ្នែកពន្ធដារ៖');
    lines.push(tax.existing);
    lines.push('');
    lines.push(tax.draft);
    lines.push('');
    lines.push('២. ការលើកទឹកចិត្តផ្នែកគយ៖');
    lines.push(cus.existing);
    if (cus.draft) lines.push(cus.draft);
    lines.push('');
    lines.push('៣. ការលើកទឹកចិត្តមិនមែនសារពើពន្ធ៖');
    lines.push(nt.baseExisting + (nt.sectorExtra ? ' ' + nt.sectorExtra : ''));
    lines.push(nt.draft);
    lines.push('');
    lines.push('៤. ស្ថាប័នផ្តល់ និងសម្របសម្រួល៖');
    lines.push(s.agenciesRaw);
    lines.push('');
    lines.push('៥. លក្ខខណ្ឌតម្រូវក្នុងការទទួលបាន៖');
    reqs.forEach(r => lines.push(r));
    lines.push('');
    lines.push('៦. ការងារតាមដាន Aftercare & អនុលោមភាព (អនុក្រឹត្យ ២១៤)៖');
    lines.push('• អនុគ្រោះ ៣ ឆ្នាំដំបូងមិនផាកពិន័យ/ទណ្ឌកម្មរដ្ឋបាល (មាត្រា ២១); អធិការកិច្ច ១ ដង/ឆ្នាំ (មាត្រា ២៣)។');
    lines.push('• ធុនតូចមិនតម្កល់ ACAR; ធុនមធ្យមលើកលែង ៣ ឆ្នាំដំបូង (មាត្រា ២៥); ចាត់ថ្នាក់ឡើងវិញរៀងរាល់ ៣ ឆ្នាំ (មាត្រា ៣៣)។');
    lines.push('• បណ្តឹងតវ៉ាមក អ.ស.ត.ម. បើមិនទទួលបានការលើកទឹកចិត្ត (មាត្រា ១៨)។');
    lines.push('');
    lines.push('៧. ឯកសារគតិយុត្តយោង៖');
    refs.forEach(r => lines.push(`• ${r.law} — ${r.linkUrl}`));
    if (note && note.text) {
      lines.push('');
      lines.push('៨. កំណត់ចំណាំផ្ទាល់ខ្លួន៖');
      lines.push(note.text);
    }
    return lines.join('\n');
  }

  // ==================== SHELL ====================
  function buildShell() {
    const root = document.getElementById('app-root');
    root.innerHTML = `
      <header class="app-header">
        <div class="header-top-band">
          <div class="header-inner header-top-row">
            <button id="brand-home-btn" type="button" class="brand-btn" title="ត្រឡប់ទៅផ្ទាំងដើម">
              <div class="brand-icon"><img src="./logo.png" alt="អ.ស.ត.ម. Logo" class="brand-logo-img" /></div>
              <div style="min-width:0;">
                <h1 id="hdr-title" class="brand-title font-kh-moul truncate">ប្រព័ន្ធលើកទឹកចិត្ត ស.ត.ម.</h1>
                <p id="hdr-sub" class="brand-sub truncate">អង្គភាពសម្របសម្រួល ស.ត.ម. (អ.ស.ត.ម.) • ១៨ វិស័យអាទិភាព • ច្បាប់ជាធរមាន + ព្រាង ២០២៦</p>
              </div>
            </button>

            <div class="util-group">
              ${MODE === 'sidepanel' ? `<button id="btn-fulltab" type="button" class="top-util-btn top-util-gold">ពេញអេក្រង់ ↗</button>` : ''}
              <button id="btn-theme" type="button" class="top-util-btn" title="ប្តូរពណ៌ផ្ទៃ">🌙 ងងឹត</button>
              <button id="btn-lang" type="button" class="top-util-btn">ខ្មែរ</button>
              <a href="${SHEET_URL}" target="_blank" rel="noopener noreferrer" class="top-util-btn" title="បើក Google Sheet ដើម">Google Sheet ↗</a>
            </div>
          </div>
        </div>
        <div class="header-gold-line" aria-hidden="true"></div>
        <div class="header-nav-band">
          <div class="header-inner header-nav-wrap">
            <nav class="nav-bar" aria-label="Primary Navigation">
              <button class="nav-tab" data-view="home" aria-selected="true"></button>
              <button class="nav-tab" data-view="wizard" aria-selected="false"></button>
              <button class="nav-tab" data-view="explorer" aria-selected="false"></button>
              <button class="nav-tab" data-view="matrix" aria-selected="false"></button>
              <button class="nav-tab" data-view="notes" aria-selected="false"></button>
            </nav>
          </div>
        </div>
      </header>

      <main class="main-wrap">
        <section id="view-home" class="animate-view hidden"></section>
        <section id="view-wizard" class="stack animate-view hidden"></section>
        <section id="view-explorer" class="stack animate-view hidden"></section>
        <section id="view-matrix" class="stack animate-view hidden"></section>
        <section id="view-notes" class="stack animate-view hidden"></section>
      </main>

      <footer class="app-footer">
        ប្រព័ន្ធព័ត៌មានលើកទឹកចិត្ត ស.ត.ម. (១៨ វិស័យអាទិភាព) · អង្គភាពសម្របសម្រួលសហគ្រាសធុនតូច និងមធ្យម (អ.ស.ត.ម.) • ច្បាប់ជាធរមាន និងសេចក្តីព្រាងអនុក្រឹត្យឆ្នាំ២០២៦
      </footer>

      <!-- Slide-Over Sector Detail Drawer -->
      <div id="detail-modal" class="modal-root hidden">
        <div id="detail-backdrop" class="modal-backdrop"></div>
        <div class="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
          <div class="modal-header">
            <div style="min-width:0;flex:1;">
              <div id="drawer-badges" class="filter-row" style="margin-bottom:4px;"></div>
              <h2 id="drawer-title" class="card-title" style="line-height:1.4;"></h2>
            </div>
            <div class="util-group" style="flex-shrink:0;">
              <button id="drawer-star" type="button" class="star-btn" title="រក្សាទុកវិស័យ">☆</button>
              <button id="drawer-copy" type="button" class="btn btn-soft btn-sm" title="ឯកសារជាអក្សរ">📋</button>
              <button id="drawer-wf" type="button" class="btn btn-soft btn-sm" title="រំហូរដំណើរការ">🔄</button>
              <button id="drawer-prev" type="button" class="btn btn-icon btn-sm" title="វិស័យមុន">←</button>
              <button id="drawer-next" type="button" class="btn btn-icon btn-sm" title="វិស័យបន្ទាប់">→</button>
              <button id="drawer-close" type="button" class="btn btn-icon btn-sm" title="បិទ">✕</button>
            </div>
          </div>
          <div id="drawer-body" class="modal-body"></div>
        </div>
      </div>

      <!-- Reusable Center Modal (Scale Info / Copyable Text Summary / Visual Workflow) -->
      <div id="center-modal-root" class="modal-root hidden">
        <div id="center-modal-backdrop" class="modal-backdrop"></div>
        <div class="center-modal" role="dialog" aria-modal="true" aria-labelledby="cm-title">
          <div class="modal-header">
            <div>
              <h2 id="cm-title" class="card-title font-kh-moul" style="font-size:15px;"></h2>
              <p id="cm-sub" class="card-sub"></p>
            </div>
            <button id="cm-close" type="button" class="btn btn-icon btn-sm" title="បិទ">✕</button>
          </div>
          <div id="cm-body" class="modal-body"></div>
          <div id="cm-footer" class="modal-footer"></div>
        </div>
      </div>

      <div id="svg-tooltip" class="tooltip hidden"></div>
    `;

    document.getElementById('brand-home-btn').addEventListener('click', () => navigate('home'));

    const btnFull = document.getElementById('btn-fulltab');
    if (btnFull) btnFull.addEventListener('click', openFullTab);

    document.getElementById('btn-theme').addEventListener('click', async () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      await savePrefs();
      renderHeader();
    });

    document.getElementById('btn-lang').addEventListener('click', async () => {
      state.bilingual = !state.bilingual;
      await savePrefs();
      renderAll();
    });

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.view));
    });

    document.getElementById('detail-backdrop').addEventListener('click', closeDrawer);
    document.getElementById('drawer-close').addEventListener('click', closeDrawer);
    document.getElementById('drawer-star').addEventListener('click', () => {
      if (state.activeSectorId) toggleBookmark(state.activeSectorId);
    });
    document.getElementById('drawer-copy').addEventListener('click', () => {
      if (state.activeSectorId) openSummaryModal(state.activeSectorId, false);
    });
    document.getElementById('drawer-wf').addEventListener('click', () => {
      if (state.activeSectorId) openWorkflowModal(state.activeSectorId);
    });
    document.getElementById('drawer-prev').addEventListener('click', () => {
      if (state.activeSectorId) openDrawer(state.activeSectorId === 1 ? 18 : state.activeSectorId - 1);
    });
    document.getElementById('drawer-next').addEventListener('click', () => {
      if (state.activeSectorId) openDrawer(state.activeSectorId === 18 ? 1 : state.activeSectorId + 1);
    });

    document.getElementById('center-modal-backdrop').addEventListener('click', closeCenterModal);
    document.getElementById('cm-close').addEventListener('click', closeCenterModal);

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (!document.getElementById('center-modal-root').classList.contains('hidden')) {
          closeCenterModal();
        } else if (state.activeSectorId) {
          closeDrawer();
        }
      }
    });
  }

  function navigate(view) {
    state.view = view;
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderHeader() {
    const savedCount = getTotalSavedCount();
    const themeBtn = document.getElementById('btn-theme');
    themeBtn.textContent = state.theme === 'dark'
      ? (state.bilingual ? '☀️ Light' : '☀️ ភ្លឺ')
      : (state.bilingual ? '🌙 Dark' : '🌙 ងងឹត');
    document.getElementById('btn-lang').textContent = state.bilingual ? 'ខ្មែរ + EN' : 'ខ្មែរ';
    const subEl = document.getElementById('hdr-sub');
    if (subEl) {
      subEl.textContent = state.bilingual
        ? 'SME Coordinating Unit (អ.ស.ត.ម.) • 18 Priority Sectors • Existing Law & 2026 Draft'
        : 'អង្គភាពសម្របសម្រួល ស.ត.ម. (អ.ស.ត.ម.) • ១៨ វិស័យអាទិភាព • ច្បាប់ជាធរមាន និងសេចក្តីព្រាង ២០២៦';
    }
    const btnFull = document.getElementById('btn-fulltab');
    if (btnFull) btnFull.textContent = state.bilingual ? 'Full Tab ↗' : 'ពេញអេក្រង់ ↗';

    const navHtml = {
      home: `${ICONS.home}<span>${esc(t('ផ្ទាំងដើម', 'Home'))}</span>`,
      wizard: `<span class="nav-num">១</span><span>${esc(t('កំណត់ខ្នាត & គណនា', 'Wizard'))}</span>`,
      explorer: `<span class="nav-num">២</span><span>${esc(t('វិស័យទាំង ១៨', '18 Sectors'))}</span>`,
      matrix: `<span class="nav-num">៣</span><span>${esc(t('តារាង & ឯកសារច្បាប់', 'Matrix & Laws'))}</span>`,
      notes: `<span style="color:var(--star);">★</span><span>${esc(t('រក្សាទុក & ចំណាំ', 'Bookmarks & Notes'))}</span>${savedCount > 0 ? `<span class="nav-badge">${savedCount}</span>` : ''}`
    };

    document.querySelectorAll('.nav-tab').forEach(btn => {
      const k = btn.dataset.view;
      btn.innerHTML = navHtml[k];
      btn.setAttribute('aria-selected', String(state.view === k));
    });

    ['home', 'wizard', 'explorer', 'matrix', 'notes'].forEach(k => {
      const el = document.getElementById('view-' + k);
      const active = state.view === k;
      el.classList.toggle('hidden', !active);
    });
  }

  // ==================== VIEW 0: HOME (EXACT 3-CARD SME CU HERO) ====================
  function renderHome() {
    const wrap = document.getElementById('view-home');
    const saved = getTotalSavedCount();
    const newCount = DATA.sectors.filter(s => s.exTaxStatus === 'new2026').length;

    wrap.innerHTML = `
      <div class="home-hero">
        <h2 class="hero-title font-kh-moul">
          ព័ត៌មានពាក់ព័ន្ធ<br/>
          ការលើកទឹកចិត្តសម្រាប់ ស.ត.ម. តាមវិស័យអាទិភាពទាំង ១៨
        </h2>
        <p class="hero-sub">
          ${esc(t(
            'ចងក្រងរួមបញ្ចូលគ្នារវាងលិខិតបទដ្ឋានគតិយុត្តជាធរមាន និងសេចក្តីព្រាងអនុក្រឹត្យថ្មីឆ្នាំ២០២៦ ដោយអង្គភាពសម្របសម្រួល ស.ត.ម. (អ.ស.ត.ម.)',
            'Unified portal comparing Existing Law [ជាធរមាន] vs. 2026 Draft Sub-Decree across all 18 Priority SME Sectors'
          ))}
        </p>
      </div>

      <div class="home-cards-grid">
        <!-- Card 1 -->
        <article class="home-card card-lift" data-go="wizard">
          <div class="home-card-icon">${ICONS.calc}</div>
          <span class="home-step-pill">${esc(t('ផ្នែកទី ១', 'Step 1'))}</span>
          <h3 class="home-card-title font-kh-moul">កំណត់ខ្នាត និងគណនា<br/>ការលើកទឹកចិត្ត</h3>
          <p class="home-card-desc">
            ${esc(t(
              'បញ្ចូលចំនួនបុគ្គលិក ផលរបរប្រចាំឆ្នាំ និងជ្រើសរើសវិស័យអាទិភាព ដើម្បីចាត់ថ្នាក់សហគ្រាសធុនតូច ឬមធ្យម និងគណនារយៈពេលលើកលែងពន្ធ (៣+២+២ ឬ ២+១+២ ឆ្នាំ) ដោយស្វ័យប្រវត្តិ។',
              'Classify Small vs. Medium enterprise and calculate exact tax holidays, customs & non-tax perks.'
            ))}
          </p>
          <span class="home-card-cta">${esc(t('ចាប់ផ្តើមគណនា', 'Start Wizard'))} ›</span>
        </article>

        <!-- Card 2 (Featured Red Outline Accent — Matching sme-cu-docs Home) -->
        <article class="home-card home-card-featured card-lift" data-go="explorer">
          <div class="home-card-icon">${ICONS.clipboard}</div>
          <span class="home-step-pill">${esc(t('ផ្នែកទី ២', 'Step 2'))}</span>
          <h3 class="home-card-title font-kh-moul">កញ្ចប់លើកទឹកចិត្ត<br/>តាមវិស័យទាំង ១៨</h3>
          <p class="home-card-desc">
            ${esc(t(
              'ស្វែងរក និងត្រងតាមក្រុមអាទិភាពទី ១–២ ពន្ធដារ គយ មិនមែនសារពើពន្ធ និងស្ថាប័ន ព្រមទាំង Copy សេចក្តីសង្ខេប មើលរំហូរដំណើរការ និងកត់ចំណាំផ្ទាល់ខ្លួន។',
              'Explore all 18 sectors with search, filters, checklists, copyable summary, workflow & notes.'
            ))}
          </p>
          <span class="home-card-cta">${esc(t('ពិនិត្យវិស័យទាំង ១៨', 'Explore 18 Sectors'))} ›</span>
        </article>

        <!-- Card 3 -->
        <article class="home-card card-lift" data-go="matrix">
          <div class="home-card-icon">${ICONS.doc}</div>
          <span class="home-step-pill">${esc(t('ផ្នែកទី ៣ • ច្បាប់ 28+ & ក្រាហ្វិក', 'Step 3 • Matrix & Laws'))}</span>
          <h3 class="home-card-title font-kh-moul">តារាងប្រៀបធៀប ក្រាហ្វិក<br/>និងឯកសារគតិយុត្ត</h3>
          <p class="home-card-desc">
            ${esc(t(
              'ពិនិត្យតារាង ១៨ វិស័យ, វិធានការពិសេស ៩ ចំណុច & M&A, បណ្ណាល័យច្បាប់ ២៨+ (មានផ្លាកសុពលភាព ៣ ពណ៌) និងតំណភ្ជាប់ PDF ផ្លូវការ GDT, GDCE, MISTI, MOJ។',
              'Master 18-sector table, 9 non-tax & M&A perks, 28+ verified laws with 3-color validity status & official PDFs.'
            ))}
          </p>
          <span class="home-card-cta">${esc(t('បើកមើលតារាង & ឯកសារ', 'Open Matrix & Laws'))} ›</span>
        </article>
      </div>

      <div class="home-stats-strip">
        <button type="button" class="stat-chip wf-hero-btn" data-stat="workflow">
          <strong class="mono">🔄 3+1+N</strong>
          <span>${esc(t('ដ្យាក្រាមលំហូរមានចលនា (៨ ជំហាន)', 'Animated Lifecycle Flow'))}</span>
        </button>
        <button type="button" class="stat-chip" data-stat="all">
          <strong class="mono" style="color:var(--chart-1);">18</strong>
          <span>${esc(t('វិស័យអាទិភាព (ក្រុម ១: ១៥ • ក្រុម ២: ៣)', 'Priority Sectors (15 G1 · 3 G2)'))}</span>
        </button>
        <button type="button" class="stat-chip" data-stat="laws">
          <strong class="mono" style="color:var(--chart-2);">28+</strong>
          <span>${esc(t('កម្រងច្បាប់ផ្លូវការ & សេចក្តីព្រាង ២០២៧', 'Verified Laws & 2027 Drafts'))}</span>
        </button>
        <button type="button" class="stat-chip" data-stat="customs">
          <strong class="mono" style="color:var(--chart-3);">15/18</strong>
          <span>${esc(t('លើកលែងពន្ធគយ + អាករ + VAT', 'Full Customs + State VAT'))}</span>
        </button>
        <button type="button" class="stat-chip" data-stat="notes">
          <strong class="mono" style="color:var(--star);">★ ${saved}</strong>
          <span>${esc(t('រក្សាទុក & កំណត់ចំណាំ', 'Bookmarks & Notes'))}</span>
        </button>
      </div>
    `;

    wrap.querySelectorAll('[data-go]').forEach(c => {
      c.addEventListener('click', () => navigate(c.dataset.go));
    });
    wrap.querySelector('[data-stat="workflow"]').addEventListener('click', () => openWorkflowModal(state.wiz.sectorId || 1));
    wrap.querySelector('[data-stat="all"]').addEventListener('click', () => jumpToExplorer({}));
    wrap.querySelector('[data-stat="laws"]').addEventListener('click', () => { state.matrixSubTab = 'laws'; navigate('matrix'); });
    wrap.querySelector('[data-stat="customs"]').addEventListener('click', () => jumpToExplorer({ filterCustoms: 'yes' }));
    wrap.querySelector('[data-stat="notes"]').addEventListener('click', () => navigate('notes'));
  }

  // ==================== VIEW 1: STEP 1 WIZARD (SCALE + INCENTIVE CALCULATOR) ====================
  function renderWizard() {
    const wrap = document.getElementById('view-wizard');
    const s = DATA.sectors.find(x => x.id === state.wiz.sectorId) || DATA.sectors[0];
    const isDraft = state.wiz.fw === 'draft';
    const dy = getDraftYears(s);
    const scale = classifyEnterprise(state.wiz.staff, state.wiz.turnover, s.id, state.wiz.fw, state.wiz.entityForm);
    const meetsBonus = state.wiz.local || state.wiz.staffGrowth || state.wiz.cluster || s.id === 15;

    let startupY = 0, growthY = 0, bonusY = 0, totalY = 0, taxNote = '';
    if (isDraft) {
      if (state.wiz.stage === 'startup') { startupY = dy.startup; totalY = startupY; }
      else if (state.wiz.stage === 'growth') { growthY = dy.growth; bonusY = meetsBonus ? dy.bonus : 0; totalY = growthY + bonusY; }
      else { startupY = dy.startup; growthY = dy.growth; bonusY = meetsBonus ? dy.bonus : 0; totalY = startupY + growthY + bonusY; }
      taxNote = s.groupNum === 1
        ? 'ក្រុមអាទិភាពទី ១៖ មាត្រា ៦–៩ នៃសេចក្តីព្រាងអនុក្រឹត្យឆ្នាំ២០២៦'
        : 'ក្រុមអាទិភាពទី ២ (ទេសចរណ៍)៖ មាត្រា ៦–៩ នៃសេចក្តីព្រាងអនុក្រឹត្យឆ្នាំ២០២៦';
    } else {
      if (s.exTaxStatus === 'direct124' || s.exTaxStatus === 'cond124') {
        totalY = (s.id === 15 || meetsBonus) ? 5 : 3; startupY = totalY;
      } else if (s.exTaxStatus === 'sub272' || s.exTaxStatus === 'mixed272') {
        totalY = s.exTaxStatus === 'mixed272' && meetsBonus ? 5 : 2; startupY = totalY;
      } else {
        totalY = 0;
      }
      taxNote = s.taxEx;
    }

    let timelineHtml = '';
    for (let yr = 1; yr <= 7; yr++) {
      let bg = 'var(--surface-alt)', fg = 'var(--text-soft)', lbl = `ឆ្នាំ ${yr}`;
      if (isDraft) {
        if (yr <= startupY) { bg = '#0c4a6e'; fg = '#ffffff'; lbl = `ឆ្នាំ ${yr} (៨ពន្ធ)`; }
        else if (yr <= startupY + growthY) { bg = '#0d9488'; fg = '#ffffff'; lbl = `ឆ្នាំ ${yr} (៥ពន្ធ)`; }
        else if (yr <= startupY + growthY + bonusY) { bg = '#d97706'; fg = '#ffffff'; lbl = `ឆ្នាំ ${yr} (+មាត្រា៩)`; }
      } else if (yr <= totalY) {
        bg = '#6366f1'; fg = '#ffffff'; lbl = `ឆ្នាំ ${yr}`;
      }
      timelineHtml += `<div class="timeline-cell" style="background:${bg};color:${fg};">${esc(lbl)}</div>`;
    }

    const startupTaxes = ['ពន្ធលើប្រាក់ចំណូល', 'ពន្ធអប្បបរមា', 'ប្រាក់រំដោះ', 'ប៉ាតង់', 'ផ្លាកផ្សាយ', 'VAT', 'ពន្ធកាត់ទុក', 'ពន្ធបៀវត្ស'];
    const growthTaxes = ['ពន្ធលើប្រាក់ចំណូល', 'ពន្ធអប្បបរមា', 'ប្រាក់រំដោះ', 'ប៉ាតង់', 'ផ្លាកផ្សាយ'];
    const cusMeta = getCustomsMeta(s);
    const usdVal = Number(String(state.wiz.turnover || '').replace(/[^\d]/g, '')) / 4000;

    wrap.innerHTML = `
      <div class="section-banner">
        <div>
          <div class="banner-kicker">${esc(t('ផ្នែកទី ១ • Wizard គណនាស្វ័យប្រវត្តិ', 'Step 1 • SME Scale & Incentive Wizard'))}</div>
          <h2 class="banner-title font-kh-moul">ប៉ារ៉ាមែត្រចាត់ថ្នាក់ ស.ត.ម. និងគណនាការលើកទឹកចិត្ត</h2>
          <p class="banner-sub">${esc(t('កំណត់ខ្នាតសហគ្រាស ជ្រើសរើសវិស័យ ១–១៨ និងមើលកញ្ចប់លើកទឹកចិត្តលម្អិតភ្លាមៗ', 'Classify enterprise scale & simulate tax holiday, customs, and non-tax benefits'))}</p>
        </div>
        <button id="wiz-scale-info-top" type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);">
          ℹ ${esc(t('សម្គាល់ការចាត់ថ្នាក់', 'Scale Rules'))}
        </button>
      </div>

      <div class="wizard-grid">
        <!-- Left: Inputs -->
        <div class="glass-card stack-sm">
          <div class="card-head" style="margin-bottom:4px;">
            <div>
              <h3 class="card-title">${esc(t('ក. ប៉ារ៉ាមែត្រចាត់ថ្នាក់សហគ្រាស', 'A. Enterprise Classification'))}</h3>
              <p class="card-sub">${esc(t('យោងសេចក្តីព្រាងវដ្ដអាជីវកម្ម មាត្រា ៧–៨ & ប្រកាស ០០៩/០២៥', 'Based on Lifecycle Draft Arts. 7–8 & Prakas 009/025'))}</p>
            </div>
            <button id="wiz-info-btn" type="button" class="btn btn-soft btn-sm">សម្គាល់</button>
          </div>

          <div class="field-group">
            <label for="wiz-entity" class="field-lbl">${esc(t('ទម្រង់នីតិបុគ្គល (មាត្រា ៨)', 'Legal Entity Form (Art. 8)'))}</label>
            <select id="wiz-entity" class="select">
              <option value="eligible" ${state.wiz.entityForm === 'eligible' ? 'selected' : ''}>សហគ្រាសឯកបុគ្គល ឬក្រុមហ៊ុនសហកម្មសិទ្ធិ (មានសិទ្ធិ ស.ត.ម.)</option>
              <option value="ineligible" ${state.wiz.entityForm === 'ineligible' ? 'selected' : ''}>ក្រុមហ៊ុនមូលធន (Co., Ltd.) / ឯកបុគ្គលមានកម្រិត / សាខាបរទេស</option>
              <option value="qip" ${state.wiz.entityForm === 'qip' ? 'selected' : ''}>គម្រោងវិនិយោគ QIP (អនុក្រឹត្យ ១៣៩)</option>
            </select>
          </div>

          <label class="check-row" style="padding:4px 2px;">
            <input id="wiz-khmer" type="checkbox" ${state.wiz.khmerMajority ? 'checked' : ''} />
            <span>${esc(t('ម្ចាស់ភាគហ៊ុនសញ្ជាតិខ្មែរ ≥ ៥១% (ឥណទានអនុគ្រោះ — មាត្រា ១៧.៤)', 'Khmer ownership ≥ 51% (SME Bank / CGCC — Art. 17.4)'))}</span>
          </label>

          <div class="field-group">
            <div class="field-head">
              <label for="wiz-staff" class="field-lbl">${esc(t('ចំនួនបុគ្គលិកពេញម៉ោង', 'Full-Time Staff'))}</label>
            </div>
            <div class="input-unit-wrap">
              <input id="wiz-staff" type="number" min="0" class="input input-with-unit tabular-nums" value="${esc(state.wiz.staff)}" placeholder="ឧ. 25" />
              <span class="input-unit-tag">នាក់</span>
            </div>
            <span class="field-help">${esc(t('សហគ្រាសធុនតូច និងមធ្យម៖ ៥ – ១៩៩ នាក់', 'SME Range: 5 – 199 full-time employees'))}</span>
          </div>

          <div class="field-group">
            <div class="field-head">
              <label for="wiz-turnover" class="field-lbl">${esc(t('ផលរបរ (ចំណូលប្រចាំឆ្នាំ)', 'Annual Turnover (KHR)'))}</label>
              <span id="wiz-usd-hint" class="field-help mono">${usdVal > 0 ? '≈ $' + fmtNum(usdVal) : ''}</span>
            </div>
            <div class="input-unit-wrap">
              <input id="wiz-turnover" type="text" inputmode="numeric" class="input input-with-unit tabular-nums" value="${esc(fmtNum(state.wiz.turnover))}" placeholder="ឧ. 800,000,000" />
              <span class="input-unit-tag">រៀល</span>
            </div>
            <span class="field-help">${esc(t('អត្រាប្តូរប្រាក់យោង៖ ១ ដុល្លារ ≈ ៤,០០០ រៀល', 'Reference exchange rate: $1 ≈ 4,000 KHR'))}</span>
          </div>

          <div style="border-top:1px solid var(--border-subtle);padding-top:12px;margin-top:4px;" class="stack-sm">
            <h3 class="card-title">${esc(t('ខ. ជ្រើសរើសវិស័យ និងលក្ខខណ្ឌលើកទឹកចិត្ត', 'B. Sector & Incentive Criteria'))}</h3>

            <div class="field-group">
              <label for="wiz-sector" class="field-lbl">${esc(t('វិស័យអាទិភាពទាំង ១៨', 'Priority Sector (1–18)'))}</label>
              <select id="wiz-sector" class="select">
                ${DATA.sectors.map(x => `<option value="${x.id}" ${x.id === s.id ? 'selected' : ''}>#${x.id} [ក្រុម ${x.groupNum}] ${esc(x.tab)}${state.bilingual ? ' — ' + esc(EN_SECTOR_SHORT[x.id]) : ''}</option>`).join('')}
              </select>
            </div>

            <div class="field-group">
              <span class="field-lbl">${esc(t('ក្របខ័ណ្ឌគតិយុត្ត', 'Legal Framework'))}</span>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                <button type="button" class="btn ${isDraft ? 'btn-primary' : ''}" data-fw="draft">${esc(t('សេចក្តីព្រាង ២០២៦', '2026 Draft'))}</button>
                <button type="button" class="btn ${!isDraft ? 'btn-primary' : ''}" data-fw="existing">${esc(t('ច្បាប់ជាធរមាន', 'Existing Law'))}</button>
              </div>
            </div>

            <div class="field-group ${isDraft ? '' : 'hidden'}">
              <span class="field-lbl">${esc(t('ដំណាក់កាលអាជីវកម្ម', 'Business Stage'))}</span>
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;">
                <button type="button" class="btn btn-sm ${state.wiz.stage === 'both' ? 'btn-primary' : ''}" data-stg="both">${esc(t('សរុប', 'Full'))}</button>
                <button type="button" class="btn btn-sm ${state.wiz.stage === 'startup' ? 'btn-primary' : ''}" data-stg="startup">${esc(t('ចាប់ផ្តើម', 'Start-up'))}</button>
                <button type="button" class="btn btn-sm ${state.wiz.stage === 'growth' ? 'btn-primary' : ''}" data-stg="growth">${esc(t('រីកចម្រើន', 'Growth'))}</button>
              </div>
            </div>

            <div class="field-group">
              <span class="field-lbl">${esc(t('លក្ខខណ្ឌបន្ថែម (+២ ឆ្នាំ)', 'Bonus Criteria (+2 Years)'))}</span>
              <label class="check-row"><input id="wiz-local" type="checkbox" ${state.wiz.local ? 'checked' : ''} /><span>${esc(isDraft ? t('ប្រើធាតុចូលក្នុងស្រុក ≥៥០% (មាត្រា ៩)', 'Local raw materials ≥50% (Art. 9)') : t('ប្រើធាតុចូលក្នុងស្រុក ≥៦០% (អនុក្រឹត្យ ១២៤)', 'Local raw materials ≥60% (SD 124)'))}</span></label>
              <label class="check-row"><input id="wiz-staff-g" type="checkbox" ${state.wiz.staffGrowth ? 'checked' : ''} /><span>${esc(t('បង្កើនបុគ្គលិកខ្មែរ ≥២០%', 'Increase Khmer staff ≥20%'))}</span></label>
              <label class="check-row"><input id="wiz-cluster" type="checkbox" ${(state.wiz.cluster || s.id === 15) ? 'checked' : ''} /><span>${esc(t('ស្ថិតក្នុងតំបន់ប្រមូលផ្តុំ ស.ត.ម. (SME Cluster)', 'Located inside SME Cluster'))}</span></label>
            </div>
          </div>
        </div>

        <!-- Right: Live Results -->
        <div class="stack">
          <!-- Enterprise Scale Result Banner -->
          <div class="glass-card stack-sm">
            <div class="scale-box ${scale.cls}">
              <div>
                <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">${esc(t('លទ្ធផលចាត់ថ្នាក់ខ្នាតអាជីវកម្ម', 'Enterprise Scale Classification'))}</div>
                <div id="wiz-scale-lbl" class="font-kh-moul" style="font-size:15px;color:var(--navy);margin-top:2px;">${esc(scale.label)}</div>
                <div id="wiz-scale-detail" style="font-size:12px;color:var(--text-muted);margin-top:2px;">${esc(scale.detail)}</div>
              </div>
              <span class="badge ${s.groupNum === 1 ? 'badge-g1' : 'badge-g2'}">${s.groupNum === 1 ? 'ក្រុមអាទិភាពទី ១' : 'ក្រុមអាទិភាពទី ២'}</span>
            </div>
            <div id="wiz-scale-alerts" class="stack-sm ${(scale.tieNote || scale.entityWarning) ? '' : 'hidden'}">
              ${scale.tieNote ? `<div class="sub-block sub-block-accent" style="font-size:12px;">ℹ️ <strong>${esc(scale.tieNote)}</strong></div>` : ''}
              ${scale.entityWarning ? `<div class="sub-block sub-block-danger" style="font-size:12px;color:var(--danger);">⚠️ <strong>${esc(scale.entityWarning)}</strong></div>` : ''}
            </div>
          </div>

          <!-- Tax Holiday Result -->
          <div class="glass-card stack-sm">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
              <div>
                <div class="filter-row" style="margin-bottom:5px;">
                  <span class="badge mono">#${String(s.id).padStart(2, '0')}</span>
                  <span class="badge">${isDraft ? t('សេចក្តីព្រាង ២០២៦', '2026 Draft') : t('ច្បាប់ជាធរមាន', 'Existing Law')}</span>
                  ${s.exTaxStatus === 'new2026' ? '<span class="badge badge-new">វិស័យថ្មី ២០២៦</span>' : ''}
                </div>
                <h3 class="card-title" style="font-size:16px;">${esc(s.fullName)}</h3>
                ${state.bilingual ? `<div class="card-sub">${esc(EN_SECTOR_SHORT[s.id])}</div>` : ''}
              </div>
              <div class="sub-block" style="text-align:right;min-width:130px;">
                <div style="font-size:11.5px;color:var(--text-muted);">${esc(t('រយៈពេលលើកលែងពន្ធ', 'Tax Holiday'))}</div>
                <div class="mono" style="font-size:26px;font-weight:800;color:var(--navy);">${totalY > 0 ? totalY + (state.bilingual ? ' yrs' : ' ឆ្នាំ') : 'QIP / ប្រកាស'}</div>
              </div>
            </div>

            <div>
              <div style="font-size:12px;color:var(--text-muted);margin-bottom:6px;">${esc(t('ផែនទីរយៈពេលលើកលែងពន្ធ (ឆ្នាំទី ១ – ៧)', '7-Year Tax Exemption Timeline'))}</div>
              <div class="timeline-grid">${timelineHtml}</div>
            </div>

            <div style="font-size:12.5px;color:var(--text-muted);">${esc(taxNote)}</div>

            ${isDraft ? `
              <div class="two-col" style="padding-top:4px;">
                <div class="sub-block stack-sm">
                  <div style="font-weight:700;font-size:12px;color:var(--navy);">${esc(t('ដំណាក់កាលចាប់ផ្តើម (៨ ប្រភេទពន្ធ)', 'Start-up Stage (8 Taxes)'))}</div>
                  <div class="tag-row">${startupTaxes.map(x => `<span class="badge">${esc(x)}</span>`).join('')}</div>
                </div>
                <div class="sub-block stack-sm">
                  <div style="font-weight:700;font-size:12px;color:var(--navy);">${esc(t('ដំណាក់កាលរីកចម្រើន (៥ ប្រភេទពន្ធ)', 'Growth Stage (5 Taxes)'))}</div>
                  <div class="tag-row">${growthTaxes.map(x => `<span class="badge">${esc(x)}</span>`).join('')}</div>
                </div>
              </div>
            ` : ''}

            <!-- Action Bar (Copy Summary + Visual Workflow + Bookmark + Details) -->
            <div class="filter-bar" style="padding-top:10px;border-top:1px solid var(--border-subtle);justify-content:space-between;">
              <div class="filter-bar">
                <button id="wiz-copy-btn" type="button" class="btn btn-soft">📋 ${esc(t('ឯកសារជាអក្សរ (Copy)', 'Copy Summary'))}</button>
                <button id="wiz-wf-btn" type="button" class="btn btn-soft">🔄 ${esc(t('រំហូរដំណើរការ', 'Workflow'))}</button>
              </div>
              <div class="filter-bar">
                <button id="wiz-star-btn" type="button" class="btn ${isBookmarked(s.id) ? 'btn-primary' : ''}">${isBookmarked(s.id) ? '★ ' + t('បានរក្សាទុក', 'Saved') : '☆ ' + t('រក្សាទុក', 'Bookmark')}</button>
                <button id="wiz-detail-btn" type="button" class="btn btn-primary">${esc(t('លម្អិត & កត់ចំណាំ →', 'Details & Notes →'))}</button>
              </div>
            </div>
          </div>

          <!-- 3-Card Package Highlights -->
          <div class="three-col">
            <div class="glass-card stack-sm">
              <div style="font-weight:700;color:var(--navy);font-size:13px;">${esc(t('កាត់កង & Merger', 'Deductions & Merger'))}</div>
              <div style="font-size:12px;color:var(--text-muted);line-height:1.6;">
                • <strong>200%</strong> IT គណនេយ្យ / បណ្តុះបណ្តាល<br/>
                • <strong>150%</strong> ម៉ាស៊ីននវានុវត្តន៍<br/>
                ${isDraft ? '• <strong>0%</strong> ពន្ធ Merger + ផ្ទេរខាតបង់ ៥ ឆ្នាំ' : '• អនុវត្តតាមអនុក្រឹត្យ ១២៤'}
              </div>
            </div>
            <div class="glass-card stack-sm">
              <div style="font-weight:700;color:var(--navy);font-size:13px;">${esc(t('ពន្ធគយ និង VAT', 'Customs & VAT'))}</div>
              <div style="font-size:12px;font-weight:600;color:${cusMeta.eligible ? 'var(--success)' : 'var(--warning)'};line-height:1.6;">
                ${cusMeta.eligible ? (isDraft ? 'លើកលែងពន្ធគយ + អាករពិសេស + VAT ជាបន្ទុករដ្ឋ (Masterlist)' : esc(s.cusEx)) : esc(s.cusEx)}
              </div>
            </div>
            <div class="glass-card stack-sm">
              <div style="font-weight:700;color:var(--navy);font-size:13px;">${esc(t('មិនមែនសារពើពន្ធ & កម្ចី', 'Non-Tax & Loans'))}</div>
              <div style="font-size:12px;color:var(--text-muted);line-height:1.6;">
                ${state.wiz.khmerMajority
                  ? '✅ ធនាគារ SME (ដល់ <strong>$500,000</strong>), ARDB & CGCC (ខ្មែរ ≥៥១%), '
                  : '⚠️ ឥណទានអនុគ្រោះខ្មែរ ≥៥១% (មិនគ្រប់លក្ខខណ្ឌមាត្រា ១៧.៤), '}
                SDF, CamDX ៣ ថ្ងៃ${isDraft ? ', លើកលែងកម្រៃទម្រង់ ១ & ៣, Innovation Voucher, Go Digital' : ''}។
                ${s.ntExtra ? `<div style="margin-top:5px;color:var(--text);font-weight:600;">${esc(s.ntExtra)}</div>` : ''}
              </div>
            </div>
          </div>

          <!-- Lifecycle & Aftercare Summary Strip -->
          <div class="glass-card stack-sm" style="padding:12px 14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div style="font-weight:700;color:var(--navy);font-size:13px;">🛡️ ${esc(t('សិទ្ធិអនុគ្រោះវដ្ដអាជីវកម្ម & កាតព្វកិច្ចតាមដាន Aftercare (អនុក្រឹត្យ ២១៤)', 'Lifecycle Relief & Aftercare Obligations (SD 214)'))}</div>
              <button id="wiz-wf-anim-btn" type="button" class="btn btn-soft btn-sm">🔄 ដ្យាក្រាម 3+1+N មានចលនា</button>
            </div>
            <div class="tag-row">
              <span class="badge badge-valid">អនុគ្រោះ ៣ ឆ្នាំមិនផាកពិន័យ (មាត្រា ២១)</span>
              <span class="badge badge-valid">អធិការកិច្ច ១ ដង/ឆ្នាំ (មាត្រា ២៣)</span>
              <span class="badge badge-valid">${scale.tier === 'small' ? 'ធុនតូច៖ មិនតម្កល់ ACAR (មាត្រា ២៥)' : 'ធុនមធ្យម៖ លើកលែង ACAR ៣ ឆ្នាំ (មាត្រា ២៥)'}</span>
              <span class="badge badge-draft">ចាត់ថ្នាក់ឡើងវិញរៀងរាល់ ៣ ឆ្នាំ (មាត្រា ៣៣)</span>
              <span class="badge">បណ្តឹងតវ៉ា អ.ស.ត.ម. (មាត្រា ១៨)</span>
            </div>
          </div>
        </div>
      </div>

      <div class="step-nav-footer">
        <button id="wiz-back-home" type="button" class="btn">← ${esc(t('ត្រឡប់ទៅផ្ទាំងដើម', 'Back to Home'))}</button>
        <button id="wiz-go-exp" type="button" class="btn btn-primary">${esc(t('បន្តទៅពិនិត្យវិស័យទាំង ១៨ (ផ្នែកទី ២)', 'Next: Explore 18 Sectors'))} →</button>
      </div>
    `;

    // Wire inputs cleanly without losing focus on typing
    document.getElementById('wiz-staff').addEventListener('input', e => {
      state.wiz.staff = e.target.value;
      updateWizardScaleLive();
    });
    document.getElementById('wiz-turnover').addEventListener('input', e => {
      const digits = e.target.value.replace(/[^\d]/g, '');
      state.wiz.turnover = digits;
      e.target.value = digits ? fmtNum(digits) : '';
      updateWizardScaleLive();
    });
    document.getElementById('wiz-entity').addEventListener('change', e => {
      state.wiz.entityForm = e.target.value;
      renderWizard();
    });
    document.getElementById('wiz-khmer').addEventListener('change', e => {
      state.wiz.khmerMajority = e.target.checked;
      renderWizard();
    });
    document.getElementById('wiz-sector').addEventListener('change', e => {
      state.wiz.sectorId = Number(e.target.value);
      renderWizard();
    });
    wrap.querySelectorAll('[data-fw]').forEach(b => b.addEventListener('click', () => { state.wiz.fw = b.dataset.fw; renderWizard(); }));
    wrap.querySelectorAll('[data-stg]').forEach(b => b.addEventListener('click', () => { state.wiz.stage = b.dataset.stg; renderWizard(); }));
    document.getElementById('wiz-local').addEventListener('change', e => { state.wiz.local = e.target.checked; renderWizard(); });
    document.getElementById('wiz-staff-g').addEventListener('change', e => { state.wiz.staffGrowth = e.target.checked; renderWizard(); });
    document.getElementById('wiz-cluster').addEventListener('change', e => { state.wiz.cluster = e.target.checked; renderWizard(); });

    document.getElementById('wiz-info-btn').addEventListener('click', openScaleInfoModal);
    document.getElementById('wiz-scale-info-top').addEventListener('click', openScaleInfoModal);
    document.getElementById('wiz-copy-btn').addEventListener('click', () => openSummaryModal(s.id, true));
    document.getElementById('wiz-wf-btn').addEventListener('click', () => openWorkflowModal(s.id));
    document.getElementById('wiz-wf-anim-btn').addEventListener('click', () => openWorkflowModal(s.id));
    document.getElementById('wiz-star-btn').addEventListener('click', () => toggleBookmark(s.id));
    document.getElementById('wiz-detail-btn').addEventListener('click', () => openDrawer(s.id));
    document.getElementById('wiz-back-home').addEventListener('click', () => navigate('home'));
    document.getElementById('wiz-go-exp').addEventListener('click', () => navigate('explorer'));
  }

  function updateWizardScaleLive() {
    const s = DATA.sectors.find(x => x.id === state.wiz.sectorId) || DATA.sectors[0];
    const scale = classifyEnterprise(state.wiz.staff, state.wiz.turnover, s.id, state.wiz.fw, state.wiz.entityForm);
    const usdEl = document.getElementById('wiz-usd-hint');
    const usdVal = Number(String(state.wiz.turnover || '').replace(/[^\d]/g, '')) / 4000;
    if (usdEl) usdEl.textContent = usdVal > 0 ? '≈ $' + fmtNum(usdVal) : '';
    const box = document.querySelector('#view-wizard .scale-box');
    if (box) {
      box.className = 'scale-box ' + scale.cls;
      const lblEl = document.getElementById('wiz-scale-lbl');
      const detEl = document.getElementById('wiz-scale-detail');
      if (lblEl) lblEl.textContent = scale.label;
      if (detEl) detEl.textContent = scale.detail;
    }
    const alertsEl = document.getElementById('wiz-scale-alerts');
    if (alertsEl) {
      const html = [];
      if (scale.tieNote) html.push(`<div class="sub-block sub-block-accent" style="font-size:12px;">ℹ️ <strong>${esc(scale.tieNote)}</strong></div>`);
      if (scale.entityWarning) html.push(`<div class="sub-block sub-block-danger" style="font-size:12px;color:var(--danger);">⚠️ <strong>${esc(scale.entityWarning)}</strong></div>`);
      alertsEl.innerHTML = html.join('');
      alertsEl.classList.toggle('hidden', html.length === 0);
    }
  }

  // ==================== VIEW 2: STEP 2 SECTOR EXPLORER ====================
  function jumpToExplorer(opts) {
    state.view = 'explorer';
    state.filterGroup = opts.filterGroup || 'all';
    state.filterTax = opts.filterTax || 'all';
    state.filterCustoms = opts.filterCustoms || 'all';
    state.filterAgency = opts.filterAgency || 'all';
    state.filterBookmarked = Boolean(opts.filterBookmarked);
    state.search = opts.search !== undefined ? opts.search : '';
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getFilteredSectors() {
    const q = state.search.trim().toLowerCase();
    return DATA.sectors.filter(s => {
      if (state.filterBookmarked && !isBookmarked(s.id)) return false;
      if (state.filterGroup !== 'all' && String(s.groupNum) !== state.filterGroup) return false;
      if (state.filterTax !== 'all') {
        if (state.filterTax === 'direct124' && !['direct124', 'cond124'].includes(s.exTaxStatus)) return false;
        if (state.filterTax === 'new2026' && s.exTaxStatus !== 'new2026') return false;
        if (state.filterTax === 'sub272' && !['sub272', 'mixed272'].includes(s.exTaxStatus) && !(s.taxEx.includes('២៧២') || s.srcSummary.includes('២៧២'))) return false;
      }
      if (state.filterCustoms === 'yes' && s.groupNum !== 1) return false;
      if (state.filterCustoms === 'no' && s.groupNum !== 2) return false;
      if (state.filterAgency !== 'all' && !s.agencyTags.includes(state.filterAgency)) return false;
      if (q) {
        const note = getSectorNote(s.id);
        const hay = [
          s.tab, s.fullName, EN_SECTOR_SHORT[s.id], s.shortSummary,
          s.taxEx, s.cusEx, s.ntExtra, s.agenciesRaw, s.reqExtra, s.srcSummary,
          note ? note.text : ''
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderExplorer() {
    const wrap = document.getElementById('view-explorer');
    const agencies = computeAgencyCounts();
    const hasFilters = state.filterGroup !== 'all' || state.filterTax !== 'all' ||
      state.filterCustoms !== 'all' || state.filterAgency !== 'all' || state.filterBookmarked || state.search.trim() !== '';

    wrap.innerHTML = `
      <div class="section-banner">
        <div>
          <div class="banner-kicker">${esc(t('ផ្នែកទី ២ • កញ្ចប់លើកទឹកចិត្តតាមវិស័យ', 'Step 2 • 18 Priority Sectors'))}</div>
          <h2 class="banner-title font-kh-moul">រុករកវិស័យអាទិភាពទាំង ១៨ និងកញ្ចប់លើកទឹកចិត្ត</h2>
          <p class="banner-sub">${esc(t('ស្វែងរក ត្រងតាមក្រុម ពន្ធដារ គយ ស្ថាប័ន រក្សាទុកផ្កាយ ★ ឬចុចមើលលម្អិតទាំង ៦ ផ្នែក', 'Search, filter, bookmark ★, inspect checklists, copy summary & take notes'))}</p>
        </div>
        <button id="exp-open-wf" type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);">
          🔄 ${esc(t('រំហូរស្នើសុំទូទៅ', 'Workflow'))}
        </button>
      </div>

      <div class="glass-card stack-sm">
        <div class="filter-bar">
          <div style="flex:1;min-width:190px;">
            <input id="exp-search" type="search" class="input" value="${esc(state.search)}"
              placeholder="${esc(t('ស្វែងរកវិស័យ ស្ថាប័ន លេខអនុក្រឹត្យ ឬកំណត់ចំណាំ...', 'Search sectors, decrees, agencies, notes...'))}" />
          </div>
          <button id="exp-toggle-filters" type="button" class="btn btn-soft">
            ${esc(t('តម្រង', 'Filters'))} ${state.filtersExpanded ? '▴' : '▾'}
          </button>
          <button id="exp-star-only" type="button" class="btn ${state.filterBookmarked ? 'btn-primary' : ''}">
            ★ ${esc(t('បានរក្សាទុក', 'Saved'))} (${state.bookmarks.length})
          </button>
          ${hasFilters ? `<button id="exp-reset" type="button" class="btn">${esc(t('សម្អាត', 'Reset'))}</button>` : ''}
        </div>

        <div id="exp-filter-box" class="stack-sm ${state.filtersExpanded ? '' : 'hidden'}" style="padding-top:10px;border-top:1px solid var(--border-subtle);">
          <div class="filter-row" id="exp-group-pills"></div>
          <div class="filter-row" id="exp-tax-pills"></div>
          <div class="filter-row" id="exp-cus-pills"></div>
          <div class="filter-row">
            <span class="field-lbl">${esc(t('ស្ថាប័ន', 'Agency'))}:</span>
            <select id="exp-agency" class="select" style="max-width:290px;">
              <option value="all">${esc(t('គ្រប់ស្ថាប័នទាំងអស់', 'All Agencies'))}</option>
              ${agencies.map(a => `<option value="${esc(a.code)}" ${state.filterAgency === a.code ? 'selected' : ''}>${esc(a.label)} (${a.count})</option>`).join('')}
            </select>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);flex-wrap:wrap;gap:6px;">
          <span id="exp-count"></span>
          <span>${esc(t('ចុច ★ ដើម្បីរក្សាទុក • ចុចលើកាតដើម្បីបើកព័ត៌មានលម្អិត និងកំណត់ចំណាំ', 'Click ★ to save • Click card for full drawer'))}</span>
        </div>
      </div>

      <div id="exp-grid" class="sector-grid"></div>

      <div class="step-nav-footer">
        <button id="exp-back-wiz" type="button" class="btn">← ${esc(t('គណនាខ្នាតអាជីវកម្ម (ផ្នែកទី ១)', 'Step 1: Wizard'))}</button>
        <button id="exp-go-mtx" type="button" class="btn btn-primary">${esc(t('មើលតារាងប្រៀបធៀប និងឯកសារច្បាប់ (ផ្នែកទី ៣)', 'Step 3: Matrix & Laws'))} →</button>
      </div>
    `;

    document.getElementById('exp-open-wf').addEventListener('click', () => openWorkflowModal(1));
    document.getElementById('exp-search').addEventListener('input', e => {
      state.search = e.target.value;
      renderExplorerGrid();
    });
    document.getElementById('exp-toggle-filters').addEventListener('click', () => {
      state.filtersExpanded = !state.filtersExpanded;
      renderExplorer();
    });
    document.getElementById('exp-star-only').addEventListener('click', () => {
      state.filterBookmarked = !state.filterBookmarked;
      renderExplorer();
    });
    const resetBtn = document.getElementById('exp-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.search = '';
        state.filterGroup = 'all';
        state.filterTax = 'all';
        state.filterCustoms = 'all';
        state.filterAgency = 'all';
        state.filterBookmarked = false;
        renderExplorer();
      });
    }
    document.getElementById('exp-agency').addEventListener('change', e => {
      state.filterAgency = e.target.value;
      renderExplorer();
    });
    document.getElementById('exp-back-wiz').addEventListener('click', () => navigate('wizard'));
    document.getElementById('exp-go-mtx').addEventListener('click', () => navigate('matrix'));

    const mkPills = (id, label, items, cur, setVal) => {
      const row = document.getElementById(id);
      row.innerHTML = `<span class="field-lbl">${esc(label)}:</span>`;
      items.forEach(it => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pill' + (cur === it.v ? ' active' : '');
        b.textContent = it.l;
        b.addEventListener('click', () => { setVal(it.v); renderExplorer(); });
        row.appendChild(b);
      });
    };

    mkPills('exp-group-pills', t('ក្រុម', 'Group'), [
      { v: 'all', l: t('ទាំងអស់ (១៨)', 'All (18)') },
      { v: '1', l: t('ក្រុមទី ១ (១៥)', 'Group 1 (15)') },
      { v: '2', l: t('ក្រុមទី ២ ទេសចរណ៍ (៣)', 'Group 2 (3)') }
    ], state.filterGroup, v => { state.filterGroup = v; });

    mkPills('exp-tax-pills', t('ពន្ធជាធរមាន', 'Existing Tax'), [
      { v: 'all', l: t('ទាំងអស់', 'All') },
      { v: 'direct124', l: t('អនុក្រឹត្យ ១២៤ (៨)', 'SD 124 (8)') },
      { v: 'new2026', l: t('ថ្មី ២០២៦ (៦)', 'New 2026 (6)') },
      { v: 'sub272', l: t('អនុក្រឹត្យ ២៧២ (៦)', 'SD 272 (6)') }
    ], state.filterTax, v => { state.filterTax = v; });

    mkPills('exp-cus-pills', t('គយ', 'Customs'), [
      { v: 'all', l: t('ទាំងអស់', 'All') },
      { v: 'yes', l: t('លើកលែងគយ + VAT (១៥)', 'Customs + VAT (15)') },
      { v: 'no', l: t('គ្មានគយ (៣)', 'No Customs (3)') }
    ], state.filterCustoms, v => { state.filterCustoms = v; });

    renderExplorerGrid();
  }

  function renderExplorerGrid() {
    const list = getFilteredSectors();
    const countEl = document.getElementById('exp-count');
    if (countEl) {
      countEl.textContent = state.bilingual
        ? `បង្ហាញ ${list.length} / 18 វិស័យ · Showing ${list.length} of 18`
        : `បង្ហាញ ${list.length} ក្នុងចំណោម ១៨ វិស័យ`;
    }

    const grid = document.getElementById('exp-grid');
    if (!grid) return;
    grid.innerHTML = '';

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="glass-card" style="grid-column:1/-1;text-align:center;padding:30px;">
          <div style="font-weight:700;color:var(--navy);">${esc(t('រកមិនឃើញវិស័យត្រូវតាមលក្ខខណ្ឌ', 'No matching sectors'))}</div>
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:4px;">${esc(t('សូមសម្អាតតម្រង ឬសាកល្បងពាក្យស្វែងរកផ្សេង', 'Try resetting filters or searching another term'))}</div>
        </div>
      `;
      return;
    }

    list.forEach(s => {
      const dy = getDraftYears(s);
      const taxMeta = getTaxStatusMeta(s.exTaxStatus);
      const cusMeta = getCustomsMeta(s);
      const starred = isBookmarked(s.id);
      const note = getSectorNote(s.id);
      const hasNote = note && (note.text || (note.status && note.status !== 'none'));
      const leadAg = s.agencyTags.filter(a => !['GDT', 'GDCE', 'SME Bank', 'CGCC', 'អ.ស.ត.ម.'].includes(a)).slice(0, 3);

      const card = document.createElement('article');
      card.className = 'sector-card card-lift';
      card.innerHTML = `
        <div class="stack-sm">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <div class="filter-row">
              <span class="badge mono">#${String(s.id).padStart(2, '0')}</span>
              <span class="badge ${s.groupNum === 1 ? 'badge-g1' : 'badge-g2'}">ក្រុម ${s.groupNum}</span>
              ${s.exTaxStatus === 'new2026' ? '<span class="badge badge-new">ថ្មី ២០២៦</span>' : ''}
              ${note && note.status && note.status !== 'none' ? `<span class="badge ${NOTE_STATUSES[note.status].cls}">${esc(state.bilingual ? NOTE_STATUSES[note.status].en : NOTE_STATUSES[note.status].km)}</span>` : ''}
            </div>
            <button type="button" class="star-btn ${starred ? 'active' : ''}" data-star="${s.id}" title="${esc(t('រក្សាទុកវិស័យ', 'Bookmark'))}">${starred ? '★' : '☆'}</button>
          </div>

          <div>
            <h3 style="margin:0;font-size:14px;font-weight:700;color:var(--navy);line-height:1.45;">${esc(s.fullName)}</h3>
            ${state.bilingual ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${esc(EN_SECTOR_SHORT[s.id])}</div>` : ''}
          </div>

          <div class="mini-metrics">
            <div class="mini-box">
              <div class="mini-box-lbl">${esc(t('ពន្ធដារ ២០២៦', '2026 Tax'))}</div>
              <div class="mini-box-val mono">${dy.startup}+${dy.growth}+${dy.bonus} = ${dy.max} ${state.bilingual ? 'yrs' : 'ឆ្នាំ'}</div>
              <div class="mini-box-sub truncate" style="color:${taxMeta.color};">${esc(state.bilingual ? taxMeta.en : taxMeta.km)}</div>
            </div>
            <div class="mini-box">
              <div class="mini-box-lbl">${esc(t('គយ & VAT', 'Customs'))}</div>
              <div class="mini-box-val" style="color:${cusMeta.eligible ? 'var(--success)' : 'var(--text-soft)'};">${cusMeta.eligible ? 'គយ+អាករ+VAT' : 'ក្រុម ១ ប៉ុណ្ណោះ'}</div>
              <div class="mini-box-sub truncate">${esc(state.bilingual ? cusMeta.en : cusMeta.km)}</div>
            </div>
          </div>

          ${s.ntExtra ? `<div class="perk-strip"><strong style="color:var(--navy);">${esc(t('អត្ថប្រយោជន៍បន្ថែម៖', 'Bonus:'))}</strong> ${esc(s.ntExtra.replace(/^\+\s*/, ''))}</div>` : ''}
          ${hasNote && note.text ? `<div class="note-preview"><span aria-hidden="true">📝</span><span class="truncate">${esc(note.text)}</span></div>` : ''}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:9px;border-top:1px solid var(--border-subtle);">
          <div class="tag-row">
            ${leadAg.map(a => `<span class="badge">${esc(a)}</span>`).join('')}
          </div>
          <span style="font-size:12px;font-weight:700;color:var(--link);flex-shrink:0;">${esc(t('ព័ត៌មានលម្អិត →', 'Details →'))}</span>
        </div>
      `;

      card.querySelector('[data-star]').addEventListener('click', e => {
        e.stopPropagation();
        toggleBookmark(s.id);
      });
      card.addEventListener('click', () => openDrawer(s.id));
      grid.appendChild(card);
    });
  }

  // ==================== VIEW 3: STEP 3 MATRIX, ANALYTICS & LEGAL HUB ====================
  function renderMatrix() {
    const wrap = document.getElementById('view-matrix');
    wrap.innerHTML = `
      <div class="section-banner">
        <div>
          <div class="banner-kicker">${esc(t('ផ្នែកទី ៣ • ទិដ្ឋភាពទូទៅ តារាង និងឯកសារផ្លូវការ', 'Step 3 • Master Table, Analytics & Legal Hub'))}</div>
          <h2 class="banner-title font-kh-moul">តារាងប្រៀបធៀប វិធានការពិសេស និងកម្រងច្បាប់ (${(DATA.legalLibrary || DATA.refs).length})</h2>
          <p class="banner-sub">${esc(t('ប្រៀបធៀបវិស័យ ១៨ វិភាគ ៩ វិធានការពិសេស រំហូរ 3+1+N និងបណ្ណាល័យច្បាប់ផ្លូវការធ្នូ ២០២៦', 'Compare 18 sectors, explore 9 special perks, 3+1+N flow & 28+ official legal texts'))}</p>
        </div>
        <div class="seg-group" style="background:rgba(255,255,255,0.14);border-color:rgba(255,255,255,0.28);flex-wrap:wrap;">
          <button type="button" class="seg-btn ${state.matrixSubTab === 'table' ? 'active' : ''}" data-msub="table" style="${state.matrixSubTab === 'table' ? 'background:#fff;color:#0c4a6e;' : 'color:#e0f2fe;'}">${esc(t('តារាង (១៨)', 'Table'))}</button>
          <button type="button" class="seg-btn ${state.matrixSubTab === 'analytics' ? 'active' : ''}" data-msub="analytics" style="${state.matrixSubTab === 'analytics' ? 'background:#fff;color:#0c4a6e;' : 'color:#e0f2fe;'}">${esc(t('ក្រាហ្វិកវិភាគ', 'Analytics'))}</button>
          <button type="button" class="seg-btn ${state.matrixSubTab === 'special' ? 'active' : ''}" data-msub="special" style="${state.matrixSubTab === 'special' ? 'background:#fff;color:#0c4a6e;' : 'color:#e0f2fe;'}">${esc(t('វិធានការពិសេស & 3+1+N', 'Special Perks'))}</button>
          <button type="button" class="seg-btn ${state.matrixSubTab === 'laws' ? 'active' : ''}" data-msub="laws" style="${state.matrixSubTab === 'laws' ? 'background:#fff;color:#0c4a6e;' : 'color:#e0f2fe;'}">${esc(t(`ឯកសារច្បាប់ (${(DATA.legalLibrary || DATA.refs).length})`, 'Laws'))}</button>
        </div>
      </div>

      <div id="mtx-sub-content" class="stack"></div>

      <div class="step-nav-footer">
        <button id="mtx-back-exp" type="button" class="btn">← ${esc(t('វិស័យទាំង ១៨ (ផ្នែកទី ២)', 'Step 2: 18 Sectors'))}</button>
        <button id="mtx-go-notes" type="button" class="btn btn-primary">★ ${esc(t('មើលវិស័យរក្សាទុក & កំណត់ចំណាំ', 'Bookmarks & Notes'))} →</button>
      </div>
    `;

    wrap.querySelectorAll('[data-msub]').forEach(b => {
      b.addEventListener('click', () => { state.matrixSubTab = b.dataset.msub; renderMatrix(); });
    });
    document.getElementById('mtx-back-exp').addEventListener('click', () => navigate('explorer'));
    document.getElementById('mtx-go-notes').addEventListener('click', () => navigate('notes'));

    const subHost = document.getElementById('mtx-sub-content');
    if (state.matrixSubTab === 'table') renderMatrixTable(subHost);
    else if (state.matrixSubTab === 'analytics') renderMatrixAnalytics(subHost);
    else if (state.matrixSubTab === 'special') renderMatrixSpecial(subHost);
    else renderMatrixLaws(subHost);
  }

  function renderMatrixTable(host) {
    const sorted = [...DATA.sectors].sort((a, b) => {
      if (state.matrixSort === 'group') return a.groupNum - b.groupNum || a.id - b.id;
      if (state.matrixSort === 'exTax') return b.exTaxMax - a.exTaxMax || a.id - b.id;
      if (state.matrixSort === 'refs') return b.refIds.length - a.refIds.length || a.id - b.id;
      return a.id - b.id;
    });

    host.innerHTML = `
      <div class="glass-card stack-sm">
        <div class="card-head" style="margin-bottom:0;">
          <div>
            <h3 class="card-title">${esc(t('តារាងសង្ខេបការលើកទឹកចិត្តវិស័យអាទិភាពទាំង ១៨', 'Master 18-Sector Incentives Table'))}</h3>
            <p class="card-sub">${esc(t('ចុចលើជួរណាមួយដើម្បីបើកព័ត៌មានលម្អិត និងបញ្ជីត្រួតពិនិត្យ (Checklist)', 'Click any row to open details & checklist'))}</p>
          </div>
          <select id="mtx-sort" class="select" style="width:auto;min-width:165px;">
            <option value="id" ${state.matrixSort === 'id' ? 'selected' : ''}>តម្រៀប #១ → #១៨</option>
            <option value="group" ${state.matrixSort === 'group' ? 'selected' : ''}>តាមក្រុមអាទិភាព</option>
            <option value="exTax" ${state.matrixSort === 'exTax' ? 'selected' : ''}>តាមពន្ធជាធរមាន</option>
            <option value="refs" ${state.matrixSort === 'refs' ? 'selected' : ''}>តាមចំនួនឯកសារច្បាប់</option>
          </select>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>★</th>
                <th>ល.រ</th>
                <th>ក្រុម</th>
                <th>ឈ្មោះវិស័យអាទិភាព</th>
                <th>ពន្ធជាធរមាន</th>
                <th>ព្រាង ២០២៦</th>
                <th>គយ & VAT</th>
                <th>ឯកសារ</th>
              </tr>
            </thead>
            <tbody id="mtx-tbody"></tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('mtx-sort').addEventListener('change', e => {
      state.matrixSort = e.target.value;
      renderMatrix();
    });

    const tbody = document.getElementById('mtx-tbody');
    sorted.forEach(s => {
      const dy = getDraftYears(s);
      const tm = getTaxStatusMeta(s.exTaxStatus);
      const cm = getCustomsMeta(s);
      const starred = isBookmarked(s.id);
      const tr = document.createElement('tr');
      tr.className = 'clickable';
      tr.innerHTML = `
        <td><button type="button" class="star-btn ${starred ? 'active' : ''}" data-mstar="${s.id}">${starred ? '★' : '☆'}</button></td>
        <td class="mono" style="color:var(--text-soft);">${String(s.id).padStart(2, '0')}</td>
        <td><span class="badge ${s.groupNum === 1 ? 'badge-g1' : 'badge-g2'}">ក្រុម ${s.groupNum}</span></td>
        <td><div style="font-weight:700;color:var(--navy);">${esc(s.tab)}</div>${state.bilingual ? `<div style="font-size:11.5px;color:var(--text-muted);">${esc(EN_SECTOR_SHORT[s.id])}</div>` : ''}</td>
        <td style="color:${tm.color};font-weight:600;">${esc(state.bilingual ? tm.en : tm.km)}</td>
        <td class="mono" style="font-weight:700;white-space:nowrap;">${dy.startup}+${dy.growth}+${dy.bonus} (${dy.max} ឆ្នាំ)</td>
        <td style="color:${cm.eligible ? 'var(--success)' : 'var(--text-soft)'};font-weight:600;">${esc(state.bilingual ? cm.en : cm.km)}</td>
        <td class="mono" style="color:var(--link);font-weight:700;">${s.refIds.length} →</td>
      `;
      tr.querySelector('[data-mstar]').addEventListener('click', e => {
        e.stopPropagation();
        toggleBookmark(s.id);
      });
      tr.addEventListener('click', () => openDrawer(s.id));
      tbody.appendChild(tr);
    });
  }

  function renderMatrixAnalytics(host) {
    const newCount = DATA.sectors.filter(s => s.exTaxStatus === 'new2026').length;
    host.innerHTML = `
      <div class="kpi-grid">
        <button type="button" class="kpi-card card-lift" data-kpi="all">
          <div style="display:flex;justify-content:space-between;align-items:center;"><span class="kpi-val mono" style="color:var(--chart-1);">18</span><span class="badge">15 G1 · 3 G2</span></div>
          <div style="font-weight:700;color:var(--navy);">${esc(t('វិស័យអាទិភាពសរុប', 'Priority Sectors'))}</div>
          <div style="font-size:12px;color:var(--text-muted);">ក្រុមទី ១ (១៥) + ក្រុមទី ២ ទេសចរណ៍ (៣)</div>
        </button>
        <button type="button" class="kpi-card card-lift" data-kpi="wizard">
          <div style="display:flex;justify-content:space-between;align-items:center;"><span class="kpi-val mono" style="color:var(--chart-3);">3+2+2</span><span class="badge">ដល់ ៧ ឆ្នាំ</span></div>
          <div style="font-weight:700;color:var(--navy);">${esc(t('លើកលែងពន្ធ (ព្រាង ២០២៦)', '2026 Tax Holiday'))}</div>
          <div style="font-size:12px;color:var(--text-muted);">ចាប់ផ្តើម ៨ ពន្ធ + រីកចម្រើន ៥ ពន្ធ + មាត្រា ៩</div>
        </button>
        <button type="button" class="kpi-card card-lift" data-kpi="new2026">
          <div style="display:flex;justify-content:space-between;align-items:center;"><span class="kpi-val mono" style="color:var(--chart-2);">+${newCount}</span><span class="badge badge-new">ថ្មី ២០២៦</span></div>
          <div style="font-weight:700;color:var(--navy);">${esc(t('វិស័យបញ្ចូលថ្មីពន្ធដារ', 'Newly Covered'))}</div>
          <div style="font-size:12px;color:var(--text-muted);">ទឹកស្អាត, ភេសជ្ជៈ, នាំចេញ, សម្អាត, ឱសថ, សំណង់</div>
        </button>
        <button type="button" class="kpi-card card-lift" data-kpi="customs">
          <div style="display:flex;justify-content:space-between;align-items:center;"><span class="kpi-val mono" style="color:var(--chart-5);">15/18</span><span class="badge badge-success">Duty+VAT</span></div>
          <div style="font-weight:700;color:var(--navy);">${esc(t('លើកលែងគយ & VAT ពេញលេញ', 'Full Customs + VAT'))}</div>
          <div style="font-size:12px;color:var(--text-muted);">ពង្រីកពីពន្ធគយ ០% ទៅរួមទាំងអាករពិសេស និង VAT</div>
        </button>
      </div>

      <div class="glass-card">
        <div class="card-head">
          <div>
            <h3 class="card-title">${esc(t('ក្រាហ្វិកប្រៀបធៀបរយៈពេលលើកលែងពន្ធ (១៨ វិស័យ)', 'Tax Holiday Duration Chart (18 Sectors)'))}</h3>
            <p class="card-sub">${esc(t('ចុចលើរបារវិស័យណាមួយដើម្បីបើកព័ត៌មានលម្អិត', 'Click any bar to inspect sector details'))}</p>
          </div>
          <div class="seg-group">
            <button id="an-mode-cmp" type="button" class="seg-btn ${state.chartMode === 'compare' ? 'active' : ''}">ជាធរមាន vs. ២០២៦</button>
            <button id="an-mode-stg" type="button" class="seg-btn ${state.chartMode === 'stages' ? 'active' : ''}">ដំណាក់កាល 3+2+2</button>
          </div>
        </div>
        <div id="an-legend" class="legend-row"></div>
        <div id="an-svg" class="svg-wrap"></div>
      </div>

      <div class="two-col">
        <div class="glass-card">
          <div class="card-head"><h3 class="card-title">${esc(t('វិសាលភាពលិខិតគតិយុត្តទាំង ៨', '8 Legal Instruments Reach'))}</h3></div>
          <div id="an-laws" class="stack-sm"></div>
        </div>
        <div class="glass-card">
          <div class="card-head"><h3 class="card-title">${esc(t('ស្ថាប័នផ្តល់ និងសម្របសម្រួលសំខាន់ៗ', 'Top Coordinating Agencies'))}</h3></div>
          <div id="an-agencies" class="stack-sm"></div>
        </div>
      </div>

      <div class="glass-card">
        <div class="card-head"><h3 class="card-title">${esc(t('ចំណុចកែទម្រង់ស្នូល៖ ច្បាប់ជាធរមាន vs. សេចក្តីព្រាង ២០២៦', 'Key Policy Shifts'))}</h3></div>
        <div class="table-wrap" id="an-reform"></div>
      </div>
    `;

    host.querySelector('[data-kpi="all"]').addEventListener('click', () => jumpToExplorer({}));
    host.querySelector('[data-kpi="wizard"]').addEventListener('click', () => navigate('wizard'));
    host.querySelector('[data-kpi="new2026"]').addEventListener('click', () => jumpToExplorer({ filterTax: 'new2026' }));
    host.querySelector('[data-kpi="customs"]').addEventListener('click', () => jumpToExplorer({ filterCustoms: 'yes' }));
    document.getElementById('an-mode-cmp').addEventListener('click', () => { state.chartMode = 'compare'; renderMatrix(); });
    document.getElementById('an-mode-stg').addEventListener('click', () => { state.chartMode = 'stages'; renderMatrix(); });

    renderAnalyticsSvg();

    const lHost = document.getElementById('an-laws');
    [...DATA.refs].sort((a, b) => b.sectorIds.length - a.sectorIds.length).forEach(r => {
      const pct = Math.round((r.sectorIds.length / 18) * 100);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'bar-item';
      b.innerHTML = `
        <div class="bar-head">
          <span class="truncate" style="font-weight:600;">${esc(r.law.replace(/\s*\[(ជាធរមាន|សេចក្តីព្រាងថ្មី)\]/g, ''))}</span>
          <span class="mono" style="color:var(--text-muted);">${r.sectorIds.length}/18</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${r.isDraft ? 'var(--chart-2)' : 'var(--chart-1)'};"></div></div>
      `;
      b.addEventListener('click', () => { state.matrixSubTab = 'laws'; renderMatrix(); });
      lHost.appendChild(b);
    });

    const aHost = document.getElementById('an-agencies');
    computeAgencyCounts().slice(0, 10).forEach((ag, i) => {
      const pct = Math.round((ag.count / 18) * 100);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'bar-item';
      b.innerHTML = `
        <div class="bar-head">
          <span class="truncate" style="font-weight:600;">${esc(ag.label)}</span>
          <span class="mono" style="color:var(--text-muted);">${ag.count}/18</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${i < 5 ? 'var(--chart-3)' : 'var(--chart-5)'};"></div></div>
      `;
      b.addEventListener('click', () => jumpToExplorer({ filterAgency: ag.code }));
      aHost.appendChild(b);
    });

    const rows = [
      ['វិសាលភាពវិស័យ', 'អនុក្រឹត្យ ១២៤ គ្របដណ្តប់ផ្ទាល់ ៦–៧ វិស័យ', 'គ្របដណ្តប់ទាំង ១៨ វិស័យ (ក្រុម ១: ១៥ • ក្រុម ២: ៣)'],
      ['ប្រភេទពន្ធលើកលែង', 'ផ្តោតលើពន្ធលើប្រាក់ចំណូល ៣–៥ ឆ្នាំ (ឬ ២ ឆ្នាំ ក្រោម ២៧២)', 'ដំណាក់កាលចាប់ផ្តើម លើកលែងពន្ធរួម ៨ ប្រភេទ (ចំណូល, អប្បបរមា, រំដោះ, ប៉ាតង់, ផ្លាកផ្សាយ, VAT, កាត់ទុក, បៀវត្ស)'],
      ['ធាតុចូលក្នុងស្រុក', '≥៦០% ដើម្បីទទួល ៥ ឆ្នាំ (អនុក្រឹត្យ ១២៤)', 'បន្ធូរបន្ថយមកត្រឹម ≥៥០% (ឬបុគ្គលិកខ្មែរ ≥២០% ឬ SME Cluster) → +២ ឆ្នាំបន្ថែម'],
      ['ការលើកទឹកចិត្តគយ', 'អនុក្រឹត្យ ៥០៖ ពន្ធគយ ០% (មិនរាប់បញ្ចូល VAT/អាករពិសេស)', 'មាត្រា ១៣–១៥ (ក្រុម ១)៖ ពន្ធគយ + អាករពិសេស + VAT ជាបន្ទុករដ្ឋ (Masterlist)'],
      ['កាត់កង & Merger', 'កាត់កង ២០០% (IT/បណ្តុះបណ្តាល) & ១៥០% (ម៉ាស៊ីន)', 'រក្សា ២០០%/១៥០% + លើកលែងពន្ធ Merger (មាត្រា ១២) + ផ្ទេរខាតបង់ ៥ ឆ្នាំ'],
      ['មិនមែនសារពើពន្ធ', 'SME Bank ដល់ $500K, CGCC, SDF, CamDX ៣ ថ្ងៃ', 'មាត្រា ១៧៖ លើកលែងកម្រៃទម្រង់ ១ & ៣, ថ្លៃថាមពល/សូឡា, Innovation Voucher, Go Digital, លទ្ធកម្មសាធារណៈ']
    ];
    document.getElementById('an-reform').innerHTML = `
      <table class="data-table">
        <thead><tr><th>វិមាត្រគោលនយោបាយ</th><th>ច្បាប់ជាធរមាន [ជាធរមាន]</th><th style="color:var(--sky-600);">សេចក្តីព្រាង ២០២៦ [សេចក្តីព្រាងថ្មី]</th></tr></thead>
        <tbody>${rows.map(r => `<tr><td style="font-weight:700;">${esc(r[0])}</td><td style="color:var(--text-muted);">${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody>
      </table>
    `;
  }

  function renderAnalyticsSvg() {
    const leg = document.getElementById('an-legend');
    const host = document.getElementById('an-svg');
    if (state.chartMode === 'compare') {
      leg.innerHTML = `
        <span><i class="legend-dot" style="background:var(--chart-4);"></i>ច្បាប់ជាធរមាន (អតិបរមា)</span>
        <span><i class="legend-dot" style="background:var(--chart-1);"></i>សេចក្តីព្រាង ២០២៦ (ដល់ ៧/៥ ឆ្នាំ)</span>
        <span><i class="legend-dot" style="background:var(--chart-2);"></i>វិស័យបញ្ចូលថ្មី (+៦)</span>
      `;
    } else {
      leg.innerHTML = `
        <span><i class="legend-dot" style="background:#0c4a6e;"></i>ចាប់ផ្តើម (៨ ពន្ធ)</span>
        <span><i class="legend-dot" style="background:#0d9488;"></i>រីកចម្រើន (៥ ពន្ធ)</span>
        <span><i class="legend-dot" style="background:#d97706;"></i>បន្ថែមមាត្រា ៩ (+២ ឆ្នាំ)</span>
      `;
    }

    const rowH = 29, topPad = 24, leftPad = 205, plotW = 420, rightPad = 76;
    const totalW = leftPad + plotW + rightPad;
    const totalH = topPad + DATA.sectors.length * rowH + 16;
    const xScale = yrs => (yrs / 7) * plotW;

    let grid = '';
    for (let y = 0; y <= 7; y++) {
      const x = leftPad + xScale(y);
      grid += `<line x1="${x}" y1="${topPad - 4}" x2="${x}" y2="${totalH - 10}" stroke="var(--border-subtle)" stroke-dasharray="${y === 0 ? '' : '3,3'}" />`;
      grid += `<text x="${x}" y="${topPad - 9}" text-anchor="middle" fill="var(--text-muted)" font-size="12">${y}y</text>`;
    }

    let rowsSvg = '';
    DATA.sectors.forEach((s, i) => {
      const y = topPad + i * rowH;
      const dy = getDraftYears(s);
      const label = (isBookmarked(s.id) ? '★ ' : '') + (s.tab.length > 24 ? s.tab.slice(0, 23) + '…' : s.tab);
      if (s.id === 16) rowsSvg += `<line x1="0" y1="${y - 2}" x2="${totalW}" y2="${y - 2}" stroke="var(--border)" stroke-dasharray="4,4" />`;
      let bars = '', rTxt = '';
      if (state.chartMode === 'compare') {
        const exW = xScale(s.exTaxMax), drW = xScale(dy.max);
        bars += s.exTaxMax > 0
          ? `<rect x="${leftPad}" y="${y + 4}" width="${exW}" height="8" rx="3" fill="var(--chart-4)" />`
          : `<rect x="${leftPad}" y="${y + 4}" width="6" height="8" rx="2" fill="var(--border)" />`;
        bars += `<rect x="${leftPad}" y="${y + 14}" width="${drW}" height="10" rx="3" fill="${s.exTaxStatus === 'new2026' ? 'var(--chart-2)' : 'var(--chart-1)'}" />`;
        const exStr = s.exTaxMax > 0 ? `${s.exTaxMin === s.exTaxMax ? s.exTaxMax : s.exTaxMin + '–' + s.exTaxMax}y` : (s.exTaxStatus === 'prakas119' ? 'Prk119' : '0y');
        rTxt = `${exStr}→${dy.max}y`;
      } else {
        const w1 = xScale(dy.startup), w2 = xScale(dy.growth), w3 = xScale(dy.bonus);
        bars += `<rect x="${leftPad}" y="${y + 6}" width="${w1 - 1}" height="16" rx="3" fill="#0c4a6e" />`;
        bars += `<rect x="${leftPad + w1 + 1}" y="${y + 6}" width="${w2 - 2}" height="16" rx="3" fill="#0d9488" />`;
        bars += `<rect x="${leftPad + w1 + w2 + 1}" y="${y + 6}" width="${w3 - 1}" height="16" rx="3" fill="#d97706" />`;
        bars += `<text x="${leftPad + w1 / 2}" y="${y + 18}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">${dy.startup}</text>`;
        bars += `<text x="${leftPad + w1 + w2 / 2}" y="${y + 18}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">${dy.growth}</text>`;
        bars += `<text x="${leftPad + w1 + w2 + w3 / 2}" y="${y + 18}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">+${dy.bonus}</text>`;
        rTxt = `${dy.max} ឆ្នាំ`;
      }
      rowsSvg += `
        <g class="svg-row" data-sid="${s.id}">
          <rect x="0" y="${y}" width="${totalW}" height="${rowH}" fill="transparent" />
          <text x="${leftPad - 8}" y="${y + 18}" text-anchor="end" fill="var(--text)" font-size="12">${esc(label)}</text>
          ${bars}
          <text x="${leftPad + plotW + 8}" y="${y + 18}" fill="var(--text-muted)" font-size="12" font-family="monospace">${esc(rTxt)}</text>
        </g>
      `;
    });

    host.innerHTML = `<svg viewBox="0 0 ${totalW} ${totalH}" style="width:100%;min-width:580px;height:auto;display:block;">${grid}${rowsSvg}</svg>`;

    const tip = document.getElementById('svg-tooltip');
    host.querySelectorAll('.svg-row').forEach(row => {
      const sid = Number(row.dataset.sid);
      const s = DATA.sectors.find(x => x.id === sid);
      const dy = getDraftYears(s);
      row.addEventListener('click', () => openDrawer(sid));
      row.addEventListener('mouseenter', e => {
        tip.innerHTML = `
          <div style="font-weight:700;color:var(--navy);">${esc(s.fullName)}</div>
          <div style="margin-top:5px;padding-top:5px;border-top:1px solid var(--border-subtle);">
            <div>ជាធរមាន: ${esc(getTaxStatusMeta(s.exTaxStatus).km)}</div>
            <div>ព្រាង ២០២៦: <strong>${dy.startup}+${dy.growth}+${dy.bonus} = ${dy.max} ឆ្នាំ</strong></div>
          </div>
        `;
        tip.classList.remove('hidden');
        moveTooltip(e);
      });
      row.addEventListener('mousemove', moveTooltip);
      row.addEventListener('mouseleave', () => tip.classList.add('hidden'));
    });
  }

  function moveTooltip(e) {
    const tip = document.getElementById('svg-tooltip');
    let left = e.clientX + 12, top = e.clientY + 12;
    const rect = tip.getBoundingClientRect();
    if (left + rect.width > window.innerWidth - 8) left = e.clientX - rect.width - 12;
    if (top + rect.height > window.innerHeight - 8) top = e.clientY - rect.height - 12;
    tip.style.left = Math.max(8, left) + 'px';
    tip.style.top = Math.max(8, top) + 'px';
  }

  function renderMatrixSpecial(host) {
    const measures = DATA.specialMeasures || [];
    const acList = DATA.aftercareProtocol || [];

    host.innerHTML = `
      <div class="glass-card stack-sm" style="border-color:var(--primary);">
        <div class="card-head" style="margin-bottom:0;">
          <div>
            <h3 class="card-title font-kh-moul">🔄 ដ្យាក្រាមលំហូរវដ្ដអាជីវកម្ម «៣+១+N» & ការលើកទឹកចិត្តមានចលនា</h3>
            <p class="card-sub">ពិនិត្យដំណើរទាំង ៨ ជំហាន ពីការចុះបញ្ជី ២ ថ្ងៃ → ច្រកលើកទឹកចិត្តស្វ័យប្រវត្តិ (ពន្ធ/គយ/ហិរញ្ញវត្ថុ) → អនុគ្រោះ ៣ ឆ្នាំ → តាមដាន Aftercare (អនុក្រឹត្យ ២១៤)</p>
          </div>
          <button id="sp-open-wf" type="button" class="btn btn-primary">▶ បើកដ្យាក្រាមមានចលនា</button>
        </div>
      </div>

      <div class="glass-card stack-sm">
        <div class="card-head" style="margin-bottom:0;">
          <div>
            <h3 class="card-title">${esc(t('៩ វិធានការមិនមែនសារពើពន្ធ & ការលើកទឹកចិត្ត M&A (សេចក្តីព្រាង មាត្រា ១២ & ១៧)', '9 Non-Tax Measures & M&A Perks'))}</h3>
            <p class="card-sub">${esc(t('អត្ថប្រយោជន៍ថ្មីៗសម្រាប់ផ្សព្វផ្សាយ និងប្រឹក្សាជូនម្ចាស់អាជីវកម្ម', 'Click Copy to share these perks cleanly via Telegram'))}</p>
          </div>
          <button id="sp-copy-perks" type="button" class="btn btn-soft btn-sm">📋 ចម្លងវិធានការទាំង ៩</button>
        </div>
        <div class="three-col">
          ${measures.map(m => `
            <div class="sub-block stack-sm">
              <div style="display:flex;justify-content:space-between;gap:6px;align-items:center;">
                <span class="badge badge-g1">${esc(m.tag)}</span>
              </div>
              <div style="font-weight:700;color:var(--navy);font-size:13px;">${esc(m.title)}</div>
              <div style="font-size:12px;color:var(--text-muted);line-height:1.55;">${esc(m.desc)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="glass-card stack-sm">
        <div class="card-head" style="margin-bottom:0;">
          <div>
            <h3 class="card-title">🛡️ ${esc(t('បន្ទះត្រួតពិនិត្យមន្ត្រី Aftercare & អនុលោមភាព (អនុក្រឹត្យ ២១៤)', 'Aftercare Officer Monitoring Protocol'))}</h3>
            <p class="card-sub">${esc(t('ចំណុចស្នូលសម្រាប់តាមដានអាយុកាលអនុគ្រោះ វិន័យគយ និងសិទ្ធិប្តឹងតវ៉ា', 'Grounded in RD 918, SD 214, and Draft Sub-Decrees'))}</p>
          </div>
          <button id="sp-copy-ac" type="button" class="btn btn-soft btn-sm">📋 ចម្លងណែនាំ Aftercare</button>
        </div>
        <div class="two-col">
          ${acList.map(ac => `
            <div class="sub-block stack-sm">
              <div style="font-weight:700;color:var(--navy);font-size:12.5px;">${esc(ac.phase)}</div>
              <div style="font-size:12px;color:var(--text-muted);line-height:1.55;">${esc(ac.rule)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('sp-open-wf').addEventListener('click', () => openWorkflowModal(state.wiz.sectorId || 1));
    document.getElementById('sp-copy-perks').addEventListener('click', () => {
      const txt = 'វិធានការមិនមែនសារពើពន្ធ និង M&A សម្រាប់ ស.ត.ម. (សេចក្តីព្រាងមាត្រា ១២ & ១៧)\n\n' +
        measures.map(m => `• [${m.tag}] ${m.title}៖ ${m.desc}`).join('\n');
      copyToClipboard(txt);
    });
    document.getElementById('sp-copy-ac').addEventListener('click', () => {
      const txt = 'បញ្ជីតាមដាន Aftercare (អ.ស.ត.ម. — អនុក្រឹត្យ ២១៤)\n\n' +
        acList.map(ac => `• ${ac.phase}៖ ${ac.rule}`).join('\n');
      copyToClipboard(txt);
    });
  }

  function renderMatrixLaws(host) {
    const lib = DATA.legalLibrary || [];
    const exp = DATA.expiredLaws || [];
    const portals = DATA.monitoringPortals || [];

    const countBy = cat => lib.filter(x => x.cat === cat).length;
    const filters = [
      { v: 'all', l: `ទាំងអស់ (${lib.length})` },
      { v: 'draft', l: `🟡 សេចក្តីព្រាង ២០២៦–២០២៧ (${countBy('draft')})` },
      { v: 'governance', l: `អភិបាលកិច្ច/អ.ស.ត.ម. (${countBy('governance')})` },
      { v: 'tax', l: `ពន្ធដារ (${countBy('tax')})` },
      { v: 'customs', l: `គយ (${countBy('customs')})` },
      { v: 'nontax', l: `មិនមែនសារពើពន្ធ (${countBy('nontax')})` },
      { v: 'expired', l: `🔴 ផុតកំណត់/និរាករណ៍ (${exp.length})` }
    ];

    const showExpiredOnly = state.lawFilter === 'expired';
    const filteredLib = showExpiredOnly
      ? []
      : lib.filter(x => state.lawFilter === 'all' || x.cat === state.lawFilter);

    host.innerHTML = `
      <div class="glass-card stack-sm">
        <div class="card-head" style="margin-bottom:0;">
          <div>
            <h3 class="card-title">${esc(t(`បណ្ណាល័យឯកសារគតិយុត្តផ្លូវការ (${lib.length} លិខិតបទដ្ឋាន + ${exp.length} ប្រុងប្រយ័ត្ន)`, 'Verified Official Legal Compendium'))}</h3>
            <p class="card-sub">${esc(t('បង្រួបបង្រួមពីកម្រងច្បាប់ធ្នូ ២០២៦ និងសេចក្តីព្រាងទាំង ២ — មានតំណ PDF ផ្លូវការ GDT, GDCE, MISTI, MEF, MOJ', 'Full December 2026 compendium with 3-color validity badges & official links'))}</p>
          </div>
          <div class="filter-row" id="law-pills"></div>
        </div>

        <div class="sub-block sub-block-warn" style="font-size:12px;">
          <strong>ចំណាំគតិយុត្ត៖</strong> គិតត្រឹមខែធ្នូ ឆ្នាំ២០២៦ សេចក្តីព្រាងអនុក្រឹត្យថ្មីទាំង ២ មិនទាន់ចុះលេខផ្សព្វផ្សាយផ្លូវការនៅឡើយទេ ដូច្នេះ 🟢 <strong>លិខិតបទដ្ឋានឆ្នាំ ២០១៨–២០២៦</strong> នៅតែជាច្បាប់ជាធរមាននាពេលបច្ចុប្បន្ន (សេចក្តីព្រាងលើកទឹកចិត្តគ្រោងអនុវត្ត <strong>០១ មករា ២០២៧</strong>)។
        </div>

        ${!showExpiredOnly ? `<div id="law-grid" class="two-col"></div>` : ''}
      </div>

      ${(state.lawFilter === 'all' || state.lawFilter === 'expired') ? `
        <div class="glass-card stack-sm" style="border-color:rgba(239,68,68,0.4);">
          <div class="card-head" style="margin-bottom:0;">
            <div>
              <h3 class="card-title" style="color:var(--danger);">🔴 ${esc(t('បញ្ជីច្បាប់ផុតកំណត់ / និរាករណ៍ (ហាមដកស្រង់ច្រឡំ)', 'Expired / Repealed Laws — Do Not Mis-Cite'))}</h3>
              <p class="card-sub">${esc(t('ញែកដាច់ដើម្បីធានាភាពសុក្រឹតក្នុងការស្រាវជ្រាវ និងការប្រឹក្សារបស់មន្ត្រី Aftercare', 'Section 5 verification guide'))}</p>
            </div>
          </div>
          <div class="two-col">
            ${exp.map(e => `
              <div class="sub-block sub-block-danger stack-sm">
                <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                  <span class="badge badge-expired">${esc(e.status)}</span>
                </div>
                <div style="font-weight:700;color:var(--navy);">${esc(e.num)}</div>
                <div style="font-size:12.5px;font-weight:600;">${esc(e.title)}</div>
                <div style="font-size:12px;color:var(--text-muted);">${esc(e.reason)}</div>
                <div><a href="${esc(e.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm">${esc(e.linkLabel)}</a></div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="glass-card stack-sm">
        <h3 class="card-title">🌐 ${esc(t('ថ្នាលតាមដានច្បាប់ផ្លូវការទាំង ៦ (រាជកិច្ចឌីជីថល និងក្រសួងពាក់ព័ន្ធ)', '6 Official Monitoring Portals'))}</h3>
        <div class="three-col">
          ${portals.map(p => `
            <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="sub-block card-lift" style="text-decoration:none;color:inherit;display:block;">
              <div style="font-weight:700;color:var(--link);font-size:13px;">${esc(p.name)} ↗</div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">${esc(p.desc)}</div>
            </a>
          `).join('')}
        </div>
      </div>
    `;

    const lp = document.getElementById('law-pills');
    filters.forEach(it => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill' + (state.lawFilter === it.v ? ' active' : '');
      b.textContent = it.l;
      b.addEventListener('click', () => { state.lawFilter = it.v; renderMatrix(); });
      lp.appendChild(b);
    });

    const lg = document.getElementById('law-grid');
    if (lg) {
      filteredLib.forEach(r => {
        const isDraft = r.status === 'draft';
        const d = document.createElement('div');
        d.className = `sub-block stack-sm ${isDraft ? 'sub-block-warn' : ''}`;
        d.style.justifyContent = 'space-between';
        d.innerHTML = `
          <div class="stack-sm">
            <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;align-items:center;">
              <span class="badge ${isDraft ? 'badge-draft' : 'badge-valid'}">${isDraft ? '🟡 សេចក្តីព្រាង' : '🟢 នៅមានសុពលភាព'}</span>
              <span class="badge">${esc(r.date)}</span>
            </div>
            <div style="font-size:11.5px;font-weight:700;color:var(--sky-600);">${esc(r.typeAndNum)}</div>
            <div style="font-weight:700;color:var(--navy);">${esc(r.title)}</div>
            <div style="font-size:12px;color:var(--text-muted);line-height:1.55;">${esc(r.summary)}</div>
            <div class="tag-row">
              ${(r.sectorIds || []).slice(0, 6).map(sid => `<button type="button" class="pill mono" style="padding:2px 7px;" data-lsid="${sid}">#${sid}</button>`).join('')}
              ${(r.sectorIds || []).length > 6 ? `<span class="badge mono">${r.sectorIds.length}/18 វិស័យ</span>` : ''}
            </div>
          </div>
          <div class="filter-bar" style="padding-top:9px;border-top:1px solid var(--border-subtle);">
            ${(r.links || []).map(lk => `<a href="${esc(lk.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm">${esc(lk.label)}</a>`).join('')}
          </div>
        `;
        d.querySelectorAll('[data-lsid]').forEach(b => b.addEventListener('click', () => openDrawer(Number(b.dataset.lsid))));
        lg.appendChild(d);
      });
    }
  }

  // ==================== VIEW 4: BOOKMARKS & NOTES MANAGER ====================
  function renderNotesView() {
    const wrap = document.getElementById('view-notes');
    const bookmarked = state.bookmarks.map(id => DATA.sectors.find(s => s.id === id)).filter(Boolean);

    const sectorNotes = Object.entries(state.sectorNotes)
      .map(([sid, note]) => ({ sector: DATA.sectors.find(s => s.id === Number(sid)), note }))
      .filter(x => x.sector && x.note && (x.note.text || (x.note.status && x.note.status !== 'none')))
      .filter(x => {
        if (state.notesFilterStatus !== 'all' && x.note.status !== state.notesFilterStatus) return false;
        if (state.notesSearch.trim()) {
          const q = state.notesSearch.trim().toLowerCase();
          return (x.sector.fullName + ' ' + EN_SECTOR_SHORT[x.sector.id] + ' ' + (x.note.text || '')).toLowerCase().includes(q);
        }
        return true;
      })
      .sort((a, b) => (b.note.updatedAt || 0) - (a.note.updatedAt || 0));

    const genNotes = state.generalNotes.filter(n => {
      if (state.notesFilterStatus !== 'all' && n.status !== state.notesFilterStatus) return false;
      if (state.notesSearch.trim()) {
        const q = state.notesSearch.trim().toLowerCase();
        return ((n.title || '') + ' ' + (n.text || '')).toLowerCase().includes(q);
      }
      return true;
    });

    wrap.innerHTML = `
      <div class="section-banner">
        <div>
          <div class="banner-kicker">★ ${esc(t('រក្សាទុក & កំណត់ចំណាំផ្ទាល់ខ្លួន', 'Bookmarks & Personal Notes'))}</div>
          <h2 class="banner-title font-kh-moul">វិស័យសំខាន់ៗ និងកំណត់ចំណាំផ្ទាល់ខ្លួន</h2>
          <p class="banner-sub">${esc(t('រក្សាទុកស្វ័យប្រវត្តិក្នុង Chrome និងអាច Export/Import ឯកសារ Backup JSON បានគ្រប់ពេល', 'Auto-saved in Chrome storage with live sync & JSON Backup'))}</p>
        </div>
        <div class="util-group">
          <button id="btn-export-json" type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);">⬇ Export JSON</button>
          <button id="btn-import-json" type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);">⬆ Import JSON</button>
          <input id="file-import-json" type="file" accept=".json,application/json" class="hidden" />
        </div>
      </div>

      <div class="glass-card filter-bar">
        <div style="flex:1;min-width:190px;">
          <input id="notes-search" type="search" class="input" value="${esc(state.notesSearch)}"
            placeholder="${esc(t('ស្វែងរកក្នុងកំណត់ចំណាំ...', 'Search your notes...'))}" />
        </div>
        <div class="filter-row" id="notes-status-pills"></div>
      </div>

      <div class="glass-card stack-sm">
        <div class="card-head" style="margin-bottom:0;">
          <h3 class="card-title">★ ${esc(t('វិស័យដែលបានរក្សាទុក', 'Bookmarked Sectors'))} (${bookmarked.length})</h3>
        </div>
        <div id="bm-list" class="stack-sm"></div>
      </div>

      <div class="glass-card stack-sm">
        <div class="card-head" style="margin-bottom:0;">
          <h3 class="card-title">📝 ${esc(t('កំណត់ចំណាំតាមវិស័យ', 'Sector Notes'))} (${sectorNotes.length})</h3>
        </div>
        <div id="sn-list" class="stack-sm"></div>
      </div>

      <div class="glass-card stack-sm">
        <div class="card-head" style="margin-bottom:0;">
          <h3 class="card-title">🗒️ ${esc(t('កំណត់ចំណាំទូទៅ (ប្រជុំ / សំណូមពរ)', 'General Notes'))} (${genNotes.length})</h3>
        </div>
        <form id="gn-form" class="sub-block stack-sm">
          <div class="filter-bar">
            <input id="gn-title" type="text" class="input" style="flex:1;min-width:160px;"
              placeholder="${esc(t('ចំណងជើងកំណត់ចំណាំ (ឧ. កិច្ចប្រជុំពិនិត្យសេចក្តីព្រាង ២០២៦)...', 'Note title...'))}" required />
            <select id="gn-status" class="select" style="width:auto;min-width:140px;">
              <option value="none">គ្មានស្លាក</option>
              <option value="priority">សំខាន់</option>
              <option value="followup">កំពុងតាមដាន</option>
              <option value="done">រួចរាល់</option>
            </select>
          </div>
          <textarea id="gn-text" class="textarea" style="min-height:72px;"
            placeholder="${esc(t('សរសេរខ្លឹមសារកំណត់ចំណាំនៅទីនេះ...', 'Write your note...'))}" required></textarea>
          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary">+ ${esc(t('បន្ថែមកំណត់ចំណាំ', 'Add Note'))}</button>
          </div>
        </form>
        <div id="gn-list" class="stack-sm"></div>
      </div>
    `;

    const sp = document.getElementById('notes-status-pills');
    [
      { v: 'all', l: 'ទាំងអស់' },
      { v: 'priority', l: 'សំខាន់' },
      { v: 'followup', l: 'កំពុងតាមដាន' },
      { v: 'done', l: 'រួចរាល់' }
    ].forEach(it => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill' + (state.notesFilterStatus === it.v ? ' active' : '');
      b.textContent = it.l;
      b.addEventListener('click', () => { state.notesFilterStatus = it.v; renderNotesView(); });
      sp.appendChild(b);
    });

    document.getElementById('notes-search').addEventListener('input', e => {
      state.notesSearch = e.target.value;
      renderNotesView();
    });

    document.getElementById('btn-export-json').addEventListener('click', () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        source: 'SME CU Incentives Portal (18 Priority Sectors)',
        bookmarks: state.bookmarks,
        sectorNotes: state.sectorNotes,
        generalNotes: state.generalNotes
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sme-cu-notes-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('បាននាំចេញឯកសារ Backup JSON ✓');
    });

    const fi = document.getElementById('file-import-json');
    document.getElementById('btn-import-json').addEventListener('click', () => fi.click());
    fi.addEventListener('change', async e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (Array.isArray(parsed.bookmarks)) state.bookmarks = parsed.bookmarks.map(Number).filter(n => n >= 1 && n <= 18);
        if (parsed.sectorNotes && typeof parsed.sectorNotes === 'object') state.sectorNotes = parsed.sectorNotes;
        if (Array.isArray(parsed.generalNotes)) state.generalNotes = parsed.generalNotes;
        await storageSet({
          [STORAGE_KEYS.bookmarks]: state.bookmarks,
          [STORAGE_KEYS.sectorNotes]: state.sectorNotes,
          [STORAGE_KEYS.generalNotes]: state.generalNotes
        });
        showToast('បាននាំចូល Backup ដោយជោគជ័យ ✓');
        renderAll();
      } catch (_) {
        showToast('ឯកសារ JSON មិនត្រឹមត្រូវ');
      }
      fi.value = '';
    });

    const bmHost = document.getElementById('bm-list');
    if (bookmarked.length === 0) {
      bmHost.innerHTML = `<div class="sub-block" style="color:var(--text-muted);">មិនទាន់មានវិស័យរក្សាទុកទេ។ ចុចផ្កាយ ☆ លើវិស័យណាមួយដើម្បីរក្សាទុកនៅទីនេះ។</div>`;
    } else {
      bookmarked.forEach(s => {
        const dy = getDraftYears(s);
        const note = getSectorNote(s.id);
        const row = document.createElement('div');
        row.className = 'sub-block';
        row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;';
        row.innerHTML = `
          <div style="min-width:0;flex:1;">
            <div class="filter-row" style="margin-bottom:3px;">
              <span class="badge mono">#${String(s.id).padStart(2, '0')}</span>
              <span class="badge ${s.groupNum === 1 ? 'badge-g1' : 'badge-g2'}">ក្រុម ${s.groupNum}</span>
              <span class="badge mono">${dy.startup}+${dy.growth}+${dy.bonus} (${dy.max} ឆ្នាំ)</span>
              ${note && note.status && note.status !== 'none' ? `<span class="badge ${NOTE_STATUSES[note.status].cls}">${esc(NOTE_STATUSES[note.status].km)}</span>` : ''}
            </div>
            <div style="font-weight:700;color:var(--navy);">${esc(s.fullName)}</div>
            ${note && note.text ? `<div class="truncate" style="font-size:12px;color:var(--text-muted);margin-top:2px;">📝 ${esc(note.text)}</div>` : ''}
          </div>
          <div class="util-group">
            <button type="button" class="btn btn-soft btn-sm">បើក / ចំណាំ</button>
            <button type="button" class="star-btn active" data-unstar="${s.id}" title="ដកចេញ">★</button>
          </div>
        `;
        row.querySelector('[data-unstar]').addEventListener('click', e => { e.stopPropagation(); toggleBookmark(s.id); });
        row.addEventListener('click', () => openDrawer(s.id, true));
        bmHost.appendChild(row);
      });
    }

    const snHost = document.getElementById('sn-list');
    if (sectorNotes.length === 0) {
      snHost.innerHTML = `<div class="sub-block" style="color:var(--text-muted);">មិនទាន់មានកំណត់ចំណាំតាមវិស័យទេ។ បើកវិស័យណាមួយដើម្បីកត់ចំណាំផ្ទាល់ខ្លួន។</div>`;
    } else {
      sectorNotes.forEach(({ sector: s, note }) => {
        const st = NOTE_STATUSES[note.status || 'none'];
        const item = document.createElement('div');
        item.className = 'sub-block stack-sm';
        item.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
            <div>
              <div class="filter-row" style="margin-bottom:3px;">
                <span class="badge mono">#${String(s.id).padStart(2, '0')}</span>
                ${note.status && note.status !== 'none' ? `<span class="badge ${st.cls}">${esc(st.km)}</span>` : ''}
                <span style="font-size:11.5px;color:var(--text-soft);">${esc(fmtDate(note.updatedAt))}</span>
              </div>
              <div style="font-weight:700;color:var(--navy);">${esc(s.fullName)}</div>
            </div>
            <div class="util-group">
              <button type="button" class="btn btn-soft btn-sm" data-edit="${s.id}">កែប្រែ</button>
              <button type="button" class="btn btn-danger btn-sm" data-del="${s.id}">លុប</button>
            </div>
          </div>
          ${note.text ? `<div class="pre-wrap">${esc(note.text)}</div>` : ''}
        `;
        item.querySelector('[data-edit]').addEventListener('click', () => openDrawer(s.id, true));
        item.querySelector('[data-del]').addEventListener('click', async () => {
          await saveSectorNote(s.id, '', 'none', true);
          showToast('បានលុបកំណត់ចំណាំ');
          renderNotesView();
        });
        snHost.appendChild(item);
      });
    }

    document.getElementById('gn-form').addEventListener('submit', async e => {
      e.preventDefault();
      const ti = document.getElementById('gn-title');
      const tx = document.getElementById('gn-text');
      const st = document.getElementById('gn-status');
      if (!ti.value.trim() || !tx.value.trim()) return;
      state.generalNotes.unshift({
        id: 'gn_' + Date.now(),
        title: ti.value.trim(),
        text: tx.value.trim(),
        status: st.value,
        updatedAt: Date.now()
      });
      await saveGeneralNotes();
      showToast('បានបន្ថែមកំណត់ចំណាំ ✓');
      renderNotesView();
    });

    const gnHost = document.getElementById('gn-list');
    if (genNotes.length === 0) {
      gnHost.innerHTML = `<div class="sub-block" style="color:var(--text-muted);">មិនទាន់មានកំណត់ចំណាំទូទៅទេ។</div>`;
    } else {
      genNotes.forEach(n => {
        const st = NOTE_STATUSES[n.status || 'none'];
        const item = document.createElement('div');
        item.className = 'sub-block stack-sm';
        item.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
            <div>
              <div class="filter-row" style="margin-bottom:3px;">
                ${n.status && n.status !== 'none' ? `<span class="badge ${st.cls}">${esc(st.km)}</span>` : ''}
                <span style="font-size:11.5px;color:var(--text-soft);">${esc(fmtDate(n.updatedAt))}</span>
              </div>
              <div style="font-weight:700;color:var(--navy);">${esc(n.title)}</div>
            </div>
            <button type="button" class="btn btn-danger btn-sm" data-delgn="${esc(n.id)}">លុប</button>
          </div>
          <div class="pre-wrap">${esc(n.text)}</div>
        `;
        item.querySelector('[data-delgn]').addEventListener('click', async () => {
          state.generalNotes = state.generalNotes.filter(x => x.id !== n.id);
          await saveGeneralNotes();
          showToast('បានលុបកំណត់ចំណាំ');
          renderNotesView();
        });
        gnHost.appendChild(item);
      });
    }
  }

  // ==================== SLIDE-OVER DETAIL DRAWER ====================
  function openDrawer(sectorId, focusNote) {
    state.activeSectorId = sectorId;
    const s = DATA.sectors.find(x => x.id === sectorId);
    if (!s) return;

    const dy = getDraftYears(s);
    const tax = getFullTaxText(s);
    const cus = getFullCustomsText(s);
    const nt = getFullNonTaxText(s);
    const reqs = getFullRequirementsList(s);
    const refs = getSectorRefs(s);
    const starred = isBookmarked(s.id);
    const existingNote = getSectorNote(s.id) || { text: '', status: 'none', updatedAt: null };
    const checkedArr = state.checklists[String(s.id)] || [];

    document.getElementById('drawer-badges').innerHTML = `
      <span class="badge mono">#${String(s.id).padStart(2, '0')} / 18</span>
      <span class="badge ${s.groupNum === 1 ? 'badge-g1' : 'badge-g2'}">ក្រុមអាទិភាពទី ${s.groupNum}</span>
      <span class="badge mono">ព្រាង ២០២៦: ${dy.startup}+${dy.growth}+${dy.bonus} = ${dy.max} ឆ្នាំ</span>
    `;
    document.getElementById('drawer-title').textContent = s.fullName + (state.bilingual ? ` — ${EN_SECTOR_SHORT[s.id]}` : '');

    const starBtn = document.getElementById('drawer-star');
    starBtn.textContent = starred ? '★' : '☆';
    starBtn.classList.toggle('active', starred);

    const body = document.getElementById('drawer-body');
    body.innerHTML = `
      <!-- Inline Notes Card -->
      <div class="notes-card stack-sm">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div style="font-weight:700;color:var(--navy);">📝 ${esc(t('កំណត់ចំណាំផ្ទាល់ខ្លួនសម្រាប់វិស័យនេះ', 'My Notes'))}</div>
          <span id="dr-note-saved" style="font-size:11.5px;color:var(--text-muted);">${existingNote.updatedAt ? 'រក្សាទុកចុងក្រោយ៖ ' + esc(fmtDate(existingNote.updatedAt)) : 'រក្សាទុកស្វ័យប្រវត្តិ'}</span>
        </div>
        <div class="filter-bar">
          <select id="dr-note-status" class="select" style="width:auto;min-width:145px;">
            <option value="none" ${existingNote.status === 'none' ? 'selected' : ''}>គ្មានស្លាក</option>
            <option value="priority" ${existingNote.status === 'priority' ? 'selected' : ''}>សំខាន់</option>
            <option value="followup" ${existingNote.status === 'followup' ? 'selected' : ''}>កំពុងតាមដាន</option>
            <option value="done" ${existingNote.status === 'done' ? 'selected' : ''}>រួចរាល់</option>
          </select>
          <button id="dr-note-save" type="button" class="btn btn-primary btn-sm">រក្សាទុក</button>
          ${(existingNote.text || existingNote.status !== 'none') ? `<button id="dr-note-clear" type="button" class="btn btn-danger btn-sm">លុប</button>` : ''}
        </div>
        <textarea id="dr-note-input" class="textarea"
          placeholder="សរសេរកំណត់ចំណាំផ្ទាល់ខ្លួន សំណួរសហគ្រាស ឬការតាមដានសម្រាប់វិស័យនេះ...">${esc(existingNote.text)}</textarea>
      </div>

      <!-- 1. Tax -->
      <div class="glass-card stack-sm">
        <h3 class="card-title">១. ការលើកទឹកចិត្តផ្នែកពន្ធដារ</h3>
        <div class="sub-block">
          <div style="margin-bottom:5px;"><span class="badge" style="background:var(--chart-4);color:#fff;border-color:transparent;">[ជាធរមាន] ច្បាប់កំពុងអនុវត្ត</span></div>
          <div class="pre-wrap">${esc(tax.existing)}</div>
        </div>
        <div class="sub-block sub-block-primary">
          <div style="margin-bottom:5px;"><span class="badge badge-g1">[សេចក្តីព្រាងថ្មី ២០២៦]</span></div>
          <div class="pre-wrap">${esc(tax.draft)}</div>
        </div>
      </div>

      <!-- 2. Customs -->
      <div class="glass-card stack-sm">
        <h3 class="card-title">២. ការលើកទឹកចិត្តផ្នែកគយ</h3>
        <div class="sub-block pre-wrap">${esc(cus.existing)}</div>
        ${cus.draft ? `<div class="sub-block sub-block-success pre-wrap">${esc(cus.draft)}</div>` : ''}
      </div>

      <!-- 3. Non-Tax -->
      <div class="glass-card stack-sm">
        <h3 class="card-title">៣. ការលើកទឹកចិត្តមិនមែនសារពើពន្ធ</h3>
        ${nt.sectorExtra ? `<div class="sub-block sub-block-accent"><strong>អត្ថប្រយោជន៍ជាក់លាក់តាមវិស័យ៖</strong><br/>${esc(nt.sectorExtra)}</div>` : ''}
        <div class="sub-block pre-wrap" style="color:var(--text-muted);">${esc(nt.baseExisting)}</div>
        <div class="sub-block pre-wrap">${esc(nt.draft)}</div>
      </div>

      <!-- 4. Agencies -->
      <div class="glass-card stack-sm">
        <h3 class="card-title">៤. ស្ថាប័ន និងអង្គភាពផ្តល់/សម្របសម្រួល</h3>
        <div class="tag-row">
          ${s.agencyTags.map(a => `<span class="badge">${esc(AGENCY_LABELS[a] || a)}</span>`).join('')}
        </div>
        <div class="sub-block pre-wrap" style="color:var(--text-muted);">${esc(s.agenciesRaw)}</div>
      </div>

      <!-- 5. Interactive Requirements Checklist (Like sme-cu-docs Section 3!) -->
      <div class="glass-card stack-sm">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <h3 class="card-title">៥. លក្ខខណ្ឌតម្រូវក្នុងការទទួលបាន <span id="dr-chk-count" class="badge mono">${checkedArr.length}/${reqs.length}</span></h3>
          <button id="dr-copy-reqs" type="button" class="btn btn-soft btn-sm">📋 ចម្លងបញ្ជីលក្ខខណ្ឌ</button>
        </div>
        <div class="stack-sm">
          ${reqs.map((r, idx) => `
            <label class="sub-block check-row" style="margin:0;">
              <input type="checkbox" data-req-idx="${idx}" ${checkedArr.includes(idx) ? 'checked' : ''} />
              <span>${esc(r)}</span>
            </label>
          `).join('')}
        </div>
      </div>

      <!-- 6. References -->
      <div class="glass-card stack-sm">
        <h3 class="card-title">៦. ឯកសារយោង ចំណុចមាត្រា និងតំណភ្ជាប់ផ្លូវការ</h3>
        <div class="sub-block pre-wrap" style="color:var(--text-muted);">${esc(s.srcSummary)}</div>
        ${refs.map(r => `
          <div class="sub-block" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div style="min-width:0;flex:1;">
              <div style="font-weight:700;color:var(--navy);">${esc(r.law)}</div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${esc(r.articles)}</div>
            </div>
            <a href="${esc(r.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm">${esc(r.linkText)}</a>
          </div>
        `).join('')}
      </div>

      <!-- 7. Aftercare Officer Monitoring & Compliance Panel (SD 214 + RD 918) -->
      <div class="glass-card stack-sm">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <h3 class="card-title">៧. ការតាមដាន Aftercare & អនុលោមភាព (អនុក្រឹត្យ ២១៤)</h3>
          <button id="dr-copy-aftercare" type="button" class="btn btn-soft btn-sm">📋 ចម្លងណែនាំ Aftercare</button>
        </div>
        ${s.groupNum === 1
          ? `<div class="sub-block sub-block-success" style="font-size:12px;">✅ <strong>ក្រុមទី ១ (គយ & Masterlist)៖</strong> អនុក្រឹត្យ ៥០ ប្រើធាតុចូល ≤២ ឆ្នាំ; សេចក្តីព្រាងមាត្រា ១៣–១៦ ធុនតូចហាមនាំចូលលើសផលរបរអតិបរមា និងហាមលក់/ផ្ទេរទំនិញរដ្ឋបន្ទុក។</div>`
          : `<div class="sub-block sub-block-warn" style="font-size:12px;">ℹ️ <strong>ក្រុមទី ២ (ទេសចរណ៍/សេវាកម្ម)៖</strong> មិនរាប់បញ្ចូលក្នុងលើកលែងគយទេ (អនុក្រឹត្យ ៥០ / មាត្រា ១៤)។ ចំពោះអនុក្រឹត្យ ២៧២៖ ធុនតូចចុះស្ម័គ្រចិត្តដល់ ២០២៨ តែធុនមធ្យមកំណត់ ២០២៤–២០២៥។</div>`}
        <div class="stack-sm">
          ${(DATA.aftercareProtocol || []).map(ac => `
            <div class="sub-block" style="font-size:12px;">
              <strong style="color:var(--navy);">${esc(ac.phase)}៖</strong> <span style="color:var(--text-muted);">${esc(ac.rule)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    const noteInput = document.getElementById('dr-note-input');
    const statusSel = document.getElementById('dr-note-status');
    const savedLbl = document.getElementById('dr-note-saved');

    const doSave = async (silent) => {
      await saveSectorNote(s.id, noteInput.value, statusSel.value, silent);
      const updated = getSectorNote(s.id);
      savedLbl.textContent = updated ? ('បានរក្សាទុក៖ ' + fmtDate(updated.updatedAt)) : 'បានសម្អាត';
      if (state.view === 'explorer') renderExplorerGrid();
      if (state.view === 'notes') renderNotesView();
    };

    noteInput.addEventListener('input', () => {
      savedLbl.textContent = 'កំពុងរក្សាទុក...';
      clearTimeout(noteSaveTimer);
      noteSaveTimer = setTimeout(() => doSave(true), 450);
    });
    statusSel.addEventListener('change', () => doSave(false));
    document.getElementById('dr-note-save').addEventListener('click', () => doSave(false));

    const clearBtn = document.getElementById('dr-note-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', async () => {
        noteInput.value = '';
        statusSel.value = 'none';
        await doSave(true);
        showToast('បានលុបកំណត់ចំណាំ');
        openDrawer(s.id);
      });
    }

    // Checklist persistence
    body.querySelectorAll('[data-req-idx]').forEach(cb => {
      cb.addEventListener('change', async () => {
        const idx = Number(cb.dataset.reqIdx);
        const cur = new Set(state.checklists[String(s.id)] || []);
        if (cb.checked) cur.add(idx); else cur.delete(idx);
        state.checklists[String(s.id)] = [...cur].sort((a, b) => a - b);
        document.getElementById('dr-chk-count').textContent = `${state.checklists[String(s.id)].length}/${reqs.length}`;
        await saveChecklists();
      });
    });

    document.getElementById('dr-copy-reqs').addEventListener('click', () => {
      copyToClipboard(`លក្ខខណ្ឌតម្រូវ — ${s.fullName}\n\n` + reqs.join('\n\n'));
    });

    const acCopyBtn = document.getElementById('dr-copy-aftercare');
    if (acCopyBtn) {
      acCopyBtn.addEventListener('click', () => {
        const acLines = [
          `ការណែនាំតាមដាន Aftercare (អ.ស.ត.ម. — អនុក្រឹត្យ ២១៤)`,
          `វិស័យ៖ ${s.fullName}`,
          '',
          ...(DATA.aftercareProtocol || []).map(ac => `• ${ac.phase}: ${ac.rule}`)
        ];
        copyToClipboard(acLines.join('\n'));
      });
    }

    body.scrollTop = 0;
    document.getElementById('detail-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (focusNote) setTimeout(() => noteInput.focus(), 60);
  }

  function closeDrawer() {
    state.activeSectorId = null;
    document.getElementById('detail-modal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  // ==================== CENTER MODALS (SCALE INFO, COPY SUMMARY, VISUAL WORKFLOW) ====================
  function openCenterModal(title, sub, bodyHtml, footerHtml, wide) {
    document.getElementById('cm-title').textContent = title;
    document.getElementById('cm-sub').textContent = sub || '';
    document.getElementById('cm-body').innerHTML = bodyHtml;
    document.getElementById('cm-footer').innerHTML = footerHtml;
    const cmBox = document.querySelector('#center-modal-root .center-modal');
    if (cmBox) cmBox.classList.toggle('center-modal-wide', Boolean(wide));
    document.getElementById('center-modal-root').classList.remove('hidden');
  }

  function closeCenterModal() {
    if (wfTimer) {
      clearInterval(wfTimer);
      wfTimer = null;
    }
    const cmBox = document.querySelector('#center-modal-root .center-modal');
    if (cmBox) cmBox.classList.remove('center-modal-wide');
    document.getElementById('center-modal-root').classList.add('hidden');
  }

  function openScaleInfoModal() {
    openCenterModal(
      'ការចាត់ថ្នាក់សហគ្រាសធុនមីក្រូ តូច និងមធ្យម',
      'យោងសេចក្តីព្រាងអនុក្រឹត្យគ្រប់គ្រងវដ្ដអាជីវកម្ម មាត្រា ៧–៨ និងប្រកាស ០០៩/០២៥',
      `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>វិស័យ</th>
                <th>ធុនមីក្រូ</th>
                <th>សហគ្រាសធុនតូច</th>
                <th>សហគ្រាសធុនមធ្យម</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="font-weight:700;color:var(--navy);">កម្មន្តសាល / ឧស្សាហកម្ម</td>
                <td>&lt;៥ នាក់<br/>&lt;២៥០ លាន៛</td>
                <td>៥–៤៩ នាក់<br/>២៥០–១,៦០០ លាន៛</td>
                <td>៥០–១៩៩ នាក់<br/>&gt;១,៦០០–៨,០០០ លាន៛</td>
              </tr>
              <tr>
                <td style="font-weight:700;color:var(--navy);">កសិកម្ម (មាត្រា ៧ ព្រាង)</td>
                <td>&lt;៥ នាក់<br/>&lt;២៥០ លាន៛</td>
                <td>៥–៤៩ នាក់<br/>២៥០–១,០០០ លាន៛</td>
                <td>៥០–១៩៩ នាក់<br/>&gt;១,០០០–៤,០០០ លាន៛</td>
              </tr>
              <tr>
                <td style="font-weight:700;color:var(--navy);">សេវាកម្ម និងពាណិជ្ជកម្ម</td>
                <td>&lt;៥ នាក់<br/>&lt;២៥០ លាន៛</td>
                <td>៥–៤៩ នាក់<br/>២៥០–១,០០០ លាន៛</td>
                <td>៥០–១៩៩ នាក់<br/>&gt;១,០០០–៦,០០០ លាន៛</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="sub-block sub-block-accent">
          <strong>វិធានមាត្រា ៧ (ករណីទី ២)៖</strong> ប្រសិនបើចំនួនបុគ្គលិក និងផលរបរប្រចាំឆ្នាំមិនមានសង្គតិភាពគ្នា ត្រូវកំណត់ចំណាត់ថ្នាក់ដោយផ្អែកលើ <strong>ទំហំផលរបរប្រចាំឆ្នាំ</strong>។
        </div>
        <div class="sub-block sub-block-warn">
          <strong>លក្ខខណ្ឌទម្រង់នីតិបុគ្គល (មាត្រា ៨ វដ្ដអាជីវកម្ម)៖</strong> ការចាត់ថ្នាក់ ស.ត.ម. អនុវត្តតែចំពោះ <strong>សហគ្រាសឯកបុគ្គល ឬក្រុមហ៊ុនសហកម្មសិទ្ធិ</strong> ប៉ុណ្ណោះ *(មិនរាប់បញ្ចូល៖ ឯកបុគ្គលទទួលខុសត្រូវមានកម្រិត, សហគ្រាសសាធារណៈ, ក្រុមហ៊ុនមូលធន Co., Ltd., សាខា/បុត្រសម្ព័ន្ធបរទេស, ក្រុមហ៊ុនបោះផ្សាយមូលបត្រ និងគម្រោង QIP)*។
        </div>
        <div class="sub-block">
          • <strong>បុគ្គលិកពេញម៉ោង៖</strong> ធ្វើការ ៨ ម៉ោង/ថ្ងៃ ឬ ៤៨ ម៉ោង/សប្តាហ៍ (មិនរាប់កម្មករប្រចាំថ្ងៃ ឬតាមរដូវកាល)។<br/>
          • <strong>ផលរបរប្រចាំឆ្នាំ៖</strong> ចំណូលសរុបមុនកាត់ពន្ធ និងចំណាយ (មិនរាប់ទ្រព្យសកម្ម ដី អគារ ឬគ្រឿងចក្រ)។
        </div>
      `,
      `<button id="cm-ok" type="button" class="btn btn-primary">យល់ព្រម</button>`,
      false
    );
    document.getElementById('cm-ok').addEventListener('click', closeCenterModal);
  }

  function openSummaryModal(sectorId, includeWizardScale) {
    const s = DATA.sectors.find(x => x.id === sectorId) || DATA.sectors[0];
    const text = buildSummaryText(sectorId, includeWizardScale);
    openCenterModal(
      'សេចក្តីសង្ខេបការលើកទឹកចិត្តជាអក្សរ',
      s.fullName,
      `<div class="copy-pre" id="cm-copy-content">${esc(text)}</div>`,
      `
        <button id="cm-copy-action" type="button" class="btn btn-primary">📋 ចម្លងអត្ថបទ (Copy)</button>
        <button id="cm-ok" type="button" class="btn">បិទ</button>
      `
    );
    document.getElementById('cm-copy-action').addEventListener('click', () => copyToClipboard(text));
    document.getElementById('cm-ok').addEventListener('click', closeCenterModal);
  }

  function openWorkflowModal(sectorId) {
    if (wfTimer) {
      clearInterval(wfTimer);
      wfTimer = null;
    }
    const s = DATA.sectors.find(x => x.id === sectorId) || DATA.sectors[0];
    const dy = getDraftYears(s);
    const isG1 = s.groupNum === 1;
    const wfNodes = DATA.lifecycleWorkflow || [];
    wfState.sectorId = s.id;
    wfState.step = 1;
    wfState.playing = true;

    const coords = [
      { x: 16, y: 12, w: 184, h: 62, color: '#0c4a6e' },
      { x: 230, y: 12, w: 184, h: 62, color: '#0369a1' },
      { x: 444, y: 12, w: 188, h: 62, color: '#0d9488' },
      { x: 662, y: 12, w: 182, h: 62, color: isG1 ? '#059669' : '#64748b' },
      { x: 662, y: 98, w: 182, h: 62, color: '#7c3aed' },
      { x: 444, y: 98, w: 188, h: 62, color: '#d97706' },
      { x: 230, y: 98, w: 184, h: 62, color: '#b45309' },
      { x: 16, y: 98, w: 184, h: 62, color: '#be123c' }
    ];

    const renderWfBody = () => {
      const cur = wfNodes.find(n => n.step === wfState.step) || wfNodes[0];
      const flowClass = 'wf-flow-line' + (wfState.playing ? '' : ' paused');
      const svgPaths = [
        'M 200 43 L 226 43',
        'M 414 43 L 440 43',
        'M 632 43 L 658 43',
        'M 753 74 L 753 94',
        'M 662 129 L 636 129',
        'M 444 129 L 418 129',
        'M 230 129 L 204 129'
      ];

      const nodesSvg = wfNodes.map((n, i) => {
        const c = coords[i];
        const isAct = n.step === wfState.step;
        const isG2Cus = !isG1 && n.step === 4;
        return `
          <g class="wf-node-box" data-wfstep="${n.step}" opacity="${isG2Cus && !isAct ? '0.62' : '1'}">
            ${isAct ? `<rect class="wf-active-pulse" x="${c.x - 4}" y="${c.y - 4}" width="${c.w + 8}" height="${c.h + 8}" rx="14" fill="none" stroke="#facc15" stroke-width="2.8" />` : ''}
            <rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="11" fill="${isAct ? c.color : 'var(--surface-solid)'}" stroke="${c.color}" stroke-width="${isAct ? '2.4' : '1.6'}" />
            <circle cx="${c.x + 19}" cy="${c.y + 20}" r="10.5" fill="${isAct ? '#facc15' : c.color}" />
            <text x="${c.x + 19}" y="${c.y + 24}" text-anchor="middle" fill="${isAct ? '#0c4a6e' : '#ffffff'}" font-size="11" font-weight="800">${n.step}</text>
            <text x="${c.x + 36}" y="${c.y + 23}" fill="${isAct ? '#ffffff' : 'var(--navy)'}" font-size="11.5" font-weight="800">${esc(n.code)}${isG2Cus ? ' (គ្មានគយ)' : ''}</text>
            <text x="${c.x + 12}" y="${c.y + 41}" fill="${isAct ? '#e0f2fe' : 'var(--text)'}" font-size="10.5" font-weight="700">${esc(n.duration)}</text>
            <text x="${c.x + 12}" y="${c.y + 55}" fill="${isAct ? '#bae6fd' : 'var(--text-muted)'}" font-size="9.5">${esc(n.actor.length > 26 ? n.actor.slice(0, 25) + '…' : n.actor)}</text>
          </g>
        `;
      }).join('');

      const bodyEl = document.getElementById('cm-body');
      if (!bodyEl) return;
      bodyEl.innerHTML = `
        <div class="wf-ctrl-bar">
          <div class="filter-row">
            <button id="wf-toggle-play" type="button" class="btn btn-primary btn-sm">${wfState.playing ? '⏸ ផ្អាកចលនា' : '▶ ចាក់ចលនា'}</button>
            <button id="wf-prev-step" type="button" class="btn btn-sm">⏮ មុន</button>
            <button id="wf-next-step" type="button" class="btn btn-sm">បន្ទាប់ ⏭</button>
          </div>
          <div class="filter-row">
            <span class="badge ${isG1 ? 'badge-g1' : 'badge-g2'}">${isG1 ? 'ក្រុម ១ (១៥ វិស័យ • គយ+VAT)' : 'ក្រុម ២ (ទេសចរណ៍ • គ្មានគយ)'}</span>
            <span class="badge mono">ជំហាន ${wfState.step}/${wfNodes.length}</span>
          </div>
        </div>

        <div class="wf-canvas-wrap">
          <svg viewBox="0 0 860 172" style="width:100%;height:auto;max-height:215px;display:block;">
            <defs>
              <marker id="wf-arr-active" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7" />
              </marker>
              <marker id="wf-arr-idle" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#94a3b8" />
              </marker>
            </defs>
            ${svgPaths.map((d, idx) => {
              const activeSeg = idx < wfState.step - 1;
              return `<path d="${d}" fill="none" stroke="${activeSeg ? '#0284c7' : '#94a3b8'}" stroke-width="2.6" marker-end="url(#${activeSeg ? 'wf-arr-active' : 'wf-arr-idle'})" class="${flowClass}" />`;
            }).join('')}
            ${nodesSvg}
          </svg>
        </div>

        ${cur ? `
          <div class="glass-card stack-sm" style="padding:11px 14px;flex-shrink:0;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="badge badge-g1">ជំហានទី ${cur.step} (${esc(cur.code)}) • ${esc(cur.duration)}</span>
              <span class="badge">${esc(cur.actor)}</span>
            </div>
            <div class="font-kh-moul" style="font-size:13.5px;color:var(--navy);">${esc(cur.title)}</div>
            <div style="font-size:12px;color:var(--text);line-height:1.55;">${esc(cur.desc)}</div>
            <div class="sub-block" style="font-size:11.5px;padding:7px 10px;">
              <strong>យោងច្បាប់៖</strong> ${esc(cur.law)}
              ${cur.step === 3 ? `<br/><strong>សម្រាប់វិស័យនេះ៖</strong> ចាប់ផ្តើម <strong>${dy.startup} ឆ្នាំ</strong> + រីកចម្រើន <strong>${dy.growth} ឆ្នាំ</strong> + មាត្រា ៩ <strong>+${dy.bonus} ឆ្នាំ</strong> (សរុបដល់ <strong>${dy.max} ឆ្នាំ</strong>)` : ''}
              ${cur.step === 5 && s.ntExtra ? `<br/><strong>បន្ថែមតាមវិស័យ៖</strong> ${esc(s.ntExtra)}` : ''}
            </div>
          </div>
        ` : ''}
      `;

      document.getElementById('wf-toggle-play').addEventListener('click', () => {
        wfState.playing = !wfState.playing;
        syncTimer();
        renderWfBody();
      });
      document.getElementById('wf-prev-step').addEventListener('click', () => {
        wfState.step = wfState.step <= 1 ? wfNodes.length : wfState.step - 1;
        renderWfBody();
      });
      document.getElementById('wf-next-step').addEventListener('click', () => {
        wfState.step = wfState.step >= wfNodes.length ? 1 : wfState.step + 1;
        renderWfBody();
      });
      bodyEl.querySelectorAll('[data-wfstep]').forEach(el => {
        el.addEventListener('click', () => {
          wfState.step = Number(el.dataset.wfstep);
          renderWfBody();
        });
      });
    };

    const syncTimer = () => {
      if (wfTimer) {
        clearInterval(wfTimer);
        wfTimer = null;
      }
      if (wfState.playing) {
        wfTimer = setInterval(() => {
          if (document.getElementById('center-modal-root').classList.contains('hidden')) {
            clearInterval(wfTimer);
            wfTimer = null;
            return;
          }
          wfState.step = wfState.step >= wfNodes.length ? 1 : wfState.step + 1;
          renderWfBody();
        }, 3400);
      }
    };

    openCenterModal(
      'ដ្យាក្រាមលំហូរវដ្ដអាជីវកម្ម 3+1+N & ការលើកទឹកចិត្ត ស.ត.ម.',
      `${s.fullName} • ចុចលើជំហាន ១–៨ ដើម្បីត្រួតពិនិត្យលម្អិត`,
      '',
      `
        <button id="cm-wf-copy" type="button" class="btn btn-soft">📋 ឯកសារជាអក្សរ</button>
        <button id="cm-ok" type="button" class="btn btn-primary">បិទ</button>
      `,
      true
    );
    renderWfBody();
    syncTimer();
    document.getElementById('cm-wf-copy').addEventListener('click', () => openSummaryModal(s.id, false));
    document.getElementById('cm-ok').addEventListener('click', closeCenterModal);
  }

  // ==================== RENDER ALL & BOOT ====================
  function renderAll() {
    renderHeader();
    if (state.view === 'home') renderHome();
    else if (state.view === 'wizard') renderWizard();
    else if (state.view === 'explorer') renderExplorer();
    else if (state.view === 'matrix') renderMatrix();
    else if (state.view === 'notes') renderNotesView();

    if (state.activeSectorId) {
      const sb = document.getElementById('drawer-star');
      if (sb) {
        const st = isBookmarked(state.activeSectorId);
        sb.textContent = st ? '★' : '☆';
        sb.classList.toggle('active', st);
      }
    }
  }

  async function init() {
    if (!DATA || !DATA.sectors) return;

    const stored = await storageGet(Object.values(STORAGE_KEYS));
    if (Array.isArray(stored[STORAGE_KEYS.bookmarks])) state.bookmarks = stored[STORAGE_KEYS.bookmarks];
    if (stored[STORAGE_KEYS.sectorNotes] && typeof stored[STORAGE_KEYS.sectorNotes] === 'object') state.sectorNotes = stored[STORAGE_KEYS.sectorNotes];
    if (Array.isArray(stored[STORAGE_KEYS.generalNotes])) state.generalNotes = stored[STORAGE_KEYS.generalNotes];
    if (stored[STORAGE_KEYS.checklists] && typeof stored[STORAGE_KEYS.checklists] === 'object') state.checklists = stored[STORAGE_KEYS.checklists];
    if (stored[STORAGE_KEYS.prefs]) {
      if (stored[STORAGE_KEYS.prefs].theme) state.theme = stored[STORAGE_KEYS.prefs].theme;
      if (typeof stored[STORAGE_KEYS.prefs].bilingual === 'boolean') state.bilingual = stored[STORAGE_KEYS.prefs].bilingual;
    }

    applyTheme();
    buildShell();

    const pending = stored[STORAGE_KEYS.pendingSearch];
    if (pending && pending.query && Date.now() - pending.ts < 30000) {
      state.view = 'explorer';
      state.search = pending.query;
      await storageRemove(STORAGE_KEYS.pendingSearch);
    }

    renderAll();

    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local') return;
        let dirty = false;
        if (changes[STORAGE_KEYS.bookmarks]) { state.bookmarks = changes[STORAGE_KEYS.bookmarks].newValue || []; dirty = true; }
        if (changes[STORAGE_KEYS.sectorNotes]) { state.sectorNotes = changes[STORAGE_KEYS.sectorNotes].newValue || {}; dirty = true; }
        if (changes[STORAGE_KEYS.generalNotes]) { state.generalNotes = changes[STORAGE_KEYS.generalNotes].newValue || []; dirty = true; }
        if (changes[STORAGE_KEYS.checklists]) { state.checklists = changes[STORAGE_KEYS.checklists].newValue || {}; dirty = true; }
        if (changes[STORAGE_KEYS.prefs] && changes[STORAGE_KEYS.prefs].newValue) {
          state.theme = changes[STORAGE_KEYS.prefs].newValue.theme || 'light';
          state.bilingual = Boolean(changes[STORAGE_KEYS.prefs].newValue.bilingual);
          applyTheme();
          dirty = true;
        }
        if (changes[STORAGE_KEYS.pendingSearch] && changes[STORAGE_KEYS.pendingSearch].newValue) {
          const p = changes[STORAGE_KEYS.pendingSearch].newValue;
          if (p.query) { state.view = 'explorer'; state.search = p.query; storageRemove(STORAGE_KEYS.pendingSearch); dirty = true; }
        }
        if (dirty) renderAll();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
