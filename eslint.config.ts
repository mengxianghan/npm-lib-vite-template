import antfu from '@antfu/eslint-config'

export default antfu(
  {
    formatters: {
      html: true,
      css: true,
      markdown: true,
      prettierOptions: {
        singleQuote: true,
        tabWidth: 2,
      },
    },
    typescript: true,
  },
)
