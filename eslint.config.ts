import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import pluginVuePug from 'eslint-plugin-vue-pug'
import vueEslintParser from 'vue-eslint-parser'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,tsx,vue}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  // Vue Pug 配置 - 禁用高级语法
  {
    name: 'app/vue-pug-rules',
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueEslintParser,
      parserOptions: {
        templateTokenizer: {
          // template tokenizer for `<template lang="pug">`
          pug: 'vue-eslint-parser-template-tokenizer-pug',
        },
      },
    },
    plugins: {
      'vue-pug': pluginVuePug,
    },
    rules: {
      // 禁用 Pug 控制流语法 (if, for, mixins, includes, extends 等)
      'vue-pug/no-pug-control-flow': 'error',
    },
  },

  skipFormatting,
)
