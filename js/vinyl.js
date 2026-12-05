(() => {
  const Vinyl = {
    bounds:{x:344,y:59,w:50,h:62},
    draw(ctx, now, hover, playing) {
      const lift=hover?7+Math.round(Math.sin(now/135)*2):0;
      const x=350, y=66-lift;
      ctx.fillStyle='#211b29';ctx.fillRect(337,55,111,75);
      ctx.fillStyle='#543846';ctx.fillRect(334,52,115,8);ctx.fillRect(339,60,106,5);
      ctx.fillStyle='#775044';ctx.fillRect(336,123,114,7);ctx.fillStyle='#ad7759';ctx.fillRect(334,130,118,5);
      // Other hand-drawn sleeves make this feel like a real little collection.
      const sleeves=[[343,64,'#647786'],[400,66,'#c17d6a'],[416,62,'#837092'],[429,68,'#b29a6d']];
      sleeves.forEach(([sx,sy,c],i)=>{ctx.fillStyle='#292431';ctx.fillRect(sx,sy,13,53);ctx.fillStyle=c;ctx.fillRect(sx+2,sy+3,9,43);ctx.fillStyle=i%2?'#f0c389':'#b8a0a9';ctx.fillRect(sx+4,sy+11,5,3);ctx.fillRect(sx+5,sy+20,4,3);});
      // Original, hand-built pixel interpretation: warm/cool horizontal currents, bold title, no remote assets.
      ctx.fillStyle='#e98770';ctx.fillRect(x,y,44,55);ctx.fillStyle='#f6bd81';ctx.fillRect(x,y,44,8);ctx.fillStyle='#d8757e';ctx.fillRect(x,y+8,44,8);ctx.fillStyle='#a26e88';ctx.fillRect(x,y+16,44,8);ctx.fillStyle='#69798d';ctx.fillRect(x,y+24,44,8);ctx.fillStyle='#485d78';ctx.fillRect(x,y+32,44,8);ctx.fillStyle='#354a68';ctx.fillRect(x,y+40,44,15);
      for(let i=0;i<5;i++){ctx.fillStyle=i%2?'#ffe0a2':'#f0b879';ctx.fillRect(x+3+i*8,y+5+(i%2)*2,2,2);ctx.fillRect(x+4+i*7,y+18+(i%3),2,3);}
      ctx.fillStyle='#29283b';ctx.fillRect(x+20,y+18,5,26);ctx.fillRect(x+16,y+24,13,3);ctx.fillRect(x+17,y+35,11,3);ctx.fillRect(x+20,y+41,5,3);
      if(hover){ctx.strokeStyle='#ffdc96';ctx.lineWidth=2;ctx.strokeRect(x-3,y-3,50,61);ctx.fillStyle='#ffdfa1';ctx.fillRect(x-6,y+58,56,2);}
      if(playing){ctx.fillStyle='#201c29';ctx.beginPath();ctx.arc(435,100,10,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#d5b9a2';ctx.lineWidth=1;ctx.beginPath();ctx.arc(435,100,6,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#d3a7a0';ctx.fillRect(433,98,4,4);}
      // Shelf vinyl spines and lower shelf clutter.
      ctx.fillStyle='#bb8a63';ctx.fillRect(337,139,112,5);ctx.fillStyle='#46313a';ctx.fillRect(343,144,3,15);ctx.fillRect(354,144,3,15);ctx.fillRect(372,144,3,15);ctx.fillRect(406,144,3,15);ctx.fillRect(419,144,3,15);ctx.fillStyle='#8c5660';ctx.fillRect(348,147,10,12);ctx.fillStyle='#64767a';ctx.fillRect(390,146,11,13);ctx.fillStyle='#d5ac7e';ctx.fillRect(427,145,12,14);
    },
    drawCover(canvas, rotation=0) {
      const c=canvas.getContext('2d');const s=canvas.width;c.imageSmoothingEnabled=false;
      c.fillStyle='#e98770';c.fillRect(0,0,s,s);
      const bands=['#f5bd80','#e87e79','#bf7182','#8e6d88','#65758a','#485e7a','#334b68'];
      bands.forEach((color,i)=>{c.fillStyle=color;c.fillRect(0,Math.floor(s*(.12+i*.105)),s,Math.ceil(s*.105));});
      // Small stars, turbulent vertical current and album lettering are individually pixel drawn.
      c.fillStyle='#ffe0a5';for(let i=0;i<42;i++){let x=(i*67+23)%s,y=(i*43+17)%s;c.fillRect(x,y,Math.max(2,Math.floor(s/80)),Math.max(2,Math.floor(s/80)));}
      c.fillStyle='#28283b';c.fillRect(s*.47,s*.29,s*.055,s*.39);c.fillRect(s*.42,s*.38,s*.16,s*.04);c.fillRect(s*.43,s*.51,s*.14,s*.04);c.fillRect(s*.47,s*.64,s*.06,s*.04);
      c.fillStyle='#fff0c7';c.font=`bold ${Math.floor(s*.075)}px monospace`;c.textAlign='center';c.fillText('TAME IMPALA',s/2,s*.88);c.font=`bold ${Math.floor(s*.085)}px monospace`;c.fillText('CURRENTS',s/2,s*.96);c.textAlign='start';
    }
  };
  window.RoomVinyl=Vinyl;
})();
