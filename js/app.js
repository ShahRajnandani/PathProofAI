import { LANGUAGES, getLangMeta, t, applyLanguageSettings } from './languages.js';
import { SKILL_PATHWAYS, OFFICIAL_CHANNELS, FAQS, getLocalizedPathway, getLocalizedFaq, getLocalizedChannel } from './data.js';
import { speakText, createRecognizer, processTalkAndGoQuery } from './voice.js';

const state = {
  lang: localStorage.getItem('pp_lang') || 'en',
  view: 'home',
  wizardStep: 1,
  selectedSkills: ['tailoring'],
  hoursPerDay: '2-3',
  mobility: 'home',
  pathwaySearch: '',
  homeOnlyFilter: false,
  highlightedPathwayId: null,
  isListening: false,
  recognizer: null,
  assessSkillId: 'cooking',
  earnedBadge: null
};

function setView(viewName) {
  state.view = viewName;
  document.querySelectorAll('.view-panel').forEach((el) => {
    el.classList.toggle('active', el.id === `view-${viewName}`);
  });
  document.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.nav === viewName);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderTexts() {
  const lang = state.lang;
  const meta = getLangMeta(lang);
  document.getElementById('current-lang-label').textContent = meta.nativeName;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t(lang, key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    el.placeholder = t(lang, key);
  });

  renderHomePreviewPathways();
  renderAllPathways();
  renderWizard();
  renderAssessment();
  renderFaqsAndChannels();
}

function renderLanguageModal() {
  const grid = document.getElementById('lang-grid');
  grid.innerHTML = LANGUAGES.map((l) => `
    <div class="lang-card ${l.code === state.lang ? 'active' : ''}" data-pick-lang="${l.code}" role="button" tabindex="0">
      <div>
        <span class="lang-native">${l.nativeName}</span>
        <span class="lang-en">${l.englishName}</span>
      </div>
      <button type="button" class="speak-btn" data-preview-lang="${l.code}" title="Listen greeting">🔊</button>
    </div>
  `).join('');

  grid.querySelectorAll('[data-pick-lang]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-preview-lang]')) return;
      selectLanguage(card.dataset.pickLang);
      closeModal('lang-modal');
    });
  });

  grid.querySelectorAll('[data-preview-lang]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const l = getLangMeta(btn.dataset.previewLang);
      speakText(l.greeting, l.code);
    });
  });
}

function selectLanguage(code) {
  state.lang = code;
  localStorage.setItem('pp_lang', code);
  applyLanguageSettings(code);
  renderTexts();
  renderLanguageModal();
}

function pathwayCardHTML(rawP, highlight = false) {
  const p = getLocalizedPathway(rawP, state.lang);
  const style = highlight ? 'border-color: var(--amber-500); box-shadow: 0 0 0 3px rgba(245,158,11,0.22);' : '';
  return `
    <article class="card" style="${style}" id="pathway-${p.id}">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
        <div class="card-icon">${p.icon}</div>
        <button type="button" class="speak-btn" data-speak-pathway="${p.id}">🔊 ${t(state.lang, 'listen')}</button>
      </div>
      <h3>${p.name}</h3>
      <p><strong>${t(state.lang, 'routesLabel')}</strong> ${p.routes.join(' • ')}</p>
      <p><strong>${t(state.lang, 'buyersLabel')}</strong> ${p.buyers}</p>
      <p style="font-size:0.84rem; color: var(--slate-500);"><strong>${t(state.lang, 'skillGapLabel')}</strong> ${p.skillGap}</p>
      <div style="background:var(--danger-50); padding:8px 10px; border-radius:8px; font-size:0.8rem; color:#7F1D1D;">
        <strong>${t(state.lang, 'safetyLabel')}</strong> ${p.safetyCheck}
      </div>
      <div class="tag-row">
        <span class="tag tag-teal">${p.homeBased ? t(state.lang, 'homeBasedOk') : t(state.lang, 'localTravel')}</span>
        <span class="tag">${p.partTimeOk ? t(state.lang, 'flexibleHours') : 'Fixed'}</span>
        <button type="button" class="btn btn-sm btn-outline" data-test-skill="${p.id}" style="margin-inline-start:auto;">${t(state.lang, 'trySkillCheck')}</button>
      </div>
    </article>
  `;
}

function bindPathwayActions(container) {
  container.querySelectorAll('[data-speak-pathway]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const rawP = SKILL_PATHWAYS.find((x) => x.id === btn.dataset.speakPathway);
      if (rawP) {
        const p = getLocalizedPathway(rawP, state.lang);
        speakText(`${p.name}. ${t(state.lang, 'routesLabel')} ${p.routes.join(', ')}. ${t(state.lang, 'safetyLabel')} ${p.safetyCheck}`, state.lang);
      }
    });
  });
  container.querySelectorAll('[data-test-skill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.assessSkillId = btn.dataset.testSkill;
      setView('assess');
      renderAssessment();
    });
  });
}

function renderHomePreviewPathways() {
  const container = document.getElementById('home-pathways-preview');
  const featured = SKILL_PATHWAYS.slice(0, 6);
  container.innerHTML = featured.map((p) => pathwayCardHTML(p)).join('');
  bindPathwayActions(container);
}

function renderAllPathways() {
  const container = document.getElementById('all-pathways-grid');
  const q = state.pathwaySearch.trim().toLowerCase();
  const filtered = SKILL_PATHWAYS.filter((rawP) => {
    if (state.homeOnlyFilter && !rawP.homeBased) return false;
    if (!q) return true;
    const p = getLocalizedPathway(rawP, state.lang);
    return (
      p.name.toLowerCase().includes(q) ||
      rawP.name.toLowerCase().includes(q) ||
      p.routes.some((r) => r.toLowerCase().includes(q)) ||
      rawP.category.toLowerCase().includes(q)
    );
  });

  if (!filtered.length) {
    container.innerHTML = `<p style="color:var(--slate-500);">No matching pathways found. Try clearing your search filter.</p>`;
    return;
  }

  container.innerHTML = filtered.map((p) => pathwayCardHTML(p, p.id === state.highlightedPathwayId)).join('');
  bindPathwayActions(container);
}

function renderWizard() {
  const box = document.getElementById('wizard-content');
  const step = state.wizardStep;

  document.querySelectorAll('[data-wstep]').forEach((el) => {
    const s = Number(el.dataset.wstep);
    el.classList.toggle('active', s === step);
    el.classList.toggle('done', s < step);
  });

  if (step === 1) {
    box.innerHTML = `
      <h3 style="margin-top:0; color:var(--navy-900);">${t(state.lang, 'wizS1Title')}</h3>
      <p style="color:var(--slate-500); margin-bottom:16px;">${t(state.lang, 'wizS1Desc')}</p>
      <div class="selectable-grid">
        ${SKILL_PATHWAYS.map((rawP) => {
          const lp = getLocalizedPathway(rawP, state.lang);
          return `
          <button type="button" class="select-tile ${state.selectedSkills.includes(rawP.id) ? 'selected' : ''}" data-toggle-skill="${rawP.id}">
            <span>${rawP.icon}</span>
            <span>${lp.name}</span>
          </button>
        `;
        }).join('')}
      </div>
      <div style="margin-top:20px; display:flex; justify-content:flex-end;">
        <button type="button" class="btn btn-primary" id="w-next-1">${t(state.lang, 'wizNext1')}</button>
      </div>
    `;
    box.querySelectorAll('[data-toggle-skill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleSkill;
        if (state.selectedSkills.includes(id)) {
          if (state.selectedSkills.length > 1) {
            state.selectedSkills = state.selectedSkills.filter((x) => x !== id);
          }
        } else {
          state.selectedSkills.push(id);
        }
        renderWizard();
      });
    });
    document.getElementById('w-next-1').addEventListener('click', () => {
      state.wizardStep = 2;
      renderWizard();
    });
  } else if (step === 2) {
    box.innerHTML = `
      <h3 style="margin-top:0; color:var(--navy-900);">${t(state.lang, 'wizS2Title')}</h3>
      <p style="color:var(--slate-500);">${t(state.lang, 'wizS2Desc')}</p>
      <div style="margin-bottom:18px;">
        <strong>${t(state.lang, 'wizHoursLabel')}</strong>
        <div class="quick-chips" style="margin-top:8px;">
          ${[
            { id: '1-2', label: '1–2 Hours / Day' },
            { id: '2-3', label: '2–3 Hours / Day' },
            { id: '4+', label: '4+ Hours / Day' }
          ].map((h) => `
            <button type="button" class="chip-btn" style="${state.hoursPerDay === h.id ? 'background:var(--navy-900); color:#fff;' : ''}" data-hours="${h.id}">${h.label}</button>
          `).join('')}
        </div>
      </div>
      <div>
        <strong>${t(state.lang, 'wizMobLabel')}</strong>
        <div class="quick-chips" style="margin-top:8px;">
          ${[
            { id: 'home', label: '🏠 Home-Based Only' },
            { id: 'local', label: '🏘️ Local Neighbourhood' },
            { id: 'any', label: '🚌 Open to Commute / Online' }
          ].map((m) => `
            <button type="button" class="chip-btn" style="${state.mobility === m.id ? 'background:var(--navy-900); color:#fff;' : ''}" data-mobility="${m.id}">${m.label}</button>
          `).join('')}
        </div>
      </div>
      <div style="margin-top:24px; display:flex; justify-content:space-between; gap:10px;">
        <button type="button" class="btn btn-outline" id="w-back-2">${t(state.lang, 'wizBack')}</button>
        <button type="button" class="btn btn-primary" id="w-next-2">${t(state.lang, 'wizNext2')}</button>
      </div>
    `;
    box.querySelectorAll('[data-hours]').forEach((b) =>
      b.addEventListener('click', () => { state.hoursPerDay = b.dataset.hours; renderWizard(); })
    );
    box.querySelectorAll('[data-mobility]').forEach((b) =>
      b.addEventListener('click', () => { state.mobility = b.dataset.mobility; renderWizard(); })
    );
    document.getElementById('w-back-2').addEventListener('click', () => { state.wizardStep = 1; renderWizard(); });
    document.getElementById('w-next-2').addEventListener('click', () => { state.wizardStep = 3; renderWizard(); });
  } else {
    const matched = SKILL_PATHWAYS.filter((p) => state.selectedSkills.includes(p.id))
      .filter((p) => (state.mobility === 'home' ? p.homeBased : true));
    const list = matched.length ? matched : SKILL_PATHWAYS.filter((p) => state.selectedSkills.includes(p.id));

    box.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <h3 style="margin:0; color:var(--navy-900);">${t(state.lang, 'wizS3Title')}</h3>
        <button type="button" class="speak-btn" id="speak-roadmap">🔊 ${t(state.lang, 'listen')}</button>
      </div>
      <p style="color:var(--slate-500); margin-top:6px;">
        Matched for <strong>${state.hoursPerDay} hrs/day</strong> • <strong>${state.mobility === 'home' ? 'Home-Based' : state.mobility === 'local' ? 'Local Area' : 'Flexible Location'}</strong>
      </p>
      <div class="cards-grid" style="margin-top:16px;">
        ${list.map((p) => pathwayCardHTML(p)).join('')}
      </div>
      <div style="margin-top:20px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">
        <button type="button" class="btn btn-outline" id="w-restart">${t(state.lang, 'wizEdit')}</button>
        <button type="button" class="btn btn-primary" id="w-go-assess">${t(state.lang, 'wizGoAssess')}</button>
      </div>
    `;
    bindPathwayActions(box);
    document.getElementById('speak-roadmap').addEventListener('click', () => {
      const names = list.map((x) => x.name).join(', ');
      speakText(`Your personalised roadmap includes ${names} for ${state.hoursPerDay} hours per day. Next step: try a quick practical skill check to earn your shareable badge.`, state.lang);
    });
    document.getElementById('w-restart').addEventListener('click', () => { state.wizardStep = 1; renderWizard(); });
    document.getElementById('w-go-assess').addEventListener('click', () => {
      state.assessSkillId = list[0]?.id || 'cooking';
      setView('assess');
      renderAssessment();
    });
  }
}

function renderAssessment() {
  const select = document.getElementById('assess-skill-select');
  select.innerHTML = SKILL_PATHWAYS.map((rawP) => {
    const lp = getLocalizedPathway(rawP, state.lang);
    return `<option value="${rawP.id}" ${rawP.id === state.assessSkillId ? 'selected' : ''}>${rawP.icon} ${lp.name}</option>`;
  }).join('');

  const rawP = SKILL_PATHWAYS.find((x) => x.id === state.assessSkillId) || SKILL_PATHWAYS[0];
  const p = getLocalizedPathway(rawP, state.lang);
  document.getElementById('assess-task-prompt').textContent = p.sampleTask;

  const badgeSlot = document.getElementById('badge-result-slot');
  if (!state.earnedBadge) {
    badgeSlot.innerHTML = '';
    return;
  }

  badgeSlot.innerHTML = `
    <div class="badge-preview" style="margin-top:20px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
        <div>
          <span class="tag tag-amber">✓ VERIFIED PRACTICAL TASK</span>
          <h3 style="margin:10px 0 4px; color:#fff; font-size:1.3rem;">${state.earnedBadge.skillName} — Skill Proof Badge</h3>
          <p style="margin:0; color:rgba(255,255,255,0.86);">Awarded to <strong>${state.earnedBadge.userName}</strong> • Path Proof AI</p>
        </div>
        <button type="button" class="btn btn-sm btn-outline" id="copy-badge-btn">Share / Copy Proof</button>
      </div>
      <div style="margin-top:14px; background:rgba(255,255,255,0.1); padding:12px 14px; border-radius:12px; font-size:0.9rem;">
        <div><strong>AI Strengths:</strong> Clear practical steps and awareness of customer needs.</div>
        <div style="margin-top:4px;"><strong>Next Micro-Learning Step:</strong> Focus on ${state.earnedBadge.skillGap} to increase buyer trust.</div>
      </div>
    </div>
  `;

  document.getElementById('copy-badge-btn').addEventListener('click', () => {
    const text = `Path Proof AI Skill Badge: ${state.earnedBadge.userName} demonstrated practical ability in ${state.earnedBadge.skillName}.`;
    navigator.clipboard?.writeText(text);
    alert('Skill Badge summary copied! You can paste and share it on WhatsApp.');
  });
}

function renderFaqsAndChannels() {
  const faqList = document.getElementById('faq-list');
  faqList.innerHTML = FAQS.map((_, idx) => {
    const f = getLocalizedFaq(idx, state.lang);
    return `
    <div class="faq-item ${idx === 0 ? 'open' : ''}">
      <button type="button" class="faq-q" data-faq-toggle="${idx}">
        <span>${f.q}</span>
        <span style="display:flex; align-items:center; gap:8px;">
          <span class="speak-btn" data-speak-faq="${idx}" role="button" tabindex="0">🔊</span>
          <span>▾</span>
        </span>
      </button>
      <div class="faq-a">${f.a}</div>
    </div>
  `;
  }).join('');

  faqList.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (e.target.closest('[data-speak-faq]')) {
        e.stopPropagation();
        const item = getLocalizedFaq(Number(e.target.closest('[data-speak-faq]').dataset.speakFaq), state.lang);
        speakText(`${item.q}. ${item.a}`, state.lang);
        return;
      }
      btn.parentElement.classList.toggle('open');
    });
  });

  const chGrid = document.getElementById('official-channels-grid');
  chGrid.innerHTML = OFFICIAL_CHANNELS.map((_, idx) => {
    const c = getLocalizedChannel(idx, state.lang);
    return `
    <a class="card" href="${c.url}" target="_blank" rel="noopener noreferrer">
      <span class="tag tag-teal" style="align-self:flex-start;">${c.tag}</span>
      <h3>${c.name} ↗</h3>
      <p>${c.desc}</p>
    </a>
  `;
  }).join('');
}

// Talk & Go Chat Drawer & Voice
function appendChatMessage(text, sender = 'bot') {
  const log = document.getElementById('voice-chat-log');
  const div = document.createElement('div');
  div.className = `msg-bubble msg-${sender}`;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function handleTalkAndGoInput(query) {
  if (!query || !query.trim()) return;
  document.getElementById('voice-drawer').classList.add('open');
  appendChatMessage(query, 'user');

  const result = processTalkAndGoQuery(query, state.lang);
  appendChatMessage(result.reply, 'bot');
  speakText(result.reply, state.lang);

  if (result.highlightPathwayId) {
    state.highlightedPathwayId = result.highlightPathwayId;
  }
  if (result.filterHomeBased) {
    state.homeOnlyFilter = true;
    const chk = document.getElementById('filter-home-only');
    if (chk) chk.checked = true;
  }
  if (result.actionView) {
    setView(result.actionView);
    if (result.actionView === 'pathways') {
      renderAllPathways();
    }
  }
}

function setListeningUI(active, interimText = '') {
  const heroMic = document.getElementById('hero-mic-btn');
  const drawerMic = document.getElementById('drawer-mic-btn');
  const heroStatus = document.getElementById('hero-listening-status');
  const heroText = document.getElementById('hero-listening-text');
  const drawerStatus = document.getElementById('drawer-listening-status');
  const drawerText = document.getElementById('drawer-listening-text');

  const meta = getLangMeta(state.lang);
  const label = interimText
    ? `🎙️ "${interimText}"`
    : `🎙️ ${t(state.lang, 'talkBtnListening')} (${meta.nativeName})`;

  if (heroMic) {
    heroMic.classList.toggle('listening', active);
    heroMic.innerHTML = active
      ? `<span>🔴</span><span>${t(state.lang, 'talkBtnListening')}</span>`
      : `<span>🎙️</span><span>${t(state.lang, 'talkBtnIdle')}</span>`;
  }
  if (drawerMic) {
    drawerMic.classList.toggle('listening', active);
    drawerMic.textContent = active ? '🔴' : '🎙️';
  }
  if (heroStatus) heroStatus.classList.toggle('active', active);
  if (drawerStatus) drawerStatus.classList.toggle('active', active);
  if (heroText && active) heroText.textContent = label;
  if (drawerText && active) drawerText.textContent = label;
}

function toggleVoiceMic() {
  if (state.isListening && state.recognizer) {
    state.recognizer.stop();
    state.isListening = false;
    setListeningUI(false);
    return;
  }

  // Show immediate feedback while microphone initializes
  state.isListening = true;
  setListeningUI(true);

  state.recognizer = createRecognizer(state.lang, {
    onStart: () => {
      state.isListening = true;
      setListeningUI(true);
    },
    onInterim: (interim) => {
      setListeningUI(true, interim);
    },
    onResult: (transcript) => {
      state.isListening = false;
      setListeningUI(false);
      handleTalkAndGoInput(transcript);
    },
    onError: (msg) => {
      state.isListening = false;
      setListeningUI(false);
      document.getElementById('voice-drawer').classList.add('open');
      appendChatMessage(msg, 'bot');
    },
    onEnd: () => {
      state.isListening = false;
      setListeningUI(false);
    }
  });

  if (state.recognizer) {
    try {
      state.recognizer.start();
    } catch (_) {
      state.isListening = false;
      setListeningUI(false);
    }
  } else {
    state.isListening = false;
    setListeningUI(false);
  }
}

function openModal(id) {
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function init() {
  applyLanguageSettings(state.lang);
  renderLanguageModal();
  renderTexts();

  // Navigation
  document.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => setView(btn.dataset.nav));
  });

  // Language modal
  document.getElementById('open-lang-btn').addEventListener('click', () => openModal('lang-modal'));
  document.getElementById('close-lang-btn').addEventListener('click', () => closeModal('lang-modal'));
  document.getElementById('lang-modal').addEventListener('click', (e) => {
    if (e.target.id === 'lang-modal') closeModal('lang-modal');
  });

  // Quick chips
  document.querySelectorAll('[data-quick-ask]').forEach((btn) => {
    btn.addEventListener('click', () => handleTalkAndGoInput(btn.textContent));
  });

  // Hero Mic & Drawer
  const heroMic = document.getElementById('hero-mic-btn');
  heroMic.addEventListener('click', () => toggleVoiceMic(heroMic));

  document.getElementById('voice-fab').addEventListener('click', () => {
    document.getElementById('voice-drawer').classList.toggle('open');
  });
  document.getElementById('close-voice-drawer').addEventListener('click', () => {
    document.getElementById('voice-drawer').classList.remove('open');
  });
  document.getElementById('drawer-mic-btn').addEventListener('click', () => toggleVoiceMic(null));
  document.getElementById('drawer-send-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('drawer-text-input');
    handleTalkAndGoInput(input.value);
    input.value = '';
  });

  // Pathways filters
  document.getElementById('pathway-search').addEventListener('input', (e) => {
    state.pathwaySearch = e.target.value;
    state.highlightedPathwayId = null;
    renderAllPathways();
  });
  document.getElementById('filter-home-only').addEventListener('change', (e) => {
    state.homeOnlyFilter = e.target.checked;
    renderAllPathways();
  });

  // Assessment form
  document.getElementById('assess-skill-select').addEventListener('change', (e) => {
    state.assessSkillId = e.target.value;
    state.earnedBadge = null;
    renderAssessment();
  });
  document.getElementById('assess-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('assess-name').value.trim() || 'Learner';
    const ans = document.getElementById('assess-answer').value.trim();
    if (ans.length < 10) {
      alert('Please write a short practical response (at least a sentence) to earn your Skill Badge.');
      return;
    }
    const rawP = SKILL_PATHWAYS.find((x) => x.id === state.assessSkillId);
    const p = getLocalizedPathway(rawP, state.lang);
    state.earnedBadge = {
      userName: name,
      skillName: p.name,
      skillGap: p.skillGap
    };
    renderAssessment();
    speakText(`Congratulations ${name}! You have earned your ${p.name} Skill Proof Badge.`, state.lang);
  });

  // Register PWA Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);

