// Browser classic script. Load qrcode.js and art.js first.
window.PSVR2Label = (() => {
  'use strict';
  const art = new Image();
  art.src = labelArtwork;
  const ready = art.decode();
  const defaults = Object.freeze({layout:'multi', model:'CFI-ZVR1', serial:'A00000A0A00000000', origin:'Made in China'});
  async function paint(canvas, options = {}) {
    const {layout, model, serial, origin, overlay} = {...defaults, ...options};
    if (!['multi','edge','plain'].includes(layout)) throw Error('Unknown label layout.');
    if (typeof serial !== 'string' || !/^[0-9A-Za-z]{17}$/.test(serial))
      throw Error('Enter exactly 17 letters or digits without spaces.');
    if (model !== 'CFI-ZVR1') throw Error('Only headset model CFI-ZVR1 is documented here.');
    if (typeof origin !== 'string' || origin.length > 32) throw Error('Origin must be 0–32 characters.');
    await ready;
    const alpha = /^[0-9A-Z]+$/.test(serial);
    const qr = qrcode(alpha ? 1 : 2, 'M');
    qr.addData(serial, alpha ? 'Alphanumeric' : 'Byte');
    qr.make();
    const n = qr.getModuleCount();
    canvas.width = canvas.height = 2048;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#c7c6c1';
    // Fit ink bounds without browser-dependent baseline padding.
    function line(text, x, y, w, h) {
      if (!text.trim()) return;
      ctx.save();
      ctx.font = '120px Arial, "Liberation Sans", sans-serif';
      if ('letterSpacing' in ctx) ctx.letterSpacing = '6px';
      const m = ctx.measureText(text);
      ctx.translate(x,y);
      ctx.scale(w/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight), h/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));
      ctx.fillText(text, m.actualBoundingBoxLeft, m.actualBoundingBoxAscent);
      ctx.restore();
    }
    function symbol(x,y) {
      const px = alpha ? 12 : 10;
      for (let r=0; r<n; ++r) for (let c=0; c<n; ++c)
        if (qr.isDark(r,c)) ctx.fillRect(x+c*px, y+r*px, px, px);
    }
    if (layout === 'multi') {
      ctx.drawImage(art,0,0);
      line(origin,128,1354,650,70);
      line(serial,861,1354,1059,70);
      symbol(1024-(alpha ? 126 : 125),1462);
    } else {
      ctx.drawImage(art,0,282,2048,290,0,282,2048,290);
      if (layout === 'edge') {
        // Only the right edge of the second layout is legible. Leave the marks field unassigned.
        symbol(1668,748);
        line(origin,1270,1055,650,70);
        line(serial,736,1166,1059,70);
        ctx.drawImage(art,0,575,2048,103,64,1340,2048,103);
      } else {
        line(origin,699,745,650,70);
        line(serial,495,890,1059,70);
        symbol(1024-(alpha ? 126 : 125),1040);
      }
    }
    if (overlay) ctx.drawImage(overlay,0,0,2048,2048);
    return {layout,model,origin,serial,modules:n,ecc:'M'};
  }

  // Repack the dedicated PNG without appending an obsolete copy or re-exporting any geometry.
  async function repack(buffer, canvas) {
    const data = new DataView(buffer);
    const u32 = offset => data.getUint32(offset,true);
    if (u32(0)!==0x46546c67 || u32(4)!==2 || u32(8)!==buffer.byteLength || u32(16)!==0x4e4f534a) throw Error('Expected a GLB 2.0 file.');
    const start = 28+u32(12);
    const g = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,u32(12))));
    const mat = g.materials.find(m=>m.name==='Identity.Ink');
    if (!mat || g.buffers.length!==1 || u32(start-4)!==0x004e4942 || u32(start-8)+start!==buffer.byteLength)
      throw Error('Choose a PSVR2 R3.2 GLB from this release.');
    const image = g.images[g.textures[mat.pbrMetallicRoughness.baseColorTexture.index].source];
    const v = g.bufferViews[image.bufferView];
    if (!v || image.mimeType!=='image/png') throw Error('Missing embedded label.');
    const png = await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    const offset = v.byteOffset || 0;
    const align = n=>Math.ceil(n/4)*4;
    const old = align(v.byteLength), fresh = align(png.size), delta = fresh-old;
    for (const w of g.bufferViews) if (w.byteOffset>offset) w.byteOffset+=delta;
    v.byteLength = png.size;
    g.buffers[0].byteLength+=delta;
    const binSize = u32(start-8)+delta;
    const json = new TextEncoder().encode(JSON.stringify(g));
    const pad = new Uint8Array(align(json.length)-json.length).fill(32);
    const ints = (...a)=>new Uint32Array(a);
    return new Blob([ints(u32(0),2,28+align(json.length)+binSize,align(json.length),u32(16)),json,pad,
      ints(binSize,0x004e4942),buffer.slice(start,start+offset),png,new Uint8Array(fresh-png.size),
      buffer.slice(start+offset+old)],{type:'model/gltf-binary'});
  }
  return {defaults, paint, repack};
})();
