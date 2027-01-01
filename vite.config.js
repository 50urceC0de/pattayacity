import {readFileSync,readdirSync} from 'node:fs'
// Pages serves the checked-in bundle. Vite always compiles the editable source.
export default {
  base: './',
  plugins: [{
    name: 'street-source',
    generateBundle(){
      for(const fileName of ['npc1-0.dat','npc1-1.dat',...readdirSync('.').filter(f=>/^npc[356]-\w+\.dat$/.test(f))]){
        this.emitFile({type:'asset',fileName,source:readFileSync(fileName)})
      }
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) { return html.replace(/src="\.\/street\.js(?:\?[^"]*)?"/, 'src="./main.ts"') }
    }
  }],
  build: { rollupOptions: { output: { entryFileNames: 'street.js' } } }
}
