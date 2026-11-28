<script setup lang="ts">
const EMAIL = 'its@iqarul.dev'

const links = [['about', 'About'], ['skills', 'Skills'], ['journey', 'Journey'], ['work', 'Work'], ['contact', 'Contact']]

const aboutLine = "I'm a mobile and backend developer from Sivakasi who turns ideas into fast, reliable apps on Android and iOS."
const aboutWords = aboutLine.split(' ')

const skills = [
  { ico: 'phone', t: 'Mobile Apps', tags: ['Flutter', 'Dart', 'React Native', 'Android', 'iOS', 'Windows', 'macOS', 'Firebase', 'Push notifications', 'Store publishing'] },
  { ico: 'server', t: 'Backend & APIs', tags: ['PHP', 'Laravel', 'Node.js', 'REST APIs', 'JSON', 'Auth & security', 'Payment gateways'] },
  { ico: 'db', t: 'Databases', tags: ['MySQL', 'MongoDB', 'Query optimisation', 'Schema design'] },
  { ico: 'globe', t: 'Web Development', tags: ['HTML5', 'CSS3', 'JavaScript', 'AJAX', 'jQuery', 'WordPress'] },
  { ico: 'cloud', t: 'Cloud & Servers', tags: ['AWS', 'Google Cloud', 'cPanel', 'HPanel', 'Linux', 'DNS', 'SSL', 'GoDaddy', 'Hostinger'] },
  { ico: 'tools', t: 'Tools & Workflow', tags: ['Git', 'GitHub', 'Bitbucket', 'Jira', 'Agile sprints'] },
]

const jobs = [
  { yr: '2026', span: 'Jan 2026 — Present', role: 'Mobile & Web Application Developer', org: 'FxCareer.eu · Sivakasi · Full-time',
    points: [
      'Built and published the FxCareer.eu app with React Native, live on Google Play and the App Store.',
      'Work on Payit123, a running payment service provider built in PHP, with end-to-end gateway integrations.',
      'Integrated Cardstream, Xsell, Xpate and FmPay payment gateways.',
      'REST APIs, PHP, Laravel, WordPress and MySQL; Firebase for notifications and real-time features.',
      'Hosting on cPanel, AWS, GCP and Linux; Git, GitHub, Bitbucket and Jira.',
    ],
    tags: ['React Native', 'PHP', 'Laravel', 'Payments', 'AWS'] },
  { yr: '2023', span: 'Nov 2023 — Dec 2025', role: 'Mobile & Web Application Developer', org: 'Srisoftwarez · Sivakasi · Full-time',
    points: [
      'Designed scalable web apps with structured backends and optimised database design.',
      'Built RESTful APIs linking web and mobile, with authentication, authorisation and secure data handling.',
      'Shipped Flutter apps for Android, iOS, Windows and macOS from a single codebase.',
      'Owned deployments: servers, domains, SSL and hosting, from requirements to ongoing support.',
    ],
    tags: ['Flutter', 'Firebase', 'PHP', 'MySQL', 'Linux'] },
  { yr: '2023', span: 'Jun — Oct 2023', role: 'Freelance Web Developer', org: 'Freelancer.com · Remote · Part-time',
    points: [
      'Built client sites: portfolios, e-commerce, custom and billing websites.',
      'Handled server provisioning, domains, SSL and hosting; tuned queries and performance.',
      'Turned client requirements into working technical solutions.',
    ],
    tags: ['PHP', 'MySQL', 'JavaScript'] },
]

const work = [
  { h: 255, k: 'Mobile · React Native', name: 'FxCareer.eu', icon: 'Fx', live: true,
    text: 'The cross-platform app for the FxCareer.eu recruitment platform, live on both stores and maintained continuously.',
    tags: ['React Native', 'REST API', 'Firebase'],
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=eu.fxcareer.mobile'], ['App Store', 'https://apps.apple.com/in/app/fxcareer-eu/id6759370193']] },
  { h: 18, k: 'Fintech · PHP', name: 'Payit123 PSP', icon: 'P', live: true,
    text: 'A running payment service provider with end-to-end integrations for Cardstream, Xsell, Xpate, FmPay and more.',
    tags: ['PHP', 'Payment gateways', 'MySQL'], links: [] },
  { h: 150, k: 'Mobile · Flutter', name: 'Connect Staff', icon: 'Cs', live: true,
    text: 'Payroll and workforce app: geofenced clock-in and out, face-recognition attendance, ride tracking, leads, in-app chat and documents.',
    tags: ['Flutter', 'Firebase', 'Geofencing'],
    links: [['App Store', 'https://apps.apple.com/in/app/connect-staff/id6740335592']] },
  { h: 48, k: 'Web · PHP', name: 'Billing & Inventory', icon: 'B', live: false,
    text: 'Quotations, invoices, purchases, stock transfers, GST reports, PDF output, a dashboard and role-based permissions.',
    tags: ['PHP', 'JavaScript', 'MySQL'], links: [] },
  { h: 190, k: 'Mobile · Flutter', name: 'Dolphin Primary Books', icon: 'D', live: true,
    text: 'A safe, ad-free video streaming app with curated educational videos for primary-school children.',
    tags: ['Flutter', 'Video streaming'],
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.srisoftwarez.dolphinprimarybooks']] },
  { h: 330, k: 'Mobile · Flutter', name: 'Shop Maintenance', icon: 'S', live: true,
    text: 'Order management for shops: order details, printable copies, instant new-order notifications and delivery status updates.',
    tags: ['Flutter', 'Push notifications'],
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.srisoftwarez.shopmaintenance']] },
  { h: 205, k: 'Business · Flutter', name: 'Sri KOT', icon: 'K', live: true,
    text: 'An intuitive billing app for managing invoices and estimates on the go.',
    tags: ['Flutter', 'Billing', 'PDF'],
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.srisoftwarez.sri_kot']] },
  { h: 130, k: 'Finance · Flutter', name: 'Daybook Ledgerbook', icon: 'Db', live: true,
    text: 'Track daily expenses, manage income and stay in control of your finances.',
    tags: ['Flutter', 'Firebase'],
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.srisoftwarez.daytoday_ledgerbook'], ['App Store', 'https://apps.apple.com/in/app/daybook-ledgerbook/id6738385180']] },
  { h: 270, k: 'Community · Flutter', name: 'BNI Specific Ask', icon: 'Sa', live: true,
    text: 'A BNI members app to ask, view and connect on business queries, simple and secure.',
    tags: ['Flutter', 'REST API'],
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.srisoftwarez.bni.specificask']] },
  { h: 95, k: 'E-commerce · Flutter', name: 'Allanmark Slingshot', icon: 'A', live: true,
    text: 'An online store app for buying premium slingshots and accessories.',
    tags: ['Flutter', 'E-commerce'],
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.srisoftwarez.allanmarkslingshot']] },
  { h: 30, k: 'Community · Flutter', name: 'Shenbagakutty Vagaiyara Temple', icon: 'Sv', live: true,
    text: 'A complete solution to improve temple management and community engagement.',
    tags: ['Flutter', 'Firebase'],
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.srisoftwarez.shenbagakutty_vagaiyara'], ['App Store', 'https://apps.apple.com/in/app/shenbagakutty-vagaiyara-temple/id6738375557']] },
  { h: 310, k: 'Mobile · Flutter', name: 'Scansphere', icon: 'Ss', live: true,
    text: 'A Flutter app published on the App Store.',
    tags: ['Flutter', 'iOS'],
    links: [['App Store', 'https://apps.apple.com/in/app/scansphere/id6739062676']] },
]

const icons: Record<string, string> = {
  phone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
  db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  tools: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
  cap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  react: '<circle cx="12" cy="12" r="1.8"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
}

const marquee = ['Flutter', 'React Native', 'PHP', 'Laravel', 'REST APIs', 'MySQL', 'MongoDB', 'Firebase', 'AWS']

/* ---------- state ---------- */
const menu = ref(false)
const visitors = useState<number | null>('visitors', () => null)
const { data: vc } = useFetch<{ count: number }>('/api/visitors', { lazy: true, server: false })
watch(vc, (v) => { if (v && visitors.value === null) visitors.value = v.count })
const showAll = ref(false)
const openJob = reactive<Record<string, boolean>>({})
async function toggleMore() {
  showAll.value = !showAll.value
  await nextTick()
  document.querySelectorAll('.proj').forEach((el) => el.classList.add('in'))
}
const shown = computed(() => (showAll.value ? work : work.slice(0, 6)))
const active = ref('')
const progress = ref(0)
const counts = reactive({ a: 0, b: 0, c: 0, d: 0 })
let counted = false
let io: IntersectionObserver, so: IntersectionObserver
let raf = 0

function count() {
  if (counted) return
  counted = true
  const T = { a: 3, b: 20, c: 40, d: 10 }
  const t0 = performance.now()
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / 1500), e = 1 - (1 - p) ** 3
    ;(Object.keys(T) as (keyof typeof T)[]).forEach((k) => (counts[k] = Math.round(T[k] * e)))
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

/* ---------- scroll effects: progress, word reveal, parallax ---------- */
function onScroll() {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    const vh = innerHeight
    const h = document.documentElement
    progress.value = (scrollY / Math.max(1, h.scrollHeight - h.clientHeight)) * 100
    if (scrollY < 200) active.value = ''

    document.querySelectorAll<HTMLElement>('[data-words]').forEach((el) => {
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)))
      const ws = el.querySelectorAll('.wd')
      const n = Math.floor(p * (ws.length + 1))
      ws.forEach((w, i) => w.classList.toggle('on', i < n))
    })

    document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.bottom < -300 || r.top > vh + 300) return
      el.style.transform = `translate3d(0, ${(r.top + r.height / 2 - vh / 2) * Number(el.dataset.speed)}px, 0)`
    })
  })
}

onMounted(() => {
  io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('in')
      if (e.target.hasAttribute('data-count')) count()
      io.unobserve(e.target)
    }
  }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' })
  document.querySelectorAll('.rv, .frame, [data-count]').forEach((el) => io.observe(el))

  so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) active.value = e.target.id }), { rootMargin: '-45% 0px -50% 0px' })
  document.querySelectorAll('section[id]').forEach((el) => so.observe(el))

  addEventListener('scroll', onScroll, { passive: true })
  addEventListener('resize', onScroll)
  onScroll()
  // Reveal anything already on screen at load.
  setTimeout(() => document.querySelectorAll('.rv').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight * 0.95) el.classList.add('in')
  }), 150)
})
onBeforeUnmount(() => { io?.disconnect(); so?.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) })

/* ---------- contact ---------- */
const form = reactive({ name: '', email: '', subject: '', message: '', website: '' })
const sending = ref(false)
const status = ref<{ ok: boolean; text: string } | null>(null)
async function submit() {
  status.value = null
  sending.value = true
  try {
    await $fetch('/api/contact', { method: 'POST', body: form })
    status.value = { ok: true, text: "Thank you! Your message has reached me and I'll reply soon." }
    Object.assign(form, { name: '', email: '', subject: '', message: '', website: '' })
  } catch (e: any) {
    status.value = { ok: false, text: e?.data?.statusMessage || 'Something went wrong. Please email me directly.' }
  } finally { sending.value = false }
}
</script>

<template>
  <div>
    <div class="progress" :style="{ width: progress + '%' }" />

    <header class="nav">
      <a href="#top" class="logo">iqarul<i>.dev</i></a>
      <nav>
        <ul :class="{ open: menu }">
          <li v-for="[id, label] in links" :key="id"><a :href="'#' + id" :class="{ active: active === id }" @click="menu = false">{{ label }}</a></li>
        </ul>
      </nav>
      <a href="#contact" class="btn yellow">Hire me</a>
      <button class="burger" aria-label="Menu" @click="menu = !menu"><span /><span /><span /></button>
    </header>

    <main id="top">
      <!-- HERO -->
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <div class="eyebrow rv"><b /> Hi, I'm Arul Murugan · Sivakasi, India</div>
            <h1 class="h1 rv" style="--d:.1s">
              I build <span class="hl">mobile apps</span> &amp; the <span class="hl c2">systems</span> behind them.
            </h1>
            <p class="lead rv" style="--d:.2s">Flutter, React Native, PHP and Laravel developer. My apps are live on Google Play and the App Store, powered by secure APIs and payment integrations.</p>
            <div class="cta rv" style="--d:.3s">
              <a href="#work" class="btn primary">See my work →</a>
              <a href="/Arul_Resume.pdf" class="btn" download>Download CV</a>
            </div>
            <div class="trust rv" style="--d:.4s">
              <div><b>3+</b>years of<br>experience</div>
              <div><b>20+</b>apps live on<br>the stores</div>
              <div><b>10+</b>payment gateways<br>integrated</div>
            </div>
          </div>

          <div class="art rv pop" style="--d:.2s">
            <div class="shape s-yellow" data-speed="0.05" />
            <div class="shape s-coral" data-speed="-0.06" />
            <div class="shape s-violet" data-speed="0.09" />
            <div class="photo" data-speed="-0.03"><img src="/img/arul-hero.jpg" alt="Arul Murugan" width="470" height="510" fetchpriority="high"></div>
            <div class="sticker a"><svg viewBox="0 0 24 24" v-html="icons.phone" />Flutter</div>
            <div class="sticker b"><svg viewBox="0 0 24 24" v-html="icons.react" />React Native</div>
            <div class="sticker c"><svg viewBox="0 0 24 24" v-html="icons.code" />PHP · Laravel</div>
            <a href="#contact" class="badge" aria-label="Available for work">
              <svg viewBox="0 0 100 100"><defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs><text><textPath href="#c" textLength="236" lengthAdjust="spacingAndGlyphs">AVAILABLE FOR WORK • AVAILABLE FOR WORK • </textPath></text></svg>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <div class="marquee"><div><template v-for="n in 2" :key="n"><span v-for="m in marquee" :key="m + n">{{ m }}</span></template></div></div>

      <!-- ABOUT -->
      <section id="about" class="block about-bg">
        <div class="container">
          <div class="about">
            <div class="frame rv left"><div class="pic"><img src="/img/arul-formal.jpg" alt="Arul Murugan in a suit" loading="lazy"></div></div>
            <div class="about-copy rv right">
              <span class="label">About me</span>
              <p class="big-words" data-words><template v-for="(w, i) in aboutWords" :key="i"><span class="wd">{{ w }}</span>{{ ' ' }}</template></p>
              <p class="p">With 3+ years of experience I build cross-platform apps with Flutter and React Native, and the REST APIs behind them with PHP, Laravel and MySQL. I've released apps on both Android and iOS.</p>
              <ul class="checks">
                <li>Design, development, deployment, optimisation and maintenance</li>
                <li>Servers, AWS hosting and domains, kept reliable and secure</li>
                <li>Clean, maintainable code that gets more efficient over time</li>
              </ul>
            </div>
          </div>
          <div class="stats" data-count>
            <div class="stat rv" style="--d:0s"><b>{{ counts.a }}+</b><span>Years of experience</span></div>
            <div class="stat rv" style="--d:.08s"><b>{{ counts.b }}+</b><span>Apps live on the stores</span></div>
            <div class="stat rv" style="--d:.16s"><b>{{ counts.c }}+</b><span>Projects delivered</span></div>
            <div class="stat rv" style="--d:.24s"><b>{{ counts.d }}+</b><span>Payment gateways integrated</span></div>
          </div>
        </div>
      </section>

      <!-- SKILLS -->
      <section id="skills" class="block">
        <div class="container">
          <div class="head rv"><span class="label">What I do</span><h2 class="title">Skills that take a product from <em>idea to store</em></h2></div>
          <div class="cards">
            <article v-for="(s, i) in skills" :key="s.t" class="svc rv" :class="'c' + (i + 1)" :style="{ '--d': (i % 3) * 0.08 + 's' }">
              <div class="ico"><svg viewBox="0 0 24 24" v-html="icons[s.ico]" /></div>
              <h3>{{ s.t }}</h3>
              <div class="tags"><span v-for="t in s.tags" :key="t" class="tag">{{ t }}</span></div>
            </article>
          </div>
          <p class="swipe">Swipe to see more →</p>
        </div>
      </section>

      <!-- JOURNEY -->
      <section id="journey" class="block dark">
        <div class="container">
          <div class="head rv"><span class="label">Experience</span><h2 class="title">My <em>journey</em> so far</h2></div>
          <div class="stack">
            <article v-for="(j, i) in jobs" :key="j.org" class="sc" :class="['k' + (i + 1), { open: openJob[j.org] }]" :style="{ '--i': i }">
              <div class="yr">{{ j.yr }}<small>{{ j.span }}</small></div>
              <div>
                <h3>{{ j.role }}</h3>
                <div class="org">{{ j.org }}</div>
                <ul><li v-for="p in j.points" :key="p">{{ p }}</li></ul>
                <button type="button" class="readmore" @click="openJob[j.org] = !openJob[j.org]">{{ openJob[j.org] ? 'Show less' : 'Read more' }}</button>
                <div class="tags"><span v-for="t in j.tags" :key="t" class="tag">{{ t }}</span></div>
              </div>
            </article>
          </div>
          <p class="swipe">Swipe to see more →</p>
        </div>
      </section>

      <!-- WORK -->
      <section id="work" class="block work-bg">
        <div class="container">
          <div class="head rv"><span class="label">Major projects</span><h2 class="title">A few of my <em>major apps</em></h2><p class="sub" style="margin-top:16px;font-size:1.1rem">A selection of the biggest things I've built. There are many more beyond these.</p></div>
          <div class="projects">
            <article v-for="(p, i) in shown" :key="p.name" class="proj rv" :class="i % 2 ? 'right' : 'left'" :style="{ '--d': (i % 2) * 0.1 + 's' }">
              <div class="vis" :style="{ '--h': p.h }"><div class="phone"><b>{{ p.icon }}</b></div></div>
              <div class="body">
                <span class="kind">{{ p.k }}</span>
                <h3>{{ p.name }} <span v-if="p.live" class="live">● Live</span></h3>
                <p>{{ p.text }}</p>
                <div class="tags"><span v-for="t in p.tags" :key="t" class="tag">{{ t }}</span></div>
                <div v-if="p.links.length" class="links"><a v-for="[l, u] in p.links" :key="u" :href="u" target="_blank" rel="noopener" class="btn small">{{ l }} ↗</a></div>
              </div>
            </article>
          </div>
          <p class="swipe">Swipe to see more →</p>
          <div class="more rv">
            <button class="btn" @click="toggleMore">{{ showAll ? 'Show fewer' : 'Show more apps (' + (work.length - 6) + ')' }}</button>
            <p>These are only my major apps. In total I've delivered 40+ projects and 20+ live apps across Srisoftwarez, FxCareer.eu and freelance work.</p>
          </div>
        </div>
      </section>

      <!-- EDUCATION -->
      <section id="education" class="block">
        <div class="container">
          <div class="head rv"><span class="label">Education</span><h2 class="title">Where it all <em>started</em></h2></div>
          <div class="edu rv">
            <div class="ico"><svg viewBox="0 0 24 24" v-html="icons.cap" /></div>
            <div>
              <h3>Bachelor of Computer Science</h3>
              <p>Sri Kaliswari College, Sivakasi · 2020 — 2023</p>
            </div>
            <div class="cgpa"><div><b>7.95</b><small>CGPA</small></div></div>
          </div>
        </div>
      </section>

      <!-- CONTACT -->
      <section id="contact" class="block contact-bg">
        <div class="container contact-grid">
          <div class="rv left">
            <span class="label">Contact</span>
            <h2 class="title">Let's build something <em>great</em> together</h2>
            <p class="lead">Have a project, a role, or a question about mobile apps and payments? Send a message and I'll get back to you.</p>
            <a :href="'mailto:' + EMAIL" class="mail">{{ EMAIL }}</a>
            <div class="contact-info">
              <div><i class="ci"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg></i>Sivakasi, Tamil Nadu, India</div>
              <a href="https://www.linkedin.com/in/iqarul" target="_blank" rel="noopener"><i class="ci"><svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" /></svg></i>linkedin.com/in/iqarul</a>
              <a href="https://github.com/iqarulx" target="_blank" rel="noopener"><i class="ci"><svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.15v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg></i>github.com/iqarulx</a>
              <a href="https://www.instagram.com/iq.arul/" target="_blank" rel="noopener"><i class="ci"><svg viewBox="0 0 24 24"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" /></svg></i>instagram.com/iq.arul</a>
            </div>
          </div>
          <form class="cform rv right" @submit.prevent="submit">
            <div class="row">
              <div class="field"><label for="n">Your name</label><input id="n" v-model="form.name" required minlength="2" maxlength="100" autocomplete="name" placeholder="Jane Doe"></div>
              <div class="field"><label for="e">Email</label><input id="e" v-model="form.email" type="email" required maxlength="150" autocomplete="email" placeholder="jane@company.com"></div>
            </div>
            <div class="field"><label for="s">Subject</label><input id="s" v-model="form.subject" maxlength="150" placeholder="Project enquiry"></div>
            <div class="field"><label for="m">Message</label><textarea id="m" v-model="form.message" required minlength="10" maxlength="4000" placeholder="Tell me about your project…" /></div>
            <input v-model="form.website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" name="website">
            <div v-if="status" class="notice" :class="status.ok ? 'ok' : 'err'" role="status">{{ status.text }}</div>
            <button class="btn primary" :disabled="sending">{{ sending ? 'Sending…' : 'Send message →' }}</button>
          </form>
        </div>
      </section>
    </main>

    <footer>
      <div class="container">
        <span>© {{ new Date().getFullYear() }} Arul Murugan · iqarul.dev</span>
        <span v-if="visitors !== null">Total visitors: {{ visitors.toLocaleString('en-IN') }}</span>
      </div>
    </footer>
  </div>
</template>
