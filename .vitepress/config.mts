import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

// The Pintheon site: what it is, where to get it, and how every part of the
// system works.
export default withMermaid(
  defineConfig({
    title: 'Pintheon',
    description: 'Your own node for files, websites and data, served from a computer you own.',
    lang: 'en',
    // The admin page is dark by default; the site matches it (theme/style.css).
    appearance: 'force-dark',
    head: [['link', { rel: 'icon', type: 'image/png', href: '/logo.png' }]],
    mermaid: { theme: 'dark' },
    base: '/',
    cleanUrls: false,
    lastUpdated: true,
    srcExclude: ['node_modules/**', 'README.md', 'scripts/**'],

    themeConfig: {
      logo: '/logo.png',
      socialLinks: [{ icon: 'github', link: 'https://github.com/inviti8/pintheon' }],
      nav: [
        { text: 'Guide', link: '/guide/what-is-pintheon' },
        { text: 'How it works', link: '/system/overview' },
        { text: 'Reference', link: '/reference/key-api' },
        { text: 'Pricing', link: '/pricing' },
        { text: 'Download', link: '/download' },
      ],

      sidebar: [
        {
          text: 'Start here',
          items: [
            { text: 'What Pintheon is', link: '/guide/what-is-pintheon' },
            { text: 'How it compares', link: '/guide/compare' },
            { text: 'Download', link: '/download' },
            { text: 'Pricing', link: '/pricing' },
          ],
        },
        {
          text: 'Using your node',
          collapsed: false,
          items: [
            { text: 'Install and start', link: '/guide/install' },
            { text: 'Set up a node', link: '/guide/setup' },
            { text: 'Files', link: '/guide/files' },
            { text: 'Your homepage', link: '/guide/homepage' },
            { text: 'Databases', link: '/guide/databases' },
            { text: 'Pages that use a database', link: '/guide/linked-pages' },
            { text: 'Apps and agents', link: '/guide/apps-and-agents' },
            { text: 'Your own domain name', link: '/guide/custom-domain' },
            { text: 'Settings', link: '/guide/settings' },
            { text: 'The advanced section', link: '/guide/advanced' },
            { text: 'Keeping your node safe', link: '/guide/safety' },
          ],
        },
        {
          text: 'How it works',
          collapsed: false,
          items: [
            { text: 'The whole system', link: '/system/overview' },
            { text: 'The node', link: '/system/node' },
            { text: 'Metavinci', link: '/system/metavinci' },
            { text: 'The tunnel', link: '/system/tunnel' },
            { text: 'Agents', link: '/system/agents' },
            { text: 'Contracts and the collective', link: '/system/contracts' },
            { text: 'Security model', link: '/system/security' },
          ],
        },
        {
          text: 'Reference',
          collapsed: false,
          items: [
            { text: 'The key API', link: '/reference/key-api' },
            { text: 'The page script', link: '/reference/page-script' },
            { text: 'Column types', link: '/reference/column-types' },
            { text: 'Limits', link: '/reference/limits' },
            { text: 'Configuration', link: '/reference/configuration' },
          ],
        },
      ],

      outline: { level: [2, 3] },
      search: { provider: 'local' },
      docFooter: { prev: true, next: true },
      footer: { message: 'Pintheon\'s source code is public.', copyright: 'Heavymeta' },
    },
  }),
)
