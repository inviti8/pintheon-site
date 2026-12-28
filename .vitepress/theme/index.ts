// The default VitePress theme in the admin page's own colours (style.css),
// plus the download buttons used on the download page.
import DefaultTheme from 'vitepress/theme'
import Downloads from './Downloads.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Downloads', Downloads)
  },
}
