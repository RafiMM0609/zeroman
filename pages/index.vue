<template>
  <div>
    <RooftopHero />
    <section id="projects" class="container featured">
      <div class="work-heading">
        <h2>{{ lang === 'id' ? 'Proyek pilihan' : 'Selected work' }}<span>.</span></h2>
        <NuxtLink to="/portfolio">{{ lang === 'id' ? 'Semua proyek' : 'All projects' }} ↗</NuxtLink>
      </div>
      <div class="work-grid">
        <NuxtLink v-for="item in featured" :key="item.id" :to="'/portfolio/' + item.id">
          <div class="preview">
            <img :src="item.images[0]" alt="" loading="lazy" width="600" height="375">
          </div>
          <h3>{{ translate(item, 'title') }} <span>↗</span></h3>
          <p>{{ item.tags[0] }} · {{ item.tags[1] }}</p>
        </NuxtLink>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="section" id="stats" style="padding-top: 0;">
      <div class="container">
        <div class="stats-grid reveal-group">
          <div 
            v-for="(stat, i) in (portfolio.stats || [])" 
            :key="i"
            class="stat-card"
            :data-reveal-step="i"
          >
            <div v-if="stat.icon" class="stat-icon-wrap">
              <i :class="`icon-${stat.icon}`"></i>
            </div>
            <span class="stat-number">
              {{ stat.number }}{{ stat.suffix }}
            </span>
            <span class="stat-label">
              {{ translate(stat, 'label') }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Ticker Section -->
    <div class="ticker-wrap">
      <div class="ticker-content">
        <!-- Duplicate items for seamless infinite scrolling loop -->
        <span 
          v-for="(item, i) in tickerItems" 
          :key="i" 
          class="ticker-item"
        >
          {{ item }}
        </span>
      </div>
    </div>

    <!-- Services Section -->
    <section class="section" id="services">
      <div class="container">
        <div class="section-header" data-reveal="rise">
          <div class="section-eyebrow" id="eyebrow-services">
            {{ translate(portfolio.sections, 'what_i_do') }}
          </div>
          <h2 class="section-title" id="title-services" v-html="translate(portfolio.sections, 'how_help')"></h2>
        </div>
        
        <div class="services-grid" id="services-grid">
          <div 
            v-for="(s, i) in (portfolio.services || [])" 
            :key="s.id" 
            class="service-card"
            data-spotlight
            data-reveal="settle"
            :data-reveal-step="i"
            :id="`service-${s.id}`"
          >
            <div class="service-icon-wrap">
              <i :class="`icon-${s.icon || 'zap'}`"></i>
            </div>
            <h3 class="service-title">{{ translate(s, 'title') }}</h3>
            <p class="service-subtitle">{{ translate(s, 'subtitle') }}</p>
            <p class="service-desc">{{ translate(s, 'desc') }}</p>
            <ul class="service-features">
              <li v-for="(f, idx) in translate(s, 'features')" :key="idx">
                {{ f }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="section" id="testimonials">
      <div class="container">
        <div class="section-header" data-reveal="rise">
          <div class="section-eyebrow" id="eyebrow-testimonials">
            {{ translate(portfolio.sections, 'client_stories') }}
          </div>
          <h2 class="section-title" id="title-testimonials" v-html="translate(portfolio.sections, 'what_clients_say')"></h2>
        </div>
        
        <div class="testimonials-grid" id="testimonials-grid">
          <div 
            v-for="(t, i) in (portfolio.testimonials || [])" 
            :key="t.id"
            class="testimonial-card"
            data-reveal="settle"
            :data-reveal-step="i"
          >
            <div class="testimonial-stars">
              <span v-for="n in (t.rating || 5)" :key="n">★</span>
            </div>
            <p class="testimonial-text">
              {{ translate(t, 'text') }}
            </p>
            <div class="testimonial-author">
              <div class="testimonial-avatar">{{ t.avatar }}</div>
              <div>
                <div class="testimonial-name">{{ t.name }}</div>
                <div class="testimonial-role">{{ t.role }} @ {{ t.company }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Banner Section -->
    <section class="section" style="padding-bottom: 2rem;">
      <div class="container">
        <div class="cta-banner" data-reveal="rise">
          <div class="cta-overlay" aria-hidden="true"></div>
          <div class="cta-content">
            <div class="section-eyebrow" id="cta-eyebrow" style="justify-content: center; margin-bottom: 20px;">
              {{ translate(portfolio.sections, 'ready_collab') }}
            </div>
            <h2 class="cta-title" id="cta-title" v-html="translate(portfolio.sections, 'cta_title')"></h2>
            <p class="cta-desc" id="cta-desc">
              {{ translate(portfolio.sections, 'cta_desc') }}
            </p>
            <NuxtLink to="/contact" class="btn-primary" id="cta-btn" style="display: inline-flex;">
              <span>{{ translate(portfolio.sections, 'cta_btn') }}</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useLanguage } from '~/composables/useLanguage'
import { useScrollReveal } from '~/composables/useScrollReveal'
import { useCardSpotlight } from '~/composables/useCardSpotlight'
import portfolioData from '~/public/data/portfolio.json'

const { translate, lang } = useLanguage()

// Dynamic SEO Head tags
const title = computed(() => {
  return lang.value === 'id'
    ? 'Zeroman (Mahrus) — Software Engineer & AI Architect'
    : 'Zeroman (Mahrus) — Software Engineer & AI Architect'
})

const description = computed(() => {
  return lang.value === 'id'
    ? 'Website resmi Zeroman (Mahrus) - Software Engineer & AI Architect. Layanan pengembangan aplikasi web kustom, sistem CRM, CMS, HRM, dan asisten AI pintar.'
    : 'Official website of Zeroman (Mahrus) - Software Engineer & AI Architect. Custom web applications, CRM, CMS, HRM systems, and intelligent AI agents.'
})

const keywords = computed(() => {
  return lang.value === 'id'
    ? 'Zeroman, Mahrus, Software Engineer, AI Architect, Jasa CRM, Pembuatan CMS, Sistem HRM, Web Developer, Asisten AI, Nuxt, Vue, Node.js, AI Agent'
    : 'Zeroman, Mahrus, Software Engineer, AI Architect, Custom CRM, CMS Development, HRM Systems, Web Developer, AI Assistant, Nuxt, Vue, Node.js, AI Agent'
})

const route = useRoute()

const canonicalUrl = computed(() => {
  const langQuery = route.query?.lang
  if (langQuery === 'en' || langQuery === 'id') {
    return `https://zeroman.my.id/?lang=${langQuery}`
  }
  return 'https://zeroman.my.id/'
})

useHead({
  title,
  htmlAttrs: {
    lang: computed(() => lang.value)
  },
  meta: [
    { name: 'description', content: description },
    { name: 'keywords', content: keywords },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: canonicalUrl },
    { property: 'og:image', content: 'https://zeroman.my.id/images/og-image.png' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: 'https://zeroman.my.id/images/og-image.png' }
  ],
  link: [
    { rel: 'canonical', href: canonicalUrl },
    { rel: 'alternate', hreflang: 'en', href: 'https://zeroman.my.id/?lang=en' },
    { rel: 'alternate', hreflang: 'id', href: 'https://zeroman.my.id/?lang=id' },
    { rel: 'alternate', hreflang: 'x-default', href: 'https://zeroman.my.id/' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify([
        {
          '@context': 'https://schema.org',
          '@type': 'Person',
          'name': 'Mahrus',
          'jobTitle': 'Software Engineer & AI Architect',
          'url': 'https://zeroman.my.id',
          'sameAs': [
            portfolioData.profile?.github,
            portfolioData.profile?.linkedin
          ].filter(Boolean),
          'description': 'Mahrus is a Software Engineer & AI Architect specializing in custom web applications and multi-agent AI systems.'
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          'name': 'zeroman',
          'url': 'https://zeroman.my.id/'
        }
      ])
    }
  ]
})

// Setup scroll reveal animation hook
useScrollReveal()

// Cursor spotlight for the service cards
useCardSpotlight()

const portfolio = portfolioData

const tickerItems = computed(() => {
  const items = translate(portfolioData, 'ticker_items') || []
  // Duplicate for infinite CSS animation loop
  return [...items, ...items]
})

const featured = ['flower-shop', 'secure-chatbot', 'employee-management']
  .map(id => portfolio.projects.find(project => project.id === id))
  .filter(Boolean)
</script>

<style scoped>
.featured { padding-block: 60px 80px; scroll-margin-top: var(--nav-h); }
.work-heading { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 28px; }
.work-heading h2 { font: 650 clamp(27px, 3vw, 46px)/1.1 var(--font-sans); letter-spacing: -.045em; }
.work-heading span,.work-heading a,.work-grid span { color: var(--accent-primary); }
a { text-decoration: none; }
.work-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.work-grid a { color: var(--text); }
.preview { overflow: hidden; border-radius: 16px; aspect-ratio: 1.6; background: var(--surface-1); }
.preview img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform .4s; }
.work-grid a:hover img { transform: scale(1.05); }
.work-grid h3 { display: flex; justify-content: space-between; gap: 10px; font: 600 21px/1.3 var(--font-sans); margin: 18px 0 8px; }
.work-grid p { color: var(--text-subtle); font-size: 15px; }
@media(max-width: 760px) {
  .featured { padding: 42px 6vw 56px; }
  .work-grid { grid-template-columns: 1fr; gap: 32px; }
  .work-heading a { font-size: 14px; }
}
</style>
