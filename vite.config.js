import {readFileSync,readdirSync} from 'node:fs'
// Pages serves the checked-in bundle. Vite always compiles the editable source.
export default {
  base: './',
  plugins: [{
    name: 'street-source',
    generateBundle(){
      for(const folder of readdirSync('assets')){
        for(const file of readdirSync('assets/'+folder)){
          if(!file.endsWith('.bin')&&!file.endsWith('.glb')&&!file.endsWith('.webp')&&!file.endsWith('.mp3'))continue
          const fileName='assets/'+folder+'/'+file
          this.emitFile({type:'asset',fileName,source:readFileSync(fileName)})
        }
      }
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) { return html.replace(/src="\.\/street\.js(?:\?[^"]*)?"/, 'src="./main.ts"') }
    }
  }],
  build: { rollupOptions: { output: { entryFileNames: 'street.js' } } }
}
