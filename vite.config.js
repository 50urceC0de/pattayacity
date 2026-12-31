// Pages serves the checked-in bundle. Vite always compiles the editable source.
export default {
  base: './',
  plugins: [{
    name: 'street-source',
    transformIndexHtml: {
      order: 'pre',
      handler(html) { return html.replace(/src="\.\/street\.js(?:\?[^"]*)?"/, 'src="./main.ts"') }
    }
  }],
  build: { rollupOptions: { output: { entryFileNames: 'street.js' } } }
}
