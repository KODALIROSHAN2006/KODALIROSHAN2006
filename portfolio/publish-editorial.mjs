import { cp, rename, copyFile } from 'node:fs/promises';
await rename('dist/index.html','dist/studio.html');
await cp('editorial','dist',{recursive:true});
await copyFile('../assets/obsidian-gold/contribution-snapshot.json','dist/assets/contribution-snapshot.json');
