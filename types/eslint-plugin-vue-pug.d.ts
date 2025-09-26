declare module 'eslint-plugin-vue-pug' {
  import type { ESLint } from 'eslint'

  const plugin: Omit<ESLint.Plugin, 'configs'> & {
    configs: Record<string, unknown>
  }

  export default plugin
}
