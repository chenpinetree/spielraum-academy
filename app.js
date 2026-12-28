(() => {
  const data = window.academyData;
  const mainEl = document.getElementById('main-content');
  const models3D = data.concepts.filter((c) => c.has3d);

  // Build curated editorial chapters with 100% preserved Academy copy
  function renderChapters() {
    const conceptsHtml = data.concepts.map((c, idx) => `
      <article class="concept-entry ${idx % 2 === 1 ? 'is-reversed' : ''} gs-reveal">
        <div class="concept-visual">
          <img src="${c.image}" alt="${c.alt}" loading="lazy">
        </div>
        <div class="concept-copy">
          <div class="concept-meta-row">
            <span class="mono-tag">${c.type} — ${c.subtitle}</span>
            <span class="mono-tag">${c.specs}</span>
          </div>
          <h4>${c.name}</h4>
          <p>${c.question}</p>
          ${c.tags.length ? `<div class="concept-tags">
            ${c.tags.map((t) => `<span class="spec-chip">${t}</span>`).join('')}
          </div>` : ''}
          ${c.has3d ? `
            <div style="margin-top: 8px;">
              <button type="button" class="cta-pill cta-outline js-launch-3d" data-model-id="${c.id}">
                <span>Enter ${c.type} in 3D</span>
                <span class="cta-well" aria-hidden="true">↗</span>
              </button>
            </div>` : ''}
        </div>
      </article>
    `).join('');

    const topicsHtml = data.seminarTopics.map((topic, i) => `
      <article class="topic-item gs-reveal">
        <div>
          <span class="mono-tag">Topic 0${i + 1}</span>
          <h4>${topic}</h4>
        </div>
        <button type="button" class="topic-btn js-topic-select" data-topic-idx="${i}">Enquire about this topic ↗</button>
      </article>
    `).join('');

    const teamHtml = data.team.map((p) => `
      <article class="person-card gs-reveal">
        <div class="portrait-frame ${p.cls}">
          <img src="${p.photo}" alt="${p.name}" loading="lazy">
        </div>
        <div class="person-copy">
          <h4>${p.name}</h4>
          <p class="person-role">${p.role}</p>
          <p>${p.bio}</p>
        </div>
      </article>
    `).join('');

    mainEl.innerHTML = `
      <!-- 01 — ESS -->
      <section id="ess" class="chapter">
        <div class="chapter-inner">
          <div class="asymmetric-grid">
            <aside class="chapter-rail gs-reveal">
              <span class="mono-tag">01 — ESS</span>
              <h2 class="chapter-title">Where Science Meets Play</h2>
              <p class="chapter-lead">What if a playground could be more than a place to play?</p>
            </aside>
            <div class="editorial-prose gs-reveal">
              <p class="opening-p">ESS stands for Experiential Social Space. An ESS is a deliberately designed environment that connects play, human experience and learning. It invites people to explore, interact and reflect on how their actions affect one another.</p>
              <p>By bringing scientific research and playground architecture together, the spielRaum Academy explores how the spaces we design can encourage creativity, social interaction and personal development.</p>
              <p>Our work draws on Dr Dana Benedek’s application of the Competing Values Framework in her research on school leadership. Across our five ESS concepts, we bring ideas from management, team building and adult education into play. Children and adults can take turns leading, learn from one another and discover when a shared plan needs to change.</p>
              <p>We believe that play is not limited to childhood. It is a fundamental human process through which we explore, learn, connect and adapt throughout our lives.</p>
              <figure class="double-bezel gs-parallax-box" style="margin-top: 32px;">
                <div class="double-bezel-core" style="aspect-ratio: 16 / 9;">
                  <img src="assets/images/ess05-hero-en.webp" alt="Original ESS05 concept rendering: the garden, house, bee shelter, plant station and willow theatre" loading="lazy">
                </div>
                <figcaption class="media-figcaption">
                  <span>ESS 05 — The Growing House · The Self-Learning Community</span>
                  <span>Discover our five ESS concepts and explore the science behind play.</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div class="concepts-header gs-reveal">
            <div>
              <span class="mono-tag">01.2 — Monograph Series</span>
              <h3>Five ESS concepts</h3>
            </div>
            <p>Explore the different ways we can learn with and from one another.</p>
          </div>
          <div class="concepts-zigzag">${conceptsHtml}</div>
        </div>
      </section>

      <!-- 02 — VIRTUAL ESS & INTERACTIVE 3D SPATIAL MODELS -->
      <section id="virtual" class="chapter chapter-sand">
        <div class="chapter-inner">
          <div class="asymmetric-grid">
            <aside class="chapter-rail gs-reveal">
              <span class="mono-tag">02 — Virtual ESS</span>
              <h2 class="chapter-title">Experience the Science of Play</h2>
              <p class="chapter-lead">Don’t just understand the concept. Experience it.</p>
            </aside>
            <div class="editorial-prose gs-reveal">
              <p class="opening-p">Virtual ESS is an experiential seminar format developed to make the scientific principles behind our ESS concepts accessible through personal experience. Rather than simply presenting theoretical knowledge, we invite participants to mentally and emotionally engage with a designed play environment.</p>
              <p>A trained facilitator guides participants through imagination, perspective-taking, spatial scenarios and structured reflection. The facilitator creates a supportive learning environment, encourages dialogue and helps participants connect their experiences with the scientific principles behind each ESS.</p>
              <p>The approach draws on experiential learning, embodied cognition and reflective learning, connecting academic theory with individual experience. Participants are encouraged to change perspectives, question established mental models and explore alternative ways of thinking and interacting.</p>
              <p>Virtual ESS makes it possible to experience and discuss the underlying principles of a play environment without the need for a physically constructed playground. It can be delivered through in-person workshops or digitally supported sessions; virtual reality technology is not a prerequisite. For online sessions, you join via a link to an external video conferencing service.</p>
              <p class="statement-p">Imagine the space. Experience its potential. Discover new perspectives.</p>
            </div>
          </div>

          <!-- ESS 05 Multi-Perspective Viewer & Reflection Prompt -->
          <div class="virtual-subgrid">
            <div class="double-bezel gs-reveal">
              <div class="double-bezel-core">
                <div style="aspect-ratio: 16 / 10; overflow: hidden;">
                  <img id="ess05-img" src="${data.ess05Views[0].src}" alt="${data.ess05Views[0].alt}">
                </div>
                <div class="media-figcaption">
                  <span id="ess05-caption">${data.ess05Views[0].caption}</span>
                  <a id="ess05-full-link" href="${data.ess05Views[0].src}" target="_blank" rel="noopener" style="color: var(--teal); font-weight: 700;">View full image ↗</a>
                </div>
                <div class="viewer-tabs" id="viewer-tabs" role="group" aria-label="Choose concept view">
                  ${data.concepts[4].views.map((v, i) => `
                    <button type="button" class="viewer-tab ${i === 0 ? 'is-active' : ''}" data-concept-view="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}">${v.label}</button>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="reflection-box gs-reveal">
              <span class="mono-tag">02.2 — Facilitated Reflection</span>
              <h3>Try a reflection prompt</h3>
              <p style="margin: 0; color: var(--slate); font-size: 15px;">Choose an ESS scenario and consider a different perspective. This short preview introduces the kind of reflection used in the facilitated seminars.</p>
              <label style="display: grid; gap: 6px; font-size: 13.5px; font-weight: 600;">
                Choose a concept
                <select id="reflection-select">
                  ${data.concepts.map((c, i) => `<option value="${i}" ${i === 4 ? 'selected' : ''}>${c.type} — ${c.name}</option>`).join('')}
                </select>
              </label>
              <div class="reflection-card" aria-live="polite">
                <h4 id="reflection-title">${data.concepts[4].name}</h4>
                <p id="reflection-prompt">${data.concepts[4].prompt}</p>
                <p class="reflection-q">What would you do differently after listening to the other participants?</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 03 — BOOK YOUR SEMINAR -->
      <section id="seminar" class="chapter">
        <div class="chapter-inner">
          <div class="asymmetric-grid">
            <aside class="chapter-rail gs-reveal">
              <span class="mono-tag">03 — Book Your Seminar</span>
              <h2 class="chapter-title">Knowledge Without Borders</h2>
              <p class="chapter-lead">Bringing knowledge, experience and innovation to your location.</p>
            </aside>
            <div class="editorial-prose gs-reveal">
              <p class="opening-p">The spielRaum Academy offers international seminars, workshops and professional training programmes for landscape architects, urban planners, educational institutions, municipalities, playground professionals and business partners.</p>
              <p>We organise on-site training sessions across Europe and Asia and welcome opportunities to collaborate with partners in other regions. Our seminars combine scientific insights, practical design knowledge, international experience and interactive learning methods.</p>
              <p>We believe that knowledge should continuously evolve. Our seminar programme is therefore not limited to a fixed catalogue of topics. We actively welcome new ideas, regional challenges, research questions and interdisciplinary perspectives.</p>
              <p>Together with our international partners, we develop customised training programmes that respond to local needs, cultural contexts and professional interests. Whether you are planning an individual workshop, a professional training session or an international educational event, we look forward to developing the right format together.</p>
              <p class="statement-p">Your location. Your challenges. Our shared learning experience.</p>
            </div>
          </div>

          <div class="diptych-grid gs-reveal">
            <figure class="double-bezel" style="margin: 0;">
              <div class="double-bezel-core">
                <img src="assets/images/seminar-group.webp" alt="The four Academy team members discussing an ESS05 scale model with participants" loading="lazy">
              </div>
              <figcaption class="media-figcaption"><span>AI concept visualisation of a future seminar</span></figcaption>
            </figure>
            <figure class="double-bezel" style="margin: 0;">
              <div class="double-bezel-core">
                <img src="assets/images/seminar-dialogue.webp" alt="Dana and Tibor Wilhelm discussing ESS05 with a seminar group" loading="lazy">
              </div>
              <figcaption class="media-figcaption"><span>Guided dialogue and spatial reflection</span></figcaption>
            </figure>
          </div>

          <div class="concepts-header gs-reveal">
            <div>
              <span class="mono-tag">03.1 — Curriculum</span>
              <h3>Our current seminar topics</h3>
            </div>
            <p>Select any topic below to pre-fill your seminar enquiry.</p>
          </div>
          <div class="topics-matrix">${topicsHtml}</div>

          <div class="enquiry-panel gs-reveal" id="enquiry">
            <div>
              <span class="mono-tag">03.2 — Direct Enquiry</span>
              <h3>Let’s plan your seminar.</h3>
              <p style="color: var(--slate); margin-bottom: 20px;">Tell us about your location, group and interests. We can develop a format together.</p>
              <a href="mailto:academy@spielbau.de" style="color: var(--teal); font-weight: 700; text-decoration: underline; text-underline-offset: 4px;">academy@spielbau.de</a>
            </div>
            <form class="enquiry-form" id="enquiry-form">
              <div class="form-row">
                <label>Your name<input name="name" autocomplete="name" required></label>
                <label>Organisation<input name="organisation" autocomplete="organization"></label>
              </div>
              <div class="form-row">
                <label>Email<input name="email" type="email" autocomplete="email" required></label>
                <label>Location<input name="location" autocomplete="address-level2"></label>
              </div>
              <label>Seminar topic
                <select name="topic" id="enquiry-topic">
                  <option value="Customised seminar / other topic">Customised seminar / other topic</option>
                  ${data.seminarTopics.map((s) => `<option value="${s}">${s}</option>`).join('')}
                </select>
              </label>
              <label>Tell us about your group or event
                <textarea name="message" rows="4" placeholder="Preferred dates, number of participants, interests…"></textarea>
              </label>
              <div>
                <button type="submit" class="cta-pill">
                  <span>Prepare email enquiry</span>
                  <span class="cta-well" aria-hidden="true">↗</span>
                </button>
              </div>
              <p class="form-note">Opens your email application with the completed enquiry. Nothing is submitted automatically.</p>
            </form>
          </div>
        </div>
      </section>

      <!-- 04 — PEOPLE & SCIENCE -->
      <section id="people" class="chapter chapter-sand" style="border-bottom: 0;">
        <div class="chapter-inner">
          <div class="asymmetric-grid">
            <aside class="chapter-rail gs-reveal">
              <span class="mono-tag">04 — People &amp; Science</span>
              <h2 class="chapter-title">Interdisciplinary Dialogue</h2>
              <p class="chapter-lead">Different perspectives. Shared knowledge. New possibilities.</p>
            </aside>
            <div class="editorial-prose gs-reveal">
              <p class="opening-p">The spielRaum Academy brings together expertise from scientific research, sociology, spatial planning and the international playground industry. Our interdisciplinary approach connects academic knowledge with professional experience, cultural perspectives and practical design challenges.</p>
              <p>The spielRaum Academy promotes interdisciplinary, research-informed and open professional dialogue. Our educational activities focus on knowledge exchange, critical reflection and innovative approaches rather than the promotion of individual products or manufacturers. We welcome different scientific perspectives, professional backgrounds and cultural experiences.</p>
              <figure class="double-bezel" style="margin-top: 28px;">
                <div class="double-bezel-core" style="aspect-ratio: 16 / 9;">
                  <img src="assets/images/academy-outdoor.webp" alt="Concept visualisation of the four Academy team members discussing playground design outdoors" loading="lazy">
                </div>
                <figcaption class="media-figcaption"><span>Learning in the built environment · AI concept visualisation</span></figcaption>
              </figure>
            </div>
          </div>

          <div class="concepts-header gs-reveal">
            <div>
              <span class="mono-tag">04.1 — Faculty &amp; Research</span>
              <h3>Meet the team</h3>
            </div>
            <p class="form-note">The portraits of Dr. Dana Benedek and Tibor Wilhelm Benedek are AI-assisted, based on their photographs.</p>
          </div>
          <div class="team-grid">${teamHtml}</div>
        </div>
      </section>
    `;
  }

  renderChapters();

  // Hero PPT-style WebP slideshow toggle (no video overhead)
  const heroMedia = document.querySelector('.hero-media');
  const pauseBtn = document.getElementById('pause-bg');
  const reducedMQ = matchMedia('(prefers-reduced-motion: reduce)');
  let bgPaused = reducedMQ.matches;

  function syncHeroSlideshow() {
    heroMedia.classList.toggle('is-paused', bgPaused);
    pauseBtn.querySelector('span').textContent = bgPaused ? '▶' : 'Ⅱ';
    pauseBtn.setAttribute('aria-label', bgPaused ? 'Play background slideshow' : 'Pause background slideshow');
  }
  pauseBtn.addEventListener('click', () => { bgPaused = !bgPaused; syncHeroSlideshow(); });
  syncHeroSlideshow();

  // Mobile drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  function setDrawer(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.hidden = !open;
    document.body.classList.toggle('drawer-open', open);
  }
  menuToggle.addEventListener('click', () => setDrawer(mobileDrawer.hidden));
  mobileDrawer.querySelectorAll('[data-mobile-link]').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileDrawer.hidden) setDrawer(false);
  });

  // Single-Instance On-Demand 3D Modal Controller (triggered from Five ESS concepts)
  const modal3D = document.getElementById('modal-3d');
  const modalStage = document.getElementById('modal-3d-stage');
  const modalCode = document.getElementById('modal-3d-code');
  const modalTitle = document.getElementById('modal-3d-title');
  const modalSwitcher = document.getElementById('modal-3d-switcher');
  const modalClose = document.getElementById('modal-3d-close');

  function getModel(id) {
    return models3D.find((m) => m.id === id) || models3D[0];
  }

  function openFullscreen3D(id) {
    const m = getModel(id);
    const prevIframe = modalStage.querySelector('iframe');
    if (prevIframe) prevIframe.src = 'about:blank';
    modalCode.textContent = m.type;
    modalTitle.textContent = m.name;
    modalSwitcher.innerHTML = models3D.map((item) => `
      <button type="button" class="${item.id === m.id ? 'is-active' : ''}" data-modal-model="${item.id}">${item.type} · ${item.name}</button>
    `).join('');
    modalStage.innerHTML = `<iframe src="${m.modelPath}" title="${m.type} ${m.name} Interactive 3D"></iframe>`;
    modal3D.hidden = false;
    document.body.classList.add('modal-open');
    modalClose.focus();
  }

  function closeFullscreen3D() {
    if (modal3D.hidden) return;
    const iframe = modalStage.querySelector('iframe');
    if (iframe) iframe.src = 'about:blank';
    modalStage.innerHTML = '';
    modal3D.hidden = true;
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('.js-launch-3d').forEach((b) => {
    b.addEventListener('click', () => openFullscreen3D(b.dataset.modelId));
  });
  modalClose.addEventListener('click', closeFullscreen3D);
  modalSwitcher.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-modal-model]');
    if (btn) openFullscreen3D(btn.dataset.modalModel);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal3D.hidden) closeFullscreen3D();
  });

  // Left preview panel synced with Reflection concept selector (all 5 ESS have 4 focus views)
  const ess05Img = document.getElementById('ess05-img');
  const ess05Caption = document.getElementById('ess05-caption');
  const ess05Link = document.getElementById('ess05-full-link');
  const viewerTabs = document.getElementById('viewer-tabs');
  let activeConcept = data.concepts[4];

  function setPreviewMedia(src, alt, caption) {
    ess05Img.src = src;
    ess05Img.alt = alt;
    ess05Caption.textContent = caption;
    ess05Link.href = src;
  }

  function renderConceptTabs(concept) {
    activeConcept = concept;
    const v0 = concept.views[0];
    setPreviewMedia(v0.src, v0.alt, v0.caption);
    const viewButtons = concept.views.map((v, i) => `
      <button type="button" class="viewer-tab ${i === 0 ? 'is-active' : ''}" data-concept-view="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}">${v.label}</button>
    `).join('');
    const launch3d = concept.has3d
      ? `<button type="button" class="viewer-tab" style="border-color: var(--teal); color: var(--teal); font-weight: 600;" data-preview-3d="${concept.id}">Enter ${concept.type} in 3D ↗</button>`
      : '';
    viewerTabs.innerHTML = viewButtons + launch3d;
  }

  viewerTabs.addEventListener('click', (e) => {
    const viewBtn = e.target.closest('[data-concept-view]');
    if (viewBtn) {
      const v = activeConcept.views[Number(viewBtn.getAttribute('data-concept-view'))];
      setPreviewMedia(v.src, v.alt, v.caption);
      viewerTabs.querySelectorAll('[data-concept-view]').forEach((b) => {
        const active = b === viewBtn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      return;
    }
    const launchBtn = e.target.closest('[data-preview-3d]');
    if (launchBtn) {
      openFullscreen3D(launchBtn.getAttribute('data-preview-3d'));
    }
  });

  // Reflection selector -> updates both right reflection card AND left 4-view preview panel
  document.getElementById('reflection-select').addEventListener('change', (e) => {
    const idx = Number(e.target.value);
    const c = data.concepts[idx];
    document.getElementById('reflection-title').textContent = c.name;
    document.getElementById('reflection-prompt').textContent = c.prompt;
    renderConceptTabs(c);
  });

  // Seminar topic prefill & mailto form
  const enquiryTopic = document.getElementById('enquiry-topic');
  document.querySelectorAll('.js-topic-select').forEach((btn) => {
    btn.addEventListener('click', () => {
      enquiryTopic.value = data.seminarTopics[Number(btn.dataset.topicIdx)];
      document.getElementById('enquiry').scrollIntoView({ behavior: reducedMQ.matches ? 'auto' : 'smooth' });
      enquiryTopic.focus({ preventScroll: true });
    });
  });

  document.getElementById('enquiry-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      'Hello spielRaum Academy,',
      '',
      'I would like to enquire about a seminar.',
      '',
      `Name: ${f.get('name')}`,
      `Organisation: ${f.get('organisation') || '—'}`,
      `Email: ${f.get('email')}`,
      `Location: ${f.get('location') || '—'}`,
      `Topic: ${f.get('topic')}`,
      '',
      f.get('message') || '',
      '',
      'Thank you!'
    ].join('\n');
    location.href = `mailto:academy@spielbau.de?subject=${encodeURIComponent('International seminar enquiry — ' + f.get('topic'))}&body=${encodeURIComponent(body)}`;
  });

  // Active nav highlight via IntersectionObserver
  const navLinks = [...document.querySelectorAll('.desktop-nav a')];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === entry.target.id));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  ['ess', 'virtual', 'seminar', 'people'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  // GSAP + ScrollTrigger Choreography (GPU transforms & opacity only, respects reduced motion)
  function initMotion() {
    if (reducedMQ.matches || typeof window.gsap === 'undefined') return;
    const { gsap, ScrollTrigger } = window;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    // Hero masked typography entrance
    gsap.from('.line-inner', {
      yPercent: 105,
      opacity: 0,
      duration: 0.95,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform'
    });
    gsap.from('.hero-lead-col > *, .hero-chapter-strip .chapter-link', {
      y: 22,
      opacity: 0,
      duration: 0.8,
      stagger: 0.07,
      delay: 0.25,
      ease: 'power3.out',
      clearProps: 'transform'
    });

    if (!ScrollTrigger) return;

    // Subtle hero media scrub parallax
    gsap.to('.hero-slides', {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // Batched editorial reveals
    gsap.set('.gs-reveal', { y: 24, opacity: 0 });
    ScrollTrigger.batch('.gs-reveal', {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform'
        });
      }
    });
  }

  window.addEventListener('DOMContentLoaded', initMotion);
})();
