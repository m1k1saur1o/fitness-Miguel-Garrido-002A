// Solo lo usa Jest: Vite compila la aplicación con su propio plugin de React.

// CommonJS no admite `import.meta.url`, presente en una dependencia de MSW.
function importMetaUrl({ template }) {
  const fileUrl = template.expression.ast`require('node:url').pathToFileURL(__filename).href`

  return {
    visitor: {
      MemberExpression(path) {
        if (path.matchesPattern('import.meta.url')) path.replaceWith(fileUrl)
      },
    },
  }
}

export default {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
  plugins: [importMetaUrl],
}
