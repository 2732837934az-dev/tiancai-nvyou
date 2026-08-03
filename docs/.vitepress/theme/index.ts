import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import './style.css'
import './overrides.css'
import './reader-overrides.css'
import './title-fit.css'
import './character-map.css'

export default {
  extends: DefaultTheme,
  Layout
}
