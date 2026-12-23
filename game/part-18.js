strokeStyle='rgba(180,180,200,0.7)';ctx.lineWidth=2;ctx.setLineDash([2,2]);
  ctx.beginPath();ctx.arc(sx,sy,r+9,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
}
// HP bar
if(u.hp<u.maxHp||u.type==='hero'){
  const hpPct=Math.max(0,u.hp/u.maxHp);
  ctx.fillStyle='rgba(0,0,0,0.6)';ctx.fillRect(sx-15,sy-r-12,30,5);
  ctx.fillStyle=hpPct>0.4?'#66bb6a':hpPct>0.2?'#ffb300':'#ef5350';
  ctx.fillRect(sx-15,sy-r-12,30*hpPct,5);
  ctx.strokeStyle='rgba(255,255,255,0.25)';ctx.strokeRect(sx-15,sy-r-12,30,5);
}
if(u.carrying>0){ctx.fillStyle='#ffd54f';ctx.beginPath();ctx.arc(sx+r,sy-r+2,4,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();}
if(u.shield>0){ctx.strokeStyle='rgba(100,200,255,0.75)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx,sy,r+6,0,Math.PI*2);ctx.stroke();}
if((u.type==='medic'||u.type==='mindweaver')&&u.healTarget&&!u.healTarget.isDead){
  const tx=u.healTarget.x-camera.x,ty=u.healTarget.y-camera.y-T3.lift(u.healTarget.x,u.healTarget.y);
  ctx.strokeStyle=u.type==='mindweaver'?'rgba(186,104,200,0.7)':'rgba(100,255,150,0.65)';ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(tx,ty);ctx.stroke();
  ctx.fillStyle=u.type==='mindweaver'?'rgba(186,104,200,0.5)':'rgba(100,255,150,0.5)';
  ctx.beginPath();ctx.arc(tx,ty,5,0,Math.PI*2);ctx.fill();
}
}

function drawBuilding(b,sx,sy){
ctx.save();ctx.translate(sx,sy);
const selectedB=selected.includes(b);const col=b.owner.color;
if(!T3.active){ctx.fillStyle='rgba(0,0,0,0.3)';ctx.beginPath();ctx.ellipse(0,b.radius*0.6,b.radius*1.1,b.radius*0.4,0,0,Math.PI*2);ctx.fill();}
const _bspr = T3.active?{_3d:1}:Assets.spriteForBuilding(b);
if(_bspr){
  const t = performance.now()/1000;
  const race = b.owner && b.owner.race;
  // Brugholi: organic breathing (stronger scale pulse)
  let pulse = 1 + Math.sin(t*2 + (b.x||0)*0.01)*0.02;
  if(race==='brugholi'){
    pulse = 1 + Math.sin(t*1.6 + (b.x||0)*0.02)*0.06 + Math.sin(t*3.1)*0.02;
  }
  const sz = (b.radius||28)*2.2 * pulse;
  // production glow
  if(b.queue && b.queue.length){
    ctx.fillStyle='rgba(255,213,79,0.15)';
    ctx.beginPath();ctx.arc(0,0,sz*0.55,0,Math.PI*2);ctx.fill();
  }
  // Kami: purple mystique aura under sprite
  if(race==='kami'){
    const aura = 0.18 + Math.sin(t*2.2)*0.08;
    ctx.fillStyle='rgba(123,92,255,'+aura+')';
    ctx.beginPath();ctx.ellipse(0, sz*0.15, sz*0.42, sz*0.22, 0, 0, Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(180,140,255,'+(0.25+Math.sin(t*3)*0.1)+')';
    ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(0, 0, sz*0.48 + Math.sin(t*2)*3, 0, Math.PI*2);ctx.stroke();
  }
  // Brugholi: fleshy underglow
  if(race==='brugholi'){
    ctx.fillStyle='rgba(180,30,30,'+(0.12+Math.sin(t*1.6)*0.06)+')';
    ctx.beginPath();ctx.ellipse(0, sz*0.2, sz*0.4, sz*0.18, 0, 0, Math.PI*2);ctx.fill();
  }
  if(_bspr._3d){}else if(!Assets.safeDrawImage(ctx, _bspr, -sz/2, -sz/2, sz, sz)){ ctx.fillStyle=(b.owner&&b.owner.color)||'#666'; ctx.fillRect(-sz*0.35,-sz*0.35,sz*0.7,sz*0.7); }
  // Kami: soft violet tint overlay on building
  if(race==='kami'&&!_bspr._3d){
    ctx.globalAlpha = 0.12 + Math.sin(t*1.8)*0.04;
    ctx.fillStyle='#9b7bff';
    ctx.fillRect(-sz/2, -sz/2, sz, sz);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  const hpPct=b.hp/b.maxHp;
  ctx.fillStyle='rgba(0,0,0,0.55)';ctx.fillRect(sx-28,sy-(T3.active?b.radius*2.4:-b.radius-6),56,5);
  ctx.fillStyle=hpPct>0.4?'#66bb6a':hpPct>0.2?'#ffb300':'#ef5350';ctx.fillRect(sx-28,sy-(T3.active?b.radius*2.4:-b.radius-6),56*hpPct,5);
  if(selectedB){ctx.strokeStyle=T3.active?'#7CFC00':'#fff';ctx.lineWidth=2;if(T3.active){ctx.beginPath();ctx.ellipse(sx,sy+b.radius*0.2,b.radius*1.35,b.radius*0.75,0,0,6.283);ctx.stroke()}else ctx.strokeRect(sx-b.radius,sy-b.radius,b.radius*2,b.radius*2);}
  return;
}
ctx.fillStyle=col;ctx.strokeStyle=selectedB?'#fff':'rgba(255,255,255,0.35)';ctx.lineWidth=selectedB?3:1.6;
if(b.btype==='main'){
// base platform
ctx.fillRect(-b.radius*0.9,-b.radius*0.3,b.radius*1.8,b.radius*0.9);
ctx.strokeRect(-b.radius*0.9,-b.radius*0.3,b.radius*1.8,b.radius*0.9);
// tower
ctx.beginPath();ctx.moveTo(0,-b.radius*1.1);ctx.lineTo(b.radius*0.55,b.radius*0.15);ctx.lineTo(-b.radius*0.55,b.radius*0.15);ctx.closePath();ctx.fill();ctx.stroke();
ctx.fillStyle='rgba(255,255,255,0.2)';ctx.fillRect(-6,-b.radius*0.7,12,10);
}else if(b.btype==='supply'){
  ctx.beginPath();ctx.arc(0,0,b.radius*0.85,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,0.3)';ctx.fillRect(-8,-6,16,12);ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.strokeRect(-8,-6,16,12);
}else if(b.btype==='barracks'){
  ctx.fillRect(-b.radius*0.75,-b.radius*0.75,b.radius*1.5,b.radius*1.5);
  ctx.strokeRect(-b.radius*0.75,-b.radius*0.75,b.radius*1.5,b.radius*1.5);
  ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fillRect(-8,b.radius*0.2,16,b.radius*0.55);
  ctx.strokeStyle='#ddd';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(b.radius*0.4,-b.radius*0.75);ctx.lineTo(b.radius*0.4,-b.radius-6);ctx.stroke();
  ctx.beginPath();ctx.arc(b.radius*0.4,-b.radius-6,3,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();
}else if(b.btype==='armory'){
  ctx.fillRect(-b.radius*0.8,-b.radius*0.7,b.radius*1.6,b.radius*1.4);
  ctx.strokeRect(-b.radius*0.8,-b.radius*0.7,b.radius*1.6,b.radius*1.4);
  ctx.fillStyle='rgba(255,200,50,0.4)';ctx.fillRect(-6,-6,12,12);
}else if(b.btype==='garage'){
  ctx.fillRect(-b.radius*0.9,-b.radius*0.5,b.radius*1.8,b.radius);ctx.strokeRect(-b.radius*0.9,-b.radius*0.5,b.radius*1.8,b.radius);
  ctx.fillStyle='rgba(0,0,0,0.4)';ctx.fillRect(-b.radius*0.6,b.radius*0.1,b.radius*1.2,b.radius*0.35);
}else if(b.btype==='airport'){
  ctx.beginPath();ctx.moveTo(0,-b.radius);ctx.lineTo(b.radius,b.radius*0.6);ctx.lineTo(-b.radius,b.radius*0.6);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,0.25)';ctx.fillRect(-10,-4,20,8);
}else if(b.btype==='lab'){
  ctx.fillRect(-b.radius*0.7,-b.radius*0.7,b.radius*1.4,b.radius*1.4);
  ctx.strokeRect(-b.radius*0.7,-b.radius*0.7,b.radius*1.4,b.radius*1.4);
  ctx.fillStyle='rgba(171,71,188,0.45)';ctx.beginPath();ctx.arc(0,0,b.radius*0.35,0,Math.PI*2);ctx.fill();
}else if(b.btype==='launcher'){
  ctx.beginPath();ctx.moveTo(-b.radius*0.8,b.radius*0.5);ctx.lineTo(0,-b.radius);ctx.lineTo(b.radius*0.8,b.radius*0.5);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,100,100,0.35)';ctx.fillRect(-6,-2,12,10);
}else if(b.btype==='astralnexus'){
  ctx.beginPath();ctx.arc(0,0,b.radius*0.9,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.strokeStyle='rgba(206,147,216,0.8)';ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(0,0,b.radius*0.5,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='rgba(224,64,251,0.5)';ctx.beginPath();ctx.arc(0,0,6,0,Math.PI*2);ctx.fill();
}else if(b.btype==='etherealgate'){
  ctx.beginPath();ctx.moveTo(0,-b.radius);ctx.lineTo(b.radius*0.85,b.radius*0.4);ctx.lineTo(b.radius*0.4,b.radius*0.7);ctx.lineTo(-b.radius*0.4,b.radius*0.7);ctx.lineTo(-b.radius*0.85,b.radius*0.4);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(186,104,200,0.4)';ctx.fillRect(-8,-4,16,8);
}else if(b.btype==='evochamber'){
  ctx.fillRect(-b.radius*0.75,-b.radius*0.65,b.radius*1.5,b.radius*1.3);
  ctx.strokeRect(-b.radius*0.75,-b.radius*0.65,b.radius*1.5,b.radius*1.3);
  ctx.fillStyle='rgba(183,28,28,0.5)';ctx.beginPath();ctx.arc(0,0,b.radius*0.35,0,Math.PI*2);ctx.fill();
}else if(b.btype==='creepspire'){
  ctx.beginPath();ctx.moveTo(0,-b.radius*1.1);ctx.lineTo(b.radius*0.7,b.radius*0.5);ctx.lineTo(-b.radius*0.7,b.radius*0.5);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(100,0,0,0.4)';ctx.fillRect(-6,0,12,b.radius*0.4);
}else if(b.btype==='reactor'){
  ctx.fillRect(-b.radius*0.85,-b.radius*0.7,b.radius*1.7,b.radius*1.4);
  ctx.strokeRect(-b.radius*0.85,-b.radius*0.7,b.radius*1.7,b.radius*1.4);
  ctx.fillStyle='rgba(255,200,50,0.5)';ctx.beginPath();ctx.arc(0,0,b.radius*0.4,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffeb3b';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText('☢',0,4);
}else{ // defense turret
  ctx.beginPath();ctx.arc(0,0,b.radius,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.strokeStyle='#eee';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-b.radius-9);ctx.stroke();
  ctx.fillStyle='#ccc';ctx.beginPath();ctx.arc(0,-b.radius-9,3.5,0,Math.PI*2);ctx.fill();
}
const hpPct=b.hp/b.maxHp;
ctx.fillStyle='rgba(0,0,0,0.55)';ctx.fillRect(-28,b.radius+6,56,5);
ctx.fillStyle=hpPct>0.4?'#66bb6a':hpPct>0.2?'#ffb300':'#ef5350';ctx.fillRect(-28,b.radius+6,56*hpPct,5);
if(b.queue&&b.queue.length>0){
  ctx.fillStyle='#fff';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillText('⚙'+b.queue.length,0,-b.radius-14);
  // production progress
  if(b.produceTimer>0 && b.queue[0]){
    const def=RACES[b.owner.race][b.queue[0]];
    if(def&&def.time){
      const pct=Math.min(1,b.produceTimer/def.time);
      ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fillRect(-20,-b.radius-8,40,4);
      ctx.fillStyle='#4fc3f7';ctx.fillRect(-20,-b.radius-8,40*pct,4);
    }
  }
}
if(b.eggs&&b.eggs.length>0){
  ctx.fillStyle='#ef9a9a';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillText('🥚'+b.eggs.length,0,-b.radius-14);
  // average egg progress
  let avg=0;b.eggs.forEach(e=>{avg+=e.progress/e.time;});avg/=b.eggs.length;
  ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fillRect(-20,-b.radius-8,40,4);
  ctx.fillStyle='#ef5350';ctx.fillRect(-20,-b.radius-8,40*avg,4);
}
// Burn stacks / scorched
if(b.burnStacks && b.burnStacks > 0){
  ctx.strokeStyle='rgba(255,80,0,0.6)';ctx.lineWidth=2;
  ctx.strokeRect(-b.radius*0.85,-b.radius*0.85,b.radius*1.7,b.radius*1.7);
  ctx.fillStyle='#ff6d00';ctx.font='bold 10px sans-serif';ctx.textAlign='center';
  ctx.fillText('🔥'+b.burnStacks, 0, b.radius+18);
}
if(b.cannotRepair){
  ctx.fillStyle='rgba(180,40,0,0.35)';
  ctx.fillRect(-b.radius,-b.radius,b.radius*2,b.radius*2);
  ctx.fillStyle='#ef5350';ctx.font='bold 9px sans-serif';ctx.textAlign='center';
  ctx.fillText('SCORCHED', 0, -b.radius-6);
}
ctx.restore();
}

function drawPlanetTerrain(viewW,viewH){
  const theme = PLANET_THEMES[currentPlanet] || PLANET_THEMES.earth;
  const planet = currentPlanet || 'earth';

  // Subtle base gradient (fallback + depth)
  const grd=ctx.createLinearGradient(0,0,0,viewH);
  grd.addColorStop(0, theme.bgTop);
  grd.addColorStop(0.55, theme.bgMid);
  grd.addColorStop(1, theme.bgBot);
  ctx.fillStyle=grd;ctx.fillRect(0,0,viewW,viewH);

  // Real locked terrain tile (repeating, camera-scrolled)
  const tile = (typeof TerrainLoader!=='undefined') ? TerrainLoader.getTile(planet) : null;
  if(tile && (tile.complete || tile.naturalWidth || tile.width)){
    try{
      const TILE = (tile.width || tile.naturalWidth || 384);
      const pat = ctx.createPattern(tile, 'repeat');
      if(pat){
        ctx.save();
        // Scroll so world stays stable relative to camera
        const ox = -((camera.x % TILE) + TILE) % TILE;
        const oy = -((camera.y % TILE) + TILE) % TILE;
        ctx.translate(ox, oy);
        ctx.fillStyle = pat;
        ctx.globalAlpha = 1;
        ctx.fillRect(0, 0, viewW + TILE * 2, viewH + TILE * 2);
        ctx.restore();
      }
    }catch(e){
      // fallback already drawn gradient
    }
  } else {
    // Lightweight fallback while image decodes: soft noise patches (no big circles)
    const STEP=48;
    const x0=Math.floor(camera.x/STEP)-1, y0=Math.floor(camera.y/STEP)-1;
    const x1=Math.ceil((camera.x+viewW)/STEP)+1, y1=Math.ceil((camera.y+viewH)/STEP)+1;
    const cols = theme.groundPatches || ['#333','#444','#555'];
    for(let ty=y0;ty<=y1;ty++){
      for(let tx=x0;tx<=x1;tx++){
        const n = ((tx*73856093)^(ty*19349663))>>>0;
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = cols[n % cols.length];
        const px = tx*STEP - camera.x, py = ty*STEP - camera.y;
        ctx.fillRect(px, py, STEP+1, STEP+1);
      }
    }
    ctx.globalAlpha = 1;
  }

  // Very sparse planet-specific accents only (no ellipse carpet)
  const STEP=72;
  const x0=Math.floor(camera.x/STEP)-1, y0=Math.floor(camera.y/STEP)-1;
  const x1=Math.ceil((camera.x+viewW)/STEP)+1, y1=Math.ceil((camera.y+viewH)/STEP)+1;
  for(let ty=y0;ty<=y1;ty++){
    for(let tx=x0;tx<=x1;tx++){
      const seed = ((tx*73856093)^(ty*19349663))>>>0;
      const v = (seed%1000)/1000;
      const px = tx*STEP - camera.x + STEP*0.5;
      const py = ty*STEP - camera.y + STEP*0.5;
      if(planet==='earth' && v>0.93){
        ctx.globalAlpha=0.45; ctx.fillStyle='#39ff14';
        ctx.beginPath(); ctx.arc(px,py,6+(seed%5),0,Math.PI*2); ctx.fill();
      } else if(planet==='qiraji' && v>0.94){
        ctx.globalAlpha=0.35; ctx.fillStyle='#1a0a05';
        ctx.beginPath(); ctx.moveTo(px,py-5); ctx.lineTo(px+6,py+4); ctx.lineTo(px-6,py+4); ctx.fill();
      } else if(planet==='mahala' && v>0.92){
        ctx.globalAlpha=0.5; ctx.fillStyle='#40e0ff';
        ctx.beginPath(); ctx.arc(px,py,3+(seed%3),0,Math.PI*2); ctx.fill();
      } else if(planet==='zygar' && v>0.93){
        ctx.globalAlpha=0.4; ctx.fillStyle='#aa1111';
        ctx.beginPath(); ctx.ellipse(px,py,8+(seed%4),4,0,0,Math.PI*2); ctx.fill();
      }
    }
  }
  ctx.globalAlpha = 1;
}


function draw(){
const _hi=(typeof hudInsets==='function'?hudInsets():{top:document.getElementById('topBar').offsetHeight||42,bot:document.getElementById('bottomBar').offsetHeight||78});const top=_hi.top,bot=_hi.bot;
const _screenW=window.innerWidth,_screenH=window.innerHeight-top-bot; const _VS=viewScale();
ctx.clearRect(0,0,_screenW,_screenH); ctx.save(); ctx.scale(1/_VS,1/_VS);
const viewW=_screenW*_VS, viewH=_screenH*_VS;
// Planet-specific terrain
if(!T3.render(_screenW,_screenH)) drawPlanetTerrain(viewW, viewH);
// resources (sprite-based)
resources.forEach(r=>{
const sx=r.x-camera.x,sy=r.y-camera.y-T3.lift(r.x,r.y);if(sx<-60||sy<-60||sx>viewW+60||sy>viewH+60)return;
const spr=Assets.spriteForResource(r);
const sz=(r.radius||20)*2.4;
if(T3.active){/* drawn in 3D */}
else if(spr && spr.complete){
  if(!Assets.safeDrawImage(ctx, spr, sx-sz/2, sy-sz/2, sz, sz)){ ctx.fillStyle=r.type==='minerals'?'#4fc3f7':'#ffd54f'; ctx.beginPath();ctx.arc(sx,sy,sz*0.35,0,Math.PI*2);ctx.fill(); }
} else if(r.type==='minerals'){
  ctx.fillStyle='#1a3a4a';ctx.beginPath();ctx.moveTo(sx,sy-r.radius-4);ctx.lineTo(sx+r.radius+2,sy+r.radius*0.6);ctx.lineTo(sx-r.radius-2,sy+r.radius*0.6);ctx.closePath();ctx.fill();
  ctx.fillStyle='#4fc3f7';ctx.beginPath();ctx.moveTo(sx,sy-r.radius);ctx.lineTo(sx+r.radius*0.7,sy+r.radius*0.35);ctx.lineTo(sx-r.radius*0.7,sy+r.radius*0.35);ctx.closePath();ctx.fill();
} else {
  const g=ctx.createRadialGradient(sx,sy,2,sx,sy,r.radius+4);g.addColorStop(0,'#ffe082');g.addColorStop(0.6,'#ffb300');g.addColorStop(1,'#ff8f00');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(sx,sy,r.radius,0,Math.PI*2);ctx.fill();
}
if(T3.active)return;const pct=r.amount/Math.max(1,r.maxAmount);
ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fillRect(sx-16,sy+r.radius+5,32,4);
ctx.fillStyle=r.type==='minerals'?'#4fc3f7':'#ffd54f';ctx.fillRect(sx-16,sy+r.radius+5,32*pct,4);
});
// buildings
for(let i=0;i<buildings.length;i++){
  const b=buildings[i];
  if(b.isDead) continue;
  const sx=b.x-camera.x,sy=b.y-camera.y-T3.lift(b.x,b.y);
  if(sx<-90||sy<-90||sx>viewW+90||sy>viewH+90) continue;
  drawBuilding(b,sx,sy);
}
// units
for(let i=0;i<units.length;i++){
  const u=units[i];
  if(u.isDead) continue;
  const sx=u.x-camera.x,sy=u.y-camera.y-T3.lift(u.x,u.y);
  if(sx<-40||sy<-40||sx>viewW+40||sy>viewH+40) continue;
  if(!u.isAir&&((u._occT=(u._occT||0)-1)<0)){u._occT=8;u._occ=T3.occluded(u.x,u.y,u.radius||14)}
  if(u._occ&&!u.isAir){ctx.save();ctx.globalAlpha=0.35;drawUnit(u,sx,sy);ctx.restore();ctx.strokeStyle=u.owner.color;ctx.globalAlpha=0.8;ctx.setLineDash([3,3]);ctx.beginPath();ctx.arc(sx,sy,(u.radius||12)+4,0,6.283);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
  else drawUnit(u,sx,sy);
}
// pending build ghost
if(pendingBuild){ctx.strokeStyle='rgba(79,195,247,0.75)';ctx.lineWidth=2;ctx.setLineDash([7,5]);ctx.strokeRect(pointer.worldX-camera.x-26,pointer.worldY-camera.y-T3.lift(pointer.worldX,pointer.worldY)-26,52,52);ctx.setLineDash([]);ctx.fillStyle='rgba(79,195,247,0.12)';ctx.fillRect(pointer.worldX-camera.x-26,pointer.worldY-camera.y-T3.lift(pointer.worldX,pointer.worldY)-26,52,52)}
// Rally placement ghost
if(pendingRally){
  ctx.strokeStyle='rgba(255,213,79,0.9)';ctx.lineWidth=2;ctx.setLineDash([5,4]);
  ctx.beginPath();ctx.arc(pointer.worldX-camera.x,pointer.worldY-camera.y-T3.lift(pointer.worldX,pointer.worldY),18,0,Math.PI*2);ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle='rgba(255,213,79,0.25)';
  ctx.beginPath();ctx.arc(pointer.worldX-camera.x,pointer.worldY-camera.y-T3.lift(pointer.worldX,pointer.worldY),18,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffd54f';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText('🚩', pointer.worldX-camera.x, pointer.worldY-camera.y-T3.lift(pointer.worldX,pointer.worldY)+5);
}
// Draw existing rally flags for selected production buildings
selected.forEach(s=>{
  if(s.btype && s.rallyX!=null && s.rallyY!=null && !s.isDead){
    const rx=s.rallyX-camera.x, ry=s.rallyY-camera.y-T3.lift(s.rallyX,s.rallyY);
    ctx.fillStyle='rgba(255,213,79,0.85)';
    ctx.beginPath();ctx.arc(rx,ry,10,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke();
    ctx.fillStyle='#ffd54f';ctx.font='bold 14px sans-serif';ctx.textAlign='center';
    ctx.fillText('🚩', rx, ry+4);
    // line from building to rally
    const bx=s.x-camera.x, by=s.y-camera.y-T3.lift(s.x,s.y);
    ctx.strokeStyle='rgba(255,213,79,0.45)';ctx.lineWidth=1.5;ctx.setLineDash([4,4]);
    ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(rx,ry);ctx.stroke();ctx.setLineDash([]);
  }
});
// Malfunction zone (red static / electrical jam)
if(window.malfunctionZone){
  const z = window.malfunctionZone;
  const zx = z.x - camera.x, zy = z.y-camera.y-T3.lift(z.x,z.y);
  ctx.fillStyle = 'rgba(200,30,40,0.16)';
  ctx.beginPath(); ctx.arc(zx, zy, z.r, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = 'rgba(239,83,80,0.65)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(zx, zy, z.r, 0, Math.PI*2); ctx.stroke();
  // electrical arcs / static noise ticks
  ctx.strokeStyle = 'rgba(255,120,100,0.55)'; ctx.lineWidth = 1.5;
  for(let i=0;i<10;i++){
    const a = (i/10)*Math.PI*2 + gameTime*3;
    const rr = z.r * (0.4 + (i%3)*0.18);
    const x1 = zx + Math.cos(a)*rr, y1 = zy + Math.sin(a)*rr;
    const x2 = zx + Math.cos(a+0.3)*(rr+12+Math.sin(gameTime*8+i)*6);
    const y2 = zy + Math.sin(a+0.3)*(rr+12+Math.cos(gameTime*7+i)*6);
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  }
  // glitch squares
  ctx.fillStyle='rgba(255,60,40,0.25)';
  for(let i=0;i<5;i++){
    const a=gameTime*2+i*1.3;
    const rx=zx+Math.cos(a)*z.r*0.55, ry=zy+Math.sin(a)*z.r*0.55;
    ctx.fillRect(rx-4,ry-3,8,6);
  }
}
// Mines (owner sees them; enemies only with detection)
if(mines.length){
  const p=players.find(pl=>pl.isPlayer);
  for(let i=0;i<mines.length;i++){
    const m=mines[i];
    if(!p) continue;
    if(m.owner!==p && !hasDetectionNear(p,m,150)) continue;
    const mx=m.x-camera.x, my=m.y-camera.y-T3.lift(m.x,m.y);
    if(mx<-20||my<-20||mx>viewW+20||my>viewH+20) continue;
    ctx.fillStyle='rgba(80,80,80,0.9)';
    ctx.beginPath();ctx.arc(mx,my,8,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#ffb300';ctx.lineWidth=1.5;ctx.stroke();
  }
}
// Bombs
bombs.forEach(b=>{
  if(b.detonated) return;
  const bx=b.x-camera.x, by=b.y-camera.y-T3.lift(b.x,b.y);
  ctx.fillStyle=b.dud?'#555':'#c62828';
  ctx.beginPath();ctx.arc(bx,by,10,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle=b.dud?'#888':'#fff';ctx.lineWidth=2;ctx.stroke();
  if(!b.dud){ ctx.fillStyle='#fff';ctx.font='bold 9px sans-serif';ctx.textAlign='center';ctx.fillText('B',bx,by+3); }
});
// Jammer smoke
jammers.forEach(j=>{
  const jx=j.x-camera.x, jy=j.y-camera.y-T3.lift(j.x,j.y);
  ctx.fillStyle='rgba(180,180,200,0.25)';
  ctx.beginPath();ctx.arc(jx,jy,j.r,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(150,150,180,0.5)';ctx.lineWidth=2;ctx.setLineDash([6,4]);
  ctx.beginPath();ctx.arc(jx,jy,j.r,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
});
// Nuke incoming marker + FALLING BOMB visual
nukes.forEach(n=>{
  const nx=n.x-camera.x, ny=n.y-camera.y-T3.lift(n.x,n.y);
  // ground target ring
  ctx.strokeStyle='rgba(255,50,0,0.85)';ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(nx,ny,n.r,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='rgba(255,0,0,0.12)';ctx.beginPath();ctx.arc(nx,ny,n.r,0,Math.PI*2);ctx.fill();
  // pulsing inner ring
  const pulseR = n.r * (0.35 + 0.15*Math.sin(gameTime*6));
  ctx.strokeStyle='rgba(255,180,0,0.7)';ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(nx,ny,pulseR,0,Math.PI*2);ctx.stroke();
  // countdown text
  ctx.fillStyle='#ff1744';ctx.font='bold 15px sans-serif';ctx.textAlign='center';
  ctx.fillText('☢ '+Math.ceil(n.timer)+'s', nx, ny+4);
  // === FALLING NUCLEAR BOMB from sky ===
  // timer goes 10→0; bomb starts high and descends
  const fallPct = 1 - Math.max(0, Math.min(1, n.timer / 10)); // 0 at start, 1 at impact
  const startY = ny - 420; // high above camera view
  const bombY = startY + (ny - startY) * fallPct;
  const bombX = nx + Math.sin(fallPct * Math.PI * 2) * 8; // slight wobble
  // smoke / vapor trail
  for(let i=0;i<8;i++){
    const ty = bombY - i*14 - 10;
    const ta = (1 - i/8) * (0.25 + fallPct*0.35);
    ctx.fillStyle='rgba(180,180,180,'+ta+')';
    ctx.beginPath();ctx.arc(bombX + Math.sin(i+gameTime)*3, ty, 6+i*1.2, 0, Math.PI*2);ctx.fill();
  }
  // bomb body
  ctx.save();
  ctx.translate(bombX, bombY);
  ctx.rotate(0.15 + Math.sin(gameTime*3)*0.05);
  // fins
  ctx.fillStyle='#555';
  ctx.beginPath();ctx.moveTo(-10,8);ctx.lineTo(-16,18);ctx.lineTo(-4,14);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(10,8);ctx.lineTo(16,18);ctx.lineTo(4,14);ctx.closePath();ctx.fill();
  // main cylinder
  ctx.fillStyle='#333';
  ctx.beginPath();ctx.ellipse(0,0,9,16,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#c62828';
  ctx.beginPath();ctx.ellipse(0,-10,7,6,0,0,Math.PI*2);ctx.fill();
  // radiation symbol
  ctx.fillStyle='#ffeb3b';ctx.font='bold 11px sans-serif';ctx.textAlign='center';
  ctx.fillText('☢', 0, 4);
  // nose tip glow as it nears
  if(fallPct>0.7){
    ctx.fillStyle='rgba(255,200,50,'+(fallPct-0.7)*2+')';
    ctx.beginPath();ctx.arc(0,18,4+(fallPct-0.7)*10,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
});
// Nuclear detonation flash + mushroom
if(window.nukeFlash){
  const f=window.nukeFlash;
  const fx=f.x-camera.x, fy=f.y-camera.y-T3.lift(f.x,f.y);
  const alpha=Math.max(0,f.timer/1.5);
  // white-hot core
  ctx.fillStyle='rgba(255,255,220,'+(0.7*alpha)+')';
  ctx.beginPath();ctx.arc(fx,fy,f.r*0.35*(1.1-alpha*0.2),0,Math.PI*2);ctx.fill();
  // orange fireball
  ctx.fillStyle='rgba(255,160,40,'+(0.5*alpha)+')';
  ctx.beginPath();ctx.arc(fx,fy,f.r*(1.1-alpha*0.25),0,Math.PI*2);ctx.fill();
  // outer shockwave ring
  ctx.strokeStyle='rgba(255,100,20,'+(0.6*alpha)+')';ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(fx,fy,f.r*(1.3-alpha*0.4),0,Math.PI*2);ctx.stroke();
  // mushroom stem
  if(alpha>0.3){
    ctx.fillStyle='rgba(80,80,80,'+(0.35*alpha)+')';
    ctx.fillRect(fx-12, fy-f.r*0.9, 24, f.r*0.9);
    ctx.beginPath();ctx.ellipse(fx, fy-f.r*0.95, 40+20*alpha, 18, 0, 0, Math.PI*2);ctx.fill();
  }
}
// pending skill ghost
if(pendingSkill){
  ctx.strokeStyle='rgba(255,180,0,0.7)';ctx.lineWidth=2;ctx.setLineDash([6,4]);
  const pr = pendingSkill.type==='jammer'?100:(pendingSkill.type==='nukeMark'?150:20);
  ctx.beginPath();ctx.arc(pointer.worldX-camera.x,pointer.worldY-camera.y-T3.lift(pointer.worldX,pointer.worldY),pr,0,Math.PI*2);ctx.stroke();
  ctx.setLineDash([]);
}
// Infestation blood rain zone (gore pulse)
if(window.infestationZone){
  const z = window.infestationZone;
  const zx = z.x - camera.x, zy = z.y-camera.y-T3.lift(z.x,z.y);
  const pulse = 0.12 + 0.06*Math.sin(gameTime*4);
  ctx.fillStyle = 'rgba(120,0,0,'+pulse+')';
  ctx.beginPath(); ctx.arc(zx, zy, z.r, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = 'rgba(183,28,28,0.65)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(zx, zy, z.r, 0, Math.PI*2); ctx.stroke();
  // outer pulse ring
  ctx.strokeStyle = 'rgba(239,83,80,'+(0.35+0.2*Math.sin(gameTime*5))+')'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(zx, zy, z.r*(1.05+0.03*Math.sin(gameTime*3)), 0, Math.PI*2); ctx.stroke();
  // blood drops
  ctx.fillStyle='rgba(180,20,20,0.7)';
  for(let i=0;i<12;i++){
    const a = (i/12)*Math.PI*2 + gameTime;
    const rr = z.r * (0.3 + (i%3)*0.2);
    ctx.beginPath();ctx.arc(zx+Math.cos(a)*rr, zy+Math.sin(a)*rr, 2.5, 0, Math.PI*2);ctx.fill();
  }
}
// Infest eggs
eggs.forEach(e=>{
  const ex=e.x-camera.x, ey=e.y-camera.y-T3.lift(e.x,e.y);
  if(ex<-30||ey<-30||ex>viewW+30||ey>viewH+30) return;
  ctx.fillStyle='#5d1a1a';
  ctx.beginPath();ctx.ellipse(ex,ey,12,9,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#ef5350';ctx.lineWidth=1.5;ctx.stroke();
  // pulse
  const pct = 1 - e.timer/5;
  ctx.fillStyle='rgba(239,83,80,'+(0.3+pct*0.4)+')';
  ctx.beginPath();ctx.ellipse(ex,ey,12*pct,9*pct,0,0,Math.PI*2);ctx.fill();
});
// Psychic Fire zone (purple expanding mushroom wave)
if(window.psychicFireZone){
  const z = window.psychicFireZone;
  z.timer -= 0.016;
  const zx = z.x - camera.x, zy = z.y-camera.y-T3.lift(z.x,z.y);
  const fade = Math.max(0, z.timer / 1.6);
  // expanding rings
  const expand = 1 + (1-fade)*0.25;
  ctx.fillStyle = 'rgba(156,39,176,'+(0.2*fade)+')';
  ctx.beginPath(); ctx.arc(zx, zy, z.r*expand, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = 'rgba(224,64,251,'+(0.7*fade)+')'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(zx, zy, z.r * expand, 0, Math.PI*2); ctx.stroke();
  // inner psychic rings
  ctx.strokeStyle = 'rgba(206,147,216,'+(0.5*fade)+')'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(zx, zy, z.r*0.55*expand, 0, Math.PI*2); ctx.stroke();
  ctx.beginPath(); ctx.arc(zx, zy, z.r*0.3*expand, 0, Math.PI*2); ctx.stroke();
  // floating psychic motes
  ctx.fillStyle='rgba(224,64,251,'+(0.6*fade)+')';
  for(let i=0;i<8;i++){
    const a=(i/8)*Math.PI*2 + gameTime*2;
    const rr=z.r*(0.3+0.4*fade);
    ctx.beginPath();ctx.arc(zx+Math.cos(a)*rr, zy+Math.sin(a)*rr, 3, 0, Math.PI*2);ctx.fill();
  }
  if(z.timer <= 0) window.psychicFireZone = null;
}
// Hero ability CAST expanding rings (one-shot FX on activation)
units.forEach(u=>{
  if(u.isDead || u.type!=='hero' || !u._castFx) return;
  const fx = u._castFx;
  fx.timer -= 0.016;
  if(fx.timer <= 0){ u._castFx = null; return; }
  const sx = u.x - camera.x, sy = u.y-camera.y-T3.lift(u.x,u.y);
  const progress = 1 - fx.timer / 1.5;
  const fade = Math.max(0, fx.timer);
  let col = '255,215,0';
  if(fx.kind==='malfunction') col = '239,83,80';
  else if(fx.kind==='psychic') col = '186,104,200';
  else if(fx.kind==='infest') col = '183,28,28';
  const rad = 40 + progress * 140;
  ctx.strokeStyle = 'rgba('+col+','+(0.7*fade)+')';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(sx, sy, rad, 0, Math.PI*2); ctx.stroke();
  ctx.strokeStyle = 'rgba('+col+','+(0.35*fade)+')';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(sx, sy, rad*0.65, 0, Math.PI*2); ctx.stroke();
  ctx.fillStyle = 'rgba('+col+','+(0.1*fade)+')';
  ctx.beginPath(); ctx.arc(sx, sy, rad*0.4, 0, Math.PI*2); ctx.fill();
});
// construction sites in progress
units.forEach(u=>{
  if(!u.constructing||u.isDead)return;
  const c=u.constructing;
  const sx=c.x-camera.x,sy=c.y-camera.y-T3.lift(c.x,c.y);
  if(sx<-60||sy<-60||sx>viewW+60||sy>viewH+60)return;
  const pct=Math.min(1,c.progress/c.time);
  ctx.globalAlpha=0.35+pct*0.4;
  ctx.fillStyle=u.owner.color;
  ctx.strokeStyle='rgba(255,255,255,0.6)';
  ctx.lineWidth=2;
  ctx.setLineDash([6,4]);
  ctx.beginPath();ctx.arc(sx,sy,22,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha=1;
  // progress bar
  ctx.fillStyle='rgba(0,0,0,0.6)';ctx.fillRect(sx-20,sy+28,40,5);
  ctx.fillStyle='#4fc3f7';ctx.fillRect(sx-20,sy+28,40*pct,5);
  ctx.fillStyle='#fff';ctx.font='10px sans-serif';ctx.textAlign='center';
  ctx.fillText(c.name||'Building',sx,sy+42);
});
// Research progress HUD (player)
const _p=players.find(pl=>pl.isPlayer);
if(_p&&_p.researching){
  const r=_p.researching;
  const pct=Math.min(1,r.progress/r.time);
  const bw=Math.min(280,viewW-40), bx=(viewW-bw)/2, by=12;
  ctx.fillStyle='rgba(0,0,0,0.65)';ctx.fillRect(bx-6,by-4,bw+12,28);
  ctx.strokeStyle='rgba(255,255,255,0.25)';ctx.strokeRect(bx-6,by-4,bw+12,28);
  ctx.fillStyle='#fff';ctx.font='bold 11px sans-serif';ctx.textAlign='left';
  ctx.fillText('🔬 '+r.label, bx, by+8);
  ctx.fillStyle='rgba(80,80,80,0.8)';ctx.fillRect(bx,by+12,bw,6);
  ctx.fillStyle='#ab47bc';ctx.fillRect(bx,by+12,bw*pct,6);
  ctx.fillStyle='#ddd';ctx.font='10px sans-serif';ctx.textAlign='right';
  ctx.fillText(Math.ceil(r.time-r.progress)+'s', bx+bw, by+8);
}
// Dynamic weather overlay (screen-space particles + atmosphere)
ctx.restore(); Weather.draw(_screenW, _screenH);
const wLabel = Weather.label();
if(wLabel){
  ctx.fillStyle='rgba(0,0,0,0.45)';
  ctx.fillRect(viewW-130, 10, 120, 22);
  ctx.strokeStyle='rgba(255,255,255,0.2)';
  ctx.strokeRect(viewW-130, 10, 120, 22);
  ctx.fillStyle='#cfd8dc';
  ctx.font='11px sans-serif';
  ctx.textAlign='center';
  ctx.fillText(wLabel, viewW-70, 25);
}
}
let lastTime=performance.now();
let _gamePaused=false;
let _loopRunning=false;
let gameActive=false;
document.addEventListener('visibilitychange',()=>{_gamePaused=document.hidden;if(!_gamePaused)lastTime=performance.now();});
function loop(now){
  if(!gameActive){ _loopRunning=false; return; }
  const dt=Math.min(0.05,(now-lastTime)/1000);
  lastTime=now;
  const paused = NET.isHost&&NET.peers.length ? false : (_gamePaused || gamePausedManual || matchEnded);
  try{
    if(!paused){
      if(NET.isClient) NET.clientTick(dt); else update(dt);
      handleKeyboardCamera(dt);
    }
    draw();
  }catch(err){
    console.error('frame error', err);
  }
  requestAnimationFrame(loop);
}
// Global runtime error hook (non-fatal for missing assets)
window.addEventListener('error', function(ev){
  try{
    const msg = (ev && ev.message) ? String(ev.message) : '';
    if(/drawImage|Assets|Image|canvas/i.test(msg)){
      console.warn('[Assets] Caught runtime error:', msg);
      if(ev.preventDefault) ev.preventDefault();
      return true;
    }
  }catch(e){}
}, true);

function ensureLoop(){
  if(_loopRunning) return;
  _loopRunning=true;
  gameActive=true;
  lastTime=performance.now();
  requestAnimationFrame(loop);
}
document.addEventListener('gesturestart',e=>e.preventDefault());
