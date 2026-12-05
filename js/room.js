(() => {
  const Room = {
    stars:Array.from({length:24},(_,i)=>({x:(i*83+21)%480,y:(i*47+12)%92,phase:i*.7,size:i%4===0?2:1})),
    draw(ctx,now,state) {
      const sec=now/1000, reduced=state.reduced;
      const r=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
      ctx.imageSmoothingEnabled=false;
      // Moonlit wall, block masonry and warm plank floor.
      r(0,0,480,214,'#392c42');r(0,0,480,7,'#594153');
      for(let y=8;y<210;y+=24){r(0,y,480,1,'#493747');for(let x=(y/24%2)*29;x<480;x+=58)r(x,y,1,24,'#493747');}
      r(0,209,480,111,'#614344');r(0,209,480,5,'#bd8061');
      for(let y=218;y<320;y+=21){r(0,y,480,1,'#815549');for(let x=(y/21%2)*35;x<480;x+=70)r(x,y,1,21,'#805248');}
      // Window, night sky, city silhouette, stars and moon.
      r(28,27,105,95,'#251f34');r(33,32,95,84,'#293752');
      this.stars.forEach((s,i)=>{const shine=reduced?1:(Math.sin(sec*1.8+s.phase)>-.1?1:.45);ctx.globalAlpha=shine;r(36+s.x%87,35+s.y%68,s.size,s.size,'#f9d79c');});ctx.globalAlpha=1;
      r(104,43,12,12,'#f1cb8b');r(108,43,8,12,'#293752');
      // Distant city blocks.
      [[35,88,10,20],[47,78,13,30],[63,86,9,22],[74,72,17,36],[95,83,12,25],[111,78,12,30]].forEach(([x,y,w,h],i)=>{r(x,y,w,h,i%2?'#38415a':'#30384f');for(let wy=y+4;wy<y+h-2;wy+=7)r(x+3,wy,2,2,'#e9b875');});
      r(79,30,3,85,'#d49a69');r(32,71,97,4,'#d49a69');r(25,118,111,5,'#815846');
      // Posters and snapshots: hand-drawn pixel shapes, no image dependencies.
      r(157,27,55,65,'#d2b18c');r(161,31,47,57,'#50455c');r(166,36,37,11,'#e58e78');r(166,49,37,9,'#7d748c');r(169,61,31,11,'#40586d');r(171,77,27,6,'#f0c487');
      r(230,33,36,50,'#c8af88');r(234,37,28,42,'#51435b');r(239,43,17,7,'#e7a576');r(239,54,18,16,'#647c7c');r(239,73,18,3,'#f2cd96');
      r(278,25,26,36,'#dbc19a');r(282,29,18,28,'#865e71');r(285,33,12,9,'#e9b779');r(285,45,12,9,'#596a7b');
      // Bed, quilt, pillow, blanket folds and a dropped book.
      r(27,174,184,63,'#302a3b');r(23,165,190,22,'#574153');r(30,170,181,17,'#e0c3a0');r(43,173,54,13,'#f0d7b3');r(29,185,176,42,'#765b76');
      r(38,192,42,12,'#9f7688');r(81,189,39,19,'#705a78');r(122,194,41,12,'#a47882');r(164,189,32,19,'#66536e');r(48,209,50,9,'#84647a');r(105,207,54,12,'#9c7182');r(161,210,29,9,'#72566d');
      r(29,228,190,10,'#48333b');r(43,237,10,17,'#3b2b35');r(194,237,10,17,'#3b2b35');
      // Books and a plant on the bedside crate.
      r(218,202,25,31,'#4e3940');r(221,195,22,8,'#a36b68');r(224,188,19,7,'#d2a16e');r(222,183,17,5,'#73807b');
      // Desk, monitor, lamp, books, stationery, mug and speakers.
      r(247,158,179,8,'#ac7655');r(252,166,10,51,'#68463f');r(414,166,10,51,'#68463f');
      r(271,122,60,36,'#252432');r(275,126,52,27,'#667b80');r(280,130,43,3,'#b7a786');r(284,137,26,3,'#b7a786');r(295,153,12,5,'#77707a');
      // Computer details / tiny music visual, not audio-reactive.
      r(279,131,5,4,'#edae77');r(288,140,21,3,'#d79578');r(316,130,8,14,'#7d94a0');
      r(344,144,4,15,'#dfba80');r(334,138,26,8,'#d8ae79');r(330,145,34,4,'#bb8d63');
      r(369,149,10,9,'#bd776a');r(371,145,6,5,'#e2bc8c');r(383,151,23,6,'#6a5669');r(387,145,16,6,'#9d7984');
      r(253,171,15,24,'#393447');r(256,174,9,15,'#6f7a82');r(253,199,15,4,'#bc8964');r(406,170,15,25,'#393447');r(409,173,9,15,'#6f7a82');r(406,199,15,4,'#bc8964');
      // Desk drawers and floor shadows.
      r(266,166,135,4,'#744a42');r(275,170,29,20,'#735044');r(309,170,29,20,'#735044');r(278,174,22,2,'#c08c65');r(312,174,22,2,'#c08c65');
      // Loose clothes, records and little floor mess.
      r(223,254,36,13,'#556773');r(232,247,26,9,'#78858a');r(209,265,54,10,'#aa6e70');r(274,273,51,7,'#d3a16f');r(279,267,43,6,'#796176');r(421,258,37,8,'#cf8a6c');r(427,251,31,7,'#dfb983');
      // Floor lamp and plant corner.
      r(458,152,4,73,'#d4a36f');r(444,147,30,8,'#e7bd82');r(449,141,20,7,'#f4d396');r(445,225,30,6,'#54383e');
      r(446,110,4,31,'#795340');r(435,132,27,9,'#a1665d');r(432,102,12,27,'#68836e');r(445,91,11,35,'#83a17b');r(458,103,10,28,'#587a68');
      // Vinyl cabinet and collection.
      window.RoomVinyl.draw(ctx,now,state.vinylHover,state.playing);
      // Ambient dust motes drift independently of playback.
      if(!reduced){for(let i=0;i<7;i++){const x=(i*71+Math.floor(sec*(3+i%3)*3))%480;const y=55+(i*43+Math.floor(sec*(2+i%4)*2))%185;ctx.globalAlpha=.25+((i%3)*.1);r(x,y,1,1,'#f8d69c');}ctx.globalAlpha=1;}
      // Main character is its own animated sprite layer.
      window.RoomCharacter.draw(ctx,now,state.playing,reduced);
      // Warm lamp pools are deliberately pixel-blocked, not gradients.
      const flicker=state.reduced?0:(Math.sin(sec*7)*.5+Math.sin(sec*3)*.5);
      ctx.globalAlpha=.08+flicker*.015;r(317,154,83,3,'#f5c27e');r(326,157,63,3,'#f5c27e');ctx.globalAlpha=1;
    }
  };
  window.RoomScene=Room;
})();
