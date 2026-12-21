import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { deflateSync } from 'node:zlib';

// Generate small, dependency-free install icons for the PWA at build time.
function iconPng(size: number): Buffer {
  const crc = (data: Buffer) => {
    let c = 0xffffffff;
    for (const b of data) { c ^= b; for (let k=0;k<8;k++) c=(c>>>1)^((c&1)?0xedb88320:0); }
    return (c^0xffffffff)>>>0;
  };
  const chunk = (type: string, data: Buffer) => {
    const t=Buffer.from(type), len=Buffer.alloc(4), sum=Buffer.alloc(4);
    len.writeUInt32BE(data.length); sum.writeUInt32BE(crc(Buffer.concat([t,data])));
    return Buffer.concat([len,t,data,sum]);
  };
  const raw=Buffer.alloc((size*3+1)*size);
  for(let y=0;y<size;y++) for(let x=0;x<size;x++) {
    const a=(x+.5)/size-.5,b=(y+.5)/size-.5,d=Math.abs(a)+Math.abs(b),e=Math.max(Math.abs(a),Math.abs(b));
    let rgb=[17,16,27];
    if(e>.34&&e<.37) rgb=[185,139,72];
    if((d>.20&&d<.25)||(Math.abs(a)<.035&&Math.abs(b)<.15)||(Math.abs(b)<.035&&Math.abs(a)<.15)) rgb=[255,213,128];
    const i=y*(size*3+1)+1+x*3; raw[i]=rgb[0];raw[i+1]=rgb[1];raw[i+2]=rgb[2];
  }
  const ihdr=Buffer.alloc(13); ihdr.writeUInt32BE(size,0);ihdr.writeUInt32BE(size,4);ihdr[8]=8;ihdr[9]=2;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
}
export default defineConfig({
  plugins: [react(), {
    name: 'eternal-deck-install-icons',
    generateBundle(_options, bundle) {
      for (const size of [192,512]) this.emitFile({type:'asset',fileName:'app-icon-'+size+'.png',source:iconPng(size)});
      const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '../public');
      const files: string[] = [];
      const hash = createHash('sha256');
      const walk = (dir: string, prefix: string) => {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          const name = prefix + entry.name;
          if (entry.isDirectory()) walk(join(dir, entry.name), name + '/');
          else if (name !== 'sw.js' && name !== 'offline-assets.json') {
            files.push('/' + name.split('/').map(encodeURIComponent).join('/'));
            hash.update(name); hash.update(readFileSync(join(dir, entry.name)));
          }
        }
      };
      walk(root, '');
      for (const [name, item] of Object.entries(bundle)) {
        if (name === 'index.html') continue;
        files.push('/' + name);
        hash.update(name); hash.update(item.type === 'chunk' ? item.code : item.source);
      }
      files.push('/', '/app-icon-192.png', '/app-icon-512.png');
      this.emitFile({type:'asset',fileName:'offline-assets.json',source:JSON.stringify({version:hash.digest('hex').slice(0,16),urls:[...new Set(files)]})});
    },
    configureServer(server) {
      server.middlewares.use((req,res,next) => {
        const match = /^\/app-icon-(192|512)\.png$/.exec(req.url || '');
        if (!match) return next();
        res.setHeader('Content-Type','image/png'); res.end(iconPng(Number(match[1])));
      });
    }
  }],
  publicDir: '../public',
});
