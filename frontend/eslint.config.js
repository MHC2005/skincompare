import js from '@eslint/js'
import reactRefresh from 'eslint-plugin-react'

export default [
  js.configs.recommended,
  {
    files: ['**/*.jsx', '**/*.js'],
    plugins: { react: reactRefresh },
    languageOptions: { globals: { document: true, window: true } },
    rules: { 'no-unused-vars': 'warn' }
  }
]
