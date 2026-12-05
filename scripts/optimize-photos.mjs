// Converts every photo in photos-src/ to WebP at 640/1280/2000 px (EXIF/GPS stripped),
// and writes src/data/gallery.json. Files named "cover*" are used for the cover only (not in the gallery).
import sharp from 'sharp';import {readdir,mkdir,writeFile} from 'node:fs/promises';import path from 'node:path';
const SRC='photos-src',OUT='public/photos',SIZES=[640,1280,2000];
await mkdir(OUT,{recursive:true});
const files=(await readdir(SRC)).filter(f=>/\.(jpe?g|png|webp|heic)$/i.test(f)).sort();
const gallery=[];
for(const f of files){
  const name=path.parse(f).name;
  const base=sharp(path.join(SRC,f)).rotate();            // apply orientation; no metadata is copied to outputs
  const {width,height}=await base.clone().toBuffer({resolveWithObject:true}).then(r=>r.info);
  for(const w of SIZES) await base.clone().resize({width:w,withoutEnlargement:true}).webp({quality:w>=2000?78:72}).toFile(path.join(OUT,`${name}-${w}.webp`));
  if(!name.startsWith('cover')) gallery.push({name,w:width,h:height});
  console.log('✓',f);
}
await writeFile('src/data/gallery.json',JSON.stringify(gallery,null,1));
console.log(gallery.length,'gallery photos');
