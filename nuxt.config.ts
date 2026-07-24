export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://templates.jvxiao.cn',
    name: 'Template Gallery',
    description: 'Browse 169 free HTML, Bootstrap and CSS website templates across 16 categories — portfolio, business, admin dashboards, restaurant, photography, and more. Live previews included.',
  },

  modules: [
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-schema-org',
  ],

  app: {
    head: {
      title: 'Template Gallery — 169 Free HTML, Bootstrap & CSS Templates',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Browse 169 free HTML, Bootstrap and CSS website templates across 16 categories. Portfolio, business, admin dashboards, restaurant, photography, and more — with live previews.' },
        { name: 'keywords', content: 'free HTML templates, Bootstrap templates, CSS templates, website templates, responsive templates, template gallery, web templates' },
        { name: 'author', content: 'Template Gallery' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: 'Template Gallery — 169 Free HTML, Bootstrap & CSS Templates' },
        { property: 'og:description', content: 'Browse 169 free HTML, Bootstrap and CSS website templates across 16 categories with live previews.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://templates.jvxiao.cn' },
        { property: 'og:site_name', content: 'Template Gallery' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Template Gallery — 169 Free HTML, Bootstrap & CSS Templates' },
        { name: 'twitter:description', content: 'Browse 169 free HTML, Bootstrap and CSS website templates across 16 categories with live previews.' },
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap',
        },
        { rel: 'canonical', href: 'https://templates.jvxiao.cn' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },

  nitro: {
    preset: 'vercel-static',
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'Template Gallery',
      url: 'https://templates.jvxiao.cn',
    },
  },
})
