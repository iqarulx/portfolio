export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  css: ['~/assets/main.css', '~/assets/admin.css'],
  app: {
    head: {
      title: 'Arul Murugan — Flutter, React Native & PHP Developer',
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Arul Murugan — mobile and backend developer from Sivakasi, India. Flutter, React Native, PHP, Laravel, REST APIs and AWS.' },
        { name: 'theme-color', content: '#fbf8f2' },
        { property: 'og:title', content: 'Arul Murugan — Mobile & Backend Developer' },
        { property: 'og:description', content: 'Flutter, React Native, PHP & Laravel. Apps live on Google Play and the App Store.' },
        { property: 'og:image', content: 'https://iqarul.dev/img/arul-hero.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '1200' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://iqarul.dev/img/arul-hero.jpg' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap' },
      ],
    },
  },
})
