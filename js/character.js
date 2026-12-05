(() => {
  const Character = {
    x: 254,
    y: 170,
    facing: 1,
    moving: false,
    lastStep: 0,
    blinkAt: 0,
    blinkFrame: false,
    draw(ctx, now, playing, reduced) {
      const seconds = now / 1000;
      const step = this.moving && !reduced ? Math.sin(seconds * 12) : 0;
      const bob = reduced ? 0 : (playing ? Math.round(Math.sin(seconds * 3.8)) : Math.round(Math.sin(seconds * 1.6) * .5));
      const x = Math.round(this.x), y = Math.round(this.y + bob);
      const px = (a,b,w,h,c) => { ctx.fillStyle=c; ctx.fillRect(x+a,y+b,w,h); };
      // Actual multi-pose pixel sprite: alternating legs, arm sway, blinking, and listening head tilt.
      const leg = Math.round(step * 3), arm = Math.round(step * 2);
      px(8,48,12,17,'#27263c'); px(26,48,12,17,'#27263c');
      px(6-leg,62,18,6,'#765057'); px(25+leg,62,19,6,'#765057');
      px(9,43,29,14,'#32334d'); px(4-arm,29,8,22,'#d38368'); px(35+arm,31,8,20,'#d38368');
      px(10,31,27,17,'#bd6f69'); px(15,35,17,5,'#e49372'); px(12,48,23,3,'#9b595f');
      px(13,15,24,19,'#e8ae81'); px(10,18,5,12,'#d69477'); px(35,18,5,12,'#d69477');
      // Hair and bangs
      px(12,10,26,8,'#302638'); px(9,14,5,17,'#302638'); px(36,13,5,15,'#302638'); px(17,7,17,5,'#443149'); px(18,19,5,3,'#38283a'); px(29,19,5,3,'#38283a');
      if (!(Math.floor(seconds*2.15)%8===0 && seconds%1<.12)) { px(17,23,3,3,'#342733');px(30,23,3,3,'#342733'); }
      px(22,29,9,2,'#a85e60');
      // Headphones, ear cushions gently pulse only to playback state (never audio analysis).
      const glow = playing && !reduced && Math.floor(seconds*2)%2===0;
      px(8,15,4,19,glow?'#ffc276':'#32303e'); px(8,22,5,8,glow?'#ffcf83':'#555063');
      px(36,15,4,19,glow?'#ffc276':'#32303e'); px(36,22,5,8,glow?'#ffcf83':'#555063');
      px(12,10,26,4,'#282634'); px(15,8,20,3,'#d7aa70');
      // Cable and portable player: visible continuous stepped cable.
      const cord='#eed294';px(40,31,2,38,cord);px(39,67,13,2,cord);px(50,67,2,9,cord);
      px(48,74,14,20,'#363348');px(50,76,10,14,'#a2b8a2');px(52,78,6,5,'#465b63');px(52,85,2,2,'#efd18e');px(57,85,2,2,'#efd18e');
      if (playing && !reduced) { ctx.fillStyle='#ffcb7c';ctx.globalAlpha=.35+Math.sin(seconds*4)*.12;ctx.fillRect(x+7,y+20,4,12);ctx.fillRect(x+37,y+20,4,12);ctx.globalAlpha=1; }
    }
  };
  window.RoomCharacter = Character;
})();
