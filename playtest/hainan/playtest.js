import startupMedia from './startup-media.js';
import { mergeSkin, paintSkin, paintHammer, skinText } from './merge-redesign.js';
import { drawSunlitSprite, drawTableItemShadow } from './merge-atmosphere.js';
import { paintResource, resourceKey } from './resource-art.js';
import { chainPanelLayout, drawChainPanel } from './chain-panel.js';
import { storyFontReady, onboardingAsset, cleaningMs, storyLineCount, designBox, onboardingBox, paintOnboarding,
  shadeOnboarding, drawHainanTask, drawHainanStory, drawCleaning, drawOnboardingDialogue, hainanTaskEntryMs, drawChapterStory, chapterTwoSteps, chapterThreeSteps, chapterFourSteps, chapterFiveSteps, chapterSixSteps, drawRewardDialogue, onboardingImage } from './hainan-onboarding.js';
import { ui as hainanUI, houseHud } from './hainan-ui/layout.js'
import { activeMergeMotion, mergePose } from './merge-motion.js'
import { drawSelectionFrame, selectionPose } from './selection-motion.js'
import { loadLevelArt, drawLevelArt, levelRewardBox, drawLevelUp, levelReadyMs,
  drawDiamondGift, diamondClaimButton, diamondClaimMs, drawDiamondFlight, diamondFlightMs, flightDuration, flightSpacing, startLevelClip, levelClipTiming, starterChestBox, drawStarterChest } from './level-rewards.js';
import { loadPlayerArt, paintPlayerArt, profileLayout, profileSettings, drawProfile,
  taskLayout, drawTask, warehouseLayout, drawWarehouse, drawMainTaps, scaleBox, drawStoryXp, storyXpFlightMs, rewardFlightPose, rewardFlightMs, rewardStaggerMs } from './player-panels.js';
import { paintReadyOrderGlow, readyButtonScale, syncReadyOrders } from './order-ready-effects.js'
import { crateReward, crateRewardButton, drawCrateBreak, drawCrateCover, drawCrateReward,
  drawPaperCoin, loadCrateArt, crateBreakMs, crateHopMs } from './crate-board.js'
import openingBoard from './opening-board.js'
import { allowsFirstOrderDrop, firstOrderAction, sameCell } from './first-order-tutorial.js'
import { drawAtScale, drawMergeSparkles, drawMergeVortex, drawProducerSparkles, drawSpawnLanding, producerEnergyBadgeRect, pieceTapDuration, pieceTapScale, spawnDuration, spawnLandingPoint, spawnPose, vortexCloseMs, vortexOpenness } from './board-motion.js'
import { drawSpotlightMask, encloseSpotlights, paddedSpotlight, updateSpotlights } from './tutorial-spotlight.js'
// Gameplay and rendering recovered from the published full-art preview (main, 060d969).
// The TypeScript prototype predates the gameplay and art in this release.
import {
  suppliedItemAssets, suppliedProducerAssets, suppliedItems, suppliedProducers,
  suppliedLineNames, suppliedProducerNames, suppliedPlacementSet, pieceRect,
} from './piece-art.js'
import { restoreEarlyTeapotLocks, revealTeapotLocks, gradeOneTeapotReward } from './teapot.js'
import previewArt0 from "./ui-media-0.js";
import previewArt1 from "./ui-media-1.js";
import previewArt2 from "./ui-media-2.js";
import previewArt3 from "./ui-media-3.js";
import previewArt4 from "./ui-media-4.js";
import previewArt5 from "./ui-media-5.js";
var e=Object.defineProperty,t=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=1080,r=2340,i={x:-234,y:-935,w:1608,h:2889},a={x:-287,y:653,w:1661,h:1687},o={x:0,y:579,w:1080,h:177},s={x:13,y:690,w:1055,h:1348},c=16,l=hainanUI.mergeBoard,u=l.x,d=l.y,f=l.w/7,p=l.h/9,m=379,h={x:29,y:406,w:113,h:115},g={x:29,y:529,w:113,h:115},_={x:178,y:463,w:148,h:184},v={x:40,y:421,w:91,h:85},y={x:43,y:548,w:85,h:81},b={x:206,y:482,w:89,h:103},x={x:114,y:399,w:36,h:36},S={x:114,y:521,w:36,h:36},ee={x:292,y:452,w:44,h:45},C={x:0,y:0,w:0,h:0};function w(e,t,n){if(e.w<=0||e.h<=0)return C;let r=e.w/t.w,i=e.h/t.h;return{x:e.x+(n.x-t.x)*r,y:e.y+(n.y-t.y)*i,w:n.w*r,h:n.h*i}}function te(e,t){return e<0||t<0||e>=9||t>=7?null:{x:l.x+t*f,y:l.y+e*p,w:f,h:p}}function T(e){return p>0&&e.cell>0?e.cell/p:1}function ne(e){return{...hainanUI.orderCard,x:hainanUI.orderCard.x+e*m}}var E=[[{shadow:{x:88,y:15,w:101,h:51},item:{x:93,y:-29,w:88,h:83}}],[{shadow:{x:39,y:15,w:101,h:51},item:{x:47,y:-2,w:82,h:55}},{shadow:{x:151,y:15,w:101,h:51},item:{x:165,y:-20,w:73,h:75}}],[{shadow:{x:6,y:15,w:101,h:51},item:{x:22,y:-57,w:82,h:111}},{shadow:{x:92,y:15,w:101,h:51},item:{x:104,y:-20,w:77,h:72}},{shadow:{x:176,y:15,w:101,h:51},item:{x:185,y:-23,w:83,h:75}}]];function re(e,t){let n=E[Math.min(3,Math.max(1,e))-1]??E[0];return n[Math.min(t,n.length-1)]??n[0]}function ie(e,t,n=`top`){let r=T(e.board),i=e.board.x-u*r,a=e.board.y-d*r,o=e.dock.y-(a+2112*r);return{x:i+t.x*r,y:a+t.y*r+(n===`bottom`?o:0),w:t.w*r,h:t.h*r}}function D(e,t){return te(e,t)??{x:u+43+t*141,y:d+42+e*143,w:139,h:140}}function ae(e,t,n,r){return oe(e,t,n,r)}function oe(e,t,n,r){let i=D(n,r);return{x:e.x+(i.x-u)*t,y:e.y+(i.y-d)*t,w:i.w*t,h:i.h*t}}function se(e){let t=e.h-Math.max(0,e.insetBottom),i=Math.max(1,t),a=e.w/n,s=r,c=e.insetTop>20?276:168,u=Math.max(0,312-c-6),d=e.h+8>=e.w,f=a,p=0;if(d){let e=s-i/a;e>0&&(e<=u?p=-e:(p=-u,f=Math.min(a,i/(s+p))))}else{let e=s-u;f=Math.min(a,i/e);let t=Math.max(0,s-i/f);p=-Math.min(u,t)}f=Math.min(a,i/s);p=0;const hud=hainanUI;let te=(e.w-n*f)/2,T=Math.max(0,i-r*f),E=(e,t=0,n=0)=>({x:te+e.x*f-t,y:T+(e.y+n)*f,w:e.w*f,h:e.h*f}),ie=(e,t=0)=>E(e,t,0),D=(e,t=0)=>E(e,t,p),ae=0;let se=e=>ie({...e,y:e.y+ae}),O=Math.max(0,e.orderCount),k=e.showChest!==!1,ce=m*f,storyWidth=e.showHammer&&!e.firstHammer?185:0,rewardWidth=k?167:0,dailyWidth=e.showDaily&&!e.firstHammer?163:0,entryOffset=storyWidth+rewardWidth+dailyWidth,le=O?ne(O-1).x+hainanUI.orderCard.w+entryOffset:entryOffset,ue=Math.max(0,le*f-n*f),de=e.orderScroll-entryOffset*f,fe=[];for(let e=0;e<O;e++)fe.push(D(ne(e),de));let pe=[],A=[],j=[],me=[],he=[],M=[];for(let t=0;t<O;t++){let n=ne(t);let r=D(n,de),i=D({x:n.x,y:250,w:n.w,h:n.y-250},de),a=D({x:n.x+208,y:493,w:145,h:50},de),s=D({...hainanUI.done,x:n.x+(n.w-hainanUI.done.w)/2},de);pe.push(r),j.push(r),he.push(i),me.push(a),A.push(e.orderReady?.[t]?s:C);let c=Math.max(1,e.orderSlots[t]??1);for(let e=0;e<c;e++){let r=hainanOrderSlot(c,e);M.push({order:t,slot:e,rect:D({x:n.x+r.x,y:n.y+r.y,w:r.w,h:r.h},de)})}}let ge=D(l),N=D(hainanUI.info),_e=Math.max(.72,e.w/390),ye=D({x:826,y:2141,w:57,h:57}),be=e.showRush?Math.round(58*_e):0,F=e.showRush?Math.round(44*_e):0,xe=be>0?{x:ye.x-be-F-12,y:N.y+N.h*.18,w:be,h:N.h*.64}:{x:0,y:0,w:0,h:0},Se=xe.w>0?{x:xe.x+xe.w+4,y:xe.y,w:F,h:xe.h}:{x:0,y:0,w:0,h:0},Ce=be===0?D(hainanUI.sell):C,I=D(hainanUI.build),we=D(hainanUI.stash),Te=Math.min(I.y,we.y,N.y),Ee=C,De=C,Oe=k?we:C,ke=D({x:0,y:250,w:n,h:l.y-250}),Ae=se(hud.levelBase),rewardTray=k?D({x:13+storyWidth,y:535,w:139,h:147},e.orderScroll):C,dailyEntry=dailyWidth?D({x:13+storyWidth+rewardWidth,y:494,w:148,h:183},e.orderScroll):C,je=w(De,_,b),Me=w(Ee,h,v),Ne=w(Oe,g,y),Pe=w(Ee,h,x),Fe=w(Oe,g,S),Ie=w(De,_,ee);return{scale:f,top:T,orderClip:ke,dailyEntry,hammer:e.showHammer?(e.firstHammer?D({x:19,y:324,w:288,h:361}):D({x:13,y:478,w:176,h:221},e.orderScroll)):C,firstHammer:e.firstHammer,orders:pe,completes:A,orderPlates:j,tableSlots:fe,orderPitch:ce,orderRewards:me,orderGuests:he,orderIcons:M,orderMaxScroll:ue,board:{x:ge.x,y:ge.y,cell:l.h/9*f},rewardTray,dock:{x:0,y:Te,w:e.w,h:Math.max(0,t-Te)},pendingBtn:we,houseBtn:I,infoBar:N,avatarSlot:Ae,energySlot:se(hud.barEnergy),coinSlot:se(hud.barCoin),gemSlot:se(hud.barGem),smileSlot:Ae,multBtn:se({x:1001,y:92,w:49,h:53}),shopBtn:se(hud.shop),sellBtn:Ce,chainBtn:ye,rushBtn:xe,adBtn:Se,energyPlus:se(hud.plus),chestBtn:rewardTray,storyBtn:Ee,taskBtn:De,hud:se({x:0,y:130,w:n,h:190}),gemPlus:se(hud.gemPlus),counter:D(o),boardArt:ge,taskIcon:je,bookIcon:Me,chestIcon:Ne,badgeStory:Pe,badgeChest:Fe,badgeTask:Ie,badgeShop:ie({x:1020,y:246,w:38,h:38})}}var O=1080;function k(e,t,n,r,i){return{x:e.x+t*e.scale,y:e.y+n*e.scale,w:r*e.scale,h:i*e.scale}}function ce(e){let t=e.board.cell>0?T(e.board):e.w/O,n=e.board.y-d*t,r={x:e.board.x-u*t,y:n,scale:t},i={x:e.shopBtn.x-125*t,y:e.shopBtn.y+1*t,w:108*t,h:106*t},a=28*t,o=e.houseBtn;return{fit:r,bg:k(r,-115,-4,1310,2348),dialog:k(r,47,819,986,702),arrow:k(r,668,1819,235,249),menu:k(r,540,362,405,546),settings:i,shop:e.shopBtn,storage:e.pendingBtn,build:o,hit:{x:o.x-a,y:o.y-a,w:o.w+a*2,h:o.h+a*2},hostess:k(r,250,900,480,640),bubble:k(r,500,800,200,110),avatar:e.avatarSlot,energy:e.energySlot,coin:e.coinSlot,gem:e.gemSlot,badgeSettings:{x:i.x+81*t,y:i.y+-2*t,w:38*t,h:38*t},badgeShop:{x:e.shopBtn.x+102*t,y:e.shopBtn.y+-1*t,w:38*t,h:38*t}}}function ue(e){let t=Math.hypot(203,250)||1,n=Math.sin(e/220)*14;return{x:203/t*n,y:250/t*n}}var de=!1,fe=[];function startBootImages(critical) {
  for (const [image, src] of fe) {
    if (critical.has(image)) image.src = src;
  }
}
function pe() {
  if (de) return;
  de = true;
  const deferred = fe.splice(0).filter(([image]) => !image.src);
  let next = 0;
  function loadNext() {
    if (next >= deferred.length) return;
    const [image, src] = deferred[next++];
    const advance = () => {
      clearTimeout(timeout);
      image.removeEventListener('load', advance);
      image.removeEventListener('error', advance);
      setTimeout(loadNext, 35);
    };
    const timeout = setTimeout(advance, 15000);
    image.addEventListener('load', advance);
    image.addEventListener('error', advance);
    image.src = src;
  }
  const concurrency = window.matchMedia('(pointer: coarse)').matches ? 4 : 8;
  for (let slot = 0; slot < concurrency; slot++) loadNext();
}
function A(image, src) {
  if (image.fetchPriority !== 'high') image.fetchPriority = 'low';
  if (de) image.src = src;
  else fe.push([image, src]);
}
var j=previewArt0[0],me=previewArt0[1];function he(){return{flyers:[],coins:[],incoming:0,coinPunch:-0xe8d4a51000,floaters:[],toasts:[],banner:null,pops:[],energyFlash:0,drag:null,hover:null,mergeVortices:new Map(),shakeUntil:0,orderSlide:null,pieceTaps:new Map(),readyOrders:new Map(),tutorialSpotlights:new Map(),focusHand:null,silaAt:0,comicFrom:-1,comicFadeAt:0,pagePushAt:0,ghostOrder:null}}function M(e){return 1-(1-e)**3}function ge(e){return e<.5?2*e*e:1-(-2*e+2)**2/2}function N(e){return 1+2.35*(e-1)**3+1.35*(e-1)**2}function _e(e,t){if(e<=0)return .35;let n=Math.min(1,e/Math.max(1,t));return n<.38?.35+(1.36-.35)*M(n/.38):1.36+(1-1.36)*M((n-.38)/.62)}var ve=1440,P=2560,ye=.1;function be(e,t){let n=Math.max(1,e),r=Math.max(1,t),i=n/ve*P;if(i>=r-.5)return{x:0,y:r-i,w:n,h:i};let a=r/P*ve;return{x:(n-a)/2,y:0,w:a,h:r}}function F(e,t){let n=be(e,t),r=Math.max(1,t),i=r*ye+1;if(Math.max(0,-n.y)>=i&&n.y+n.h>=r-.5)return n;let a=(r+i)/Math.max(1,n.h),o=n.w*a,s=n.h*a;return{x:n.x+(n.w-o)/2,y:r-s,w:o,h:s}}function xe(e,t,n){let r=Math.min(1,Math.max(0,e)),i=Math.max(0,n);if(i<=0)return-t*(1-M(r));let a=.78;if(r<a){let e=M(r/a);return-t+(t+i)*e}return i*(1-M((r-a)/.21999999999999997))}function Se(e){let t=globalThis.Image;if(typeof t!=`function`)return null;let n=new t;return A(n,e),n}const shutterCloseMs=330,shutterHoldMs=175,shutterOpenMs=365;
const shutterReboundMs=140;
const shutterDuration=shutterCloseMs+shutterHoldMs+shutterOpenMs;
var Ce=Se(new URL('./hainan-ui/transition-top.webp',import.meta.url).href),I=Se(new URL('./hainan-ui/transition-bottom.webp',import.meta.url).href);function we(){return{curtain:Ce,front:I}}function Te(){return(Ce?.naturalWidth??0)>0&&(I?.naturalWidth??0)>0}var Ee={lines:[{id:`food`,name:`猫粮`,color:`#d4893a`,levels:[{level:1,name:`饱满麦粒`,orderable:!1,coins:2},{level:2,name:`营养面粉`,orderable:!1,coins:4},{level:3,name:`混合粗粮团`,orderable:!0,coins:8},{level:4,name:`基础猫粮粒`,orderable:!0,coins:16},{level:5,name:`酥脆猫粮饼`,orderable:!0,coins:32},{level:6,name:`浓香猫粮罐`,orderable:!0,coins:64},{level:7,name:`鲜肉猫粮袋`,orderable:!0,coins:128},{level:8,name:`臻选猫粮桶`,orderable:!0,coins:256},{level:9,name:`营养猫粮箱`,orderable:!0,coins:512},{level:10,name:`皇家猫粮大粮仓`,orderable:!0,coins:1024}]},{id:`meat`,name:`肉类`,color:`#c45a3a`,levels:[{level:1,name:`新鲜生肉`,orderable:!1,coins:2},{level:2,name:`精选肉丁`,orderable:!0,coins:4},{level:3,name:`鲜嫩肉串`,orderable:!0,coins:8},{level:4,name:`香煎大鸡腿`,orderable:!0,coins:16},{level:5,name:`秘制酱鸭`,orderable:!0,coins:32},{level:6,name:`豪华肉食大拼盘`,orderable:!0,coins:64}]},{id:`bev`,name:`咖啡饮料`,color:`#6b4226`,levels:[{level:1,name:`单颗咖啡豆`,orderable:!1,coins:2},{level:2,name:`饱满咖啡豆`,orderable:!1,coins:4},{level:3,name:`研磨咖啡粉`,orderable:!0,coins:8},{level:4,name:`滤纸手冲液`,orderable:!0,coins:16},{level:5,name:`浓缩咖啡液`,orderable:!0,coins:32},{level:6,name:`经典香浓拿铁`,orderable:!0,coins:64},{level:7,name:`猫爪拉花拿铁`,orderable:!0,coins:128},{level:8,name:`冰爽特调咖啡`,orderable:!0,coins:256},{level:9,name:`奶油雪顶咖啡`,orderable:!0,coins:512},{level:10,name:`殿堂级咖啡大师杯`,orderable:!0,coins:1024}]},{id:`mint`,name:`猫薄荷饮料`,color:`#3d9a6a`,levels:[{level:1,name:`新鲜薄荷叶`,orderable:!1,coins:2},{level:2,name:`翠绿薄荷束`,orderable:!0,coins:4},{level:3,name:`舒缓薄荷茶`,orderable:!0,coins:8},{level:4,name:`清凉薄荷气泡水`,orderable:!0,coins:16},{level:5,name:`冰爽薄荷冰沙`,orderable:!0,coins:32},{level:6,name:`猫薄荷特调仙露`,orderable:!0,coins:64}]},{id:`toy`,name:`老鼠玩具`,color:`#c46a8a`,levels:[{level:1,name:`零散旧毛线`,orderable:!1,coins:2},{level:2,name:`缠绕毛线球`,orderable:!1,coins:4},{level:3,name:`简易布老鼠`,orderable:!0,coins:8},{level:4,name:`铃铛布老鼠`,orderable:!0,coins:16},{level:5,name:`仿真跳跳鼠`,orderable:!0,coins:32},{level:6,name:`智能发条鼠`,orderable:!0,coins:64},{level:7,name:`机械遥控鼠`,orderable:!0,coins:128},{level:8,name:`趣味追逐轨道`,orderable:!0,coins:256},{level:9,name:`旋转猫咪转塔`,orderable:!0,coins:512},{level:10,name:`奇幻机械互动鼠`,orderable:!0,coins:1024}]},{id:`wand`,name:`逗猫棒`,color:`#d4a24a`,levels:[{level:1,name:`飘逸羽毛`,orderable:!1,coins:2},{level:2,name:`简易羽毛棒`,orderable:!0,coins:4},{level:3,name:`清脆铃铛棒`,orderable:!0,coins:8},{level:4,name:`灵动小鱼棒`,orderable:!0,coins:16},{level:5,name:`缤纷彩带棒`,orderable:!0,coins:32},{level:6,name:`终极豪华逗猫棒`,orderable:!0,coins:64}]},{id:`bed`,name:`猫窝`,color:`#8a6a4a`,levels:[{level:1,name:`暖心碎稻草`,orderable:!1,coins:2},{level:2,name:`柔软小棉垫`,orderable:!1,coins:4},{level:3,name:`舒适针织窝`,orderable:!0,coins:8},{level:4,name:`质朴竹编篮`,orderable:!0,coins:16},{level:5,name:`经典纸箱窝`,orderable:!0,coins:32},{level:6,name:`温暖毛绒圆窝`,orderable:!0,coins:64},{level:7,name:`探险小帐篷`,orderable:!0,coins:128},{level:8,name:`豪华原木屋`,orderable:!0,coins:256},{level:9,name:`趣味多层猫爬架`,orderable:!0,coins:512},{level:10,name:`奢华猫咪大别墅`,orderable:!0,coins:1024}]},{id:`fish`,name:`鱼`,color:`#3a7ca8`,levels:[{level:1,name:`迷你小虾米`,orderable:!1,coins:2},{level:2,name:`灵动小鱼苗`,orderable:!1,coins:4},{level:3,name:`鲜嫩小鲫鱼`,orderable:!0,coins:8},{level:4,name:`肥美大鲫鱼`,orderable:!0,coins:16},{level:5,name:`鲜活肥鲈鱼`,orderable:!0,coins:32},{level:6,name:`极品大鳊鱼`,orderable:!0,coins:64},{level:7,name:`巨型青波鱼`,orderable:!0,coins:128},{level:8,name:`璀璨金鲤鱼`,orderable:!0,coins:256},{level:9,name:`远古深海巨鲲`,orderable:!0,coins:512},{level:10,name:`神话真龙锦鲤`,orderable:!0,coins:1024}]},{id:`plant`,name:`花草`,color:`#3d8a4a`,levels:[{level:1,name:`神秘花种`,orderable:!1,coins:2},{level:2,name:`破土冒芽盆`,orderable:!1,coins:4},{level:3,name:`鲜嫩猫草盆`,orderable:!0,coins:8},{level:4,name:`清新雏菊盆`,orderable:!0,coins:16},{level:5,name:`优雅茉莉盆`,orderable:!0,coins:32},{level:6,name:`精致碗莲盆`,orderable:!0,coins:64},{level:7,name:`典雅桂花盆景`,orderable:!0,coins:128}]},{id:`coin`,name:`金币`,color:`#e0a23a`,collect:`coin`,levels:[{level:1,name:`一枚铜钱`,orderable:!1,coins:1},{level:2,name:`一小串`,orderable:!1,coins:2},{level:3,name:`一锭银`,orderable:!1,coins:5},{level:4,name:`一封赏`,orderable:!1,coins:15},{level:5,name:`一箱金`,orderable:!1,coins:50}]},{id:`gemline`,name:`钻石`,color:`#d23b62`,collect:`gem`,levels:[{level:1,name:`碎钻`,orderable:!1,coins:1},{level:2,name:`小钻`,orderable:!1,coins:3},{level:3,name:`钻石`,orderable:!1,coins:7},{level:4,name:`钻盒`,orderable:!1,coins:15}]}],potions:[{tier:1,name:`五点体力`,energy:5},{tier:2,name:`十点体力`,energy:10},{tier:3,name:`二十点体力`,energy:20},{tier:4,name:`四十点体力`,energy:40},{tier:5,name:`一百点体力`,energy:100}],gems:[{tier:1,name:`一颗宝石`,amount:1},{tier:2,name:`三颗宝石`,amount:3},{tier:3,name:`一把宝石`,amount:8},{tier:4,name:`一堆宝石`,amount:20}],chestName:`体力宝箱`},De={list:[{id:`food`,name:`猫粮母棋`,line:`food`,side:`meat`,grant:`start`,kind:`normal`},{id:`bev`,name:`饮料母棋`,line:`bev`,side:`mint`,grant:`level:3`,kind:`normal`},{id:`toy`,name:`玩具母棋`,line:`toy`,side:`wand`,grant:`level:6`,kind:`normal`},{id:`bed`,name:`猫窝母棋`,line:`bed`,grant:`level:7`,kind:`normal`},{id:`boat`,name:`鱼篓母棋`,line:`net`,grant:`level:8`,kind:`netSource`},{id:`plant`,name:`花盆母棋`,line:`plant`,grant:`level:9`,kind:`plant`},{id:`basket`,name:`小篮子`,line:`food`,grant:`never`,kind:`consumable`},{id:`piggy`,name:`存钱罐`,line:`coin`,grant:`never`,kind:`consumable`,produceFrom:1,maxLevel:1},{id:`net`,name:`渔网`,line:`fish`,grant:`never`,kind:`consumable`}]},Oe={maxActive:3,twoSlotChance:.35,bigChance:.18,customersByLine:{food:[`xiaotao`,`boatman`,`scholar`,`fisherman`],bev:[`scholar`],toy:[`embroider`,`boatman`,`squire`],plant:[`embroider`,`scholar`],boat:[`boatman`,`fisherman`],bed:[`squire`,`xiaotao`]},talk:{xiaotao:{normal:`娘，我要吃这个。`,big:`娘做的最好吃了！`},boatman:{normal:`路上就吃这个。`,big:`满满一桌，够我跑一趟船。`},scholar:{normal:`清雅。`,big:`今日有茶有点心，文章也好写。`},embroider:{normal:`针线前垫一口。`,big:`这手艺，比绣样还细。`},squire:{normal:`送到后院。`,big:`这一桌，员外我包下了。`},fisherman:{normal:`肚皮早咕咕叫啦。`,big:`大碗盛满些，吃饱了还要收网。`},siamese:{normal:`这个，我要。`,big:`都摆上来吧。`},bossDaughter:{normal:`我要这个。`,big:`今天我请。`}}},ke={steps:[{id:`sign`,name:`挂招牌`,tasks:[{id:`t1`,name:`挂招牌`,price:8,part:`sign`,choices:[{id:`amber`,name:`暖黄`},{id:`green`,name:`青碧`},{id:`lilac`,name:`藕紫`}]},{id:`t2`,name:`扶正门板`,price:8,part:`door`,choices:[{id:`amber`,name:`暖黄`},{id:`green`,name:`青碧`},{id:`lilac`,name:`藕紫`}]},{id:`t3`,name:`糊窗纸`,price:16,part:`window`,choices:[{id:`amber`,name:`暖黄`},{id:`green`,name:`青碧`},{id:`lilac`,name:`藕紫`}]},{id:`t4`,name:`换门帘`,price:16,part:`curtain`,choices:[{id:`amber`,name:`暖黄`},{id:`green`,name:`青碧`},{id:`lilac`,name:`藕紫`}]}]},{id:`body`,name:`修主体`,tasks:[{id:`t5`,name:`换梁柱`,price:16,part:`beam`},{id:`t6`,name:`选铺面装饰`,price:24,part:`decor`,choices:[{id:`amber`,name:`暖黄`},{id:`green`,name:`青碧`},{id:`lilac`,name:`藕紫`}]},{id:`t7`,name:`铺青砖`,price:24,part:`floor`},{id:`t8`,name:`装门扇`,price:24,part:`gate`}]},{id:`plaque`,name:`挂匾额`,tasks:[{id:`t9`,name:`漆门柱`,price:24,part:`pillar`},{id:`t10`,name:`挂宫灯`,price:32,part:`lanterns`,choices:[{id:`amber`,name:`暖黄`},{id:`green`,name:`青碧`},{id:`lilac`,name:`藕紫`}]},{id:`t11`,name:`摆茶座`,price:32,part:`seats`,choices:[{id:`amber`,name:`暖黄`},{id:`green`,name:`青碧`},{id:`lilac`,name:`藕紫`}]},{id:`t12`,name:`挂上匾额`,price:32,part:`plaque`}]}]},Ae={energyMax:100,energyRegenMs:12e4,energyCost:1,startEnergy:100,startCoins:0,xpPerTask:15,levelTaskThresholds:[30,45,60,75,75,90,105,120,135,150,165,180],potionScales:[.7,.77,.85,.92,1],openingHitPad:160,openingDimMs:600,openingTapHandX:0,openingTapHandY:0,levelRewards:[{level:2,rewards:[{id:`chest`,name:`体力宝箱`},{id:`food`,name:`4级猫粮母棋`,producerLevel:4},{id:`pack`,name:`新手大礼包`,gems:100}]},{level:3,rewards:[{id:`piggy`,name:`存钱罐`,producerLevel:1},{id:`bev`,name:`1级饮料母棋`,producerLevel:1}]},{level:4,rewards:[{id:`bev`,name:`4级饮料母棋`,producerLevel:4},{id:`chest`,name:`体力宝箱`},{id:`basket`,name:`小篮子`,producerLevel:1},{id:`energy`,name:`50体力`,energy:50}]},{level:5,rewards:[{id:`chest`,name:`体力宝箱`}]},{level:6,rewards:[{id:`chest`,name:`体力宝箱`}]},{level:7,rewards:[{id:`gem`,name:`钻石`}]},{level:8,rewards:[{id:`toy`,name:`玩具母棋`,producerLevel:4}]}],freeRefill:100,adEnergy:15,adDailyMax:5,chestWeights:[{energy:5,weight:40},{energy:10,weight:30},{energy:20,weight:20},{energy:40,weight:10}],newbieChestFixed:!0,newbieChestCount:1,newbieChest:[40,15,6,2,2],guideTimeoutMs:3e3,producerCharges:1,producerCooldownMs:12e4,producerL2Chance:.2,orderRewardScale:1,buildPriceScale:1,bigOrderL3Times:10,l3Coins:8,animMs:360,curtainPullMs:500,curtainBounce:0,curtainHoldMs:0,selectBreath:.06,selectBreathMs:1e3,selectBreathTimes:2,selectFrameScale:1.16,tickScale:1,tickOffsetX:78,tickOffsetY:91,orderOverscroll:120,orderBounceMs:320,hitStopMs:70,snapStrength:.75,dailyChestFromDay:2,orderXp:0,bigOrderXp:0,chestRewardTimes:3.5,chestBonusItems:6,chestOrderChance:.08,smileGoal:6,smilePrizeMin:7,smilePrizeMax:12,smileUiAfterMs:999999999,idleHintMs:5e3,lockPulse:.28,sellPrices:[1,1,2,3,5,8],giftCooldownMs:3e4,purpleBoxCount:5,bagBoxCount:3,storageCapacity:8,producerMaxLevel:10,producerSpawnLevel:4,producerGraceMs:12e5,producerChargesByLevel:[0,0,0,0,0,0,1,1,1,1,1,1],energyGemPrices:[0,10,20,40,80],energyGemAmount:100,lateProducerChance:.15,storageUnlockLevel:5,earlyOrderUntil:3,earlyOrderAChance:.45,earlyOrderALevel:5,earlyOrderBMin:2,earlyOrderBMax:3,earlyOrderCoinFloor:4,smilePrizeCount:15,smilePieceMin:2,smilePieceMax:3,giftRushGems:2,guideUntilLevel:5,guideShows:3,newChainWeight:3,mixLineChance:.8,boxCoin:8,boxGem:1,producerRoundBase:200,producerRoundStep:40,producerRoundCooldownMs:12e4,producerOutputLevel:4,producerSideLevel:5,producerMainChance:.7,plantOutputLevel:6,plantBurst:8,plantCooldownMs:18e5,consumableTaps:6,basketLowChance:.7,netFishCount:6,netMaxLevel:5,firstProducerLevel:4,shopDailyEnergy:50,shopPackGems:10,shopPackEnergy:50,smileUnlockLevel:4,speed4Level:20,guestCanvasScale:.29,guestNudgeX:0,testOrderGuests:0,spawn1High:.3,spawn2Mid:.8,spawnTable:[{mult:1,cost:1,enabled:!0,weights:[{level:1,p:.7},{level:2,p:.3}]},{mult:2,cost:2,enabled:!0,weights:[{level:2,p:.1},{level:3,p:.8},{level:4,p:.1}]},{mult:4,cost:4,enabled:!0,weights:[{level:3,p:.35},{level:4,p:.2},{level:5,p:.2},{level:6,p:.2},{level:7,p:.05}]},{mult:8,cost:8,enabled:!1,weights:[{level:5,p:.5},{level:6,p:.3},{level:7,p:.2}]}]},je={list:[{id:`ruyue`,name:`温如月`,role:`女掌柜`,当前衣装:`布衣`,portrait:`ruyue`},{id:`xiaotao`,name:`小桃`,role:`客人`},{id:`ghost`,name:`勾魂小鬼`,role:`客人`},{id:`mengpo`,name:`孟婆`,role:`客人`},{id:`liuyan`,name:`柳砚`,role:`客人`},{id:`jin`,name:`金老爷`,role:`客人`},{id:`zhongkui`,name:`钟馗`,role:`客人`},{id:`ajiang`,name:`阿桨`,role:`客人`},{id:`zhaowenxuan`,name:`赵文轩`,role:`前夫`,portrait:`zhao`},{id:`liushi`,name:`柳氏`,role:`外室`,portrait:`liu`},{id:`raccoon`,name:`浣熊`,role:`抱宝箱的客人`,face:{x:.28,y:.1,w:.34,h:.22}}]},Me={width:768,height:1376,pages:[{panels:[{id:`p1_4`,x:0,y:940,w:768,h:436,z:0},{id:`p1_2`,x:0,y:415,w:342,h:509,z:1},{id:`p1_3`,x:304,y:374,w:464,h:550,z:2},{id:`p1_1`,x:0,y:0,w:768,h:432,z:3}],beats:[{kind:`line`,panel:`p1_1`,enter:`fade-push`,ms:500,text:`深夜，赵府书房的灯还亮着。`,x:78,y:168,w:540,cue:`crickets`},{kind:`line`,panel:`p1_2`,enter:`pop`,ms:400,speaker:`温如月`,text:`这双绣鞋，不是我的。`,x:16,y:760,w:300,cue:`hmm`},{kind:`line`,panel:`p1_3`,enter:`slide-right`,ms:400,speaker:`温如月`,text:`我从不穿桃红……`,x:455,y:905,w:280,cue:`snore`},{kind:`line`,panel:`p1_4`,enter:`fade-face`,ms:500,speaker:`温如月`,text:`出来吧！柳姑娘。`,x:24,y:1068,w:300,cue:`hmph`}]},{panels:[{id:`p2b`,x:0,y:0,w:768,h:1376}],beats:[{kind:`line`,panel:`p2b`,enter:`slow-push`,ms:3e3,speaker:`柳姑娘`,text:`文轩哥哥……姐姐好凶。`,x:490,y:1120,w:260},{kind:`line`,panel:`p2b`,speaker:`赵文轩`,text:`温如月，今天你出了这个门，就别想再回来！`,x:430,y:250,w:310},{kind:`line`,panel:`p2b`,speaker:`温如月`,text:`赵府的门槛，我温如月不稀罕。`,x:16,y:250,w:250}]},{panels:[{id:`p2_4`,x:14,y:801,w:740,h:555,z:0},{id:`p2_3`,x:14,y:447,w:740,h:471,z:1},{id:`p2_2`,x:409,y:17,w:345,h:473,z:2},{id:`p2_1`,x:14,y:17,w:384,h:538,z:3}],beats:[{kind:`line`,panel:`p2_1`,enter:`slide-left`,ms:400,speaker:`赵文轩`,text:`正好，休书我早写好了。丫头你也一并带走。`,x:22,y:46,w:360},{kind:`hold`,panel:`p2_2`,enter:`pop-right`,ms:350},{kind:`sila`,panel:`p2_3`,enter:`pop-big`,ms:500,cue:`tear`},{kind:`line`,panel:`p2_4`,enter:`rise`,ms:450,speaker:`温如月`,text:`要走，也是我写和离书。嫁妆单子在我手里，一文不少。`,x:360,y:1168,w:380}]},{panels:[{id:`p4_3`,x:19,y:763,w:731,h:591,z:0},{id:`p4_2`,x:367,y:22,w:383,h:720,z:1},{id:`p4_1`,x:19,y:22,w:424,h:720,z:2}],beats:[{kind:`line`,panel:`p4_1`,enter:`fade`,ms:450,speaker:`小桃`,text:`娘，我们去哪儿？`,x:24,y:620,w:250},{kind:`line`,panel:`p4_1`,enter:`push`,ms:400,speaker:`温如月`,text:`回江南，回外婆的铺子。`,x:210,y:168,w:340},{kind:`line`,panel:`p4_2`,enter:`slide-slant`,ms:400,speaker:`小桃`,text:`娘，我饿了。`,x:228,y:530,w:170},{kind:`line`,panel:`p4_3`,enter:`pop`,ms:450,speaker:`小桃`,text:`娘做的小鱼干最好吃！`,x:168,y:1236,w:430}]}]},Ne={open:[{row:3,col:2,item:{kind:`product`,line:`food`,level:1}},{row:3,col:3,item:{kind:`product`,line:`food`,level:1}},{row:4,col:3,item:{kind:`producer`,id:`food`}},{row:4,col:2},{row:4,col:4},{row:5,col:3}],locks:[{row:0,col:0,cover:`web`,buried:{kind:`potion`,tier:1}},{row:0,col:1,cover:`web`,buried:{kind:`product`,line:`bev`,level:1}},{row:0,col:2,cover:`web`,buried:{kind:`product`,line:`toy`,level:1}},{row:0,col:3,cover:`web`,buried:{kind:`product`,line:`food`,level:2}},{row:0,col:4,cover:`web`,buried:{kind:`product`,line:`bev`,level:2}},{row:0,col:5,cover:`web`,buried:{kind:`product`,line:`toy`,level:3}},{row:0,col:6,cover:`web`,buried:{kind:`product`,line:`food`,level:1}},{row:1,col:0,cover:`web`,buried:{kind:`product`,line:`bev`,level:1}},{row:1,col:1,cover:`sand`,buried:{kind:`product`,line:`toy`,level:1}},{row:1,col:2,cover:`sand`,buried:{kind:`product`,line:`food`,level:2}},{row:1,col:3,cover:`sand`,buried:{kind:`product`,line:`bev`,level:2}},{row:1,col:4,cover:`sand`,buried:{kind:`potion`,tier:1}},{row:1,col:5,cover:`sand`,buried:{kind:`product`,line:`food`,level:1}},{row:1,col:6,cover:`web`,buried:{kind:`product`,line:`bev`,level:1}},{row:2,col:0,cover:`web`,buried:{kind:`product`,line:`toy`,level:1}},{row:2,col:1,cover:`sand`,buried:{kind:`product`,line:`food`,level:2}},{row:2,col:2,cover:`sand`,buried:{kind:`product`,line:`bev`,level:2}},{row:2,col:3,cover:`sand`,buried:{kind:`product`,line:`toy`,level:3}},{row:2,col:4,cover:`sand`,buried:{kind:`product`,line:`food`,level:1}},{row:2,col:5,cover:`sand`,buried:{kind:`product`,line:`bev`,level:1}},{row:2,col:6,cover:`web`,buried:{kind:`product`,line:`toy`,level:1}},{row:3,col:0,cover:`web`,buried:{kind:`product`,line:`food`,level:2}},{row:3,col:1,cover:`sand`,buried:{kind:`potion`,tier:1}},{row:3,col:4,cover:`sand`,buried:{kind:`product`,line:`food`,level:2}},{row:3,col:5,cover:`sand`,buried:{kind:`product`,line:`toy`,level:3}},{row:3,col:6,cover:`web`,buried:{kind:`product`,line:`food`,level:1}},{row:4,col:0,cover:`web`,buried:{kind:`product`,line:`bev`,level:1}},{row:4,col:1,cover:`sand`,buried:{kind:`product`,line:`toy`,level:1}},{row:4,col:5,cover:`sand`,buried:{kind:`product`,line:`food`,level:2}},{row:4,col:6,cover:`web`,buried:{kind:`product`,line:`bev`,level:2}},{row:5,col:0,cover:`web`,buried:{kind:`product`,line:`toy`,level:3}},{row:5,col:1,cover:`sand`,buried:{kind:`product`,line:`food`,level:1}},{row:5,col:2,cover:`sand`,buried:{kind:`product`,line:`bev`,level:1}},{row:5,col:4,cover:`gift`,buried:{kind:`product`,line:`food`,level:1}},{row:5,col:5,cover:`sand`,buried:{kind:`product`,line:`toy`,level:1}},{row:5,col:6,cover:`web`,buried:{kind:`potion`,tier:1}},{row:6,col:0,cover:`web`,buried:{kind:`product`,line:`bev`,level:2}},{row:6,col:1,cover:`sand`,buried:{kind:`product`,line:`toy`,level:3}},{row:6,col:2,cover:`sand`,buried:{kind:`product`,line:`food`,level:1}},{row:6,col:3,cover:`sand`,buried:{kind:`product`,line:`bev`,level:1}},{row:6,col:4,cover:`sand`,buried:{kind:`product`,line:`toy`,level:1}},{row:6,col:5,cover:`sand`,buried:{kind:`product`,line:`food`,level:2}},{row:6,col:6,cover:`web`,buried:{kind:`product`,line:`bev`,level:2}},{row:7,col:0,cover:`web`,buried:{kind:`product`,line:`toy`,level:3}},{row:7,col:1,cover:`sand`,buried:{kind:`product`,line:`food`,level:1}},{row:7,col:2,cover:`sand`,buried:{kind:`product`,line:`bev`,level:1}},{row:7,col:3,cover:`sand`,buried:{kind:`potion`,tier:1}},{row:7,col:4,cover:`sand`,buried:{kind:`product`,line:`food`,level:2}},{row:7,col:5,cover:`sand`,buried:{kind:`product`,line:`bev`,level:2}},{row:7,col:6,cover:`web`,buried:{kind:`product`,line:`toy`,level:3}},{row:8,col:0,cover:`web`,buried:{kind:`product`,line:`food`,level:1}},{row:8,col:1,cover:`web`,buried:{kind:`product`,line:`bev`,level:1}},{row:8,col:2,cover:`web`,buried:{kind:`product`,line:`toy`,level:1}},{row:8,col:3,cover:`web`,buried:{kind:`product`,line:`food`,level:2}},{row:8,col:4,cover:`web`,buried:{kind:`product`,line:`bev`,level:2}},{row:8,col:5,cover:`web`,buried:{kind:`product`,line:`toy`,level:3}},{row:8,col:6,cover:`web`,buried:{kind:`product`,line:`food`,level:1}}],roles:{mergeA:{row:3,col:2},mergeB:{row:3,col:3},unlock:{row:3,col:4},mergeD:{row:4,col:3},producer:{row:4,col:3},gift:{row:5,col:4},bagSpot:{row:4,col:2}}},Pe={daughterName:`小桃`,productRaw:`原料。两个相同的拖到一起，合成更高一级。三级起才能交单。`,productOrder:`可以交单，也可以再合成更大的。`,producer:`点击产出{line}的原料，消耗 1 点体力。`,producerCool:`冷却中，倒计时结束才能再点。`,lock:`拖入同级同种的物品，合并后解开这一格。在旁边合成不会揭开。`,gift:`礼物要等冷却。点「解锁」直接打开，灰盒不花钻石。`,potion:`再点一次使用，补 {energy} 点体力。两瓶一样的可以合成。`,chest:`再点一次，出一瓶体力。出完这只宝箱就消失。`,purple:`紫礼盒。点开得到一些可交单的子棋。`,bag:`购物袋。点开得到一些子棋。`,bagPiece:`购物袋。拖上棋盘后，和相同的棋子合成更大的。`,infoUse:`再点一次使用 · +{amount}`,infoChain:`合并以达到下一个级别。点击收集 {amount}。`,infoMerge:`合成相同棋子进行升级。`,infoProducer:`点击产出{line}。`,infoCoin:`点击收集。`,infoSold:`已被卖出。`,producerExtra:`更高档原料`,storageLesson:[`升到五级了。左下角的暂存区开了，棋子可以先寄放在这里。`,`把棋盘上的棋子拖进暂存区。`,`再从暂存区拖回棋盘。`],tutorial:[{id:`merge`,type:`操作`,gesture:`drag`,text:`把这两个同级点心餐车拖到一起。`},{id:`mergeC`,type:`操作`,gesture:`drag`,text:`把合成的魂籍档案柜拖到半遮的同级档案柜上。`},{id:`mergeD`,type:`操作`,gesture:`drag`,text:`和旁边的 3 级合成 4 级，就能产出了。`}]},Fe={t1:[{speaker:`王婶`,text:`哟，这不是温家外孙女？这破铺子都荒了七八年了。`},{speaker:`温如月`,text:`王婶，往后这里又要开张了。`},{speaker:`小桃`,text:`娘，招牌上写的什么？`},{speaker:`温如月`,text:`「温记」。你外婆的铺子，娘接着开。`}],t2:[{speaker:`小桃`,text:`娘，门不晃了！以后坏人进不来了。`},{speaker:`温如月`,text:`嗯，门正了，日子也就正了。`},{speaker:`王婶`,text:`门板都是老楠木的，你外婆当年可讲究。`}],t3:[{speaker:`小桃`,text:`屋里亮堂了！`},{speaker:`温如月`,text:`窗格缝里掉出半张发黄的旧账页……「钱记，欠银三百两」？外婆当年……借过钱？`}],t4:[{speaker:`王婶`,text:`门帘一挂，像个铺子样了。昨儿还有人问我，你家小鱼干几时卖。`},{speaker:`温如月`,text:`明儿一早就卖，头一笼送街坊尝。`},{speaker:`小桃`,text:`我帮娘吆喝！`}],t5:[{speaker:`沈砚`,text:`一个女人家扛大梁？我来。`},{speaker:`温如月`,text:`多谢壮士，敢问怎么称呼？`},{speaker:`沈砚`,text:`沈砚，城西镖局的。路过而已。`},{speaker:`小桃`,text:`娘，他耳朵红了。`}],t6:[{speaker:`小桃`,text:`娘，挂这个好看！`},{speaker:`温如月`,text:`听小桃的。咱们的铺子，咱们自己说了算。`}],t7:[{speaker:`赵文轩`,text:`温如月，你倒会躲。和离书上那份嫁妆，柳儿说该算赵家的。`},{speaker:`温如月`,text:`嫁妆单子上有官府的印，你要不要去衙门对一对？`},{speaker:`王婶`,text:`出去出去，别踩脏了新铺的砖！`}],t8:[{speaker:`小桃`,text:`娘，那个人还会来吗？`},{speaker:`温如月`,text:`来一次，娘赶一次。这扇门以后只给客人开，不给他开。`}],t9:[{speaker:`沈砚`,text:`柱子朱漆刷得匀。镖局兄弟说你家小鱼干好吃，托我带二十份。`},{speaker:`温如月`,text:`二十个？沈镖头的兄弟胃口不小。`},{speaker:`沈砚`,text:`……其实是十个，另外十个我自己吃。`}],t10:[{speaker:`小桃`,text:`娘，咱们家亮了，比赵家还亮！`},{speaker:`温如月`,text:`往后会更亮。`}],t11:[{speaker:`王婶`,text:`茶座摆上了，你可得卖茶。咱这条街，喝茶都得跑去钱记，贵得要命。`},{speaker:`温如月`,text:`钱记？`},{speaker:`王婶`,text:`城里最大的茶商钱万通开的。早年还想买你外婆这铺子呢。`}],t12:[{speaker:`王婶`,text:`温家铺子，活过来了！`},{speaker:`沈砚`,text:`恭喜温掌柜开张。`},{speaker:`小桃`,text:`娘，我们有家了。`},{speaker:`温如月`,text:`嗯，我们有家了。`}]},Ie={mat:`#e4f0e2`,cellLight:`#f4faf1`,cellDark:`#c5ddb8`,cellLine:`#9fb89a`,covered:`#e7d3a4`,half:`rgba(186,148,86,0.46)`,ready:`#c9ebc8`},L={meta:{title:`江南合成 数值表 1120`,source:`浪漫餐厅数值记录_1118.md（Allen 实测）+ Allen 母棋定稿 + 划划推断`,rule:`原文数字原样照抄；推断值 src 字段标【推断】`,coordinate:`格子键=列字母+行号，如 b4=第 b 列第 4 行`},lines:JSON.parse(`{"food":{"name":"猫粮","rg":"面包","maxLevel":15,"tier":"好出","producer":"p_food","levels":[{"level":1,"name":"一颗小鱼饼","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":2,"name":"两颗小鱼饼","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":3,"name":"草莓酱小鱼饼","placeholder":false,"orderable":true,"price":2,"priceSrc":"实记 订单1/28/38"},{"level":4,"name":"一纸托小鱼饼","placeholder":false,"orderable":true,"price":4,"priceSrc":"实记 订单3/84"},{"level":5,"name":"粉纸袋猫粮","placeholder":false,"orderable":true,"price":8,"priceSrc":"实记 订单27"},{"level":6,"name":"蓝铁罐猫粮","placeholder":false,"orderable":true,"price":12,"priceSrc":"实记 订单4/17/54"},{"level":7,"name":"猫爪大粮袋","placeholder":false,"orderable":true,"price":20,"priceSrc":"实记 订单12起（订单9新手期32）"},{"level":8,"name":"玻璃罐猫粮","placeholder":false,"orderable":true,"price":32,"priceSrc":"实记 订单2/46/61…"},{"level":9,"name":"猫爪盘猫粮","placeholder":false,"orderable":true,"price":50,"priceSrc":"【推断】×1.55/级"},{"level":10,"name":"猫耳碗猫粮","placeholder":false,"orderable":true,"price":78,"priceSrc":"【推断】×1.55/级"},{"level":11,"name":"竹篮猫粮罐头","placeholder":true,"orderable":true,"price":121,"priceSrc":"【推断】×1.55/级"},{"level":12,"name":"猫头便当盒","placeholder":true,"orderable":true,"price":188,"priceSrc":"【推断】×1.55/级"},{"level":13,"name":"双层猫头礼盒","placeholder":true,"orderable":true,"price":291,"priceSrc":"【推断】×1.55/级"},{"level":14,"name":"三层猫头礼盒","placeholder":true,"orderable":true,"price":451,"priceSrc":"【推断】×1.55/级"},{"level":15,"name":"忘川鱼王礼盒","placeholder":true,"orderable":true,"price":699,"priceSrc":"【推断】×1.55/级"}]},"meat":{"name":"肉类","rg":"薯条","maxLevel":7,"tier":"难出","producer":"p_food","levels":[{"level":1,"name":"一颗孟婆汤圆","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":2,"name":"一小勺汤圆","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":3,"name":"一小碗清汤","placeholder":false,"orderable":true,"price":8,"priceSrc":"实记 订单6/19/55"},{"level":4,"name":"桂花汤圆","placeholder":false,"orderable":true,"price":14,"priceSrc":"实记 订单5/15/111/131"},{"level":5,"name":"彩色汤圆","placeholder":false,"orderable":true,"price":24,"priceSrc":"实记 订单8/69"},{"level":6,"name":"酒酿汤圆","placeholder":false,"orderable":true,"price":36,"priceSrc":"【推断】同难出线"},{"level":7,"name":"孟婆招牌汤","placeholder":true,"orderable":true,"price":56,"priceSrc":"【推断】×1.55/级"}]},"bev":{"name":"饮料","rg":"咖啡","maxLevel":15,"tier":"好出","producer":"p_bev","levels":[{"level":1,"name":"一节空竹筒","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":2,"name":"竹筒清茶","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":3,"name":"粗陶小茶碗","placeholder":false,"orderable":true,"price":2,"priceSrc":"实记 订单63"},{"level":4,"name":"一杯清香绿茶","placeholder":false,"orderable":true,"price":4,"priceSrc":"推算（订单24/35/44/48/120）"},{"level":5,"name":"木托上的茶杯","placeholder":false,"orderable":true,"price":8,"priceSrc":"实记 订单41/62/119"},{"level":6,"name":"青瓷盖碗茶","placeholder":false,"orderable":true,"price":14,"priceSrc":"实记 订单23/29/32…"},{"level":7,"name":"透亮玻璃茶","placeholder":false,"orderable":true,"price":24,"priceSrc":"实记 订单16/39/56…"},{"level":8,"name":"奶盖抹茶","placeholder":false,"orderable":true,"price":36,"priceSrc":"实记 订单68/85/126"},{"level":9,"name":"抹茶奶油拿铁","placeholder":false,"orderable":true,"price":56,"priceSrc":"【推断】×1.55/级"},{"level":10,"name":"红豆抹茶冰","placeholder":false,"orderable":true,"price":87,"priceSrc":"【推断】×1.55/级"},{"level":11,"name":"层层抹茶杯","placeholder":true,"orderable":true,"price":135,"priceSrc":"【推断】×1.55/级"},{"level":12,"name":"枇杷小旗抹茶杯","placeholder":true,"orderable":true,"price":209,"priceSrc":"【推断】×1.55/级"},{"level":13,"name":"抹茶冰淇淋杯","placeholder":true,"orderable":true,"price":324,"priceSrc":"【推断】×1.55/级"},{"level":14,"name":"满满抹茶大圣代","placeholder":true,"orderable":true,"price":502,"priceSrc":"【推断】×1.55/级"},{"level":15,"name":"忘川花开抹茶塔","placeholder":true,"orderable":true,"price":778,"priceSrc":"【推断】×1.55/级"}]},"mint":{"name":"猫薄荷","rg":"柠檬茶（原橙汁）","maxLevel":7,"tier":"难出","producer":"p_bev","levels":[{"level":1,"name":"一颗乌梅","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":2,"name":"粗陶酸梅汤","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":3,"name":"桂花酸梅汤","placeholder":false,"orderable":true,"price":8,"priceSrc":"实记 订单18"},{"level":4,"name":"冰镇酸梅汤","placeholder":false,"orderable":true,"price":14,"priceSrc":"实记 订单21"},{"level":5,"name":"大杯冰酸梅","placeholder":false,"orderable":true,"price":24,"priceSrc":"实记 订单71/92/107"},{"level":6,"name":"碎冰酸梅杯","placeholder":false,"orderable":true,"price":36,"priceSrc":"【推断】同难出线"},{"level":7,"name":"忘川冰梅饮","placeholder":true,"orderable":true,"price":56,"priceSrc":"【推断】×1.55/级"}]},"toy":{"name":"老鼠玩具","rg":"泳圈","maxLevel":11,"tier":"储物箱主线","producer":"p_toy","levels":[{"level":1,"name":"一张浅青彩纸","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":2,"name":"半折的彩纸","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":3,"name":"小小纸风车","placeholder":false,"orderable":true,"price":8,"priceSrc":"【推断】按泳圈4=14套难出线价"},{"level":4,"name":"粉青纸风车","placeholder":false,"orderable":true,"price":14,"priceSrc":"推算（订单128）"},{"level":5,"name":"三色木珠风车","placeholder":false,"orderable":true,"price":24,"priceSrc":"【推断】按泳圈4=14套难出线价"},{"level":6,"name":"丝带花风车","placeholder":false,"orderable":true,"price":36,"priceSrc":"【推断】按泳圈4=14套难出线价"},{"level":7,"name":"花边小铃风车","placeholder":false,"orderable":true,"price":56,"priceSrc":"【推断】按泳圈4=14套难出线价"},{"level":8,"name":"一篮纸风车","placeholder":false,"orderable":true,"price":87,"priceSrc":"【推断】按泳圈4=14套难出线价"},{"level":9,"name":"竹架大风车","placeholder":false,"orderable":true,"price":135,"priceSrc":"【推断】按泳圈4=14套难出线价"},{"level":10,"name":"铃铛风车架","placeholder":false,"orderable":true,"price":209,"priceSrc":"【推断】按泳圈4=14套难出线价"},{"level":11,"name":"忘川风车楼","placeholder":true,"orderable":true,"price":324,"priceSrc":"【推断】按泳圈4=14套难出线价"}]},"wand":{"name":"逗猫棒","rg":"泳具（泳镜…潜水脚蹼）","maxLevel":7,"tier":"难出","producer":"p_toy","levels":[{"level":1,"name":"一卷灯笼纸","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":2,"name":"粉粉小灯笼","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":3,"name":"纸鸢小燕灯","placeholder":false,"orderable":true,"price":14,"priceSrc":"【推断】比老鼠玩具同级高一档"},{"level":4,"name":"胖胖小虎灯","placeholder":false,"orderable":true,"price":24,"priceSrc":"【推断】比老鼠玩具同级高一档"},{"level":5,"name":"祥云麒麟灯","placeholder":false,"orderable":true,"price":36,"priceSrc":"【推断】比老鼠玩具同级高一档"},{"level":6,"name":"小小青龙灯","placeholder":false,"orderable":true,"price":56,"priceSrc":"【推断】比老鼠玩具同级高一档"},{"level":7,"name":"忘川神龙灯","placeholder":true,"orderable":true,"price":86,"priceSrc":"【推断】比老鼠玩具同级高一档"}]},"bed":{"name":"猫窝","rg":"贝壳","maxLevel":12,"tier":"唯一","producer":"p_bed","levels":[{"level":1,"name":"一颗莲子","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":2,"name":"冒芽的莲子","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":3,"name":"荷叶小花苞","placeholder":false,"orderable":true,"price":8,"priceSrc":"【推断】按难出线价"},{"level":4,"name":"初开小莲花","placeholder":false,"orderable":true,"price":14,"priceSrc":"【推断】按难出线价"},{"level":5,"name":"盛开大莲花","placeholder":false,"orderable":true,"price":24,"priceSrc":"【推断】按难出线价"},{"level":6,"name":"陶碗清水莲","placeholder":false,"orderable":true,"price":36,"priceSrc":"【推断】按难出线价"},{"level":7,"name":"青瓷碗莲","placeholder":false,"orderable":true,"price":56,"priceSrc":"【推断】按难出线价"},{"level":8,"name":"粉边瓷碗莲","placeholder":false,"orderable":true,"price":87,"priceSrc":"【推断】按难出线价"},{"level":9,"name":"玻璃罩莲花","placeholder":false,"orderable":true,"price":135,"priceSrc":"【推断】按难出线价"},{"level":10,"name":"柔光罩中莲","placeholder":false,"orderable":true,"price":209,"priceSrc":"【推断】按难出线价"},{"level":11,"name":"白玉水盘莲","placeholder":true,"orderable":true,"price":324,"priceSrc":"【推断】按难出线价"},{"level":12,"name":"忘川水晶莲","placeholder":true,"orderable":true,"price":502,"priceSrc":"【推断】按难出线价"}]},"fish":{"name":"鱼类食品","rg":"鱼/熟鱼","maxLevel":10,"tier":"难出","producer":"p_catch","levels":[{"level":1,"name":"一块灵鱼肉","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":2,"name":"灵鱼握寿司","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":3,"name":"紫菜绑寿司","placeholder":false,"orderable":true,"price":8,"priceSrc":"实记 订单52/75"},{"level":4,"name":"鱼籽握寿司","placeholder":false,"orderable":true,"price":14,"priceSrc":"实记 订单50/90/122"},{"level":5,"name":"灵鱼寿司卷","placeholder":false,"orderable":true,"price":24,"priceSrc":"实记 订单59"},{"level":6,"name":"鱼籽军舰卷","placeholder":false,"orderable":true,"price":36,"priceSrc":"实记 订单96/101/109"},{"level":7,"name":"满满军舰卷","placeholder":false,"orderable":true,"price":56,"priceSrc":"【推断】×1.55/级"},{"level":8,"name":"青瓷刺身盘","placeholder":false,"orderable":true,"price":87,"priceSrc":"【推断】×1.55/级"},{"level":9,"name":"刺身花瓷盘","placeholder":false,"orderable":true,"price":135,"priceSrc":"【推断】×1.55/级"},{"level":10,"name":"忘川刺身船","placeholder":false,"orderable":true,"price":209,"priceSrc":"【推断】×1.55/级"}]},"plant":{"name":"花草","rg":"蛋糕","maxLevel":7,"tier":"难出（冷却）","producer":"p_plant","levels":[{"level":1,"name":"一颗小青桃","placeholder":false,"orderable":false,"price":null,"priceSrc":null},{"level":2,"name":"粉嫩小仙桃","placeholder":false,"orderable":true,"price":4,"priceSrc":"推算（订单91/106）"},{"level":3,"name":"带叶大仙桃","placeholder":false,"orderable":true,"price":8,"priceSrc":"实记 订单108/124"},{"level":4,"name":"荷叶寿桃包","placeholder":false,"orderable":true,"price":14,"priceSrc":"推算（订单91）"},{"level":5,"name":"仙桃小蛋糕","placeholder":false,"orderable":true,"price":24,"priceSrc":"推算（订单89/127）"},{"level":6,"name":"奶油仙桃糕","placeholder":false,"orderable":true,"price":36,"priceSrc":"实记 订单94/114"},{"level":7,"name":"忘川仙桃大蛋糕","placeholder":false,"orderable":true,"price":56,"priceSrc":"【推断】×1.55/级"}]},"dog":{"name":"狗","rg":"狗","maxLevel":10,"tier":"特殊（不进普通订单）","producer":"p_dog","levels":[{"level":1,"name":"一颗神兽蛋","placeholder":true,"orderable":false,"price":null,"priceSrc":null},{"level":2,"name":"破壳小谛听","placeholder":true,"orderable":false,"price":null,"priceSrc":null},{"level":3,"name":"呼呼睡谛听","placeholder":true,"orderable":false,"price":null,"priceSrc":null},{"level":4,"name":"铃铛小谛听","placeholder":true,"orderable":false,"price":null,"priceSrc":null},{"level":5,"name":"紫耳小谛听","placeholder":true,"orderable":false,"price":null,"priceSrc":null},{"level":6,"name":"紫毛小谛听","placeholder":true,"orderable":false,"price":null,"priceSrc":null},{"level":7,"name":"披风小谛听","placeholder":true,"orderable":false,"price":null,"priceSrc":null},{"level":8,"name":"云纹谛听","placeholder":true,"orderable":false,"price":null,"priceSrc":null},{"level":9,"name":"云尾谛听","placeholder":true,"orderable":false,"price":null,"priceSrc":null},{"level":10,"name":"地府神兽谛听","placeholder":true,"orderable":false,"price":null,"priceSrc":null}]},"catch":{"name":"渔货（消耗母棋，不进订单）","rg":"生鱼母棋","maxLevel":5,"levels":[{"level":1,"name":"一只空竹篓"},{"level":2,"name":"探头小灵鱼"},{"level":3,"name":"系绳鱼篓"},{"level":4,"name":"荷叶盖鱼篓"},{"level":5,"name":"满满忘川鱼篓"}]}}`),producers:[{id:`p_food`,name:`档案柜`,rg:`购物车`,type:`energy`,levels:11,produceFrom:4,outputs:[`food(15级,好出)`,`meat(7级,难出,母棋5级起)`],drop:[{level:4,hard:0,e1:100,e2:0,e3:0,rare:0,src:`实测`},{level:5,hard:10,e1:86,e2:3,e3:.5,rare:.5,src:`【推断】`},{level:6,hard:11,e1:82.5,e2:4.5,e3:1.2,rare:.8,src:`【推断】`},{level:7,hard:11.9,e1:79,e2:6,e3:2,rare:1.1,src:`实测（稀有=余数）`},{level:8,hard:12.9,e1:75.5,e2:8.5,e3:2.25,rare:.85,src:`【推断】插值`},{level:9,hard:13.9,e1:72,e2:11,e3:2.5,rare:.6,src:`实测（稀有=余数）`},{level:10,hard:14.4,e1:69.5,e2:12.5,e3:2.9,rare:.7,src:`【推断】`},{level:11,hard:14.9,e1:67,e2:14,e3:3.3,rare:.8,src:`【推断】`}],cooldown:`实测未见冷却，【推断】不冷却（见冲突说明）`},{id:`p_bev`,name:`茶壶`,rg:`咖啡机`,type:`energy`,levels:11,produceFrom:4,outputs:[`bev(15级,好出)`,`mint(7级,难出,母棋5级起)`],drop:`同 p_food（Allen：柠檬茶 17% 那次是爆了幸运值，按薯条算）`,cooldown:`同 p_food`},{id:`p_toy`,name:`纸扎铺`,rg:`储物箱`,type:`energy`,levels:11,produceFrom:5,outputs:[`toy(11级)`,`wand(7级,难出,母棋6级起【推断】)`],drop:[{level:5,hard:0,e1:97,e2:2.5,e3:.5,rare:0,src:`【推断】`},{level:6,hard:8,e1:87,e2:4,e3:.6,rare:.4,src:`难出 8% 实测，其余【推断】`},{level:7,hard:12,e1:80,e2:6,e3:1.5,rare:.5,src:`难出 12% 实测，其余【推断】`},{level:8,hard:13,e1:76.5,e2:8,e3:2,rare:.5,src:`【推断】`},{level:9,hard:14,e1:73,e2:10,e3:2.4,rare:.6,src:`【推断】`},{level:10,hard:14.5,e1:70.5,e2:11.5,e3:2.8,rare:.7,src:`【推断】`},{level:11,hard:15,e1:68,e2:13,e3:3.2,rare:.8,src:`【推断】`}],cooldown:{tapsPerRound:[33,37],cooldownSec:[30,105],src:`实测：点约 33–37 次后冷却 30 秒–1 分 45 秒（各级相同，【推断】）`}},{id:`p_bed`,name:`忘川莲池`,rg:`珊瑚`,type:`energy`,levels:11,produceFrom:5,outputs:[`bed(12级,唯一)`],drop:[{level:5,hard:0,e1:97,e2:2.5,e3:.5,rare:0,src:`【推断】`},{level:6,hard:0,e1:95,e2:4,e3:.7,rare:.3,src:`【推断】`},{level:7,hard:0,e1:92,e2:6,e3:1.5,rare:.5,src:`【推断】`},{level:8,hard:0,e1:89.5,e2:8,e3:2,rare:.5,src:`【推断】`},{level:9,hard:0,e1:87,e2:10,e3:2.4,rare:.6,src:`【推断】`},{level:10,hard:0,e1:85,e2:11.5,e3:2.8,rare:.7,src:`【推断】`},{level:11,hard:0,e1:83,e2:13,e3:3.2,rare:.8,src:`【推断】`}],cooldown:{tapsPerRound:[44,44],cooldownSec:[120,120],src:`实测：约 44 次后冷却 2 分钟（各级相同，【推断】）`}},{id:`p_net`,name:`贡品台`,rg:`渔网`,type:`energy`,levels:11,produceFrom:5,outputs:[`p_catch 渔货（消耗母棋）`],drop:[{level:5,catch1:95,catch2:5,catch3:0,src:`【推断】`},{level:6,catch1:92,catch2:8,catch3:0,src:`【推断】`},{level:7,catch1:90,catch2:9,catch3:1,src:`【推断】`},{level:8,catch1:88,catch2:10,catch3:2,src:`【推断】`},{level:9,catch1:86,catch2:11,catch3:3,src:`【推断】`},{level:10,catch1:84,catch2:12,catch3:4,src:`【推断】`},{level:11,catch1:82,catch2:13,catch3:5,src:`【推断】`}],cooldown:{tapsPerRound:[25,25],cooldownSec:[120,120],src:`实测：约 25 次后冷却 2 分钟`}},{id:`p_catch`,name:`贡品包`,rg:`生鱼母棋·消耗类`,type:`consumable`,levels:5,produceFrom:5,outputs:[`fish(10级)`],drop:{level:5,items:12,fish1:92,fish2:8,energyPerTap:`1【推断】`,src:`实测：5级出 12 个，约 8% 为 2 级；出完消失`},cooldown:`无（出完即消失）`},{id:`p_plant`,name:`守夜灵树`,rg:`树`,type:`cooldown`,levels:10,produceFrom:6,outputs:[`plant(7级)，只出 1 级`],drop:[{level:6,items:6,cooldownMin:40,src:`实测`},{level:7,items:8,cooldownMin:137,src:`实测（2小时17分）`},{level:8,items:10,cooldownMin:240,src:`【推断】`},{level:9,items:12,cooldownMin:360,src:`【推断】`},{level:10,items:14,cooldownMin:480,src:`【推断】`}],cooldown:`不耗体力；点一次出一个，出满本级个数后冷却；可花 40 钻石立刻冷却（原文订单 94），广告跳过沿用现有假广告按钮`},{id:`p_dog`,name:`谛听窝`,rg:`狗窝`,type:`cooldown`,levels:10,produceFrom:4,outputs:[`dog(10级，文字)`],drop:[{level:4,items:3,cooldownMin:30,src:`【推断】`},{level:5,items:4,cooldownMin:45,src:`【推断】`},{level:6,items:5,cooldownMin:60,src:`【推断】`},{level:7,items:6,cooldownMin:90,src:`【推断】`},{level:8,items:6,cooldownMin:90,src:`【推断】`},{level:9,items:6,cooldownMin:90,src:`【推断】`},{level:10,items:6,cooldownMin:90,src:`【推断】`}],cooldown:`不耗体力【推断】；只出狗 1 级【推断】；狗不进普通订单（狗特殊订单以后做）`}],resources:{coin:[2,6,14,30,62],gem:[1,3,7,15],energy:[2,6,15,40,100],gem5:`原文未记录`,src:`原文：金币 1–5 级=2/6/14/30/62；钻石 1–4 级=1/3/7/15；体力瓶 1–5 级=2/6/15/40/100`},chests:[{id:`welcome`,name:`欢迎礼盒`,taps:`7–8`,table:{金币1:28.8,金币2:28.5,钻石1:28.5,钻石2:14.2},note:`消耗类；打开要等，首次教学 2 分钟且引导免费打开；可花钻石立刻开（等待时长/钻石价【推断】沿用现配置）`,src:`原文`},{id:`energy_chest`,name:`体力宝箱`,taps:5,table:{体力1:40,体力2:20,体力3:20,体力4:20},firstOpenFixed:[`体力4`,`体力3`,`体力2`,`体力1`,`体力1`],note:`升 2 级送的第一个：第一次必出 体力4×1、体力3×1、体力2×1、体力1×2，必能合出体力5（100 体力）`,src:`原文`},{id:`surprise1`,name:`惊喜礼盒（宝箱母棋1级）`,taps:6,table:{体力1:50,金币1:50},note:`宝箱母棋共 3 级，2、3 级【待Allen补，先按推断】：2级 8 次（体力1 40/体力2 10/金币1 40/金币2 10），3级 10 次（体力2 40/体力3 10/金币2 40/金币3 10）`,src:`1级原文`},{id:`red1`,name:`红色宝箱1级`,taps:`【推断】8`,table:{猫粮母棋1:25,饮料母棋1:12.5,渔网母棋1:12.5,金币1:25,钻石1:25},src:`原文（点击次数未写）`},{id:`red2`,name:`红色高级宝箱2级`,taps:12,table:{猫粮母棋2:16.6,饮料母棋2:8.3,渔网母棋2:8.3,金币1:8.3,钻石1:8.3,金币2:25.2,钻石2:25},note:`原文「25.%」照抄为 25.0，七项合计 100.0`,src:`原文`},{id:`green1`,name:`绿色宝箱1级`,taps:`【待Allen补，先按推断】10`,table:{玩具母棋1:15,猫窝母棋1:10,花盆母棋1:5,体力1:30,金币1:25,钻石1:15},note:`原文只写到「1级绿色宝箱，可产出」就断了；共 2 级`,src:`【待Allen补，先按推断】`},{id:`green2`,name:`绿色宝箱2级`,taps:`【待Allen补，先按推断】14`,table:{玩具母棋2:12,猫窝母棋2:8,花盆母棋2:5,体力2:30,金币2:25,钻石2:20},src:`【待Allen补，先按推断】`},{id:`smart`,name:`聪明宝箱`,taps:`【待Allen补，先按推断】6`,table:`每次点击从「当前屏上订单所需、玩家还没有的子棋」里随机挑一件给出；没有可给的就给体力1`,note:`原文：可产出当前订单所需要的子棋；只有 1 级；Allen 有截图待发`,src:`【待Allen补，先按推断】`},{id:`wise`,name:`睿智宝箱`,taps:`【待Allen补，先按推断】12`,table:{猫粮5:20,饮料5:20,肉类3:15,猫薄荷3:15,鱼类食品3:10,体力3:10,钻石2:10},note:`原文：开的东西多；只有 1 级；Allen 有截图待发`,src:`【待Allen补，先按推断】`},{id:`meat_box`,name:`肉类补给箱（原薯条补给箱）`,taps:9,table:{肉类3:55.6,肉类2:44.4},note:`消耗类，只有 1 级`,src:`原文`},{id:`pick`,name:`母棋挑选宝箱`,taps:1,table:`三选一：猫粮母棋1 / 饮料母棋1 / 渔网母棋1`,src:`原文`},{id:`piggy`,name:`存钱罐（原金猪）`,taps:6,table:{金币1:60,金币2:30,金币3:10},note:`原文只写「打开获得金币子棋」；次数沿用江南 11-08 定的 6 次，概率【推断】`,src:`【推断】`},{id:`food_box`,name:`食物礼盒（4级新手礼包里）`,taps:`【推断】6`,table:{猫粮2:70,猫粮3:30},note:`沿用江南 11-08「小篮子」规则（LV2 70%、LV3 30%，6 次）`,src:`【推断】`}],ordersEarly:[{no:1,items:[{line:`food`,level:3,name:`混合粗粮团`,rg:`面包3`}],coins:2,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:1,rgItems:`面包3`,note:`只有 1 个订单；完成合成后才弹出`,flags:[],priceCheck:2},{no:2,items:[{line:`food`,level:8,name:`臻选猫粮桶`,rg:`面包8`}],coins:32,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:1,rgItems:`面包8`,note:`只有 1 个订单。合成 3b 后掉落 1 个金币，玩家等级 1。此时第一次出现剧情 UI（金币足够完成剧情后才会出现）。当时有 34 个金币，可完成第一个剧情`,flags:[],priceCheck:32},{no:3,items:[{line:`food`,level:4,name:`基础猫粮粒`,rg:`面包4`}],coins:4,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:1,rgItems:`面包4`,note:`只有 1 个订单`,flags:[],priceCheck:4},{no:4,items:[{line:`food`,level:6,name:`浓香猫粮罐`,rg:`面包6`}],coins:12,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:1,rgItems:`面包6`,note:`只有 1 个订单。订单 4 后解锁可选剧情：「想要更多顾客？快来收拾一下餐厅吧！」`,flags:[],priceCheck:12},{no:5,items:[{line:`meat`,level:4,name:`香煎大鸡腿`,rg:`薯条4`}],coins:14,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:2,rgItems:`薯条4`,note:`与 6 一起出，屏幕保持 2 个订单`,flags:[],priceCheck:14},{no:6,items:[{line:`meat`,level:3,name:`香煎大鸡腿`,rg:`薯条3`}],coins:8,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:2,rgItems:`薯条3`,note:`与 5 一起出`,flags:[],priceCheck:8},{no:7,items:[{line:`meat`,level:3,name:`鲜嫩肉串`,rg:`薯条3`},{line:`food`,level:6,name:`浓香猫粮罐`,rg:`面包6`}],coins:20,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:2,rgItems:`薯条3、面包6`,note:`5、6 完成后任意出 7`,flags:[],priceCheck:20},{no:8,items:[{line:`meat`,level:5,name:`秘制酱鸭`,rg:`薯条5`}],coins:24,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:2,rgItems:`薯条5`,note:`5、6、7 任意完成后出现 8`,flags:[],priceCheck:24},{no:9,items:[{line:`food`,level:7,name:`臻选猫粮桶`,rg:`面包7`}],coins:32,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:2,rgItems:`面包7`,note:`新手期单价。屏幕仍为 2 个订单，角色任意出。金币够了就弹出剧情 UI（所需金币见剧情表），只有鼠标手引导，玩家自行选择进入`,flags:[`新手期价：面包8 这一单 32`],priceCheck:20},{no:10,items:[{line:`food`,level:5,name:`酥脆猫粮饼`,rg:`面包5`},{line:`meat`,level:3,name:`鲜嫩肉串`,rg:`薯条3`}],coins:16,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:2,rgItems:`面包5、薯条3`,note:`同上，保持 2 个订单`,flags:[],priceCheck:16},{no:11,items:[{line:`bev`,level:3,name:`研磨咖啡粉`,rg:`咖啡3`},{line:`bev`,level:3,name:`研磨咖啡粉`,rg:`咖啡3`}],coins:8,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:2,rgItems:`咖啡3、咖啡3`,note:`升到 3 级后仍是 2 个订单。原文：「假如用了金币会得到额外的金币，完成剧情后，可能剩下一个订单」。当时订单 5 还没完成，会暂时变成 3 个订单（记下是为了算金币）`,flags:[`【冲突·照抄】按单价 2+2=4，原记 8。金币照抄 8，待 Allen 核`],priceCheck:4},{no:12,items:[{line:`food`,level:7,name:`鲜肉猫粮袋`,rg:`面包7`}],coins:20,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:2,rgItems:`面包7`,note:`此后面包7 单件均为 20，不再是订单 9 的 32`,flags:[],priceCheck:20},{no:13,items:[{line:`food`,level:5,name:`酥脆猫粮饼`,rg:`面包5`},{line:`bev`,level:5,name:`浓缩咖啡液`,rg:`咖啡5`}],coins:16,smile:0,smileTiming:`none`,smileRaw:`—`,round:null,maxOnScreen:2,rgItems:`面包5、咖啡5`,note:``,flags:[],priceCheck:16},{no:14,items:[{line:`bev`,level:5,name:`浓缩咖啡液`,rg:`咖啡5`},{line:`bev`,level:3,name:`研磨咖啡粉`,rg:`咖啡3`}],coins:10,smile:1,smileTiming:`onSmileUnlock`,smileRaw:`+1（升到 4 级后补）`,round:1,maxOnScreen:3,rgItems:`咖啡5、咖啡3`,note:`升到 4 级后才出现笑脸。并不是所有订单都会出笑脸。未完成的 14、15 在金币之外分别 +1 笑脸`,flags:[],priceCheck:10},{no:15,items:[{line:`meat`,level:4,name:`香煎大鸡腿`,rg:`薯条4`}],coins:14,smile:1,smileTiming:`onSmileUnlock`,smileRaw:`+1（升到 4 级后补）`,round:1,maxOnScreen:3,rgItems:`薯条4`,note:`见上`,flags:[],priceCheck:14},{no:16,items:[{line:`bev`,level:7,name:`猫爪拉花拿铁`,rg:`咖啡7`}],coins:24,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:1,maxOnScreen:3,rgItems:`咖啡7`,note:`第 1 轮笑脸之一。完成订单 16 时，第 1 轮 6 个笑脸订单做完`,flags:[],priceCheck:24},{no:17,items:[{line:`food`,level:6,name:`浓香猫粮罐`,rg:`面包6`}],coins:12,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:1,maxOnScreen:3,rgItems:`面包6`,note:`第 1 轮`,flags:[],priceCheck:12},{no:18,items:[{line:`mint`,level:3,name:`舒缓薄荷茶`,rg:`柠檬茶3`}],coins:8,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:1,maxOnScreen:3,rgItems:`柠檬茶3`,note:`第 1 轮。合出 5 级咖啡机，才能产出第二条线柠檬茶，也才出这条新订单`,flags:[],priceCheck:8},{no:19,items:[{line:`meat`,level:3,name:`鲜嫩肉串`,rg:`薯条3`}],coins:8,smile:0,smileTiming:`none`,smileRaw:`—`,round:1,maxOnScreen:3,rgItems:`薯条3`,note:`当时无笑脸`,flags:[],priceCheck:8},{no:20,items:[{line:`food`,level:4,name:`基础猫粮粒`,rg:`面包4`},{line:`bev`,level:3,name:`研磨咖啡粉`,rg:`咖啡3`}],coins:6,smile:0,smileTiming:`none`,smileRaw:`—`,round:1,maxOnScreen:3,rgItems:`面包4、咖啡3`,note:`当时无笑脸`,flags:[],priceCheck:6},{no:21,items:[{line:`mint`,level:4,name:`清凉薄荷气泡水`,rg:`柠檬茶4`}],coins:14,smile:0,smileTiming:`none`,smileRaw:`—`,round:1,maxOnScreen:3,rgItems:`柠檬茶4`,note:`当时无笑脸。做完 22 后只剩 2 个订单；做完 21 后等一会才出 23`,flags:[],priceCheck:14},{no:22,items:[{line:`food`,level:5,name:`酥脆猫粮饼`,rg:`面包5`},{line:`bev`,level:3,name:`研磨咖啡粉`,rg:`咖啡3`}],coins:10,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:1,maxOnScreen:3,rgItems:`面包5、咖啡3`,note:`第 1 轮第 6 个。做到这里时屏幕曾保持 4 个订单，做完一个就是 3 个，一直保持 3 个；做完 22 后只剩 2 个`,flags:[],priceCheck:10},{no:23,items:[{line:`bev`,level:6,name:`经典香浓拿铁`,rg:`咖啡6`}],coins:14,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（本无笑脸，第 1 轮完成后出现时带上）`,round:2,maxOnScreen:4,rgItems:`咖啡6`,note:`原文：这个订单本来没有笑脸，但完成订单 16（即完成第 1 轮 6 个笑脸订单）后，23 出现了笑脸 +1，并增加了其他订单，当时一共 4 个。第 1 轮笑脸奖励未记录（原文：「刚才第一次，我忘记记录了」）`,flags:[],priceCheck:14},{no:24,items:[{line:`bev`,level:3,name:`研磨咖啡粉`,rg:`咖啡3`},{line:`bev`,level:4,name:`滤纸手冲液`,rg:`咖啡4`}],coins:6,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:2,maxOnScreen:4,rgItems:`咖啡3、咖啡4`,note:`第 2 轮。可反推咖啡4 = 4（推算）`,flags:[],priceCheck:6},{no:25,items:[{line:`food`,level:6,name:`浓香猫粮罐`,rg:`面包6`},{line:`mint`,level:4,name:`清凉薄荷气泡水`,rg:`柠檬茶4`}],coins:26,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:2,maxOnScreen:4,rgItems:`面包6、柠檬茶4`,note:`第 2 轮。12+14=26，符合相加`,flags:[],priceCheck:26},{no:26,items:[{line:`bev`,level:7,name:`猫爪拉花拿铁`,rg:`咖啡7`},{line:`food`,level:4,name:`基础猫粮粒`,rg:`面包4`},{line:`meat`,level:3,name:`鲜嫩肉串`,rg:`薯条3`}],coins:36,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:2,maxOnScreen:4,rgItems:`咖啡7、面包4、薯条3`,note:`第 2 轮。第一次出现 3 个子棋的订单。24+4+8=36，符合相加`,flags:[],priceCheck:36},{no:27,items:[{line:`food`,level:5,name:`酥脆猫粮饼`,rg:`面包5`}],coins:8,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:2,maxOnScreen:4,rgItems:`面包5`,note:`第 2 轮。原文作「面包5，金币+8，+1笑脸」，按「面包5，+8金币」理解并照抄原文`,flags:[],priceCheck:8},{no:28,items:[{line:`food`,level:3,name:`混合粗粮团`,rg:`面包3`}],coins:2,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:2,maxOnScreen:4,rgItems:`面包3`,note:`第 2 轮第 6 个。做完刚好 6 个笑脸，做完就剩下一个的时候刷新了 29，同样没有笑脸；领取笑脸奖励后，29 +1 笑脸。完成笑脸后送的子棋，点击后掉到棋盘中（原文「子棋知道到棋盘中」）。本轮送 8 个子棋：4 级面包 ×1、5 级面包 ×1、4 级咖啡 ×1、5 级咖啡 ×5`,flags:[],priceCheck:2},{no:29,items:[{line:`bev`,level:6,name:`经典香浓拿铁`,rg:`咖啡6`}],coins:14,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:3,maxOnScreen:4,rgItems:`咖啡6`,note:`出现时无笑脸，领取第 2 轮奖励后 +1`,flags:[],priceCheck:14},{no:30,items:[{line:`meat`,level:3,name:`鲜嫩肉串`,rg:`薯条3`},{line:`mint`,level:3,name:`舒缓薄荷茶`,rg:`柠檬茶3`}],coins:16,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:3,maxOnScreen:4,rgItems:`薯条3、柠檬茶3`,note:`第 3 轮。8+8=16`,flags:[],priceCheck:16},{no:31,items:[{line:`food`,level:6,name:`浓香猫粮罐`,rg:`面包6`},{line:`food`,level:3,name:`混合粗粮团`,rg:`面包3`}],coins:14,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:3,maxOnScreen:4,rgItems:`面包6、面包3`,note:`第 3 轮。12+2=14`,flags:[],priceCheck:14},{no:32,items:[{line:`bev`,level:6,name:`经典香浓拿铁`,rg:`咖啡6`}],coins:14,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:3,maxOnScreen:4,rgItems:`咖啡6`,note:`第 3 轮`,flags:[],priceCheck:14},{no:33,items:[{line:`bev`,level:7,name:`猫爪拉花拿铁`,rg:`咖啡7`},{line:`meat`,level:4,name:`香煎大鸡腿`,rg:`薯条4`}],coins:38,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:3,maxOnScreen:4,rgItems:`咖啡7、薯条4`,note:`第 3 轮。24+14=38`,flags:[],priceCheck:38},{no:34,items:[{line:`food`,level:7,name:`鲜肉猫粮袋`,rg:`面包7`}],coins:20,smile:2,smileTiming:`afterClaim`,smileRaw:`+2（领奖后补）`,round:4,maxOnScreen:4,rgItems:`面包7`,note:`出现时没有笑脸。把 6 个带笑脸的订单完成后，34 出现了 +2 笑脸（第一次出现 +2 笑脸）`,flags:[],priceCheck:20},{no:35,items:[{line:`bev`,level:3,name:`研磨咖啡粉`,rg:`咖啡3`},{line:`bev`,level:4,name:`滤纸手冲液`,rg:`咖啡4`}],coins:6,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:3,maxOnScreen:4,rgItems:`咖啡3、咖啡4`,note:`第 3 轮。与 24 相同，咖啡4 推算为 4`,flags:[],priceCheck:6},{no:36,items:[{line:`food`,level:3,name:`混合粗粮团`,rg:`面包3`},{line:`food`,level:4,name:`基础猫粮粒`,rg:`面包4`}],coins:6,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:3,maxOnScreen:4,rgItems:`面包3、面包4`,note:`第 3 轮。2+4=6。笑脸完成，获得 9 个物品：4 级咖啡 ×3、5 级咖啡 ×2、5 级面包 ×3`,flags:[],priceCheck:6},{no:37,items:[{line:`food`,level:6,name:`浓香猫粮罐`,rg:`面包6`},{line:`meat`,level:3,name:`鲜嫩肉串`,rg:`薯条3`}],coins:20,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:4,maxOnScreen:4,rgItems:`面包6、薯条3`,note:`第 4 轮起，笑脸目标变成 8`,flags:[],priceCheck:20},{no:38,items:[{line:`food`,level:3,name:`混合粗粮团`,rg:`面包3`}],coins:2,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:4,maxOnScreen:4,rgItems:`面包3`,note:``,flags:[],priceCheck:2},{no:39,items:[{line:`bev`,level:7,name:`猫爪拉花拿铁`,rg:`咖啡7`}],coins:24,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:4,maxOnScreen:4,rgItems:`咖啡7`,note:``,flags:[],priceCheck:24},{no:40,items:[{line:`bev`,level:6,name:`经典香浓拿铁`,rg:`咖啡6`}],coins:14,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:4,maxOnScreen:4,rgItems:`咖啡6`,note:``,flags:[],priceCheck:14},{no:41,items:[{line:`bev`,level:5,name:`浓缩咖啡液`,rg:`咖啡5`}],coins:8,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:4,maxOnScreen:4,rgItems:`咖啡5`,note:``,flags:[],priceCheck:8},{no:42,items:[{line:`food`,level:3,name:`混合粗粮团`,rg:`面包3`},{line:`food`,level:4,name:`基础猫粮粒`,rg:`面包4`}],coins:6,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:4,maxOnScreen:4,rgItems:`面包3、面包4`,note:`2+4=6`,flags:[],priceCheck:6},{no:43,items:[{line:`bev`,level:5,name:`浓缩咖啡液`,rg:`咖啡5`}],coins:8,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（本无笑脸，第 4 轮完成后补）`,round:5,maxOnScreen:4,rgItems:`咖啡5`,note:`完成 8 个笑脸订单后，43、44、45、46 本是没有笑脸，完成后全部 +1 笑脸。本轮一共 8 个子棋：4 级面包 ×5、5 级面包 ×3`,flags:[],priceCheck:8},{no:44,items:[{line:`bev`,level:4,name:`滤纸手冲液`,rg:`咖啡4`},{line:`mint`,level:3,name:`舒缓薄荷茶`,rg:`柠檬茶3`}],coins:12,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:5,maxOnScreen:4,rgItems:`咖啡4、柠檬茶3`,note:`4+8=12（咖啡4 按推算 4）`,flags:[],priceCheck:12},{no:45,items:[{line:`food`,level:6,name:`浓香猫粮罐`,rg:`面包6`},{line:`meat`,level:3,name:`鲜嫩肉串`,rg:`薯条3`}],coins:20,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:5,maxOnScreen:4,rgItems:`面包6、薯条3`,note:`12+8=20`,flags:[],priceCheck:20},{no:46,items:[{line:`food`,level:8,name:`臻选猫粮桶`,rg:`面包8`}],coins:32,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:5,maxOnScreen:4,rgItems:`面包8`,note:``,flags:[],priceCheck:32},{no:47,items:[{line:`bev`,level:3,name:`研磨咖啡粉`,rg:`咖啡3`},{line:`mint`,level:4,name:`清凉薄荷气泡水`,rg:`柠檬茶4`}],coins:16,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:5,maxOnScreen:4,rgItems:`咖啡3、柠檬茶4`,note:`第 5 轮。2+14=16`,flags:[],priceCheck:16},{no:48,items:[{line:`meat`,level:5,name:`秘制酱鸭`,rg:`薯条5`},{line:`bev`,level:4,name:`滤纸手冲液`,rg:`咖啡4`}],coins:28,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:6,maxOnScreen:4,rgItems:`薯条5、咖啡4`,note:`24+4=28。第 5 轮完成后剩下的订单，出现时没有笑脸，做完后 48 +1 笑脸。本轮送：四级咖啡 ×4、五级咖啡 ×2、3 级薯条 ×2`,flags:[],priceCheck:28},{no:49,items:[{line:`bev`,level:8,name:`冰爽特调咖啡`,rg:`咖啡8`},{line:`food`,level:3,name:`混合粗粮团`,rg:`面包3`}],coins:38,smile:2,smileTiming:`afterClaim`,smileRaw:`+2（领奖后补）`,round:6,maxOnScreen:4,rgItems:`柠檬茶8、面包3`,note:`原文作「茶8，面包3，+38金币，+2笑脸」。按统一名称写作柠檬茶 8。38−2=36，故柠檬茶8 推算为 36。同样是第 5 轮剩单，领奖后 +2 笑脸`,flags:[`【推断更正·待Allen确认】原文「茶8」，1118 整理写成柠檬茶8；但柠檬茶线只有 7 级，且 咖啡8(36)+面包3(2)=38 正好对上，按饮料主线 8 级出单。金币 38、笑脸 +2 照抄`],priceCheck:38},{no:50,items:[{line:`fish`,level:4,name:`肥美大鲫鱼`,rg:`鱼4`}],coins:14,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:5,maxOnScreen:4,rgItems:`鱼4`,note:`第一次订单出现鱼。因为送的红色宝箱开出渔网，合成出 4 级渔网，跟原始棋盘 1f 的 4 级渔网合成到 5 级，马上跳出这个订单`,flags:[],priceCheck:14},{no:51,items:[{line:`bev`,level:6,name:`经典香浓拿铁`,rg:`咖啡6`}],coins:14,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:6,maxOnScreen:4,rgItems:`咖啡6`,note:`第 6 轮`,flags:[],priceCheck:14},{no:52,items:[{line:`fish`,level:3,name:`鲜嫩小鲫鱼`,rg:`鱼3`}],coins:8,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:6,maxOnScreen:4,rgItems:`鱼3`,note:``,flags:[],priceCheck:8},{no:53,items:[{line:`food`,level:7,name:`鲜肉猫粮袋`,rg:`面包7`},{line:`food`,level:4,name:`基础猫粮粒`,rg:`面包4`}],coins:24,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:6,maxOnScreen:5,rgItems:`面包7、面包4`,note:`20+4=24。加上刚才没做完的两个，当时有 5 个订单，都有笑脸`,flags:[],priceCheck:24},{no:54,items:[{line:`food`,level:6,name:`浓香猫粮罐`,rg:`面包6`}],coins:12,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:6,maxOnScreen:5,rgItems:`面包6`,note:``,flags:[],priceCheck:12},{no:55,items:[{line:`meat`,level:3,name:`鲜嫩肉串`,rg:`薯条3`}],coins:8,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:6,maxOnScreen:5,rgItems:`薯条3`,note:`这一次全部做完，出现 56，当时 56 没有笑脸。领取笑脸奖励后，56 +1 笑脸。笑脸送：5 级面包 ×5、4 级面包 ×1、5 级咖啡 ×1`,flags:[],priceCheck:8},{no:56,items:[{line:`bev`,level:7,name:`猫爪拉花拿铁`,rg:`咖啡7`}],coins:24,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:7,maxOnScreen:5,rgItems:`咖啡7`,note:``,flags:[],priceCheck:24},{no:57,items:[{line:`food`,level:7,name:`鲜肉猫粮袋`,rg:`面包7`}],coins:20,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:7,maxOnScreen:5,rgItems:`面包7`,note:`第 7 轮`,flags:[],priceCheck:20},{no:58,items:[{line:`mint`,level:4,name:`清凉薄荷气泡水`,rg:`柠檬茶4`},{line:`meat`,level:4,name:`香煎大鸡腿`,rg:`薯条4`}],coins:38,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:7,maxOnScreen:5,rgItems:`柠檬茶4、薯条4`,note:`14+14=38`,flags:[`【冲突·照抄】按单价 14+14=28，原记 38（若是 薯条5 则 14+24=38）。金币、物品照抄，待 Allen 核`],priceCheck:28},{no:59,items:[{line:`fish`,level:5,name:`鲜活肥鲈鱼`,rg:`鱼5`}],coins:24,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:7,maxOnScreen:5,rgItems:`鱼5`,note:``,flags:[],priceCheck:24},{no:60,items:[{line:`bev`,level:7,name:`猫爪拉花拿铁`,rg:`咖啡7`}],coins:24,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:7,maxOnScreen:5,rgItems:`咖啡7`,note:``,flags:[],priceCheck:24},{no:61,items:[{line:`food`,level:8,name:`臻选猫粮桶`,rg:`面包8`}],coins:32,smile:2,smileTiming:`onAppear`,smileRaw:`+2`,round:7,maxOnScreen:5,rgItems:`面包8`,note:`原文：「很难得的 2 笑脸」`,flags:[],priceCheck:32},{no:62,items:[{line:`bev`,level:5,name:`浓缩咖啡液`,rg:`咖啡5`}],coins:8,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:7,maxOnScreen:5,rgItems:`咖啡5`,note:``,flags:[],priceCheck:8},{no:63,items:[{line:`bev`,level:3,name:`研磨咖啡粉`,rg:`咖啡3`}],coins:2,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:7,maxOnScreen:5,rgItems:`咖啡3`,note:`笑脸订单全部完成后，跳出 64，没有笑脸。领取笑脸奖励后，64 +1 笑脸。奖励：4 级咖啡 ×2、5 级咖啡 ×4、四级面包 ×1、5 级面包 ×1`,flags:[],priceCheck:2},{no:64,items:[{line:`food`,level:7,name:`鲜肉猫粮袋`,rg:`面包7`}],coins:20,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:8,maxOnScreen:5,rgItems:`面包7`,note:``,flags:[],priceCheck:20},{no:65,items:[{line:`food`,level:3,name:`混合粗粮团`,rg:`面包3`},{line:`meat`,level:4,name:`香煎大鸡腿`,rg:`薯条4`}],coins:16,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:8,maxOnScreen:5,rgItems:`面包3、薯条4`,note:`第 8 轮。2+14=16`,flags:[],priceCheck:16},{no:66,items:[{line:`bev`,level:6,name:`经典香浓拿铁`,rg:`咖啡6`}],coins:14,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:8,maxOnScreen:5,rgItems:`咖啡6`,note:``,flags:[],priceCheck:14},{no:67,items:[{line:`bev`,level:7,name:`猫爪拉花拿铁`,rg:`咖啡7`}],coins:24,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:8,maxOnScreen:5,rgItems:`咖啡7`,note:``,flags:[],priceCheck:24},{no:68,items:[{line:`bev`,level:8,name:`冰爽特调咖啡`,rg:`咖啡8`}],coins:36,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:8,maxOnScreen:5,rgItems:`咖啡8`,note:`首次出现咖啡 8 单件，单价 36`,flags:[],priceCheck:36},{no:69,items:[{line:`meat`,level:5,name:`秘制酱鸭`,rg:`薯条5`}],coins:24,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:8,maxOnScreen:5,rgItems:`薯条5`,note:``,flags:[],priceCheck:24},{no:70,items:[{line:`food`,level:5,name:`酥脆猫粮饼`,rg:`面包5`},{line:`food`,level:4,name:`基础猫粮粒`,rg:`面包4`}],coins:12,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:8,maxOnScreen:5,rgItems:`面包5、面包4`,note:`8+4=12。8 个笑脸订单完成后出了 71、72，往常一样没有笑脸；领取完奖励后，71 +1 笑脸，72 +2 笑脸。原文疑问：记得之前有面包 7 是没有 +2 笑脸的？还是当时还没开笑脸？若已开启，+2 可能是随机，但也可能是高级物品才有。本轮获得 10 个子棋：四级咖啡 ×7、五级咖啡 ×3`,flags:[],priceCheck:12},{no:71,items:[{line:`mint`,level:5,name:`冰爽薄荷冰沙`,rg:`柠檬茶5`}],coins:24,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:9,maxOnScreen:5,rgItems:`柠檬茶5`,note:`柠檬茶 5 单件单价 24`,flags:[],priceCheck:24},{no:72,items:[{line:`food`,level:7,name:`鲜肉猫粮袋`,rg:`面包7`}],coins:20,smile:2,smileTiming:`afterClaim`,smileRaw:`+2（领奖后补）`,round:9,maxOnScreen:5,rgItems:`面包7`,note:`领奖后 +2。后文订单 74 只有 +1，Allen 怀疑与「高级单是否必给 +2」有关`,flags:[],priceCheck:20},{no:73,items:[{line:`bev`,level:6,name:`经典香浓拿铁`,rg:`咖啡6`}],coins:14,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:9,maxOnScreen:5,rgItems:`咖啡6`,note:`第 9 轮`,flags:[],priceCheck:14},{no:74,items:[{line:`bev`,level:8,name:`冰爽特调咖啡`,rg:`咖啡8`},{line:`food`,level:4,name:`基础猫粮粒`,rg:`面包4`}],coins:40,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:9,maxOnScreen:5,rgItems:`咖啡8、面包4`,note:`36+4=40。原文：「这个缺 1 个笑脸，72 倒是两个」`,flags:[],priceCheck:40},{no:75,items:[{line:`fish`,level:3,name:`鲜嫩小鲫鱼`,rg:`鱼3`}],coins:8,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:9,maxOnScreen:5,rgItems:`鱼3`,note:``,flags:[],priceCheck:8},{no:76,items:[{line:`food`,level:3,name:`混合粗粮团`,rg:`面包3`},{line:`meat`,level:4,name:`香煎大鸡腿`,rg:`薯条4`}],coins:16,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:9,maxOnScreen:5,rgItems:`面包3、薯条4`,note:`2+14=16`,flags:[],priceCheck:16},{no:77,items:[{line:`meat`,level:3,name:`鲜嫩肉串`,rg:`薯条3`},{line:`mint`,level:3,name:`舒缓薄荷茶`,rg:`柠檬茶3`}],coins:16,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:9,maxOnScreen:5,rgItems:`薯条3、柠檬茶3`,note:`8+8=16`,flags:[],priceCheck:16},{no:78,items:[{line:`food`,level:8,name:`臻选猫粮桶`,rg:`面包8`}],coins:32,smile:2,smileTiming:`afterClaim`,smileRaw:`+2（领奖后补）`,round:10,maxOnScreen:5,rgItems:`面包8`,note:`完成笑脸订单后还剩 78 没做完，还没有笑脸，领取后 +2 笑脸。奖励：四级面包 ×2、三级柠檬茶 ×1、三级鱼 ×2、四级鱼 ×1、五级咖啡 ×1、四级咖啡 ×2`,flags:[],priceCheck:32},{no:79,items:[{line:`fish`,level:5,name:`鲜活肥鲈鱼`,rg:`鱼5`},{line:`fish`,level:3,name:`鲜嫩小鲫鱼`,rg:`鱼3`}],coins:32,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:10,maxOnScreen:5,rgItems:`鱼5、鱼3`,note:`第 10 轮。24+8=32`,flags:[],priceCheck:32},{no:80,items:[{line:`mint`,level:5,name:`冰爽薄荷冰沙`,rg:`柠檬茶5`},{line:`bev`,level:3,name:`研磨咖啡粉`,rg:`咖啡3`}],coins:26,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:10,maxOnScreen:5,rgItems:`柠檬茶5、咖啡3`,note:`24+2=26`,flags:[],priceCheck:26},{no:81,items:[{line:`food`,level:6,name:`浓香猫粮罐`,rg:`面包6`},{line:`meat`,level:4,name:`香煎大鸡腿`,rg:`薯条4`}],coins:26,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:10,maxOnScreen:5,rgItems:`面包6、薯条4`,note:`原文作「+26，+1笑脸」，未写「金币」二字，数字照抄。12+14=26`,flags:[],priceCheck:26},{no:82,items:[{line:`bev`,level:7,name:`猫爪拉花拿铁`,rg:`咖啡7`}],coins:24,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:10,maxOnScreen:5,rgItems:`咖啡7`,note:`原文作「+24，+1笑脸」`,flags:[],priceCheck:24},{no:83,items:[{line:`bev`,level:6,name:`经典香浓拿铁`,rg:`咖啡6`},{line:`meat`,level:3,name:`鲜嫩肉串`,rg:`薯条3`}],coins:22,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:10,maxOnScreen:5,rgItems:`咖啡6、薯条3`,note:`14+8=22`,flags:[],priceCheck:22},{no:84,items:[{line:`food`,level:4,name:`基础猫粮粒`,rg:`面包4`}],coins:4,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:10,maxOnScreen:5,rgItems:`面包4`,note:``,flags:[],priceCheck:4},{no:85,items:[{line:`bev`,level:8,name:`冰爽特调咖啡`,rg:`咖啡8`}],coins:36,smile:2,smileTiming:`afterClaim`,smileRaw:`+2（领奖后补）`,round:11,maxOnScreen:5,rgItems:`咖啡8`,note:`原文作「+36（+2）」。完成 8 个订单后获得：三级薯条 ×1、四级面包 ×3、四级咖啡 ×1、5 级面包 ×2。剩下 85 没有笑脸，完成笑脸任务后 85 笑脸 +2`,flags:[],priceCheck:36},{no:86,items:[{line:`food`,level:8,name:`臻选猫粮桶`,rg:`面包8`}],coins:32,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:11,maxOnScreen:5,rgItems:`面包8`,note:`第 11 轮。同为面包 8，本单是 +1，不是 +2`,flags:[],priceCheck:32},{no:87,items:[{line:`food`,level:7,name:`鲜肉猫粮袋`,rg:`面包7`},{line:`food`,level:3,name:`混合粗粮团`,rg:`面包3`}],coins:22,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:11,maxOnScreen:5,rgItems:`面包7、面包3`,note:`20+2=22`,flags:[],priceCheck:22},{no:88,items:[{line:`food`,level:6,name:`浓香猫粮罐`,rg:`面包6`},{line:`meat`,level:4,name:`香煎大鸡腿`,rg:`薯条4`}],coins:26,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:11,maxOnScreen:5,rgItems:`面包6、薯条4`,note:`12+14=26`,flags:[],priceCheck:26},{no:89,items:[{line:`plant`,level:5,name:`优雅茉莉盆`,rg:`蛋糕5`},{line:`fish`,level:3,name:`鲜嫩小鲫鱼`,rg:`鱼3`}],coins:32,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:11,maxOnScreen:5,rgItems:`蛋糕5、鱼3`,note:`第一次订单出现蛋糕。32−8=24，故蛋糕5 推算为 24（与难出线 5 级一致）`,flags:[],priceCheck:32},{no:90,items:[{line:`fish`,level:4,name:`肥美大鲫鱼`,rg:`鱼4`}],coins:14,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:11,maxOnScreen:5,rgItems:`鱼4`,note:``,flags:[],priceCheck:14},{no:91,items:[{line:`plant`,level:2,name:`破土冒芽盆`,rg:`蛋糕2`},{line:`plant`,level:4,name:`清新雏菊盆`,rg:`蛋糕4`}],coins:18,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:11,maxOnScreen:5,rgItems:`蛋糕2、蛋糕4`,note:`本记录首次出现低于 3 级的订单需求（蛋糕 2）。笑脸订单完成后获得：二级蛋糕 ×3、四级咖啡 ×1、四级面包 ×1、五级面包 ×2、四级鱼 ×2。这次很特殊，一次出 6 个订单，都带着笑脸。由本单与订单 106 可推算蛋糕2 = 4、蛋糕4 = 14`,flags:[`原记录就有 2 级需求（蛋糕2→花草2），照抄；后期自动出单仍只出 3 级以上`],priceCheck:18},{no:92,items:[{line:`mint`,level:5,name:`冰爽薄荷冰沙`,rg:`柠檬茶5`}],coins:24,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:12,maxOnScreen:6,rgItems:`柠檬茶5`,note:`第 12 轮。本轮笑脸订单有 10 个，目标开始增加`,flags:[],priceCheck:24},{no:93,items:[{line:`fish`,level:4,name:`肥美大鲫鱼`,rg:`鱼4`},{line:`plant`,level:3,name:`鲜嫩猫草盆`,rg:`蛋糕3`}],coins:22,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:12,maxOnScreen:6,rgItems:`鱼4、蛋糕3`,note:`14+8=22`,flags:[],priceCheck:22},{no:94,items:[{line:`plant`,level:6,name:`精致碗莲盆`,rg:`蛋糕6`}],coins:36,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:12,maxOnScreen:6,rgItems:`蛋糕6`,note:`原文作「+36，+1笑脸」。蛋糕 6 单件 36。原文：鱼 6 还能用体力做，蛋糕 6 要等时间；如果马上冷却要花费 40 钻石，或等 1 个小时，很难做，可促使充值或过一会再玩`,flags:[],priceCheck:36},{no:95,items:[{line:`food`,level:7,name:`鲜肉猫粮袋`,rg:`面包7`}],coins:20,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:12,maxOnScreen:6,rgItems:`面包7`,note:``,flags:[],priceCheck:20},{no:96,items:[{line:`fish`,level:6,name:`极品大鳊鱼`,rg:`鱼6`}],coins:36,smile:2,smileTiming:`onAppear`,smileRaw:`+2`,round:12,maxOnScreen:6,rgItems:`鱼6`,note:`鱼 6 单件 36`,flags:[],priceCheck:36},{no:97,items:[{line:`bev`,level:6,name:`经典香浓拿铁`,rg:`咖啡6`}],coins:14,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:12,maxOnScreen:6,rgItems:`咖啡6`,note:``,flags:[],priceCheck:14},{no:98,items:[{line:`fish`,level:3,name:`鲜嫩小鲫鱼`,rg:`鱼3`},{line:`bev`,level:4,name:`猫爪茶杯`,rg:`咖啡4`}],coins:22,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:12,maxOnScreen:6,rgItems:`鱼3、咖啡4`,note:`棋子与金币奖励均按实测记录`,flags:[],priceCheck:22},{no:99,items:[{line:`bev`,level:6,name:`经典香浓拿铁`,rg:`咖啡6`},{line:`meat`,level:3,name:`鲜嫩肉串`,rg:`薯条3`}],coins:22,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:12,maxOnScreen:6,rgItems:`咖啡6、薯条3`,note:`14+8=22`,flags:[],priceCheck:22},{no:100,items:[{line:`bev`,level:7,name:`猫爪拉花拿铁`,rg:`咖啡7`},{line:`food`,level:4,name:`基础猫粮粒`,rg:`面包4`}],coins:28,smile:0,smileTiming:`none`,smileRaw:`—（当时未写笑脸）`,round:12,maxOnScreen:6,rgItems:`咖啡7、面包4`,note:`24+4=28`,flags:[],priceCheck:28},{no:101,items:[{line:`fish`,level:6,name:`极品大鳊鱼`,rg:`鱼6`}],coins:36,smile:0,smileTiming:`none`,smileRaw:`—（当时未写笑脸）`,round:12,maxOnScreen:6,rgItems:`鱼6`,note:``,flags:[],priceCheck:36},{no:102,items:[{line:`fish`,level:5,name:`鲜活肥鲈鱼`,rg:`鱼5`}],coins:24,smile:0,smileTiming:`none`,smileRaw:`—（当时未写笑脸）`,round:12,maxOnScreen:6,rgItems:`鱼5`,note:``,flags:[],priceCheck:24},{no:103,items:[{line:`food`,level:8,name:`臻选猫粮桶`,rg:`面包8`}],coins:32,smile:2,smileTiming:`afterClaim`,smileRaw:`+2（领奖后补）`,round:13,maxOnScreen:6,rgItems:`面包8`,note:`10 个笑脸订单完成后，剩下 103、104 没有做。领取后增加 4 个订单，并且 103 +2 笑脸、104 +1 笑脸，当时有 6 个订单。笑脸获得：面包5 ×3、面包4 ×4、鱼4 ×1、咖啡5 ×3`,flags:[],priceCheck:32},{no:104,items:[{line:`bev`,level:8,name:`冰爽特调咖啡`,rg:`咖啡8`},{line:`mint`,level:4,name:`清凉薄荷气泡水`,rg:`柠檬茶4`}],coins:50,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:13,maxOnScreen:6,rgItems:`咖啡8、柠檬茶4`,note:`36+14=50，是验证「多件订单单价直接相加、没有折扣」的关键单`,flags:[],priceCheck:50},{no:105,items:[{line:`fish`,level:6,name:`极品大鳊鱼`,rg:`鱼6`},{line:`meat`,level:5,name:`秘制酱鸭`,rg:`薯条5`}],coins:60,smile:0,smileTiming:`none`,smileRaw:`—（当时未写笑脸）`,round:13,maxOnScreen:6,rgItems:`鱼6、薯条5`,note:`36+24=60，同样验证相加`,flags:[],priceCheck:60},{no:106,items:[{line:`food`,level:7,name:`鲜肉猫粮袋`,rg:`面包7`},{line:`plant`,level:2,name:`破土冒芽盆`,rg:`蛋糕2`}],coins:24,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:13,maxOnScreen:6,rgItems:`面包7、蛋糕2`,note:`20+4=24，与订单 91 推出的蛋糕2 = 4 一致`,flags:[`原记录就有 2 级需求（蛋糕2→花草2），照抄；后期自动出单仍只出 3 级以上`],priceCheck:24},{no:107,items:[{line:`mint`,level:5,name:`冰爽薄荷冰沙`,rg:`柠檬茶5`}],coins:24,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:13,maxOnScreen:6,rgItems:`柠檬茶5`,note:`第 13 轮`,flags:[],priceCheck:24},{no:108,items:[{line:`plant`,level:3,name:`鲜嫩猫草盆`,rg:`蛋糕3`}],coins:8,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:13,maxOnScreen:6,rgItems:`蛋糕3`,note:`蛋糕 3 单件 8`,flags:[],priceCheck:8},{no:109,items:[{line:`fish`,level:6,name:`极品大鳊鱼`,rg:`鱼6`}],coins:36,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:13,maxOnScreen:6,rgItems:`鱼6`,note:``,flags:[],priceCheck:36},{no:110,items:[{line:`fish`,level:3,name:`桂花米糕`,rg:`鱼3`},{line:`plant`,level:2,name:`破土冒芽盆`,rg:`蛋糕2`}],coins:28,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:13,maxOnScreen:6,rgItems:`鱼3、蛋糕2`,note:`棋子与金币奖励均按实测记录`,flags:[`原记录就有 2 级需求（蛋糕2→花草2），照抄；后期自动出单仍只出 3 级以上`],priceCheck:28},{no:111,items:[{line:`meat`,level:4,name:`香煎大鸡腿`,rg:`薯条4`}],coins:14,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:13,maxOnScreen:6,rgItems:`薯条4`,note:``,flags:[],priceCheck:14},{no:112,items:[{line:`bev`,level:7,name:`猫爪拉花拿铁`,rg:`咖啡7`}],coins:24,smile:0,smileTiming:`none`,smileRaw:`—（当时未写笑脸）`,round:13,maxOnScreen:6,rgItems:`咖啡7`,note:``,flags:[],priceCheck:24},{no:113,items:[{line:`food`,level:7,name:`鲜肉猫粮袋`,rg:`面包7`}],coins:20,smile:2,smileTiming:`afterClaim`,smileRaw:`+2（领奖后补）`,round:14,maxOnScreen:6,rgItems:`面包7`,note:`原文先写「（+2笑脸）」。完成 10 个笑脸后，没做完的 119、120、116、117 多出笑脸 +1，113 这个订单 +2。本轮获得：三级薯条 ×2、四级面包 ×3、三级鱼 ×2、四级鱼 ×1、五级咖啡 ×1。当时树母棋等级低，而且只有一个树母棋，蛋糕订单很难完成，要么充值，要么等时间`,flags:[],priceCheck:20},{no:114,items:[{line:`plant`,level:6,name:`精致碗莲盆`,rg:`蛋糕6`}],coins:36,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:14,maxOnScreen:6,rgItems:`蛋糕6`,note:``,flags:[],priceCheck:36},{no:115,items:[{line:`bev`,level:6,name:`经典香浓拿铁`,rg:`咖啡6`},{line:`bev`,level:3,name:`研磨咖啡粉`,rg:`咖啡3`}],coins:16,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:14,maxOnScreen:6,rgItems:`咖啡6、咖啡3`,note:`14+2=16`,flags:[],priceCheck:16},{no:116,items:[{line:`fish`,level:6,name:`极品大鳊鱼`,rg:`鱼6`},{line:`bev`,level:3,name:`研磨咖啡粉`,rg:`咖啡3`}],coins:38,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:14,maxOnScreen:6,rgItems:`鱼6、咖啡3`,note:`36+2=38`,flags:[],priceCheck:38},{no:117,items:[{line:`bev`,level:6,name:`经典香浓拿铁`,rg:`咖啡6`}],coins:14,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:14,maxOnScreen:6,rgItems:`咖啡6`,note:``,flags:[],priceCheck:14},{no:118,items:[{line:`mint`,level:5,name:`冰爽薄荷冰沙`,rg:`柠檬茶5`},{line:`food`,level:4,name:`基础猫粮粒`,rg:`面包4`}],coins:28,smile:0,smileTiming:`none`,smileRaw:`—（当时未写「金币 / 笑脸」）`,round:14,maxOnScreen:6,rgItems:`柠檬茶5、面包4`,note:`原文作「+28」。24+4=28`,flags:[],priceCheck:28},{no:119,items:[{line:`bev`,level:5,name:`浓缩咖啡液`,rg:`咖啡5`}],coins:8,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:14,maxOnScreen:6,rgItems:`咖啡5`,note:``,flags:[],priceCheck:8},{no:120,items:[{line:`meat`,level:4,name:`香煎大鸡腿`,rg:`薯条4`},{line:`bev`,level:4,name:`滤纸手冲液`,rg:`咖啡4`}],coins:18,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:14,maxOnScreen:6,rgItems:`薯条4、咖啡4`,note:`原文作「+18（+1笑脸）」。14+4=18，再次支持咖啡4 = 4`,flags:[],priceCheck:18},{no:121,items:[{line:`fish`,level:5,name:`鲜活肥鲈鱼`,rg:`鱼5`},{line:`fish`,level:3,name:`鲜嫩小鲫鱼`,rg:`鱼3`}],coins:32,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:14,maxOnScreen:6,rgItems:`鱼5、鱼3`,note:`第 14 轮。24+8=32`,flags:[],priceCheck:32},{no:122,items:[{line:`fish`,level:4,name:`肥美大鲫鱼`,rg:`鱼4`}],coins:14,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:14,maxOnScreen:6,rgItems:`鱼4`,note:``,flags:[],priceCheck:14},{no:123,items:[{line:`bev`,level:7,name:`猫爪拉花拿铁`,rg:`咖啡7`}],coins:24,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:14,maxOnScreen:6,rgItems:`咖啡7`,note:``,flags:[],priceCheck:24},{no:124,items:[{line:`plant`,level:3,name:`鲜嫩猫草盆`,rg:`蛋糕3`}],coins:8,smile:1,smileTiming:`afterClaim`,smileRaw:`+1（领奖后补）`,round:15,maxOnScreen:6,rgItems:`蛋糕3`,note:`原文作「+8（+1）」。完成笑脸后剩下 124、126 没有完成，照例后续加上笑脸：124 +1，126 +2`,flags:[],priceCheck:8},{no:125,items:[{line:`food`,level:6,name:`浓香猫粮罐`,rg:`面包6`},{line:`mint`,level:4,name:`清凉薄荷气泡水`,rg:`柠檬茶4`}],coins:26,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:15,maxOnScreen:6,rgItems:`面包6、柠檬茶4`,note:`12+14=26`,flags:[],priceCheck:26},{no:126,items:[{line:`bev`,level:8,name:`冰爽特调咖啡`,rg:`咖啡8`}],coins:36,smile:2,smileTiming:`afterClaim`,smileRaw:`+2（领奖后补）`,round:15,maxOnScreen:6,rgItems:`咖啡8`,note:`原文作「+36（+2）」。本轮获得：四级咖啡 ×2、五级咖啡 ×2、三级蛋糕 ×1、五级面包 ×3、四级面包 ×1、四级鱼 ×1`,flags:[],priceCheck:36},{no:127,items:[{line:`plant`,level:5,name:`优雅茉莉盆`,rg:`蛋糕5`},{line:`food`,level:4,name:`基础猫粮粒`,rg:`面包4`}],coins:28,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:15,maxOnScreen:6,rgItems:`蛋糕5、面包4`,note:`24+4=28，与订单 89 推出的蛋糕5 = 24 一致`,flags:[],priceCheck:28},{no:128,items:[{line:`food`,level:8,name:`臻选猫粮桶`,rg:`面包8`},{line:`toy`,level:4,name:`铃铛布老鼠`,rg:`泳圈4`}],coins:46,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:15,maxOnScreen:6,rgItems:`面包8、泳圈4`,note:`开始出现泳圈。储物箱是前面的订单就得到了，但之前还有 5–6 个订单没有完成；完成后是刷新了笑脸后，才刷新出泳圈订单。32+?=46，故泳圈4 推算为 14。单凭这一单不能定整条泳圈线，列入待补`,flags:[],priceCheck:46},{no:129,items:[{line:`fish`,level:5,name:`鲜活肥鲈鱼`,rg:`鱼5`},{line:`fish`,level:4,name:`肥美大鲫鱼`,rg:`鱼4`}],coins:38,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:15,maxOnScreen:6,rgItems:`鱼5、鱼4`,note:`24+14=38`,flags:[],priceCheck:38},{no:130,items:[{line:`food`,level:6,name:`浓香猫粮罐`,rg:`面包6`},{line:`mint`,level:3,name:`舒缓薄荷茶`,rg:`柠檬茶3`}],coins:20,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:15,maxOnScreen:6,rgItems:`面包6、柠檬茶3`,note:`12+8=20`,flags:[],priceCheck:20},{no:131,items:[{line:`meat`,level:4,name:`香煎大鸡腿`,rg:`薯条4`}],coins:14,smile:1,smileTiming:`onAppear`,smileRaw:`+1`,round:15,maxOnScreen:6,rgItems:`薯条4`,note:`记到这里，棋盘上 a9、b8、b9、d8、d9、e8、e9、g1、g2、g7、g8、g9 仍是半遮掩`,flags:[],priceCheck:14}],smileRounds:[{round:1,target:6,targetSrc:`原文`,reward:[{line:`food`,level:4,count:2,name:`一纸托小鱼饼`},{line:`food`,level:5,count:2,name:`粉纸袋猫粮`},{line:`bev`,level:4,count:2,name:`一杯清香绿茶`},{line:`bev`,level:5,count:1,name:`木托上的茶杯`}],rewardSrc:`【推断】原文忘记记录，按第2–3轮的样子补 7 件`},{round:2,target:6,targetSrc:`原文`,reward:[{line:`food`,level:4,count:1,name:`一纸托小鱼饼`},{line:`food`,level:5,count:1,name:`粉纸袋猫粮`},{line:`bev`,level:4,count:1,name:`一杯清香绿茶`},{line:`bev`,level:5,count:5,name:`木托上的茶杯`}],rewardSrc:`原文`},{round:3,target:6,targetSrc:`原文`,reward:[{line:`bev`,level:4,count:3,name:`一杯清香绿茶`},{line:`bev`,level:5,count:2,name:`木托上的茶杯`},{line:`food`,level:5,count:3,name:`粉纸袋猫粮`}],rewardSrc:`原文（9 件）`},{round:4,target:8,targetSrc:`原文`,reward:[{line:`food`,level:4,count:5,name:`一纸托小鱼饼`},{line:`food`,level:5,count:3,name:`粉纸袋猫粮`}],rewardSrc:`原文`},{round:5,target:8,targetSrc:`原文`,reward:[{line:`bev`,level:4,count:4,name:`一杯清香绿茶`},{line:`bev`,level:5,count:2,name:`木托上的茶杯`},{line:`meat`,level:3,count:2,name:`一小碗清汤`}],rewardSrc:`原文`},{round:6,target:8,targetSrc:`【推断】原文未写`,reward:[{line:`food`,level:5,count:5,name:`粉纸袋猫粮`},{line:`food`,level:4,count:1,name:`一纸托小鱼饼`},{line:`bev`,level:5,count:1,name:`木托上的茶杯`}],rewardSrc:`原文`},{round:7,target:8,targetSrc:`【推断】原文未写`,reward:[{line:`bev`,level:4,count:2,name:`一杯清香绿茶`},{line:`bev`,level:5,count:4,name:`木托上的茶杯`},{line:`food`,level:4,count:1,name:`一纸托小鱼饼`},{line:`food`,level:5,count:1,name:`粉纸袋猫粮`}],rewardSrc:`原文`},{round:8,target:8,targetSrc:`原文`,reward:[{line:`bev`,level:4,count:7,name:`一杯清香绿茶`},{line:`bev`,level:5,count:3,name:`木托上的茶杯`}],rewardSrc:`原文`},{round:9,target:8,targetSrc:`【推断】原文未写`,reward:[{line:`food`,level:4,count:2,name:`一纸托小鱼饼`},{line:`mint`,level:3,count:1,name:`桂花酸梅汤`},{line:`fish`,level:3,count:2,name:`紫菜绑寿司`},{line:`fish`,level:4,count:1,name:`鱼籽握寿司`},{line:`bev`,level:5,count:1,name:`木托上的茶杯`},{line:`bev`,level:4,count:2,name:`一杯清香绿茶`}],rewardSrc:`原文`},{round:10,target:8,targetSrc:`原文`,reward:[{line:`meat`,level:3,count:1,name:`一小碗清汤`},{line:`food`,level:4,count:3,name:`一纸托小鱼饼`},{line:`bev`,level:4,count:1,name:`一杯清香绿茶`},{line:`food`,level:5,count:2,name:`粉纸袋猫粮`}],rewardSrc:`原文`},{round:11,target:8,targetSrc:`【推断】原文未写`,reward:[{line:`plant`,level:2,count:3,name:`粉嫩小仙桃`},{line:`bev`,level:4,count:1,name:`一杯清香绿茶`},{line:`food`,level:4,count:1,name:`一纸托小鱼饼`},{line:`food`,level:5,count:2,name:`粉纸袋猫粮`},{line:`fish`,level:4,count:2,name:`鱼籽握寿司`}],rewardSrc:`原文`},{round:12,target:10,targetSrc:`原文`,reward:[{line:`food`,level:5,count:3,name:`粉纸袋猫粮`},{line:`food`,level:4,count:4,name:`一纸托小鱼饼`},{line:`fish`,level:4,count:1,name:`鱼籽握寿司`},{line:`bev`,level:5,count:3,name:`木托上的茶杯`}],rewardSrc:`原文`},{round:13,target:10,targetSrc:`原文`,reward:[{line:`meat`,level:3,count:2,name:`一小碗清汤`},{line:`food`,level:4,count:3,name:`一纸托小鱼饼`},{line:`fish`,level:3,count:2,name:`紫菜绑寿司`},{line:`fish`,level:4,count:1,name:`鱼籽握寿司`},{line:`bev`,level:5,count:1,name:`木托上的茶杯`}],rewardSrc:`原文`},{round:14,target:10,targetSrc:`【推断】原文未写`,reward:[{line:`bev`,level:4,count:2,name:`一杯清香绿茶`},{line:`bev`,level:5,count:2,name:`木托上的茶杯`},{line:`plant`,level:3,count:1,name:`带叶大仙桃`},{line:`food`,level:5,count:3,name:`粉纸袋猫粮`},{line:`food`,level:4,count:1,name:`一纸托小鱼饼`},{line:`fish`,level:4,count:1,name:`鱼籽握寿司`}],rewardSrc:`原文`},{round:15,target:10,targetSrc:`【推断】进行中`,reward:[{line:`food`,level:4,count:3,name:`一纸托小鱼饼`},{line:`food`,level:5,count:2,name:`粉纸袋猫粮`},{line:`bev`,level:4,count:2,name:`一杯清香绿茶`},{line:`bev`,level:5,count:2,name:`木托上的茶杯`},{line:`fish`,level:4,count:1,name:`鱼籽握寿司`}],rewardSrc:`【推断】记录在此轮中途结束`}],ordersLate:{maxOnScreen:6,foodDrinkShare:.8,levelRange:{"早期(<10级)":[3,6],"10级起好出线":[3,8],难出线上限:6},itemsPerOrder:{"1件":.45,"2件":.45,"3件":.1},smileRounds:[6,6,8,8,8,8,8,8,8,8,8,10,10,10,`之后 10`],highValue:`好出线 ≥8 级 或 难出线 ≥6 级 → +2 笑脸，否则 +1`,blockFromLevel:10,src:`Allen 定的规则 + 划划归纳；比例数字为【推断】`},stories:[{no:1,cost:26,xp:15,rgReward:`—`,note:`订单 2 后当时有 34 金币，可完成此剧情`,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:2,cost:16,xp:15,rgReward:`—`,note:`做完后升到 2 级，见 4.2`,reward:null,hasReward:!1,levelUpTo:2,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:3,cost:24,xp:15,rgReward:`—`,note:`此后剧情不强制，仅提醒`,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:4,cost:46,xp:15,rgReward:`泳圈1 ×1`,note:`此时进度中，2a 的半遮掩就是一个泳圈 1`,reward:`老鼠玩具1 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:5,cost:25,xp:15,rgReward:`—`,note:`做完后升到 3 级`,reward:null,hasReward:!1,levelUpTo:3,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:6,cost:24,xp:15,rgReward:`新手大礼包：10 个钻石、50 点体力`,note:`出现弹窗：达到 4 级可领取下一档礼包`,reward:`新手大礼包：钻石 ×10、体力 50`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:7,cost:24,xp:15,rgReward:`一级红色宝箱 ×1、狗窝1 ×1`,note:``,reward:`一级红色宝箱 ×1、狗窝1 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:8,cost:26,xp:15,rgReward:`生鱼3 ×1`,note:``,reward:`渔货3 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:9,cost:54,xp:15,rgReward:`—`,note:`做完后升到 4 级`,reward:null,hasReward:!1,levelUpTo:4,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:10,cost:26,xp:15,rgReward:`二级狗窝母棋 ×1`,note:``,reward:`狗窝2 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:11,cost:26,xp:15,rgReward:`—`,note:`过了这个剧情，回到合成页开始出现气泡，见 4.4`,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:12,cost:54,xp:15,rgReward:`一级购物车母棋`,note:``,reward:`猫粮母棋1 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:13,cost:26,xp:15,rgReward:`柠檬茶3 ×1`,note:`原文「3级橙汁子棋」`,reward:`猫薄荷3 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:14,cost:54,xp:15,rgReward:`一级红色宝箱 ×1、狗窝 ×1`,note:`做完后升到 5 级。此处狗窝未写等级`,reward:`一级红色宝箱 ×1、狗窝 ×1（原文未写等级，【推断】1级）`,hasReward:!0,levelUpTo:5,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:15,cost:26,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:16,cost:26,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:17,cost:54,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:18,cost:26,xp:15,rgReward:`3 级咖啡 ×1 子棋`,note:``,reward:`饮料3 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:19,cost:26,xp:15,rgReward:`3 级生鱼消耗类母棋 ×1`,note:`做完后升到 6 级`,reward:`渔货3 ×1（消耗类母棋）`,hasReward:!0,levelUpTo:6,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:20,cost:26,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:21,cost:54,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:22,cost:26,xp:15,rgReward:`一级红色宝箱 ×1`,note:``,reward:`一级红色宝箱 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:23,cost:26,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:24,cost:54,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:25,cost:54,xp:15,rgReward:`—`,note:`做完后升到 7 级`,reward:null,hasReward:!1,levelUpTo:7,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:26,cost:54,xp:15,rgReward:`柠檬茶3 ×1`,note:`原文「3级柠茶茶x1」`,reward:`猫薄荷3 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:27,cost:26,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:28,cost:80,xp:15,rgReward:`2 级狗 ×1`,note:``,reward:`狗2 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:29,cost:54,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:30,cost:54,xp:15,rgReward:`一级红色宝箱 ×1`,note:``,reward:`一级红色宝箱 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:31,cost:30,xp:15,rgReward:`一级树母棋 ×1`,note:`做完后升到 8 级（原文「生到8级」）`,reward:`花盆母棋1 ×1`,hasReward:!0,levelUpTo:8,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:32,cost:60,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:33,cost:90,xp:15,rgReward:`一级蛋糕子棋 ×1`,note:``,reward:`花草1 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:34,cost:60,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:35,cost:30,xp:15,rgReward:`六级面包子棋 ×1`,note:``,reward:`猫粮6 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:36,cost:30,xp:15,rgReward:`二级金币 ×1`,note:``,reward:`金币2 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:37,cost:90,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:38,cost:60,xp:15,rgReward:`一级红色宝箱 ×1`,note:`做完后升到 9 级`,reward:`一级红色宝箱 ×1`,hasReward:!0,levelUpTo:9,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:39,cost:60,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:40,cost:60,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:41,cost:60,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:42,cost:30,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:43,cost:90,xp:15,rgReward:`一级树母棋 ×1`,note:``,reward:`花盆母棋1 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:44,cost:60,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:45,cost:90,xp:15,rgReward:`一级红色宝箱 ×1`,note:`做完后升到 10 级`,reward:`一级红色宝箱 ×1`,hasReward:!0,levelUpTo:10,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:46,cost:30,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:47,cost:60,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:48,cost:90,xp:15,rgReward:`—`,note:`这时候出现狗的特殊订单。Allen 说稍后截图，待补`,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:49,cost:60,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:50,cost:60,xp:15,rgReward:`一级蛋糕子棋 ×1`,note:``,reward:`花草1 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:51,cost:90,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:52,cost:60,xp:15,rgReward:`—`,note:`做完后升到 11 级`,reward:null,hasReward:!1,levelUpTo:11,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:53,cost:100,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:54,cost:60,xp:15,rgReward:`一级红色宝箱 ×1`,note:``,reward:`一级红色宝箱 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:55,cost:30,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:56,cost:60,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:57,cost:30,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:58,cost:150,xp:15,rgReward:`—`,note:`本记录中最贵的剧情`,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:59,cost:60,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:60,cost:30,xp:15,rgReward:`—`,note:`做完后升到 12 级`,reward:null,hasReward:!1,levelUpTo:12,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:61,cost:60,xp:15,rgReward:`三级泳圈子棋 ×1`,note:`这里刚好合成到五级储物箱（打开宝箱，加上剧情送的母棋，用低级母棋合成到的）`,reward:`老鼠玩具3 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:62,cost:90,xp:15,rgReward:`—`,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`原文`,type:`dialogue`,typeSrc:`【占位】剧情文案定后按文案填`},{no:63,cost:120,xp:15,rgReward:`三级贝壳子棋 ×1`,note:`记录到此。12 级以后的剧情待补`,reward:`猫窝3 ×1`,hasReward:!0,levelUpTo:null,src:`原文`,type:`build`,typeSrc:`【占位】剧情文案定后按文案填`},{no:64,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:65,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:66,cost:30,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:67,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:68,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:13,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:69,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:70,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:71,cost:30,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:72,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:73,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:74,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:75,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:76,cost:30,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:14,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:77,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:78,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:79,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:80,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:81,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:82,cost:30,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:83,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:84,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:15,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:85,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:86,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:87,cost:30,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:88,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:89,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:90,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:91,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:92,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:93,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:16,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:94,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:95,cost:30,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:96,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:97,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:98,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:99,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:100,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:101,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:102,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:17,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:103,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:104,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:105,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:106,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:107,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:108,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:109,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:110,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:111,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:18,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:112,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:113,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:114,cost:30,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:115,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:116,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:117,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:118,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:119,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:120,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:19,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:121,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:122,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:123,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:124,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:125,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:126,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:127,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:128,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:129,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:130,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:20,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:131,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:132,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:133,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:134,cost:30,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:135,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:136,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:137,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:138,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:139,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:140,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:21,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:141,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:142,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:143,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:144,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:145,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:146,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:147,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:148,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:149,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:150,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:22,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:151,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:152,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:153,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:154,cost:30,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:155,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:156,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:157,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:158,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:159,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:160,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:23,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:161,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:162,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:163,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:164,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:165,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:166,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:167,cost:150,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:168,cost:90,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:169,cost:100,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`build`,typeSrc:`【占位】`},{no:170,cost:60,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:null,src:`【推断】`,type:`dialogue`,typeSrc:`【占位】`},{no:171,cost:120,xp:15,rgReward:null,note:``,reward:null,hasReward:!1,levelUpTo:24,src:`【推断】`,type:`build`,typeSrc:`【占位】`}],storyXp:15,levels:[{level:2,stories:`1–2`,count:2,xp:30,xpSrc:`原文`,reward:`体力宝箱 ×1（首次点击必出 体力4×1、体力3×1、体力2×1、体力1×2）；欢迎礼盒 ×1；猫粮母棋4 ×1；弹窗新手大礼包送钻石 ×50`,gift:`领取后弹出上锁的新手大礼包：再完成 4 个剧情任务即可领取下一档`,unlock:`欢迎礼盒`},{level:3,stories:`3–5`,count:3,xp:45,xpSrc:`原文`,reward:`存钱罐（金猪）×1；饮料母棋1 ×1；商店开启；送钻石 ×10、体力 100`,gift:`下一档在剧情 6 领取：钻石 10、体力 50，并提示达到 4 级可领下一档`,unlock:`商店`},{level:4,stories:`6–9`,count:4,xp:60,xpSrc:`推算（=4×15；Allen 口述参考 3→4 为 60）`,reward:`体力宝箱 ×1；笑脸（评分）开启，第1轮 6 个笑脸，强制教学`,gift:`新手大礼包：体力 50、食物礼盒（=猫粮补给箱【推断】）；弹窗：到达 5 级可领下一档`,unlock:`笑脸`},{level:5,stories:`10–14`,count:5,xp:75,xpSrc:`推算（Allen 口述参考 75）`,reward:`一级红色宝箱 ×1；存钱罐 ×1；（卡牌系统弹出——本作不做）`,gift:`新手大礼包：存钱罐 ×1、体力 50；上锁下一档：到达 6 级`,unlock:`（卡牌：不做）`},{level:6,stories:`15–19`,count:5,xp:75,xpSrc:`推算（Allen 口述参考 75）`,reward:`一级红色宝箱 ×1；体力宝箱 ×1；玩具母棋（原文未写等级，【推断】1级）×1；每日任务开启`,gift:`新手大礼包：2星卡包（不做，先不发）、钻石 ×10；上锁下一档：达到 7 级`,unlock:`每日任务`},{level:7,stories:`20–25`,count:6,xp:90,xpSrc:`推算`,reward:`绿色宝箱 ×1；体力宝箱 ×1；花盆母棋1 ×1；每日奖励开启（以后做）`,gift:`新手大礼包：3级卡包（不做）、聪明宝箱 ×1`,unlock:`每日奖励（以后做）`},{level:8,stories:`26–31`,count:6,xp:90,xpSrc:`推算`,reward:`一级绿色宝箱 ×1；体力宝箱 ×1；花盆母棋3 ×1`,gift:`新手大礼包：3级卡包（不做）、体力 50`,unlock:``},{level:9,stories:`32–38`,count:7,xp:105,xpSrc:`推算`,reward:`一级绿色宝箱 ×1；体力宝箱 ×2；花盆母棋4 ×1（与棋盘 e1 的花盆5 线合到 6 级才出花草）`,gift:`新手大礼包：4星卡包（不做）、钻石 ×10`,unlock:``},{level:10,stories:`39–45`,count:7,xp:105,xpSrc:`推算`,reward:`一级红色宝箱 ×1；体力宝箱 ×1`,gift:`新手大礼包：5星卡包 ×1（不做）、体力 50`,unlock:`狗特殊订单（约剧情 48，以后做）；后期卡关规则从本级起生效`},{level:11,stories:`46–52`,count:7,xp:105,xpSrc:`推算`,reward:`一级绿色宝箱 ×1；体力宝箱 ×1；玩具母棋1 ×1`,gift:`新手大礼包：肉类补给箱 ×1（原「薯条礼包」）、钻石 ×10`,unlock:``},{level:12,stories:`53–60`,count:8,xp:120,xpSrc:`推算`,reward:`一级绿色宝箱 ×1；体力宝箱 ×1；玩具母棋2 ×1`,gift:`没有新人礼包了`,unlock:``},{level:13,stories:`61–68`,count:8,xp:120,xpSrc:`【推断】`,reward:`【推断】一级绿色宝箱 ×1；体力宝箱 ×1`,gift:`—`,unlock:``},{level:14,stories:`69–76`,count:8,xp:120,xpSrc:`【推断】`,reward:`【推断】一级绿色宝箱 ×1；体力宝箱 ×1；一级红色宝箱 ×1`,gift:`—`,unlock:``},{level:15,stories:`77–84`,count:8,xp:120,xpSrc:`【推断】`,reward:`【推断】一级绿色宝箱 ×1；体力宝箱 ×1`,gift:`—`,unlock:``},{level:16,stories:`85–93`,count:9,xp:135,xpSrc:`【推断】`,reward:`【推断】一级绿色宝箱 ×1；体力宝箱 ×1；一级红色宝箱 ×1`,gift:`—`,unlock:``},{level:17,stories:`94–102`,count:9,xp:135,xpSrc:`【推断】`,reward:`【推断】一级绿色宝箱 ×1；体力宝箱 ×1`,gift:`—`,unlock:``},{level:18,stories:`103–111`,count:9,xp:135,xpSrc:`【推断】`,reward:`【推断】一级绿色宝箱 ×1；体力宝箱 ×1；一级红色宝箱 ×1`,gift:`—`,unlock:``},{level:19,stories:`112–120`,count:9,xp:135,xpSrc:`【推断】`,reward:`【推断】一级绿色宝箱 ×1；体力宝箱 ×1`,gift:`—`,unlock:``},{level:20,stories:`121–130`,count:10,xp:150,xpSrc:`【推断】`,reward:`【推断】一级绿色宝箱 ×1；体力宝箱 ×1；一级红色宝箱 ×1`,gift:`—`,unlock:``},{level:21,stories:`131–140`,count:10,xp:150,xpSrc:`【推断】`,reward:`【推断】一级绿色宝箱 ×1；体力宝箱 ×1`,gift:`—`,unlock:``},{level:22,stories:`141–150`,count:10,xp:150,xpSrc:`【推断】`,reward:`【推断】一级绿色宝箱 ×1；体力宝箱 ×1；一级红色宝箱 ×1`,gift:`—`,unlock:``},{level:23,stories:`151–160`,count:10,xp:150,xpSrc:`【推断】`,reward:`【推断】一级绿色宝箱 ×1；体力宝箱 ×1`,gift:`—`,unlock:``},{level:24,stories:`161–171`,count:11,xp:165,xpSrc:`【推断】`,reward:`【推断】一级绿色宝箱 ×1；体力宝箱 ×1；一级红色宝箱 ×1`,gift:`—`,unlock:``}],openingBoard:[{cell:`a1`,type:`producer`,id:`p_plant`,level:2,name:`花盆母棋 2级`,kind:`冷却类母棋`,rg:`树 2级（冷却类母棋）`,cover:`closed`},{cell:`b1`,type:`producer`,id:`p_catch`,level:1,name:`渔货 1级（一卷渔线）`,kind:`消耗类母棋`,rg:`生鱼 1级（消耗类母棋）`,cover:`closed`},{cell:`c1`,type:`item`,line:`dog`,level:1,name:`狗 1级（文字）`,rg:`狗 1级（子棋）`,cover:`closed`},{cell:`d1`,type:`item`,line:`mint`,level:3,name:`舒缓薄荷茶（猫薄荷3）`,rg:`柠檬茶 3级（子棋）`,cover:`closed`},{cell:`e1`,type:`producer`,id:`p_plant`,level:5,name:`花盆母棋 5级`,kind:`冷却类母棋`,rg:`树 5级（冷却类母棋）`,cover:`closed`},{cell:`f1`,type:`producer`,id:`p_net`,level:4,name:`渔网母棋 4级`,kind:`特殊母棋（产母棋）`,rg:`渔网 4级（特殊母棋）`,cover:`closed`},{cell:`g1`,type:`item`,line:`wand`,level:1,name:`飘逸羽毛（逗猫棒1）`,rg:`泳镜 1级（子棋（储物箱第二条线））`,cover:`closed`},{cell:`a2`,type:`item`,line:`toy`,level:1,name:`零散旧毛线（老鼠玩具1）`,rg:`泳圈 1级（子棋）`,cover:`closed`},{cell:`b2`,type:`item`,line:`food`,level:7,name:`鲜肉猫粮袋（猫粮7）`,rg:`面包 7级（子棋）`,cover:`closed`},{cell:`c2`,type:`item`,line:`meat`,level:4,name:`香煎大鸡腿（肉类4）`,rg:`薯条 4级（子棋）`,cover:`closed`},{cell:`d2`,type:`item`,line:`bev`,level:3,name:`研磨咖啡粉（饮料3）`,rg:`咖啡 3级（子棋）`,cover:`closed`},{cell:`e2`,type:`item`,line:`toy`,level:2,name:`缠绕毛线球（老鼠玩具2）`,rg:`泳圈 2级（子棋）`,cover:`closed`},{cell:`f2`,type:`item`,line:`bev`,level:2,name:`饱满咖啡豆（饮料2）`,rg:`咖啡 2级（子棋）`,cover:`closed`},{cell:`g2`,type:`item`,line:`fish`,level:6,name:`极品大鳊鱼（鱼类食品6）`,rg:`熟鱼 6级（子棋）`,cover:`closed`},{cell:`a3`,type:`coin`,level:1,name:`金币 1级`,rg:`金币 1级`,cover:`closed`},{cell:`b3`,type:`item`,line:`food`,level:7,name:`鲜肉猫粮袋（猫粮7）`,rg:`面包 7级（子棋）`,cover:`closed`},{cell:`c3`,type:`item`,line:`food`,level:6,name:`浓香猫粮罐（猫粮6）`,rg:`面包 6级（子棋）`,cover:`closed`},{cell:`d3`,type:`item`,line:`food`,level:6,name:`浓香猫粮罐（猫粮6）`,rg:`面包 6级（子棋）`,cover:`closed`},{cell:`e3`,type:`item`,line:`bev`,level:1,name:`单颗咖啡豆（饮料1）`,rg:`咖啡 1级（子棋）`,cover:`closed`},{cell:`f3`,type:`item`,line:`food`,level:6,name:`浓香猫粮罐（猫粮6）`,rg:`面包 6级（子棋）`,cover:`closed`},{cell:`g3`,type:`coin`,level:4,name:`金币 4级`,rg:`金币 4级`,cover:`closed`},{cell:`a4`,type:`item`,line:`food`,level:4,name:`基础猫粮粒（猫粮4）`,rg:`面包 4级（子棋）`,cover:`closed`},{cell:`b4`,type:`producer`,id:`p_food`,level:2,name:`猫粮母棋 2级`,kind:`普通母棋`,rg:`购物车 2级（普通母棋·开局）`,cover:`open`},{cell:`c4`,type:`item`,line:`food`,level:2,name:`营养面粉（猫粮2）`,rg:`面包 2级（子棋）`,cover:`closed`},{cell:`d4`,type:`item`,line:`meat`,level:2,name:`精选肉丁（肉类2）`,rg:`薯条 2级（子棋）`,cover:`closed`},{cell:`e4`,type:`item`,line:`food`,level:2,name:`营养面粉（猫粮2）`,rg:`面包 2级（子棋）`,cover:`closed`},{cell:`f4`,type:`item`,line:`bev`,level:5,name:`浓缩咖啡液（饮料5）`,rg:`咖啡 5级（子棋）`,cover:`closed`},{cell:`g4`,type:`producer`,id:`p_net`,level:2,name:`渔网母棋 2级`,kind:`特殊母棋（产母棋）`,rg:`渔网 2级（特殊母棋）`,cover:`closed`},{cell:`a5`,type:`item`,line:`food`,level:3,name:`混合粗粮团（猫粮3）`,rg:`面包 3级（子棋）`,cover:`closed`},{cell:`b5`,type:`producer`,id:`p_food`,level:2,name:`猫粮母棋 2级`,kind:`普通母棋`,rg:`购物车 2级（普通母棋·开局）`,cover:`open`},{cell:`c5`,type:`producer`,id:`p_food`,level:3,name:`猫粮母棋 3级`,kind:`普通母棋`,rg:`购物车 3级（普通母棋·开局半遮）`,cover:`half`},{cell:`d5`,type:`producer`,id:`p_food`,level:3,name:`猫粮母棋 3级`,kind:`普通母棋`,rg:`购物车 3级（普通母棋）`,cover:`closed`},{cell:`e5`,type:`item`,line:`food`,level:5,name:`酥脆猫粮饼（猫粮5）`,rg:`面包 5级（子棋）`,cover:`closed`},{cell:`f5`,type:`producer`,id:`p_bev`,level:3,name:`饮料母棋 3级`,kind:`普通母棋`,rg:`咖啡机 3级（普通母棋）`,cover:`closed`},{cell:`g5`,type:`producer`,id:`p_net`,level:1,name:`渔网母棋 1级`,kind:`特殊母棋（产母棋）`,rg:`渔网 1级（特殊母棋）`,cover:`closed`},{cell:`a6`,type:`producer`,id:`p_bev`,level:1,name:`饮料母棋 1级`,kind:`普通母棋`,rg:`咖啡机 1级（普通母棋）`,cover:`closed`},{cell:`b6`,type:`item`,line:`meat`,level:3,name:`鲜嫩肉串（肉类3）`,rg:`薯条 3级（子棋）`,cover:`closed`},{cell:`c6`,type:`item`,line:`meat`,level:1,name:`新鲜生肉（肉类1）`,rg:`薯条 1级（子棋）`,cover:`closed`},{cell:`d6`,type:`item`,line:`food`,level:5,name:`酥脆猫粮饼（猫粮5）`,rg:`面包 5级（子棋）`,cover:`closed`},{cell:`e6`,type:`item`,line:`food`,level:3,name:`混合粗粮团（猫粮3）`,rg:`面包 3级（子棋）`,cover:`closed`},{cell:`f6`,type:`item`,line:`meat`,level:3,name:`鲜嫩肉串（肉类3）`,rg:`薯条 3级（子棋）`,cover:`closed`},{cell:`g6`,type:`producer`,id:`p_catch`,level:3,name:`渔货 3级（竹柄渔网）`,kind:`消耗类母棋`,rg:`生鱼 3级（消耗类母棋）`,cover:`closed`},{cell:`a7`,type:`item`,line:`dog`,level:3,name:`狗 3级（文字）`,rg:`狗 3级（子棋）`,cover:`closed`},{cell:`b7`,type:`producer`,id:`p_toy`,level:1,name:`玩具母棋 1级`,kind:`普通母棋`,rg:`储物箱 1级（普通母棋）`,cover:`closed`},{cell:`c7`,type:`producer`,id:`p_bev`,level:2,name:`饮料母棋 2级`,kind:`普通母棋`,rg:`咖啡机 2级（普通母棋）`,cover:`closed`},{cell:`d7`,type:`producer`,id:`p_dog`,level:1,name:`狗窝 1级`,kind:`冷却类母棋（文字）`,rg:`狗窝 1级（普通母棋）`,cover:`closed`},{cell:`e7`,type:`producer`,id:`p_plant`,level:1,name:`花盆母棋 1级`,kind:`冷却类母棋`,rg:`树 1级（冷却类母棋）`,cover:`closed`},{cell:`f7`,type:`producer`,id:`p_toy`,level:2,name:`玩具母棋 2级`,kind:`普通母棋`,rg:`储物箱 2级（普通母棋）`,cover:`closed`},{cell:`g7`,type:`item`,line:`bev`,level:10,name:`殿堂级咖啡大师杯（饮料10）`,rg:`咖啡 10级（子棋）`,cover:`closed`},{cell:`a8`,type:`item`,line:`plant`,level:3,name:`鲜嫩猫草盆（花草3）`,rg:`蛋糕 3级（子棋）`,cover:`closed`},{cell:`b8`,type:`item`,line:`food`,level:10,name:`皇家猫粮大粮仓（猫粮10）`,rg:`面包 10级（子棋）`,cover:`closed`},{cell:`c8`,type:`item`,line:`plant`,level:4,name:`清新雏菊盆（花草4）`,rg:`蛋糕 4级（子棋）`,cover:`closed`},{cell:`d8`,type:`item`,line:`toy`,level:7,name:`机械遥控鼠（老鼠玩具7）`,rg:`泳圈 7级（子棋）`,cover:`closed`},{cell:`e8`,type:`item`,line:`bed`,level:1,name:`暖心碎稻草（猫窝1）`,rg:`贝壳 1级（子棋）`,cover:`closed`},{cell:`f8`,type:`producer`,id:`p_bed`,level:1,name:`猫窝母棋 1级`,kind:`普通母棋`,rg:`珊瑚 1级（普通母棋）`,cover:`closed`},{cell:`g8`,type:`item`,line:`fish`,level:7,name:`巨型青波鱼（鱼类食品7）`,rg:`熟鱼 7级（子棋）`,cover:`closed`},{cell:`a9`,type:`item`,line:`bed`,level:5,name:`经典纸箱窝（猫窝5）`,rg:`贝壳 5级（子棋）`,cover:`closed`},{cell:`b9`,type:`item`,line:`toy`,level:5,name:`仿真跳跳鼠（老鼠玩具5）`,rg:`泳圈 5级（子棋）`,cover:`closed`},{cell:`c9`,type:`producer`,id:`p_bed`,level:2,name:`猫窝母棋 2级`,kind:`普通母棋`,rg:`珊瑚 2级（普通母棋）`,cover:`closed`},{cell:`d9`,type:`item`,line:`food`,level:9,name:`营养猫粮箱（猫粮9）`,rg:`面包 9级（子棋）`,cover:`closed`},{cell:`e9`,type:`item`,line:`bed`,level:4,name:`质朴竹编篮（猫窝4）`,rg:`贝壳 4级（子棋）`,cover:`closed`},{cell:`f9`,type:`item`,line:`bed`,level:5,name:`经典纸箱窝（猫窝5）`,rg:`贝壳 5级（子棋）`,cover:`closed`},{cell:`g9`,type:`item`,line:`wand`,level:5,name:`缤纷彩带棒（逗猫棒5）`,rg:`潜水脚蹼 5级（子棋（储物箱第二条线））`,cover:`closed`}],calibration:[{playerLevel:1,fromOrder:1},{playerLevel:2,fromOrder:4},{playerLevel:3,fromOrder:9},{playerLevel:4,fromOrder:15},{playerLevel:5,fromOrder:26},{playerLevel:6,fromOrder:34},{playerLevel:7,fromOrder:48},{playerLevel:8,fromOrder:61},{playerLevel:9,fromOrder:79},{playerLevel:10,fromOrder:95},{playerLevel:11,fromOrder:109},{playerLevel:12,fromOrder:128}],orderXp:0,startCoins:`【推断】0（订单2后正好 2+32=34）`},Le={p_food:`food`,p_bev:`bev`,p_toy:`toy`,p_bed:`bed`,p_net:`boat`,p_catch:`net`,p_plant:`plant`,p_dog:`dog`},Re={food:`food`,bev:`bev`,toy:`toy`,bed:`bed`,boat:`fish`,net:`fish`,plant:`plant`,dog:`dog`};function ze(e){return L.ordersEarly.find(t=>t.no===e)??null}function Be(e){return L.stories.find(t=>t.no===e)??null}var Ve={food:{side:`meat`,from:5},bev:{side:`mint`,from:5},toy:{side:`wand`,from:4}};function He(e,t){if(typeof e==`string`)return He(t.find(e=>e.id===`p_food`)?.drop,t);if(Array.isArray(e))return e.filter(e=>!!e&&typeof e==`object`&&`level`in e&&(`e1`in e||`catch1`in e)).map(e=>({level:e.level??0,hard:e.hard??0,e1:e.e1??0,e2:e.e2??0,e3:e.e3??0,rare:e.rare??0,catch1:e.catch1,catch2:e.catch2,catch3:e.catch3}))}function Ue(e){if(!Array.isArray(e))return;let t=e.filter(e=>!!e&&typeof e==`object`&&`items`in e);if(t.length)return t.map(e=>({level:e.level,items:e.items,cooldownMin:e.cooldownMin??0}))}function We(e){if(!e||typeof e!=`object`||!(`tapsPerRound`in e))return null;let t=e,n=t.tapsPerRound??[1,1],r=t.cooldownSec??[0,0];return{taps:[n[0]??1,n[1]??n[0]??1],seconds:[r[0]??0,r[1]??r[0]??0]}}function R(e){e.economy.xpPerTask=L.storyXp,e.economy.orderXp=0,e.economy.startCoins=0,e.economy.levelTaskThresholds=L.levels.map(e=>e.xp),e.economy.producerMaxLevel=11,e.economy.speed4Level=10,e.economy.foodDrinkShare=L.ordersLate.foodDrinkShare,e.economy.blockFromLevel=L.ordersLate.blockFromLevel,e.economy.producerCooldownOn=0,e.economy.smileGoal=L.smileRounds[0]?.target??6,e.economy.giftCooldownMs=12e4,e.orders.maxActive=L.ordersLate.maxOnScreen,Ge(e),e.economy.levelRewards=L.levels.map(e=>({level:e.level,rewards:et(e.reward??``)}));let t=L.resources.energy;e.items.potions=t.map((e,t)=>({tier:t+1,name:`体力${t+1}`,energy:e})),e.items.gems=L.resources.gem.map((e,t)=>({tier:t+1,name:`钻石${t+1}`,amount:e}));for(let[t,n]of Object.entries(L.lines)){let r=e.items.lines.find(e=>e.id===t);r||(r={id:t,name:n.name,color:`#8a6a4a`,levels:[]},e.items.lines.push(r)),r.name=suppliedLineNames[t]??n.name;const artwork=suppliedItems[t];
const levels=artwork?Object.keys(artwork).map(Number):n.levels.map(level=>level.level);
r.levels=levels.map(level=>{
  const rule=n.levels.find(item=>item.level===level)??n.levels.at(-1);
  return {level,name:artwork?.[level]?.name??rule.name,orderable:rule.orderable,coins:rule.price??0};
})}let n=e.items.lines.find(e=>e.id===`coin`);n&&(n.collect=`coin`,n.levels=L.resources.coin.map((e,t)=>({level:t+1,name:`冥币${t+1}`,orderable:!1,coins:e})));for(let t of L.producers){let n=Le[t.id]??t.id,r=e.producers.find(e=>e.id===n),i=t.type===`cooldown`?`plant`:t.id===`p_catch`?`consumable`:t.id===`p_net`?`netSource`:`normal`;r||(r={id:n,name:t.name,line:Re[n]??`food`,grant:`never`,kind:i},e.producers.push(r)),r.name=suppliedProducerNames[n]??t.name,r.kind=i,r.maxLevel=t.levels,r.produceFrom=n==='toy'||n==='bed'?4:n==='plant'?5:t.produceFrom;let a=Ve[n];a&&(r.side=a.side,r.sideFrom=a.from),r.drops=(He(t.drop,L.producers)??[]).map(drop=>n==='food'&&drop.level===5?{...drop,hard:10,e1:88.4,e2:1,e3:.4,rare:.2}:drop),r.bursts=t.id===`p_catch`?[{level:t.produceFrom,items:t.drop?.items??12,cooldownMin:0}]:Ue(t.drop),r.tapCooldown=We(t.cooldown);
  if(n==='plant'&&!r.bursts?.some(burst=>burst.level===5)){
    const first=r.bursts?.[0];
    if(first)r.bursts.unshift({...first,level:5});
  }
  if((n==='toy'||n==='bed')&&!r.drops.some(drop=>drop.level===4)){
    r.drops.unshift({level:4,hard:0,e1:100,e2:0,e3:0,rare:0});
  }
}e.buildings.steps=[{id:`story`,name:`剧情`,tasks:L.stories.map(e=>({id:`s${e.no}`,name:`剧情 ${e.no}`,price:e.cost,part:`sign`}))}]}function Ge(e){let t=L.chests.find(e=>e.id===`energy_chest`);e.economy.newbieChest=(t?.firstOpenFixed??[`体力4`,`体力3`,`体力2`,`体力1`,`体力1`]).map(e=>Ke(e)),e.economy.newbieChestFixed=!0,e.economy.newbieChestCount=1;let n=t&&typeof t.table==`object`?t.table:null;e.economy.chestWeights=n?Object.entries(n).map(([e,t])=>({energy:Ke(e),weight:t})):[{energy:2,weight:40},{energy:6,weight:20},{energy:15,weight:20},{energy:40,weight:20}]}function Ke(e){let t=Number(e.match(/(\d+)/)?.[1]??1);return L.resources.energy[t-1]??0}function qe(e,t){return L.lines[e]?.levels.find(e=>e.level===t)?.price??0}var Je={猫粮母棋:`food`,饮料母棋:`bev`,玩具母棋:`toy`,猫窝母棋:`bed`,花盆母棋:`plant`,渔网母棋:`boat`,渔货:`net`,狗窝:`dog`};function Ye(e){let t=[],n=``,r=0;for(let i of e)(i===`（`||i===`(`)&&(r+=1),(i===`）`||i===`)`)&&r>0&&--r,r===0&&(i===`；`||i===`;`||i===`、`)?(n.trim()&&t.push(n.trim()),n=``):n+=i;return n.trim()&&t.push(n.trim()),t}var Xe=[[/老鼠玩具\s*(\d+)?/,`toy`],[/猫薄荷\s*(\d+)?/,`mint`],[/花草\s*(\d+)?/,`plant`],[/猫粮(?!母棋)\s*(\d+)?/,`food`],[/饮料(?!母棋)\s*(\d+)?/,`bev`],[/肉类(?!补给)\s*(\d+)?/,`meat`],[/猫窝(?!母棋)\s*(\d+)?/,`bed`],[/狗(?!窝)\s*(\d+)?/,`dog`],[/金币\s*(\d+)?/,`coin`]];function Ze(e,t){let n=Number(e.match(/×\s*(\d+)/)?.[1]??1);return Array.from({length:Math.max(1,n)},()=>({...t}))}function Qe(e){let t=e.split(/[、,，]/).map(e=>e.trim()).filter(Boolean),n=[];for(let e of t)/卡包/.test(e)||n.push(...$e(e).filter(e=>e.id!==`gift`&&e.id!==`note`));return n}function $e(e){let t=e.trim();if(!t||/^[；;、\s]+$/.test(t)||/卡包/.test(t))return[];if(/新手大礼包/.test(t)){let e=Qe(t.replace(/.*?新手大礼包[:：]?/,``));return e.length?[{id:`gift`,name:`新手大礼包`,bundle:e}]:[]}if(/不做|开启|商店|卡牌|每日|弹窗|上锁|下一档/.test(t)&&!/钻石|体力|母棋|宝箱|礼盒|渔货|狗窝|存钱罐|金猪/.test(t))return[];if(/欢迎礼盒/.test(t))return Ze(t,{id:`welcome`,name:`欢迎礼盒`});if(/食物礼盒|猫粮补给箱/.test(t))return Ze(t,{id:`foodbox`,name:`食物礼盒`});if(/聪明宝箱/.test(t))return Ze(t,{id:`smart`,name:`聪明宝箱`});if(/红色(?:高级)?宝箱/.test(t)){
  const tier=/二级|2级|高级/.test(t)?2:1;
  return Ze(t,{id:'red',name:tier===2?'红色高级宝箱':'红色宝箱',tier});
}
if(/惊喜礼盒/.test(t))return Ze(t,{id:'surprise',name:'惊喜礼盒'});
if(/母体棋子挑选宝箱/.test(t))return Ze(t,{id:'pick',name:'母棋挑选宝箱'});if(/绿色宝箱/.test(t))return Ze(t,{id:`green`,name:`绿色宝箱`});if(/肉类补给箱|薯条礼包|薯条补给/.test(t))return Ze(t,{id:`meatbox`,name:`肉类补给箱`});if(/存钱罐|金猪/.test(t))return Ze(t,{id:`piggy`,name:`金猪`,producerLevel:1});if(/体力宝箱/.test(t))return Ze(t,{id:`chest`,name:`体力宝箱`});let n=t.match(/钻石\s*×?\s*(\d+)/);if(n&&!t.includes(`宝箱`))return[{id:`pack`,name:`钻石 ×${n[1]}`,gems:Number(n[1])}];let r=t.match(/体力\s*(\d+)/);if(r&&!t.includes(`宝箱`))return[{id:`energy`,name:`体力 ${r[1]}`,energy:Number(r[1])}];if(/宝箱|礼盒|补给箱/.test(t))return Ze(t,{id:`chest`,name:t.replace(/×\s*\d+/,``).trim()});let i=t.match(/(猫粮母棋|饮料母棋|玩具母棋|猫窝母棋|花盆母棋|渔网母棋|渔货|狗窝)\s*(\d+)?/);if(i)return Ze(t,{id:Je[i[1]??``]??`food`,name:t,producerLevel:Number(i[2]??1)||1});for(let[e,n]of Xe){let r=t.match(e);if(r)return Ze(t,{id:`product`,name:t,line:n,pieceLevel:Number(r[1]??1)||1})}return[{id:`note`,name:t.slice(0,28)}]}function et(e){let t=Ye(e).flatMap(e=>$e(e));return t.length?t:e?[{id:`note`,name:e.slice(0,28)}]:[]}function tt(e){if(!e||e===`—`||/下一档在剧情/.test(e))return{rewards:[],lock:``};let t=e.match(/(再完成[^。；]*)|(达到[^。；]*)|(到达[^。；]*)/)?.[0]?.replace(/^弹窗：/,``)??``;return{rewards:et(e.replace(t,``)).flatMap(e=>e.id===`gift`?e.bundle??[]:e.id===`note`?[]:[e]),lock:t}}function nt(e){let t=L.smileRounds,n=t.find(t=>t.round===e),r=t[t.length-1];return(n??r)?.reward??[]}function rt(e){return L.smileRounds.find(t=>t.round===e)?.target??null}function it(e){return L.levels.find(t=>t.level===e)?.gift??``}function at(e){return L.stories.find(t=>t.no===e)?.note??``}var ot={items:Ee,producers:De.list,orders:Oe,buildings:ke,characters:je.list,opening:Me,economy:Ae,board:Ne,boardTheme:Ie,copy:Pe,stories:Fe};function st(){let e=JSON.parse(JSON.stringify(ot));return R(e),e}function z(e){return e.characters.find(e=>e.id===`ruyue`)?.当前衣装??`布衣`}function ft(e){let t=Math.max(0,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return`${n}:${String(r).padStart(2,`0`)}`}function pt(e){let t=Math.max(0,Math.floor(e/1e3)),n=Math.floor(t/60),r=t%60;return n>0?`${n}分${String(r).padStart(2,`0`)}秒`:`${r}秒`}function mt(e,t,n){return Math.min(n,Math.max(t,e))}var ht=previewArt0[2],gt=previewArt0[3],_t=previewArt0[4],vt=previewArt0[5],yt=previewArt0[6],bt=previewArt0[7],xt=previewArt0[8],St=previewArt0[9],Ct=previewArt0[10],wt=previewArt0[11],Tt=previewArt0[12],Et=previewArt0[13],Dt=previewArt0[14],Ot=previewArt0[15],kt=previewArt0[16],At=previewArt0[17],jt=previewArt0[18],Mt=previewArt0[19],Nt=previewArt0[20],Pt=previewArt0[21],Ft=previewArt0[22],It=previewArt0[23],Lt=previewArt0[24],Rt=previewArt0[25],zt=previewArt0[26],Bt=previewArt0[27],Vt=previewArt0[28],Ht=previewArt0[29],Ut=previewArt0[30],Wt=previewArt0[31],Gt=previewArt0[32],Kt=previewArt0[33],qt=previewArt0[34],Jt=previewArt0[35],Yt=previewArt0[36],Xt=previewArt0[37],Zt=previewArt0[38],Qt=previewArt0[39],$t=previewArt0[40],en=previewArt0[41],tn=previewArt0[42],nn=previewArt0[43],rn=previewArt0[44],an=previewArt0[45],on=previewArt0[46],sn=previewArt0[47],cn=previewArt0[48],ln=previewArt0[49],un=previewArt0[50],dn=previewArt0[51],fn=previewArt0[52],pn=previewArt0[53],mn=previewArt0[54],hn=previewArt0[55],gn=previewArt0[56],_n=previewArt0[57],vn=previewArt0[58],yn=previewArt0[59],bn=previewArt0[60],xn=previewArt0[61],Sn=previewArt0[62],Cn=previewArt0[63],wn=previewArt0[64],Tn=previewArt0[65],En=previewArt0[66],Dn=previewArt0[67],On=previewArt0[68],kn=previewArt0[69],An=previewArt0[70],jn=previewArt0[71],Mn=previewArt0[72],Nn=previewArt0[73],Pn=previewArt0[74],Fn=previewArt0[75],In=previewArt0[76],Ln=previewArt0[77],Rn=previewArt0[78],zn=previewArt0[79],Bn=previewArt0[80],Vn=previewArt0[81],Hn=previewArt0[82],Un=previewArt0[83],Wn=previewArt0[84],Gn=previewArt0[85],Kn=previewArt0[86],qn=previewArt0[87],Jn=previewArt0[88],Yn=previewArt0[89],Xn=previewArt0[90],Zn=previewArt0[91],Qn=previewArt0[92],$n=previewArt0[93],er=previewArt0[94],tr=previewArt0[95],nr=previewArt0[96],rr=previewArt0[97],ir=previewArt0[98],ar=previewArt0[99],or=previewArt0[100],sr=previewArt0[101],cr=previewArt0[102],lr=previewArt0[103],ur=previewArt0[104],dr=previewArt0[105],fr=previewArt0[106],pr=previewArt0[107],mr=previewArt0[108],hr=previewArt0[109],gr=previewArt0[110],_r=previewArt0[111],vr=previewArt0[112],yr=previewArt0[113],br=previewArt0[114],xr=previewArt0[115],Sr=previewArt0[116],Cr=previewArt0[117],wr=previewArt0[118],Tr=previewArt0[119],Er=previewArt0[120],Dr=previewArt0[121],Or=previewArt0[122],kr=previewArt0[123],Ar=previewArt0[124],jr=previewArt0[125],Mr=previewArt0[126],Nr=previewArt0[127],Pr=previewArt0[128],Fr=previewArt0[129],Ir=previewArt0[130],Lr=previewArt0[131],Rr=previewArt0[132],zr=previewArt0[133],Br=previewArt0[134],Vr=previewArt0[135],Hr=previewArt0[136],Ur=previewArt0[137],Wr=previewArt0[138],Gr=previewArt0[139],Kr=previewArt0[140],qr=previewArt0[141],Jr=previewArt0[142],Yr=previewArt0[143],Xr=previewArt0[144],Zr=previewArt0[145],Qr=previewArt0[146],$r=previewArt0[147],ei=previewArt0[148],ti=previewArt0[149],ni=previewArt0[150],ri=previewArt0[151],ii=previewArt0[152],ai=previewArt0[153],oi=previewArt0[154],si=previewArt0[155],ci=previewArt0[156],li=previewArt0[157],ui=previewArt0[158],di=previewArt0[159],fi=previewArt0[160],pi=previewArt0[161],mi=previewArt0[162],hi=previewArt0[163],gi=previewArt0[164],_i=previewArt0[165],vi=previewArt0[166],yi=previewArt0[167],bi=previewArt0[168],xi=previewArt0[169],Si=previewArt0[170],Ci=previewArt0[171],wi=previewArt0[172],Ti=previewArt0[173],Ei=previewArt0[174],Di=previewArt0[175],Oi=previewArt0[176],ki=previewArt0[177],Ai=previewArt0[178],ji=previewArt0[179],Mi=previewArt0[180],Ni=previewArt0[181],Pi=previewArt0[182],Fi=previewArt0[183],Ii=previewArt0[184],Li=previewArt0[185],Ri=previewArt0[186],zi=previewArt0[187],Bi=previewArt0[188],Vi=previewArt0[189],Hi=previewArt0[190],Ui=previewArt0[191],Wi=previewArt0[192],Gi=previewArt0[193],Ki=previewArt0[194],qi=previewArt0[195],Ji=previewArt0[196],Yi=previewArt0[197],Xi=previewArt0[198],Zi=previewArt0[199],Qi=previewArt0[200],$i=previewArt0[201],ea={cellW:139,bolt:{x:107,y:94,w:30,h:44},names:{food:[`小纸袋`,`油纸包`,`粗布粮袋`,`鼓鼓粮袋`,`小肉篮`,`提手肉篮`,`肉丸蒸笼`,`双层蒸笼`,`金边大蒸笼`,`腊肠粮柜`,`抽屉肉柜`,`满满肉柜`],bev:[`小茶杯`,`盖碗`,`小陶壶`,`紫砂壶`,`猫薄荷茶盘`,`竹提篮`,`小茶盒`,`小茶几`,`双层茶几`,`雕花茶几`,`茶推车`,`满满茶推车`]},place:{food:{1:{x:25,y:24,w:87,h:95},2:{x:19,y:22,w:99,h:100},3:{x:19,y:20,w:99,h:102},4:{x:22,y:20,w:99,h:103},5:{x:11,y:37,w:118,h:83},6:{x:17,y:18,w:103,h:107},7:{x:17,y:14,w:111,h:114},8:{x:16,y:10,w:106,h:123},9:{x:15,y:13,w:114,h:115},10:{x:20,y:11,w:100,h:118},11:{x:7,y:2,w:125,h:133},12:{x:8,y:6,w:121,h:130}},bev:{1:{x:28,y:38,w:82,h:73},2:{x:26,y:25,w:90,h:86},3:{x:13,y:31,w:113,h:86},4:{x:5,y:28,w:130,h:92},5:{x:16,y:21,w:113,h:104},6:{x:10,y:15,w:120,h:113},7:{x:12,y:18,w:112,h:110},8:{x:12,y:12,w:118,h:117},9:{x:5,y:-1,w:124,h:132},10:{x:15,y:12,w:107,h:120},11:{x:11,y:6,w:121,h:126},12:{x:5,y:2,w:131,h:135}}}},ta={products:{food:{1:{name:`一颗小鱼饼`,x:.16422,y:.23936,w:.65689,h:.45137},2:{name:`两颗小鱼饼`,x:.13587,y:.16413,w:.75269,h:.59498},3:{name:`草莓酱小鱼饼`,x:.06647,y:.15046,w:.80743,h:.62918},4:{name:`一纸托小鱼饼`,x:.05181,y:.08207,w:.85533,h:.7728},5:{name:`粉纸袋猫粮`,x:.16422,y:.1421,w:.64321,h:.68389},6:{name:`蓝铁罐猫粮`,x:.08798,y:.18997,w:.84164,h:.63602},7:{name:`猫爪大粮袋`,x:.17595,y:.1421,w:.72532,h:.70441},8:{name:`玻璃罐猫粮`,x:.21603,y:.10106,w:.56794,h:.78647},9:{name:`猫爪盘猫粮`,x:.0958,y:.16109,w:.7869,h:.66337},10:{name:`猫耳碗猫粮`,x:.06745,y:.16109,w:.82111,h:.71809},11:{name:`竹篮猫粮罐头`,x:.06647,y:.06535,w:.86217,h:.81383},12:{name:`猫头便当盒`,x:.10655,y:.03116,w:.78006,h:.84802},13:{name:`双层猫头礼盒`,x:.13001,y:.05699,w:.71848,h:.82067},14:{name:`三层猫头礼盒`,x:.08113,y:.03647,w:.7869,h:.90957},15:{name:`忘川鱼王礼盒`,x:-.09775,y:-.03875,w:1.13587,h:1.01216}},meat:{4:{name:`桂花汤圆`,x:.10791,y:.27857,w:.81295,h:.71429},6:{name:`酒酿汤圆`,x:.1223,y:.27857,w:.86331,h:.77143},1:{name:`一颗孟婆汤圆`,x:.17266,y:.45,w:.43885,h:.42857},7:{name:`孟婆招牌汤`,x:.08633,y:.18571,w:.94964,h:.86429},3:{name:`一小碗清汤`,x:.1223,y:.32143,w:.76978,h:.62857},2:{name:`一小勺汤圆`,x:.02158,y:.21429,w:.85612,h:.80714},5:{name:`彩色汤圆`,x:.11511,y:.26429,w:.82014,h:.73571}},bev:{12:{name:`枇杷小旗抹茶杯`,x:.19424,y:.30496,w:.76978,h:1},3:{name:`粗陶小茶碗`,x:.1223,y:.47143,w:.76978,h:.60714},14:{name:`满满抹茶大圣代`,x:.23022,y:.33333,w:.73381,h:.98582},5:{name:`木托上的茶杯`,x:.05755,y:.41429,w:.94964,h:.72857},9:{name:`抹茶奶油拿铁`,x:.11511,y:.31915,w:.79856,h:.98582},4:{name:`一杯清香绿茶`,x:.1223,y:.45714,w:.79137,h:.64286},7:{name:`透亮玻璃茶`,x:.2518,y:.4,w:.71942,h:.73571},2:{name:`竹筒清茶`,x:.18705,y:.46429,w:.61151,h:.61429},6:{name:`青瓷盖碗茶`,x:.1223,y:.29286,w:.89928,h:.85},15:{name:`忘川花开抹茶塔`,x:.04317,y:.34752,w:.76978,h:1.04965},10:{name:`红豆抹茶冰`,x:.1295,y:.36879,w:.69784,h:.89362},13:{name:`抹茶冰淇淋杯`,x:.20863,y:.33333,w:.72662,h:.97163},8:{name:`奶盖抹茶`,x:.10072,y:.39716,w:.59712,h:.89362},11:{name:`层层抹茶杯`,x:.17266,y:.42553,w:.69784,h:.78723},1:{name:`一节空竹筒`,x:.10072,y:.47857,w:.56835,h:.57857}},mint:{5:{name:`大杯冰酸梅`,x:.19424,y:.19286,w:.7554,h:.99286},7:{name:`忘川冰梅饮`,x:.20144,y:.17857,w:.71942,h:1.02143},3:{name:`桂花酸梅汤`,x:-.02158,y:.41429,w:.79856,h:.70714},4:{name:`冰镇酸梅汤`,x:.21583,y:.37857,w:.6259,h:.77857},1:{name:`一颗乌梅`,x:.22302,y:.55,w:.40288,h:.36429},2:{name:`粗陶酸梅汤`,x:.06475,y:.44286,w:.77698,h:.64286},6:{name:`碎冰酸梅杯`,x:.29496,y:.25714,w:.51079,h:.94286}},toy:{5:{name:`三色木珠风车`,x:.17986,y:.13571,w:.70504,h:.89286},8:{name:`一篮纸风车`,x:-.01439,y:.17143,w:.89209,h:.95},7:{name:`花边小铃风车`,x:.23022,y:.11429,w:.74101,h:.94286},10:{name:`铃铛风车架`,x:.13669,y:.11429,w:.68345,h:1.02857},4:{name:`粉青纸风车`,x:.23741,y:.22143,w:.61871,h:.80714},2:{name:`半折的彩纸`,x:.07194,y:.25714,w:.78417,h:.67143},6:{name:`丝带花风车`,x:.20144,y:.12857,w:.76978,h:.9},1:{name:`一张浅青彩纸`,x:.02158,y:.30714,w:.79856,h:.58571},3:{name:`小小纸风车`,x:.21583,y:.18571,w:.66187,h:.84286},11:{name:`忘川风车楼`,x:.14388,y:.10714,w:.71942,h:1.04286},9:{name:`竹架大风车`,x:-.02878,y:.11429,w:.98561,h:1.04286}},wand:{3:{name:`纸鸢小燕灯`,x:.07194,y:.3,w:.89928,h:.54286},4:{name:`胖胖小虎灯`,x:.13669,y:.21429,w:.72662,h:.66429},1:{name:`一卷灯笼纸`,x:.05036,y:.15,w:.71223,h:.79286},5:{name:`祥云麒麟灯`,x:.15108,y:.14286,w:.7554,h:.72143},2:{name:`粉粉小灯笼`,x:.15827,y:.10714,w:.64029,h:.79286},7:{name:`忘川神龙灯`,x:.14388,y:.01429,w:.82734,h:1.02143},6:{name:`小小青龙灯`,x:.07914,y:.07857,w:.88489,h:.80714}},bed:{3:{name:`荷叶小花苞`,x:.04317,y:.21429,w:.89928,h:.75714},4:{name:`初开小莲花`,x:.09353,y:.19286,w:.8705,h:.80714},2:{name:`冒芽的莲子`,x:.02158,y:.27857,w:.85612,h:.69286},5:{name:`盛开大莲花`,x:.04317,y:.22857,w:.97122,h:.74286},7:{name:`青瓷碗莲`,x:.07194,y:.17857,w:.96403,h:.85},11:{name:`白玉水盘莲`,x:.03597,y:.24286,w:.95683,h:.92857},9:{name:`玻璃罩莲花`,x:.02158,y:.19286,w:.84892,h:.97143},8:{name:`粉边瓷碗莲`,x:-.05036,y:.25,w:.97122,h:.87143},10:{name:`柔光罩中莲`,x:.07914,y:.19286,w:.85612,h:.99286},1:{name:`一颗莲子`,x:.20144,y:.45714,w:.44604,h:.43571},12:{name:`忘川水晶莲`,x:.00719,y:.17857,w:1.01439,h:1},6:{name:`陶碗清水莲`,x:.08633,y:.16429,w:.93525,h:.85714}},fish:{7:{name:`满满军舰卷`,x:.20144,y:.35714,w:.76259,h:.77857},10:{name:`忘川刺身船`,x:-.00719,y:.56028,w:.97842,h:.55319},3:{name:`紫菜绑寿司`,x:.10791,y:.52143,w:.79856,h:.55},6:{name:`鱼籽军舰卷`,x:.20144,y:.4,w:.72662,h:.75714},5:{name:`灵鱼寿司卷`,x:.20863,y:.45714,w:.72662,h:.68571},9:{name:`刺身花瓷盘`,x:.02158,y:.52482,w:.90647,h:.62411},1:{name:`一块灵鱼肉`,x:-.02158,y:.5,w:.93525,h:.59286},8:{name:`青瓷刺身盘`,x:-.02158,y:.48227,w:.94245,h:.70922},4:{name:`鱼籽握寿司`,x:.03597,y:.42143,w:.94964,h:.65},2:{name:`灵鱼握寿司`,x:.06475,y:.5,w:.76978,h:.55}},plant:{1:{name:`一颗小青桃`,x:.21583,y:.32867,w:.43165,h:.3986},3:{name:`带叶大仙桃`,x:.15108,y:.21678,w:.74101,h:.58741},5:{name:`仙桃小蛋糕`,x:.05755,y:.12587,w:.8777,h:.76923},4:{name:`荷叶寿桃包`,x:.09353,y:.1958,w:.85612,h:.66434},2:{name:`粉嫩小仙桃`,x:.21583,y:.29371,w:.51799,h:.48951},7:{name:`忘川仙桃大蛋糕`,x:.08633,y:.03497,w:.94245,h:.88811},6:{name:`奶油仙桃糕`,x:.08633,y:.12587,w:.92806,h:.76923}},dog:{8:{name:`云纹谛听`,x:-.01439,y:.15714,w:.89928,h:.88571},3:{name:`呼呼睡谛听`,x:.06475,y:.20714,w:.8777,h:.63571},9:{name:`云尾谛听`,x:-.02158,y:.12857,w:.96403,h:.94286},4:{name:`铃铛小谛听`,x:.07194,y:.11429,w:.89928,h:.82143},2:{name:`破壳小谛听`,x:.07194,y:.12857,w:.80576,h:.79286},10:{name:`地府神兽谛听`,x:-.00719,y:.09286,w:1,h:.97857},5:{name:`紫耳小谛听`,x:.17266,y:.1,w:.71942,h:.85},1:{name:`一颗神兽蛋`,x:.14388,y:.27143,w:.57554,h:.62857},7:{name:`披风小谛听`,x:.08633,y:.1,w:.94964,h:.90714},6:{name:`紫毛小谛听`,x:.13669,y:.10714,w:.82014,h:.84286}},catch:{2:{name:`探头小灵鱼`,x:.11511,y:.16084,w:.74101,h:.72028},1:{name:`一只空竹篓`,x:.1223,y:.1958,w:.61151,h:.6014},3:{name:`系绳鱼篓`,x:.07194,y:0,w:.80576,h:.8951},5:{name:`满满忘川鱼篓`,x:.07914,y:0,w:.89928,h:.93706},4:{name:`荷叶盖鱼篓`,x:.05755,y:.02797,w:.88489,h:.88811}}},producers:{food:{6:{name:`青菜小方灶`,x:.11511,y:.05594,w:.84892,h:.87413},3:{name:`泥砖炉圈`,x:.05036,y:.18182,w:.8705,h:.64336},5:{name:`泥砖汤圆灶`,x:.10072,y:.02797,w:.86331,h:.87413},2:{name:`两块泥砖`,x:.10072,y:.23776,w:.7482,h:.56643},7:{name:`白砖荷包蛋灶`,x:.1223,y:.02797,w:.8777,h:.9021},4:{name:`小泥炉米饭锅`,x:.08633,y:.05594,w:.84892,h:.84615},8:{name:`木边红烧肉灶`,x:-.02878,y:.04286,w:.93525,h:.97857},1:{name:`一块泥砖`,x:.15108,y:.28671,w:.58993,h:.42657},10:{name:`青釉三文鱼灶`,x:0,y:.05,w:.97842,h:.94286},9:{name:`青瓷大虾灶`,x:-.00719,y:.06429,w:.92806,h:.93571},11:{name:`忘川琉璃大灶`,x:.02158,y:.02143,w:.95683,h:1.00714}},bev:{4:{name:`粗陶小茶壶`,x:.06475,y:.25714,w:.8777,h:.66429},1:{name:`一团陶泥`,x:.1295,y:.38571,w:.56115,h:.4},10:{name:`粉莲瓷茶壶`,x:.04317,y:.3,w:.86331,h:.67857},2:{name:`空心泥球`,x:.17266,y:.32143,w:.60432,h:.52857},5:{name:`藤提粗陶壶`,x:.07914,y:.08571,w:.89928,h:.83571},11:{name:`忘川祥云琉璃壶`,x:.02158,y:.3,w:.97122,h:.67857},9:{name:`青瓷莲花壶`,x:.00719,y:.33571,w:.93525,h:.67857},3:{name:`泥茶壶坯子`,x:.07194,y:.30714,w:.82014,h:.56429},6:{name:`竹编陶茶壶`,x:.05036,y:.05714,w:.97122,h:.95},7:{name:`竹编青竹壶`,x:.10072,y:.10714,w:.90647,h:.9},8:{name:`青竹节茶壶`,x:-.02878,y:.22143,w:.8777,h:.83571}},toy:{9:{name:`青瓷风车箱`,x:.02878,y:.25,w:.83453,h:.99286},10:{name:`麒麟灯瓷箱`,x:.03597,y:.26429,w:.91367,h:.99286},3:{name:`空竹筐`,x:.05036,y:.37857,w:.89928,h:.66429},11:{name:`忘川琉璃纸扎箱`,x:.06475,y:.28571,w:.93525,h:.95714},1:{name:`一捆竹篾`,x:.09353,y:.39286,w:.69784,h:.58571},6:{name:`剪刀纸扎筐`,x:.09353,y:.2,w:.93525,h:1.02857},8:{name:`小虎灯木箱`,x:-.00719,y:.27143,w:.8777,h:.98571},4:{name:`彩纸竹筐`,x:.04317,y:.35714,w:.94245,h:.71429},5:{name:`灯笼纸扎筐`,x:.07914,y:.2,w:.92086,h:.97143},7:{name:`纸鸢木箱`,x:.07914,y:.16429,w:.95683,h:1.00714},2:{name:`小竹圈`,x:.14388,y:.42857,w:.66187,h:.51429}},bed:{2:{name:`几颗鹅卵石`,x:0,y:.37857,w:.88489,h:.53571},5:{name:`初开莲石池`,x:.05755,y:.3,w:.92086,h:.62857},10:{name:`白玉莲花池`,x:.05036,y:.36429,w:.89928,h:.72857},4:{name:`荷叶小石池`,x:.05755,y:.3,w:.90647,h:.62857},3:{name:`鹅卵石水圈`,x:.04317,y:.32143,w:.90647,h:.60714},7:{name:`木盆莲花池`,x:.09353,y:.22143,w:.92086,h:.81429},1:{name:`一汪清水`,x:-.02878,y:.38571,w:.88489,h:.50714},11:{name:`忘川琉璃莲池`,x:.01439,y:.20714,w:.98561,h:.92143},6:{name:`木桶莲花池`,x:.07194,y:.22143,w:.91367,h:.78571},9:{name:`青瓷莲花缸`,x:.04317,y:.33571,w:.84892,h:.75},8:{name:`白瓷莲花缸`,x:-.00719,y:.32143,w:.8777,h:.77143}},boat:{8:{name:`青边小胖船`,x:-.02878,y:.65957,w:.94245,h:.60284},4:{name:`短竹钓竿`,x:.1223,y:.41844,w:.81295,h:.8227},7:{name:`木桶小木筏`,x:.07914,y:.58865,w:.94245,h:.59574},2:{name:`圆滚滚浮漂`,x:.18705,y:.43262,w:.51799,h:.70922},9:{name:`灯笼小胖船`,x:-.02158,y:.58865,w:.94245,h:.67376},11:{name:`忘川琉璃摆渡船`,x:.00719,y:.55319,w:.99281,h:.70922},6:{name:`胖胖小船锚`,x:.15827,y:.36879,w:.76259,h:.87234},10:{name:`青瓷篷船`,x:.00719,y:.56738,w:.93525,h:.7234},3:{name:`鱼线轮`,x:.10791,y:.48936,w:.84173,h:.68085},5:{name:`青框小抄网`,x:.07914,y:.49645,w:.92086,h:.70213},1:{name:`小小鱼钩`,x:.15108,y:.46809,w:.36691,h:.67376}},plant:{3:{name:`木盆小树苗`,x:.2518,y:.09286,w:.55396,h:.77857},9:{name:`白玉仙桃树`,x:0,y:.10714,w:.89209,h:.95},10:{name:`忘川灵桃树`,x:0,y:.07143,w:.98561,h:1.01429},5:{name:`桃花瓷盆树`,x:.19424,y:.07143,w:.78417,h:.9},2:{name:`冒芽桃核`,x:.17986,y:.15,w:.58993,h:.66429},8:{name:`篱笆仙桃树`,x:-.03597,y:.12143,w:.85612,h:.91429},1:{name:`一颗桃核`,x:.17986,y:.27143,w:.4964,h:.50714},6:{name:`初结仙桃树`,x:.16547,y:.07857,w:.78417,h:.88571},7:{name:`青瓷仙桃树`,x:.13669,y:.06429,w:.82734,h:.90714},4:{name:`陶盆小桃树`,x:.16547,y:.07143,w:.73381,h:.90714}},dog:{1:{name:`骨头玩具`,x:15*139/149,y:10*139/149,w:119*139/149,h:130*139/149},2:{name:`铜铃项圈`,x:22*139/149,y:22*139/149,w:111*139/149,h:113*139/149},3:{name:`灵兽食碗`,x:8*139/149,y:13*139/149,w:136*139/149,h:130*139/149},4:{name:`团绒软窝`,x:20*139/149,y:11*139/149,w:124*139/149,h:124*139/149},5:{name:`红瓦木窝`,x:6*139/149,y:15*139/149,w:136*139/149,h:127*139/149},6:{name:`葫芦暖窝`,x:19*139/149,y:19*139/149,w:113*139/149,h:116*139/149},7:{name:`挂铃石窝`,x:23*139/149,y:15*139/149,w:111*139/149,h:143*139/149},8:{name:`提灯帐榻`,x:18*139/149,y:17*139/149,w:109*139/149,h:120*139/149},9:{name:`金叶歇亭`,x:18*139/149,y:12*139/149,w:116*139/149,h:131*139/149},10:{name:`谛听洞府`,x:5*139/149,y:9*139/149,w:141*139/149,h:139*139/149}},net:{2:{name:`探头小灵鱼`,x:.11511,y:.16084,w:.74101,h:.72028},1:{name:`一只空竹篓`,x:.1223,y:.1958,w:.61151,h:.6014},3:{name:`系绳鱼篓`,x:.07194,y:0,w:.80576,h:.8951},5:{name:`满满忘川鱼篓`,x:.07914,y:0,w:.89928,h:.93706},4:{name:`荷叶盖鱼篓`,x:.05755,y:.02797,w:.88489,h:.88811}}}},na=Object.assign({"./assets/items/bed_1.png":ht,"./assets/items/bed_10.png":gt,"./assets/items/bed_11.png":_t,"./assets/items/bed_12.png":vt,"./assets/items/bed_2.png":yt,"./assets/items/bed_3.png":bt,"./assets/items/bed_4.png":xt,"./assets/items/bed_5.png":St,"./assets/items/bed_6.png":Ct,"./assets/items/bed_7.png":wt,"./assets/items/bed_8.png":Tt,"./assets/items/bed_9.png":Et,"./assets/items/bev_1.png":Dt,"./assets/items/bev_10.png":Ot,"./assets/items/bev_11.png":kt,"./assets/items/bev_12.png":At,"./assets/items/bev_13.png":jt,"./assets/items/bev_14.png":Mt,"./assets/items/bev_15.png":Nt,"./assets/items/bev_2.png":Pt,"./assets/items/bev_3.png":Ft,"./assets/items/bev_4.png":It,"./assets/items/bev_5.png":Lt,"./assets/items/bev_6.png":Rt,"./assets/items/bev_7.png":zt,"./assets/items/bev_8.png":Bt,"./assets/items/bev_9.png":Vt,"./assets/items/boat_1.png":Ht,"./assets/items/boat_10.png":Ut,"./assets/items/boat_11.png":Wt,"./assets/items/boat_2.png":Gt,"./assets/items/boat_3.png":Kt,"./assets/items/boat_4.png":qt,"./assets/items/boat_5.png":Jt,"./assets/items/boat_6.png":Yt,"./assets/items/boat_7.png":Xt,"./assets/items/boat_8.png":Zt,"./assets/items/boat_9.png":Qt,"./assets/items/catch_1.png":$t,"./assets/items/catch_2.png":en,"./assets/items/catch_3.png":tn,"./assets/items/catch_4.png":nn,"./assets/items/catch_5.png":rn,"./assets/items/dog_1.png":an,"./assets/items/dog_10.png":on,"./assets/items/dog_2.png":sn,"./assets/items/dog_3.png":cn,"./assets/items/dog_4.png":ln,"./assets/items/dog_5.png":un,"./assets/items/dog_6.png":dn,"./assets/items/dog_7.png":fn,"./assets/items/dog_8.png":pn,"./assets/items/dog_9.png":mn,"./assets/items/fish_1.png":hn,"./assets/items/fish_10.png":gn,"./assets/items/fish_2.png":_n,"./assets/items/fish_3.png":vn,"./assets/items/fish_4.png":yn,"./assets/items/fish_5.png":bn,"./assets/items/fish_6.png":xn,"./assets/items/fish_7.png":Sn,"./assets/items/fish_8.png":Cn,"./assets/items/fish_9.png":wn,"./assets/items/food_1.png":Tn,"./assets/items/food_10.png":En,"./assets/items/food_11.png":Dn,"./assets/items/food_12.png":On,"./assets/items/food_13.png":kn,"./assets/items/food_14.png":An,"./assets/items/food_15.png":jn,"./assets/items/food_2.png":Mn,"./assets/items/food_3.png":Nn,"./assets/items/food_4.png":Pn,"./assets/items/food_5.png":Fn,"./assets/items/food_6.png":In,"./assets/items/food_7.png":Ln,"./assets/items/food_8.png":Rn,"./assets/items/food_9.png":zn,"./assets/items/meat_1.png":Bn,"./assets/items/meat_2.png":Vn,"./assets/items/meat_3.png":Hn,"./assets/items/meat_4.png":Un,"./assets/items/meat_5.png":Wn,"./assets/items/meat_6.png":Gn,"./assets/items/meat_7.png":Kn,"./assets/items/mint_1.png":qn,"./assets/items/mint_2.png":Jn,"./assets/items/mint_3.png":Yn,"./assets/items/mint_4.png":Xn,"./assets/items/mint_5.png":Zn,"./assets/items/mint_6.png":Qn,"./assets/items/mint_7.png":$n,"./assets/items/plant_1.png":er,"./assets/items/plant_10.png":tr,"./assets/items/plant_2.png":nr,"./assets/items/plant_3.png":rr,"./assets/items/plant_4.png":ir,"./assets/items/plant_5.png":ar,"./assets/items/plant_6.png":or,"./assets/items/plant_7.png":sr,"./assets/items/toy_1.png":cr,"./assets/items/toy_10.png":lr,"./assets/items/toy_11.png":ur,"./assets/items/toy_2.png":dr,"./assets/items/toy_3.png":fr,"./assets/items/toy_4.png":pr,"./assets/items/toy_5.png":mr,"./assets/items/toy_6.png":hr,"./assets/items/toy_7.png":gr,"./assets/items/toy_8.png":_r,"./assets/items/toy_9.png":vr,"./assets/items/wand_1.png":yr,"./assets/items/wand_2.png":br,"./assets/items/wand_3.png":xr,"./assets/items/wand_4.png":Sr,"./assets/items/wand_5.png":Cr,"./assets/items/wand_6.png":wr,"./assets/items/wand_7.png":Tr}),ra=Object.assign({"./assets/items/energy_1.webp":Er,"./assets/items/energy_2.webp":Dr,"./assets/items/energy_3.webp":Or,"./assets/items/energy_4.webp":kr,"./assets/items/energy_5.webp":Ar}),ia=Object.assign({"./assets/producers/bed_1.png":jr,"./assets/producers/bed_10.png":Mr,"./assets/producers/bed_11.png":Nr,"./assets/producers/bed_2.png":Pr,"./assets/producers/bed_3.png":Fr,"./assets/producers/bed_4.png":Ir,"./assets/producers/bed_5.png":Lr,"./assets/producers/bed_6.png":Rr,"./assets/producers/bed_7.png":zr,"./assets/producers/bed_8.png":Br,"./assets/producers/bed_9.png":Vr,"./assets/producers/bev_1.png":Hr,"./assets/producers/bev_10.png":Ur,"./assets/producers/bev_11.png":Wr,"./assets/producers/bev_2.png":Gr,"./assets/producers/bev_3.png":Kr,"./assets/producers/bev_4.png":qr,"./assets/producers/bev_5.png":Jr,"./assets/producers/bev_6.png":Yr,"./assets/producers/bev_7.png":Xr,"./assets/producers/bev_8.png":Zr,"./assets/producers/bev_9.png":Qr,"./assets/producers/boat_1.png":$r,"./assets/producers/boat_10.png":ei,"./assets/producers/boat_11.png":ti,"./assets/producers/boat_2.png":ni,"./assets/producers/boat_3.png":ri,"./assets/producers/boat_4.png":ii,"./assets/producers/boat_5.png":ai,"./assets/producers/boat_6.png":oi,"./assets/producers/boat_7.png":si,"./assets/producers/boat_8.png":ci,"./assets/producers/boat_9.png":li,"./assets/producers/dog_1.png":"./diting-nest/1.png","./assets/producers/dog_2.png":"./diting-nest/2.png","./assets/producers/dog_3.png":"./diting-nest/3.png","./assets/producers/dog_4.png":"./diting-nest/4.png","./assets/producers/dog_5.png":"./diting-nest/5.png","./assets/producers/dog_6.png":"./diting-nest/6.png","./assets/producers/dog_7.png":"./diting-nest/7.png","./assets/producers/dog_8.png":"./diting-nest/8.png","./assets/producers/dog_9.png":"./diting-nest/9.png","./assets/producers/dog_10.png":"./diting-nest/10.png","./assets/producers/food_1.png":_i,"./assets/producers/food_10.png":vi,"./assets/producers/food_11.png":yi,"./assets/producers/food_2.png":bi,"./assets/producers/food_3.png":xi,"./assets/producers/food_4.png":Si,"./assets/producers/food_5.png":Ci,"./assets/producers/food_6.png":wi,"./assets/producers/food_7.png":Ti,"./assets/producers/food_8.png":Ei,"./assets/producers/food_9.png":Di,"./assets/producers/net_1.png":Oi,"./assets/producers/net_2.png":ki,"./assets/producers/net_3.png":Ai,"./assets/producers/net_4.png":ji,"./assets/producers/net_5.png":Mi,"./assets/producers/plant_1.png":Ni,"./assets/producers/plant_10.png":Pi,"./assets/producers/plant_2.png":Fi,"./assets/producers/plant_3.png":Ii,"./assets/producers/plant_4.png":Li,"./assets/producers/plant_5.png":Ri,"./assets/producers/plant_6.png":zi,"./assets/producers/plant_7.png":Bi,"./assets/producers/plant_8.png":Vi,"./assets/producers/plant_9.png":Hi,"./assets/producers/toy_1.png":Ui,"./assets/producers/toy_10.png":Wi,"./assets/producers/toy_11.png":Gi,"./assets/producers/toy_2.png":Ki,"./assets/producers/toy_3.png":qi,"./assets/producers/toy_4.png":Ji,"./assets/producers/toy_5.png":Yi,"./assets/producers/toy_6.png":Xi,"./assets/producers/toy_7.png":Zi,"./assets/producers/toy_8.png":Qi,"./assets/producers/toy_9.png":$i}),aa=new Map,oa=new Map;for(let[e,t]of Object.entries(ra)){let n=e.match(/energy_(\d+)\.webp$/);if(!n||typeof t!=`string`)continue;let r=globalThis;if(!r.document||typeof r.Image!=`function`)continue;let i=new r.Image;A(i,t),oa.set(Number(n[1]),i)}var sa=.85;function ca(e){let t=oa.get(e);return ma(t)?t??null:null}var la=new Map;for(let[e,t]of Object.entries({...ia,...suppliedProducerAssets})){let n=e.match(/([^/]+)_(\d+)\.(?:webp|png)$/);if(!n||typeof t!=`string`)continue;let r=globalThis;if(!r.document||typeof r.Image!=`function`)continue;let i=new r.Image;A(i,t),la.set(`${n[1]}:${n[2]}`,i)}for(let[e,t]of Object.entries({...na,...suppliedItemAssets})){let n=e.match(/([^/]+)_(\d+)\.png$/);if(!n||typeof t!=`string`)continue;let r=globalThis;if(!r.document||typeof r.Image!=`function`)continue;let i=new r.Image;A(i,t),aa.set(`${n[1]}:${n[2]}`,i)}function ua(){let e=globalThis.HTMLImageElement;return e?[...aa.values(),...oa.values(),...la.values()].filter(t=>t instanceof e):[]}var da={food:`food`,meat:`meat`,bev:`bev`,mint:`mint`,toy:`toy`,wand:`wand`,bed:`bed`,fish:`fish`,plant:`plant`,coin:`food`,gemline:`bev`,net:`boat`,boat:`boat`,dog:`dog`,catch:`catch`},fa=new Map;function pa(e){let t={x:.1,y:.1,w:.8,h:.8};if(!e)return t;let n=e.src||``,r=n?fa.get(n):void 0;if(r)return r;let i=e.naturalWidth||0,a=e.naturalHeight||0;if(!i||!a||e.complete===!1)return t;let o=globalThis;if(!o.document)return t;try{let r=o.document.createElement(`canvas`);r.width=i,r.height=a;let s=r.getContext(`2d`);if(!s)return t;s.drawImage(e,0,0);let c=s.getImageData(0,0,i,a).data,l=i,u=a,d=0,f=0;for(let e=0;e<a;e+=2)for(let t=0;t<i;t+=2)(c[(e*i+t)*4+3]??0)<24||(t<l&&(l=t),e<u&&(u=e),t>d&&(d=t),e>f&&(f=e));if(d<=l||f<=u)return t;let p={x:l/i,y:u/a,w:(d-l)/i,h:(f-u)/a};return n&&fa.set(n,p),p}catch{return t}}function ma(e){return!(!e||e.complete===!1||(e.naturalWidth??0)<=0&&e.complete!==!0)}var ha=ea,ga=ha.cellW,_a=ta;function va(e,t){return suppliedItems[e]?.[t]??_a.products[e]?.[String(t)]??null}function ya(e,t){return suppliedProducers[e]?.[t]??_a.producers[e]?.[String(t)]??null}function ba(e,t){if(e===`dog`)return xa(e,t)?.name??null;let n=suppliedProducers[e]?.[t]?.name??_a.producers[e]?.[String(t)]?.name??ha.names[e]?.[t-1];return n&&n.replace(/^[\s_　]+/,``)||null}function xa(e,t){return suppliedProducers[e]?.[t]??ha.place[e]?.[String(t)]??null}function Sa(){return ha.bolt}function Ca(e,t){let n=la.get(`${e}:${t}`);return ma(n)?n??null:null}function wa(e,t){let n=da[e]??`food`,r=aa.get(`${n}:${t}`);if(ma(r))return r??null;for(let e=1;e<=11;e++){let r=aa.get(`${n}:${t-e}`);if(ma(r))return r??null;let i=aa.get(`${n}:${t+e}`);if(ma(i))return i??null}for(let[e,t]of aa)if(e.startsWith(`${n}:`)&&ma(t))return t;return null}var Ta = openingBoard;
var co=previewArt0[215],lo=previewArt1[0],uo=previewArt1[1],fo=previewArt1[2],po=previewArt2[0],mo=previewArt2[1],ho=previewArt2[2],go=previewArt2[3],_o=previewArt3[0],vo=previewArt3[1],yo=previewArt3[2],bo=previewArt4[0],xo=previewArt4[1],So=previewArt4[2],Co=t({anchor:()=>Io,animation:()=>To,character:()=>wo,columns:()=>5,compression:()=>Mo,crop:()=>Po,default:()=>Bo,file_bytes:()=>Do,filename_prefixes:()=>Ro,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>29,frame_height:()=>400,frame_width:()=>400,image:()=>Eo,layout:()=>Ao,original_canvas:()=>No,original_fps_assumption:()=>30,rows:()=>6,scale:()=>Fo,scheme:()=>jo,sheet_height:()=>ko,sheet_width:()=>Oo,source_folder:()=>zo,trimmed:()=>Lo}),wo=`勾魂小鬼`,To=`出场`,Eo=`勾魂小鬼_出场.png`,Do=1565571,Oo=2e3,ko=2400,Ao=`row-major (left-to-right, top-to-bottom)`,jo=`15fps`,Mo=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,No=[960,960],Po={x:24,y:23,width:936,height:937,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},Fo=.42735,Io={from:`original_canvas_bottom_center`,original:[480,960],in_frame:[194.87,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},Lo={leading_empty_removed:0,trailing_empty_removed:0,original_frame_start:0,original_frame_end:56,original_count:57,kept_count_before_resample:57,kept_frame_indices:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56]},Ro=[`拘魂小鬼-出场`],zo=`勾魂小鬼-出场`,Bo={character:wo,animation:To,image:Eo,file_bytes:Do,frame_width:400,frame_height:400,frame_count:29,columns:5,rows:6,sheet_width:Oo,sheet_height:ko,layout:Ao,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:jo,compression:Mo,original_canvas:No,crop:Po,scale:Fo,anchor:Io,trimmed:Lo,filename_prefixes:Ro,source_folder:zo},Vo=t({anchor:()=>es,animation:()=>Uo,character:()=>Ho,columns:()=>9,compression:()=>Xo,crop:()=>Qo,default:()=>is,file_bytes:()=>Go,filename_prefixes:()=>ns,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>61,frame_height:()=>400,frame_width:()=>371,image:()=>Wo,layout:()=>Jo,original_canvas:()=>Zo,original_fps_assumption:()=>30,rows:()=>7,scale:()=>$o,scheme:()=>Yo,sheet_height:()=>qo,sheet_width:()=>Ko,source_folder:()=>rs,trimmed:()=>ts}),Ho=`勾魂小鬼`,Uo=`待机`,Wo=`勾魂小鬼_待机.png`,Go=3131640,Ko=3339,qo=2800,Jo=`row-major (left-to-right, top-to-bottom)`,Yo=`15fps`,Xo=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,Zo=[960,960],Qo={x:77,y:38,width:855,height:922,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},$o=.433918,es={from:`original_canvas_bottom_center`,original:[480,960],in_frame:[174.87,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},ts={leading_empty_removed:0,trailing_empty_removed:29,original_frame_start:0,original_frame_end:149,original_count:150,kept_count_before_resample:121,kept_frame_indices:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,118,120]},ns=[`勾魂小鬼-待机`],rs=`勾魂小鬼-待机`,is={character:Ho,animation:Uo,image:Wo,file_bytes:Go,frame_width:371,frame_height:400,frame_count:61,columns:9,rows:7,sheet_width:Ko,sheet_height:qo,layout:Jo,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:Yo,compression:Xo,original_canvas:Zo,crop:Qo,scale:$o,anchor:es,trimmed:ts,filename_prefixes:ns,source_folder:rs},as=t({anchor:()=>vs,animation:()=>ss,character:()=>os,columns:()=>8,compression:()=>ms,crop:()=>gs,default:()=>Ss,file_bytes:()=>ls,filename_prefixes:()=>bs,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>37,frame_height:()=>400,frame_width:()=>360,image:()=>cs,layout:()=>fs,original_canvas:()=>hs,original_fps_assumption:()=>30,rows:()=>5,scale:()=>_s,scheme:()=>ps,sheet_height:()=>ds,sheet_width:()=>us,source_folder:()=>xs,trimmed:()=>ys}),os=`孟婆`,ss=`出场`,cs=`孟婆_出场.png`,ls=1511732,us=2880,ds=2e3,fs=`row-major (left-to-right, top-to-bottom)`,ps=`15fps`,ms=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,hs=[960,960],gs={x:66,y:0,width:864,height:960,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},_s=.416667,vs={from:`original_canvas_bottom_center`,original:[480,960],in_frame:[172.5,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},ys={leading_empty_removed:0,trailing_empty_removed:0,original_frame_start:0,original_frame_end:71,original_count:72,kept_count_before_resample:72,kept_frame_indices:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,71]},bs=[`孟婆出场`],xs=`孟婆-出场`,Ss={character:os,animation:ss,image:cs,file_bytes:ls,frame_width:360,frame_height:400,frame_count:37,columns:8,rows:5,sheet_width:us,sheet_height:ds,layout:fs,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:ps,compression:ms,original_canvas:hs,crop:gs,scale:_s,anchor:vs,trimmed:ys,filename_prefixes:bs,source_folder:xs},Cs=t({anchor:()=>Is,animation:()=>Ts,character:()=>ws,columns:()=>9,compression:()=>Ms,crop:()=>Ps,default:()=>Bs,file_bytes:()=>Ds,filename_prefixes:()=>Rs,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>61,frame_height:()=>400,frame_width:()=>373,image:()=>Es,layout:()=>As,original_canvas:()=>Ns,original_fps_assumption:()=>30,rows:()=>7,scale:()=>Fs,scheme:()=>js,sheet_height:()=>ks,sheet_width:()=>Os,source_folder:()=>zs,trimmed:()=>Ls}),ws=`孟婆`,Ts=`待机`,Es=`孟婆_待机.png`,Ds=3140099,Os=3357,ks=2800,As=`row-major (left-to-right, top-to-bottom)`,js=`15fps`,Ms=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,Ns=[960,960],Ps={x:0,y:35,width:862,height:925,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},Fs=.432715,Is={from:`original_canvas_bottom_center`,original:[480,960],in_frame:[207.7,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},Ls={leading_empty_removed:0,trailing_empty_removed:0,original_frame_start:0,original_frame_end:120,original_count:121,kept_count_before_resample:121,kept_frame_indices:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,118,120]},Rs=[`孟婆-待机`],zs=`孟婆-待机`,Bs={character:ws,animation:Ts,image:Es,file_bytes:Ds,frame_width:373,frame_height:400,frame_count:61,columns:9,rows:7,sheet_width:Os,sheet_height:ks,layout:As,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:js,compression:Ms,original_canvas:Ns,crop:Ps,scale:Fs,anchor:Is,trimmed:Ls,filename_prefixes:Rs,source_folder:zs},Vs=t({anchor:()=>ec,animation:()=>Us,character:()=>Hs,columns:()=>7,compression:()=>Xs,crop:()=>Qs,default:()=>ic,file_bytes:()=>Gs,filename_prefixes:()=>nc,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>49,frame_height:()=>400,frame_width:()=>417,image:()=>Ws,layout:()=>Js,original_canvas:()=>Zs,original_fps_assumption:()=>30,rows:()=>7,scale:()=>$s,scheme:()=>Ys,sheet_height:()=>qs,sheet_width:()=>Ks,source_folder:()=>rc,trimmed:()=>tc}),Hs=`小桃`,Us=`出场`,Ws=`小桃_出场.png`,Gs=2370860,Ks=2919,qs=2800,Js=`row-major (left-to-right, top-to-bottom)`,Ys=`15fps`,Xs=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,Zs=[1232,746],Qs={x:247,y:0,width:777,height:746,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},$s=.53668,ec={from:`original_canvas_bottom_center`,original:[616,746],in_frame:[198.03,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},tc={leading_empty_removed:1,trailing_empty_removed:0,original_frame_start:0,original_frame_end:97,original_count:98,kept_count_before_resample:97,kept_frame_indices:[1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39,41,43,45,47,49,51,53,55,57,59,61,63,65,67,69,71,73,75,77,79,81,83,85,87,89,91,93,95,97]},nc=[`小桃-出场`],rc=`小桃-出场`,ic={character:Hs,animation:Us,image:Ws,file_bytes:Gs,frame_width:417,frame_height:400,frame_count:49,columns:7,rows:7,sheet_width:Ks,sheet_height:qs,layout:Js,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:Ys,compression:Xs,original_canvas:Zs,crop:Qs,scale:$s,anchor:ec,trimmed:tc,filename_prefixes:nc,source_folder:rc},ac=t({anchor:()=>vc,animation:()=>sc,character:()=>oc,columns:()=>4,compression:()=>mc,crop:()=>gc,default:()=>Sc,file_bytes:()=>lc,filename_prefixes:()=>bc,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>31,frame_height:()=>400,frame_width:()=>413,image:()=>cc,layout:()=>fc,original_canvas:()=>hc,original_fps_assumption:()=>30,rows:()=>8,scale:()=>_c,scheme:()=>pc,sheet_height:()=>dc,sheet_width:()=>uc,source_folder:()=>xc,trimmed:()=>yc}),oc=`小桃`,sc=`待机`,cc=`小桃_待机.png`,lc=2028295,uc=1652,dc=3200,fc=`row-major (left-to-right, top-to-bottom)`,pc=`15fps`,mc=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,hc=[1232,746],gc={x:262,y:15,width:755,height:731,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},_c=.54702,vc={from:`original_canvas_bottom_center`,original:[616,746],in_frame:[193.65,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},yc={leading_empty_removed:0,trailing_empty_removed:0,original_frame_start:0,original_frame_end:60,original_count:61,kept_count_before_resample:61,kept_frame_indices:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60]},bc=[`小桃-待机`],xc=`小桃-待机`,Sc={character:oc,animation:sc,image:cc,file_bytes:lc,frame_width:413,frame_height:400,frame_count:31,columns:4,rows:8,sheet_width:uc,sheet_height:dc,layout:fc,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:pc,compression:mc,original_canvas:hc,crop:gc,scale:_c,anchor:vc,trimmed:yc,filename_prefixes:bc,source_folder:xc},Cc=t({anchor:()=>Ic,animation:()=>Tc,character:()=>wc,columns:()=>6,compression:()=>Mc,crop:()=>Pc,default:()=>Bc,file_bytes:()=>Dc,filename_prefixes:()=>Rc,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>17,frame_height:()=>400,frame_width:()=>342,image:()=>Ec,layout:()=>Ac,original_canvas:()=>Nc,original_fps_assumption:()=>30,rows:()=>3,scale:()=>Fc,scheme:()=>jc,sheet_height:()=>kc,sheet_width:()=>Oc,source_folder:()=>zc,trimmed:()=>Lc}),wc=`柳砚`,Tc=`出场`,Ec=`柳砚_出场.png`,Dc=702818,Oc=2052,kc=1200,Ac=`row-major (left-to-right, top-to-bottom)`,jc=`15fps`,Mc=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,Nc=[960,960],Pc={x:148,y:46,width:782,height:914,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},Fc=.43734,Ic={from:`original_canvas_bottom_center`,original:[480,960],in_frame:[145.2,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},Lc={leading_empty_removed:0,trailing_empty_removed:0,original_frame_start:0,original_frame_end:31,original_count:32,kept_count_before_resample:32,kept_frame_indices:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,31]},Rc=[`柳砚-出场`],zc=`柳砚-出场`,Bc={character:wc,animation:Tc,image:Ec,file_bytes:Dc,frame_width:342,frame_height:400,frame_count:17,columns:6,rows:3,sheet_width:Oc,sheet_height:kc,layout:Ac,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:jc,compression:Mc,original_canvas:Nc,crop:Pc,scale:Fc,anchor:Ic,trimmed:Lc,filename_prefixes:Rc,source_folder:zc},Vc=t({anchor:()=>el,animation:()=>Uc,character:()=>Hc,columns:()=>9,compression:()=>Xc,crop:()=>Qc,default:()=>il,file_bytes:()=>Gc,filename_prefixes:()=>nl,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>61,frame_height:()=>400,frame_width:()=>335,image:()=>Wc,layout:()=>Jc,original_canvas:()=>Zc,original_fps_assumption:()=>30,rows:()=>7,scale:()=>$c,scheme:()=>Yc,sheet_height:()=>qc,sheet_width:()=>Kc,source_folder:()=>rl,trimmed:()=>tl}),Hc=`柳砚`,Uc=`待机`,Wc=`柳砚_待机.png`,Gc=2640383,Kc=3015,qc=2800,Jc=`row-major (left-to-right, top-to-bottom)`,Yc=`15fps`,Xc=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,Zc=[960,960],Qc={x:157,y:45,width:767,height:915,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},$c=.436767,el={from:`original_canvas_bottom_center`,original:[480,960],in_frame:[141.08,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},tl={leading_empty_removed:0,trailing_empty_removed:0,original_frame_start:0,original_frame_end:120,original_count:121,kept_count_before_resample:121,kept_frame_indices:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,118,120]},nl=[`柳砚-待机`],rl=`柳砚-待机`,il={character:Hc,animation:Uc,image:Wc,file_bytes:Gc,frame_width:335,frame_height:400,frame_count:61,columns:9,rows:7,sheet_width:Kc,sheet_height:qc,layout:Jc,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:Yc,compression:Xc,original_canvas:Zc,crop:Qc,scale:$c,anchor:el,trimmed:tl,filename_prefixes:nl,source_folder:rl},al=t({anchor:()=>vl,animation:()=>sl,character:()=>ol,columns:()=>7,compression:()=>ml,crop:()=>gl,default:()=>Sl,file_bytes:()=>ll,filename_prefixes:()=>bl,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>34,frame_height:()=>400,frame_width:()=>375,image:()=>cl,layout:()=>fl,original_canvas:()=>hl,original_fps_assumption:()=>30,rows:()=>5,scale:()=>_l,scheme:()=>pl,sheet_height:()=>dl,sheet_width:()=>ul,source_folder:()=>xl,trimmed:()=>yl}),ol=`金老爷`,sl=`出场`,cl=`金老爷_出场.png`,ll=1928061,ul=2625,dl=2e3,fl=`row-major (left-to-right, top-to-bottom)`,pl=`15fps`,ml=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,hl=[960,960],gl={x:114,y:58,width:846,height:902,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},_l=.443262,vl={from:`original_canvas_bottom_center`,original:[480,960],in_frame:[162.23,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},yl={leading_empty_removed:3,trailing_empty_removed:0,original_frame_start:0,original_frame_end:68,original_count:69,kept_count_before_resample:66,kept_frame_indices:[3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39,41,43,45,47,49,51,53,55,57,59,61,63,65,67,68]},bl=[`金老爷-出场`],xl=`金老爷-出场`,Sl={character:ol,animation:sl,image:cl,file_bytes:ll,frame_width:375,frame_height:400,frame_count:34,columns:7,rows:5,sheet_width:ul,sheet_height:dl,layout:fl,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:pl,compression:ml,original_canvas:hl,crop:gl,scale:_l,anchor:vl,trimmed:yl,filename_prefixes:bl,source_folder:xl},Cl=t({anchor:()=>Il,animation:()=>Tl,character:()=>wl,columns:()=>10,compression:()=>Ml,crop:()=>Pl,default:()=>Bl,file_bytes:()=>Dl,filename_prefixes:()=>Rl,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>70,frame_height:()=>400,frame_width:()=>377,image:()=>El,layout:()=>Al,original_canvas:()=>Nl,original_fps_assumption:()=>30,rows:()=>7,scale:()=>Fl,scheme:()=>jl,sheet_height:()=>kl,sheet_width:()=>Ol,source_folder:()=>zl,trimmed:()=>Ll}),wl=`金老爷`,Tl=`待机`,El=`金老爷_待机.png`,Dl=4302317,Ol=3770,kl=2800,Al=`row-major (left-to-right, top-to-bottom)`,jl=`15fps`,Ml=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,Nl=[960,960],Pl={x:124,y:116,width:795,height:844,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},Fl=.474214,Il={from:`original_canvas_bottom_center`,original:[480,960],in_frame:[168.82,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},Ll={leading_empty_removed:0,trailing_empty_removed:0,original_frame_start:0,original_frame_end:138,original_count:139,kept_count_before_resample:139,kept_frame_indices:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,118,120,122,124,126,128,130,132,134,136,138]},Rl=[`金老爷-待机`],zl=`金老爷-待机`,Bl={character:wl,animation:Tl,image:El,file_bytes:Dl,frame_width:377,frame_height:400,frame_count:70,columns:10,rows:7,sheet_width:Ol,sheet_height:kl,layout:Al,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:jl,compression:Ml,original_canvas:Nl,crop:Pl,scale:Fl,anchor:Il,trimmed:Ll,filename_prefixes:Rl,source_folder:zl},Vl=t({anchor:()=>eu,animation:()=>Ul,character:()=>Hl,columns:()=>5,compression:()=>Xl,crop:()=>Ql,default:()=>iu,file_bytes:()=>Gl,filename_prefixes:()=>nu,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>25,frame_height:()=>400,frame_width:()=>403,image:()=>Wl,layout:()=>Jl,original_canvas:()=>Zl,original_fps_assumption:()=>30,rows:()=>5,scale:()=>$l,scheme:()=>Yl,sheet_height:()=>ql,sheet_width:()=>Kl,source_folder:()=>ru,trimmed:()=>tu}),Hl=`钟馗`,Ul=`出场`,Wl=`钟馗_出场.png`,Gl=1358661,Kl=2015,ql=2e3,Jl=`row-major (left-to-right, top-to-bottom)`,Yl=`15fps`,Xl=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,Zl=[960,960],Ql={x:13,y:21,width:947,height:939,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},$l=.425554,eu={from:`original_canvas_bottom_center`,original:[480,960],in_frame:[198.73,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},tu={leading_empty_removed:2,trailing_empty_removed:0,original_frame_start:0,original_frame_end:50,original_count:51,kept_count_before_resample:49,kept_frame_indices:[2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50]},nu=[`钟馗-出场`],ru=`钟馗-出场`,iu={character:Hl,animation:Ul,image:Wl,file_bytes:Gl,frame_width:403,frame_height:400,frame_count:25,columns:5,rows:5,sheet_width:Kl,sheet_height:ql,layout:Jl,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:Yl,compression:Xl,original_canvas:Zl,crop:Ql,scale:$l,anchor:eu,trimmed:tu,filename_prefixes:nu,source_folder:ru},au=t({anchor:()=>vu,animation:()=>su,character:()=>ou,columns:()=>9,compression:()=>mu,crop:()=>gu,default:()=>Su,file_bytes:()=>lu,filename_prefixes:()=>bu,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>61,frame_height:()=>400,frame_width:()=>392,image:()=>cu,layout:()=>fu,original_canvas:()=>hu,original_fps_assumption:()=>30,rows:()=>7,scale:()=>_u,scheme:()=>pu,sheet_height:()=>du,sheet_width:()=>uu,source_folder:()=>xu,trimmed:()=>yu}),ou=`钟馗`,su=`待机`,cu=`钟馗_待机.png`,lu=3317555,uu=3528,du=2800,fu=`row-major (left-to-right, top-to-bottom)`,pu=`15fps`,mu=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,hu=[960,960],gu={x:51,y:64,width:878,height:896,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},_u=.446469,vu={from:`original_canvas_bottom_center`,original:[480,960],in_frame:[191.54,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},yu={leading_empty_removed:0,trailing_empty_removed:0,original_frame_start:0,original_frame_end:120,original_count:121,kept_count_before_resample:121,kept_frame_indices:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,118,120]},bu=[`钟馗-待机`],xu=`钟馗-待机`,Su={character:ou,animation:su,image:cu,file_bytes:lu,frame_width:392,frame_height:400,frame_count:61,columns:9,rows:7,sheet_width:uu,sheet_height:du,layout:fu,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:pu,compression:mu,original_canvas:hu,crop:gu,scale:_u,anchor:vu,trimmed:yu,filename_prefixes:bu,source_folder:xu},Cu=t({anchor:()=>Iu,animation:()=>Tu,character:()=>wu,columns:()=>6,compression:()=>Mu,crop:()=>Pu,default:()=>Bu,file_bytes:()=>Du,filename_prefixes:()=>Ru,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>24,frame_height:()=>400,frame_width:()=>376,image:()=>Eu,layout:()=>Au,original_canvas:()=>Nu,original_fps_assumption:()=>30,rows:()=>4,scale:()=>Fu,scheme:()=>ju,sheet_height:()=>ku,sheet_width:()=>Ou,source_folder:()=>zu,trimmed:()=>Lu}),wu=`阿桨`,Tu=`出场`,Eu=`阿桨_出场.png`,Du=1254344,Ou=2256,ku=1600,Au=`row-major (left-to-right, top-to-bottom)`,ju=`15fps`,Mu=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,Nu=[960,960],Pu={x:83,y:45,width:859,height:915,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},Fu=.437718,Iu={from:`original_canvas_bottom_center`,original:[480,960],in_frame:[173.77,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},Lu={leading_empty_removed:0,trailing_empty_removed:0,original_frame_start:0,original_frame_end:45,original_count:46,kept_count_before_resample:46,kept_frame_indices:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,45]},Ru=[`阿桨出场`],zu=`阿桨-出场`,Bu={character:wu,animation:Tu,image:Eu,file_bytes:Du,frame_width:376,frame_height:400,frame_count:24,columns:6,rows:4,sheet_width:Ou,sheet_height:ku,layout:Au,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:ju,compression:Mu,original_canvas:Nu,crop:Pu,scale:Fu,anchor:Iu,trimmed:Lu,filename_prefixes:Ru,source_folder:zu},Vu=t({anchor:()=>ed,animation:()=>Uu,character:()=>Hu,columns:()=>9,compression:()=>Xu,crop:()=>Qu,default:()=>id,file_bytes:()=>Gu,filename_prefixes:()=>nd,fps_optional:()=>12,fps_suggested:()=>15,frame_count:()=>51,frame_height:()=>400,frame_width:()=>350,image:()=>Wu,layout:()=>Ju,original_canvas:()=>Zu,original_fps_assumption:()=>30,rows:()=>6,scale:()=>$u,scheme:()=>Yu,sheet_height:()=>qu,sheet_width:()=>Ku,source_folder:()=>rd,trimmed:()=>td}),Hu=`阿桨`,Uu=`待机`,Wu=`阿桨_待机.png`,Gu=2495909,Ku=3150,qu=2400,Ju=`row-major (left-to-right, top-to-bottom)`,Yu=`15fps`,Xu=`pngquant --quality=80-95 (checked vs lossless: no obvious banding on fur/steam/hair; lossless ~4x larger is in work dir if needed)`,Zu=[960,960],Qu={x:107,y:48,width:797,height:912,note:`统一裁切为去掉首尾全空帧后，所有保留帧非透明像素的并集包围框，同一动画内锚点一致`},$u=.439147,ed={from:`original_canvas_bottom_center`,original:[480,960],in_frame:[163.8,400],note:`原画布底边中点映射到裁切缩放后的帧内坐标。角色是半身像，出场从画面底部升起，多数角色并集框已贴齐原画布底边。`},td={leading_empty_removed:0,trailing_empty_removed:0,original_frame_start:0,original_frame_end:100,original_count:101,kept_count_before_resample:101,kept_frame_indices:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100]},nd=[`阿桨待机`],rd=`阿桨-待机`,id={character:Hu,animation:Uu,image:Wu,file_bytes:Gu,frame_width:350,frame_height:400,frame_count:51,columns:9,rows:6,sheet_width:Ku,sheet_height:qu,layout:Ju,fps_suggested:15,fps_optional:12,original_fps_assumption:30,scheme:Yu,compression:Xu,original_canvas:Zu,crop:Qu,scale:$u,anchor:ed,trimmed:td,filename_prefixes:nd,source_folder:rd},ad=[`ghost`,`mengpo`,`xiaotao`,`liuyan`,`jin`,`zhongkui`,`ajiang`],od={ghost:`勾魂小鬼`,mengpo:`孟婆`,xiaotao:`小桃`,liuyan:`柳砚`,jin:`金老爷`,zhongkui:`钟馗`,ajiang:`阿桨`},sd=15,cd=Object.assign({"./assets/order-cast/勾魂小鬼_出场.png":co,"./assets/order-cast/勾魂小鬼_待机.png":lo,"./assets/order-cast/孟婆_出场.png":uo,"./assets/order-cast/孟婆_待机.png":fo,"./assets/order-cast/小桃_出场.png":po,"./assets/order-cast/小桃_待机.png":mo,"./assets/order-cast/柳砚_出场.png":ho,"./assets/order-cast/柳砚_待机.png":go,"./assets/order-cast/金老爷_出场.png":_o,"./assets/order-cast/金老爷_待机.png":vo,"./assets/order-cast/钟馗_出场.png":yo,"./assets/order-cast/钟馗_待机.png":bo,"./assets/order-cast/阿桨_出场.png":xo,"./assets/order-cast/阿桨_待机.png":So}),ld=Object.assign({"./assets/order-cast/勾魂小鬼_出场.json":Co,"./assets/order-cast/勾魂小鬼_待机.json":Vo,"./assets/order-cast/孟婆_出场.json":as,"./assets/order-cast/孟婆_待机.json":Cs,"./assets/order-cast/小桃_出场.json":Vs,"./assets/order-cast/小桃_待机.json":ac,"./assets/order-cast/柳砚_出场.json":Cc,"./assets/order-cast/柳砚_待机.json":Vc,"./assets/order-cast/金老爷_出场.json":al,"./assets/order-cast/金老爷_待机.json":Cl,"./assets/order-cast/钟馗_出场.json":Vl,"./assets/order-cast/钟馗_待机.json":au,"./assets/order-cast/阿桨_出场.json":Cu,"./assets/order-cast/阿桨_待机.json":Vu});function ud(e){let t=globalThis.Image;if(typeof t!=`function`)return null;let n=new t;return A(n,e),n}function dd(e){return e.split(`/`).pop()??e}var fd=new Map;for(let[e,t]of Object.entries(cd))fd.set(dd(e),ud(t));var pd=new Map;for(let e of Object.values(ld)){let t=e.default;pd.set(`${t.character}:${t.animation}`,{meta:t,image:fd.get(t.image)??null})}function md(e){let t=ad.length;return ad[Math.min(t-1,Math.max(0,Math.floor(e*t)))]??ad[0]}function hd(){let e=globalThis.HTMLImageElement;return e?[...fd.values()].filter(t=>t instanceof e):[]}function gd(e,t,n){let r=od[e];if(!r)return null;let i=pd.get(`${r}:出场`);if(!i)return null;let a=1e3/(i.meta.fps_suggested||sd),o=i.meta.frame_count*a,s=Math.max(0,t-n);if(s<o)return{anim:`出场`,index:Math.min(i.meta.frame_count-1,Math.floor(s/a))};let c=pd.get(`${r}:待机`);if(!c)return{anim:`出场`,index:i.meta.frame_count-1};let l=c.meta.frame_count*(1e3/(c.meta.fps_suggested||sd));return{anim:`待机`,index:Math.floor((s-o)%l/(1e3/(c.meta.fps_suggested||sd)))}}function _d(e){let t=od[e],n=t?pd.get(`${t}:出场`):void 0;return!!n?.image&&(n.image.naturalWidth||0)>0}function vd(e,t,n,r,i){let a=gd(t,r,i);if(!a||n.w<=0||n.h<=0)return!1;let o=od[t],s=o?pd.get(`${o}:${a.anim}`):void 0,c=s?.image;if(!s||!c||(c.naturalWidth||0)<=0)return!1;let l=a.index%s.meta.columns,u=Math.floor(a.index/s.meta.columns);return e.drawImage(c,l*s.meta.frame_width,u*s.meta.frame_height,s.meta.frame_width,s.meta.frame_height,n.x,n.y,n.w,n.h),!0}function yd(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function bd(e,t){let n=Date.parse(`${e}T00:00:00`),r=Date.parse(`${t}T00:00:00`);return!Number.isFinite(n)||!Number.isFinite(r)?1:Math.floor((r-n)/864e5)+1}function xd(e,t){for(let n=0;n<9;n++)for(let r=0;r<7;r++)t(e[n][r],n,r)}function Sd(e,t){return e>=0&&t>=0&&e<9&&t<7}function Cd(e){let t=[];return xd(e.board,(e,n,r)=>{e&&t.push({row:n,col:r,item:e})}),t}function wd(){return Array.from({length:9},()=>Array.from({length:7},()=>null))}function Td(e,t){return e.idCounter+=1,`${t}${e.idCounter}`}function B(e,t,n){return{uid:Td(e,`i`),kind:`product`,line:t,level:n}}function Ed(e,t,n,r=1){let i=n.producers.find(e=>e.id===t),a=i?.kind??`normal`,o=i?.bursts?.find(e=>e.level===r),s=Ad(n,r);a===`consumable`?s=o?.items??n.economy.consumableTaps??12:o?s=r>=(i?.produceFrom??1)?o.items:0:i?.tapCooldown?s=i.tapCooldown.taps[0]:a===`normal`&&!(n.economy.producerCooldownOn>0)&&(s=999),a===`plant`&&!o&&(s=r>=(i?.produceFrom??n.economy.plantOutputLevel??6)?n.economy.plantBurst??8:0);let c={uid:Td(e,`p`),kind:`producer`,producerId:t,line:i?.line??t,level:r,charges:s,cooldownUntil:0};return Dd(e,t,r),c}function Dd(e,t,n){let r=e.producerSeen[t]??[];r.includes(n)||r.push(n),e.producerSeen[t]=r}function Od(e,t){return{uid:Td(e,`b`),kind:`potion`,tier:t}}function kd(e,t){return{uid:Td(e,`d`),kind:`gem`,tier:t}}function Ad(e,t){let n=e.economy.producerOutputLevel??4;if(t<n)return 0;let r=e.economy.producerRoundBase??200,i=e.economy.producerRoundStep??40;return r+(t-n)*i}function jd(e,t){return t===`net`?e.economy.netMaxLevel??5:e.producers.find(e=>e.id===t)?.maxLevel??e.economy.producerMaxLevel??10}function Md(e,t){return e.playedMs<(t.economy.producerGraceMs??0)}function Nd(e,t){return e.items.gems.find(e=>e.tier===t)?.amount??0}function Pd(e,t){return e.items.gems.find(e=>e.tier===t)?.name??`宝石`}function Fd(e,t){let n=e.economy.energyGemPrices??[0];return n[Math.min(Math.max(0,t),Math.max(0,n.length-1))]??0}function Id(e){return{uid:Td(e,`c`),kind:`chest`,box:`energy`}}function Ld(e,t,n){return e.items.lines.find(e=>e.id===t)?.levels.find(e=>e.level===n)?.name??``}function Rd(e,t){return e.items.lines.find(e=>e.id===t)?.color??`#888888`}function zd(e,t,n){return e.items.lines.find(e=>e.id===t)?.levels.find(e=>e.level===n)?.coins??0}function Bd(e,t){return e.items.potions.find(e=>e.tier===t)?.energy??0}function Vd(e,t){return e.items.potions.find(e=>e.tier===t)?.name??`体力瓶`}function Hd(e,t){return e.items.potions.find(e=>e.energy===t)?.tier??1}function Ud(e,t,n){let r=t.items.potions.find(e=>e.energy===n);return r?Od(e,r.tier):{uid:Td(e,`p`),kind:`potion`,tier:Hd(t,n),energy:n}}function Wd(e,t){return t.energy??Bd(e,t.tier)}function Gd(e,t){return e.producers.find(e=>e.id===t)?.name??`母棋`}function Kd(e,t,n){let r=e.orders.talk[t];return r?n?r.big:r.normal:``}function V(e,t,n){return e.locks.find(e=>e.row===t&&e.col===n)}const crateBreaks=new WeakMap();
function ef(state,row,col) {
  for (const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
    const lock=V(state,row+dr,col+dc);
    if(lock?.veil!=='full'||lock.cover==='gift')continue;
    lock.veil='half';
    const breaks=crateBreaks.get(state)??[];
    breaks.push({row:lock.row,col:lock.col});
    crateBreaks.set(state,breaks);
    const reward=crateReward(lock.row,lock.col);
    if(!reward)continue;
    state[reward.kind]+=reward.amount;
    (state.crateRewards??=[]).push({kind:reward.kind,amount:reward.amount});
  }
}
function tf(e){let t=[];return xd(e.board,(n,r,i)=>{!n&&!V(e,r,i)&&t.push({row:r,col:i})}),t}function nf(e,t,n){let r=tf(e);return r.length?(r.sort((e,r)=>{let i=Math.abs(e.row-t)+Math.abs(e.col-n),a=Math.abs(r.row-t)+Math.abs(r.col-n);return i===a?e.row===r.row?e.col-r.col:e.row-r.row:i-a}),r[0]):null}function rf(e,t){e.rewards.push(t)}function isArchiveReward(piece){return piece.kind==='producer'&&piece.producerId==='food'&&piece.level===4}
function cellDistance(a,b){
 return Math.abs(a.row-b.row)+Math.abs(a.col-b.col);
}
function archiveTutorialPair(state){
 const cells=Cd(state).filter(({item,row,col})=>isArchiveReward(item)&&!V(state,row,col));
 if(cells.length<2)return null;
 const source=cells.find(({item})=>item.uid===state.levelRewardArchiveUid)??cells[0];
 return {from:source,to:cells.filter(cell=>cell!==source).sort((a,b)=>cellDistance(a,source)-cellDistance(b,source))[0]};
}
function isStarterChest(piece){
 return piece?.kind==='chest'&&(piece.box==='welcome'||piece.box==='energy');
}
function rewardTrayIndex(state){
 if(state.levelRewardGuide==='claim'){
   const archive=state.rewards.findIndex(isArchiveReward);
   if(archive>=0)return archive;
 }
 if(state.level===2){
   const welcome=state.rewards.findIndex(piece=>isStarterChest(piece)&&piece.box==='welcome');
   if(welcome>=0)return welcome;
 }
 return 0;
}
function starterRewardHand(state){
 return !state.levelRewardGuide&&state.level===2&&state.rewards[rewardTrayIndex(state)]?.kind==='chest'&&state.rewards[rewardTrayIndex(state)].box==='welcome';
}
function welcomeGuideCell(state){
 return Cd(state).find(({item,row,col})=>item.welcomeGuide&&!V(state,row,col));
}
function af(e,t){let r=rewardTrayIndex(e),i=e.rewards[r];if(!i)return{ok:!1,reason:`empty`,events:[]};if(i.kind===`rewardBox`&&i.box===`smile`)return e.rewards.splice(r,1),e.smiles+=i.n??1,{ok:!0,events:[{type:`toast`,text:`笑脸 +${i.n??1}`}]};const starterWelcome=starterRewardHand(e)&&i.box==='welcome';let a=e.energy,o=tf(e)[0];
if(e.levelRewardGuide==='claim'&&isArchiveReward(i)){
  const existing=Cd(e).filter(({item,row,col})=>isArchiveReward(item)&&!V(e,row,col));
  if(o&&existing.length){
    const distance=cell=>Math.min(...existing.map(mother=>cellDistance(cell,mother)));
    o=tf(e).sort((a,b)=>distance(a)-distance(b))[0];
  }
}
return o?(e.rewards.splice(r,1),e.energy=a,e.board[o.row][o.col]=i,(starterWelcome&&(i.welcomeGuide=true,i.readyAt=0)),e.levelRewardGuide===`claim`&&isArchiveReward(i)&&(e.levelRewardArchiveUid=i.uid,e.levelRewardGuide=archiveTutorialPair(e)?`merge`:null),i.kind===`product`&&hf(e,i.line,i.level),i.kind===`producer`&&(e.hasProducer[i.producerId]=!0,i.producerId===`bev`&&i.level===1&&revealTeapotLocks(e),t&&Ap(e,t)),(i.kind===`rewardBox`||i.kind===`chest`)&&e.chestLesson===1&&(e.chestLesson=2,e.chestCell={row:o.row,col:o.col}),{ok:!0,events:[{type:`takeReward`,row:o.row,col:o.col}]}):(Fm(e,void 0),{ok:!1,reason:`full`,events:[{type:`toast`,text:`棋盘已满`}]})}var of=11;function sf(e,t){return e.items.lines.find(e=>e.id===t)?.levels.length??e.economy.producerMaxLevel}function cf(e,t,n,r){return B(e,n,r)}function lf(e,t,n=of){return e.kind===`product`&&e.tag===`bubble`||t.kind===`product`&&t.tag===`bubble`?!1:e.kind===`product`&&t.kind===`product`?e.line===t.line&&e.level===t.level&&e.level<n:e.kind===`potion`&&t.kind===`potion`?e.tier===t.tier&&e.tier<5:e.kind===`gem`&&t.kind===`gem`?e.tier===t.tier&&e.tier<4:e.kind===`producer`&&t.kind===`producer`&&e.producerId===t.producerId&&e.level===t.level&&e.level<n}function uf(e,t){return t.phase===`opening`?e.copy.tutorial[t.openingStep]??null:null}function H(e,t,n){return uf(t,e)?.id===n}function U(e,t){if(e.phase!==`opening`)return;let n=t.copy.tutorial[e.openingStep]?.id,r=e.openingStep+1;if((n===`mergeC`||n===`mergeD`)&&Sp(e,`food`)>=4){e.openingStep=t.copy.tutorial.length,e.lesson=`focus`,Ap(e,t);return}if(r>=t.copy.tutorial.length){e.phase=`play`,e.openingStep=t.copy.tutorial.length,e.lesson!==`free`&&(e.lesson=`free`);return}e.openingStep=r;let i=t.copy.tutorial[r]?.id;(i===`merge`||i===`mergeC`||i===`mergeD`)&&(e.lesson=i)}function df(e,t){let n=uf(t,e);return!n||n.type!==`对话`?!1:(U(e,t),!0)}function ff(e){return e.phase!==`opening`}function pf(e,t){return e.row===t.row&&e.col===t.col}function archiveUnlockLevel(state, config){
  const {row,col}=config.board.roles.unlock;
  return V(state,row,col)?.buried?.level??3;
}
function mf(e,t,n,r){let i=uf(t,e);if(!i)return!0;if(i.type!==`操作`||i.gesture!==`drag`)return!1;if(i.id===`merge`){let e=t.board.roles.mergeA,i=t.board.roles.mergeB;return pf(n,e)&&pf(r,i)||pf(n,i)&&pf(r,e)}if(i.id===`mergeC`){let i=t.board.roles.unlock;if(!pf(r,i)&&!pf(n,i))return!1;let a=pf(r,i)?n:r,o=e.board[a.row]?.[a.col];return o?.kind===`producer`&&o.producerId===`food`&&o.level===archiveUnlockLevel(e,t)}if(i.id===`mergeD`){let i=t.board.roles.mergeD;if(!i||!pf(r,i)&&!pf(n,i))return!1;let a=pf(r,i)?n:r,o=e.board[a.row]?.[a.col];return o?.kind===`producer`&&o.producerId===`food`&&o.level===3}if(i.id===`unlock`){let i=t.board.roles.unlock;if(!pf(r,i))return!1;let a=e.board[n.row]?.[n.col],o=V(e,r.row,r.col);return!a||a.kind!==`product`||!o||o.cover===`gift`||o.buried.kind!==`product`?!1:a.line===o.buried.line&&a.level===o.buried.level&&a.level<of}if(i.id===`producerL2`||i.id===`producerL3`){let t=e.board[n.row]?.[n.col],a=e.board[r.row]?.[r.col];return t?.kind!==`producer`||a?.kind!==`producer`||t.producerId!==`food`||a.producerId!==`food`||t.level!==a.level?!1:i.id===`producerL2`?t.level===1:t.level===1||t.level===2}if(i.id===`bagMerge`){let t=e.board[n.row]?.[n.col],i=e.board[r.row]?.[r.col];return!!t&&!!i&&t.kind===`product`&&i.kind===`product`&&t.tag===`bag`&&i.tag===`bag`&&lf(t,i)}return!1}function hf(e,t,n){e.unlocked[t]=Math.max(e.unlocked[t]??0,n);let r=e.seen[t]??[];r.includes(n)||r.push(n),e.seen[t]=r}function gf(e,t,n){e.stats.log.push({t,type:n,energy:e.energy,level:e.level}),e.stats.log.length>300&&e.stats.log.splice(0,e.stats.log.length-300)}function _f(e,t){e.stats.visits.push({start:t,ms:0}),e.stats.visits.length>40&&e.stats.visits.splice(0,e.stats.visits.length-40)}function vf(e,t){let n=e.stats.visits[e.stats.visits.length-1];n&&(n.ms=Math.max(0,t-n.start))}function yf(e,t,n){let r=n.economy.energyMax,i=Math.max(1,n.economy.energyRegenMs);if(e.energy>=r)return e.energyTs=t,0;let a=t-e.energyTs,o=Math.floor(a/i);if(o<=0)return 0;let s=Math.min(o,r-e.energy);return e.energy+=s,e.energyTs+=s*i,e.energy>=r&&(e.energyTs=t),s}function bf(e,t){let n=e.producers.find(e=>e.id===t.producerId),r=n?.bursts?.find(e=>e.level===t.level);return r?r.items:n?.tapCooldown?n.tapCooldown.taps[0]:(n?.kind??`normal`)===`normal`&&!(e.economy.producerCooldownOn>0)?999:Ad(e,t.level)}function xf(e,t,n){let r=e=>{e.kind===`producer`&&e.cooldownUntil>0&&t>=e.cooldownUntil&&(e.charges=bf(n,e),e.cooldownUntil=0)};xd(e.board,e=>{e&&r(e)});for(let t of e.pending)r(t)}function Sf(e,t){let n=e.economy.chestWeights,r=n.reduce((e,t)=>e+t.weight,0)||1,i=t()*r;for(let e of n){if(i<e.weight)return e.energy;i-=e.weight}return n[n.length-1]?.energy??2}function Cf(e,t){let n={board:wd(),orders:[],pending:[],coins:t.economy.startCoins,energy:t.economy.startEnergy,energyTs:e,xp:0,level:1,tasksDone:[],decoration:null,styles:{},decorate:null,rewards:[],gems:0,gemBuys:0,playedMs:0,armed:null,chainPop:null,guide:`none`,guidedTask:null,notice:null,giftPrompt:null,giftFreeUsed:!1,buildStory:null,buildGuideCount:0,backGuideCount:0,chestLesson:0,chestCell:null,producerLesson:null,newestLine:null,unlocked:{},seen:{},producerSeen:{},storageLesson:0,sale:null,hasProducer:{},chestsOpened:0,freeRefillUsed:!1,dailyChestDate:null,firstPlayDate:yd(e),showHelp:!1,locks:[],phase:`story`,openingStep:0,lesson:`home1`,storyBookOn:!1,storyForce:!1,storyStep:0,storySeen:!1,soundMuted:!1,storageOpen:!1,bagPhase:`place`,smiles:0,adDay:yd(e),adUsedToday:0,playStartedAt:e,levelModal:null,levelQueue:[],giftModal:null,smileTaught:!1,smileLesson:`off`,welcomeFreeUsed:!1,bubbleDue:!1,bubbleDropped:!1,smileModal:null,orderBias:null,spawnMult:1,mintStep:`off`,shopOpen:!1,shopClaimDate:null,shopPackClaimed:!1,detailLine:null,meatGuided:!1,bevGuided:!1,mintGuided:!1,idCounter:0,orderCounter:0,orderSeq:1,heldOrders:[],orderedLines:[],lateBlock:!1,smileRound:1,storyCard:null,stats:{pieceTaps:0,ordersDone:0,adClicks:0,visits:[],log:[]}};for(let e of t.items.lines)n.unlocked[e.id]=0;return wf(n,t),n.orders=[],n}function wf(e,t){let n=Ta,r=[];for(let o of n){if(o.open){r.push({row:o.row,col:o.col}),e.board[o.row][o.col]=Tf(e,t,o.item);continue}let n=o.item.kind===`producer`?{kind:`producer`,id:o.item.id,level:o.item.level}:{kind:`product`,line:o.item.line,level:o.item.level};e.locks.push({row:o.row,col:o.col,cover:`sand`,veil:o.half?`half`:`full`,buried:n})}e.hasProducer.food=!0,t.board.roles={mergeA:{row:3,col:1},mergeB:{row:4,col:1},unlock:{row:4,col:2},producer:{row:3,col:1},mergeD:{row:4,col:3},gift:{row:7,col:6},bagSpot:{row:4,col:4}},t.board.open=r,t.board.locks=e.locks.map(e=>({...e,buried:{...e.buried}}))}function Tf(e,t,n){return n.kind===`producer`?Ed(e,n.id,t,n.level):(hf(e,n.line,n.level),B(e,n.line,n.level))}function Ef(e,t){return Cd(e).find(e=>e.item.kind===`producer`&&e.item.producerId===t)??null}function Df(e){let t=Cd(e);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++)if(lf(t[e].item,t[n].item))return[{row:t[e].row,col:t[e].col},{row:t[n].row,col:t[n].col}];return null}function Of(e,t){return e.producers.find(e=>e.id===t)?.kind??`normal`}function kf(e,t){let n=Of(e,t.producerId);return n===`consumable`||n===`plant`?!1:t.level>=(e.economy.producerOutputLevel??4)}function Af(e,t,n){let r=Of(e,t.producerId);if(r===`consumable`)return t.charges>0;let i=e.producers.find(e=>e.id===t.producerId)?.produceFrom??(r===`plant`?e.economy.plantOutputLevel??6:e.economy.producerOutputLevel??4);return!(t.level<i||t.charges<=0||t.cooldownUntil>n)}function jf(e,t,n){let r=Of(e,t.producerId);if(r===`consumable`)return null;let i=r===`plant`?e.economy.plantOutputLevel??6:e.economy.producerOutputLevel??4;if(t.level<i||t.charges>0||t.cooldownUntil<=n)return null;let a=r===`plant`?e.economy.plantCooldownMs??18e5:e.economy.producerRoundCooldownMs??12e4,o=t.cooldownUntil-n;return{left:o,total:Math.max(o,a)}}function Mf(e,t){return e.economy.spawnTable?.find(e=>e.mult===t)}function Nf(e,t,n){let r=Mf(e,t)?.weights?.filter(e=>e.p>0)??[];if(!r.length)return 1;let i=r.reduce((e,t)=>e+t.p,0)||1,a=n()*i;for(let e of r)if(a-=e.p,a<=0)return e.level;return r[r.length-1]?.level??1}function Pf(state,cfg,id,level,piece){
 if(id==='food'&&level>=5)state.meatGuided=true;
 if(id==='bev'&&level===4&&!state.bevGuided)state.teaGuide={stage:'produce',uid:piece.uid};
 if(id==='bev'&&level>=4)state.bevGuided=true;
 if(id==='bev'&&level>=5)state.mintGuided=true;
}
function Ff(e){return e.dailyTasksOpen?'dailyTasks':e.producerPick?'producerPick':e.levelModal?`level`:e.giftModal?.mode===`claim`?`gift`:e.giftModal?.mode===`locked`?`giftLocked`:e.smileLesson==='order'?'smileIntro':e.smileModal?`smile`:e.storyCard?`story`:e.shopOpen?`shop`:e.detailLine?`detail`:e.notice||e.guide===`buildTalk`||e.guide===`backTalk`?`talk`:e.mintStep===`select`||e.mintStep===`produce`||e.mintStep===`merge`||e.mintStep===`deliver`?`mint`:null}function If(e){e.detailLine=null,e.mintStep===`talk`&&!e.notice&&(e.notice={text:`5 级饮料能出猫薄荷了。这单要猫薄荷，跟着做。`})}function Lf(e){let t=e.mintStep===`talk`;e.notice=null,t&&(tf(e).length<2?(e.mintStep=`wait`,e.notice={text:`棋盘满了。先腾出两个空格，再跟着做猫薄荷。`}):e.mintStep=`select`)}function Rf(e){if(e.mintStep!==`wait`||Ff(e)||tf(e).length<2)return;let t=Cd(e).filter(e=>e.item.kind===`product`&&e.item.line===`mint`),n=t.some((e,n)=>t.slice(n+1).some(t=>t.item.kind===`product`&&e.item.kind===`product`&&t.item.level===e.item.level));e.mintStep=e.orders.some(t=>t.slots.some(e=>e.line===`mint`)&&Lp(e,t))?`deliver`:n?`merge`:`select`}function zf(e,t,n,r,i){
const focus = firstOrderAction(e);
if (focus && (focus.kind !== 'produce' || !sameCell(focus.at, t))) return { ok: false, reason: 'tutorial', events: [] };
yf(e,i,n),xf(e,i,n);let a=Sd(t.row,t.col)?e.board[t.row][t.col]:null;if(!a||a.kind!==`producer`)return{ok:!1,reason:`not-producer`,events:[]};let o=Gd(n,a.producerId),s=nf(e,t.row,t.col),c=e.mintStep===`produce`&&a.producerId===`bev`;if(!s&&!c)return Fm(e),{ok:!1,reason:`full`,events:[{type:`toast`,text:`没有空格了`}]};let l=Of(n,a.producerId),u=n.producers.find(e=>e.id===a.producerId),d=u?.produceFrom??(l===`consumable`?1:l===`plant`?n.economy.plantOutputLevel??6:n.economy.producerOutputLevel??4);if(a.level<d)return{ok:!1,reason:`low`,events:[{type:`toast`,text:`合到 ${d} 级才能产出`}]};if(a.charges<=0&&a.cooldownUntil>i)return {ok:!1,reason:`cooldown`,events:[{type:`cooldown`,remainMs:a.cooldownUntil-i},{type:`toast`,text:`${o}歇一会儿`}]};let f=Uf(e,n).includes(e.spawnMult??1)?e.spawnMult??1:1,p=e.producerLesson===a.producerId,m=Mf(n,f)?.cost??f,h=l===`plant`||p?0:l===`consumable`?1:m;if(h>0&&e.energy<h)return{ok:!1,reason:`energy`,events:[{type:`needEnergy`}]};if(p&&(e.producerLesson=null),h>0){let t=e.energy>=n.economy.energyMax;e.energy-=h,t&&e.energy<n.economy.energyMax&&(e.energyTs=i)}if(a.charges=Math.max(0,a.charges-1),a.charges<=0&&u?.tapCooldown){let[e,t]=u.tapCooldown.seconds;a.cooldownUntil=i+(e+Math.floor(r()*(Math.max(0,t-e)+1)))*1e3}else a.charges<=0&&l===`normal`&&n.economy.producerCooldownOn>0&&(a.cooldownUntil=i+(n.economy.producerRoundCooldownMs??n.economy.producerCooldownMs));const firstCoconut=e.rewardProducerTapUid===a.uid;
let g=focus?B(e,'food',1):Vf(e,n,a,r,f);
if(firstCoconut){e.rewardProducerTapUid=null;e.levelRewardGuide=null;}
if(s?e.board[s.row][s.col]=g:(rf(e,g),e.mintStep=`wait`,e.notice={text:`棋盘满了，猫薄荷先放在奖励栏。腾出空格后再继续。`}),g.kind===`product`&&hf(e,g.line,g.level),g.kind===`producer`&&(e.hasProducer[g.producerId]=!0),e.stats.pieceTaps+=1,gf(e,i,`tap`),(l===`consumable`&&a.charges<=0||l===`plant`&&a.charges<=0)&&(l===`plant`?a.cooldownUntil=i+(u?.bursts?.find(e=>e.level===a.level)?.cooldownMin??40)*60*1e3:e.board[t.row][t.col]=null),H(e,n,`produce`)&&U(e,n),cp(e,n),s&&e.mintStep===`produce`&&a.producerId===`bev`){let t=Cd(e).filter(e=>e.item.kind===`product`&&e.item.line===`mint`),n=t.find((e,n)=>t.slice(n+1).some(t=>t.item.kind===`product`&&e.item.kind===`product`&&t.item.level===e.item.level));e.mintStep=e.orders.some(t=>t.slots.some(e=>e.line===`mint`)&&Lp(e,t))?`deliver`:n?`merge`:`produce`}return{ok:!0,events:[{type:`spawn`,row:s?.row??-1,col:s?.col??-1,fromRow:t.row,fromCol:t.col}]}}function Bf(e,t){let n=t.filter(e=>e.p>0),r=n.reduce((e,t)=>e+t.p,0)||1,i=e()*r;for(let e of n)if(i-=e.p,i<=0)return e.key;return n[n.length-1]?.key??`e1`}function Vf(e,t,n,r,i){let a=t.producers.find(e=>e.id===n.producerId),o=a?.kind??`normal`;if(n.producerId===`basket`)return B(e,`food`,r()<(t.economy.basketLowChance??.7)?2:3);if(n.producerId===`piggy`){let t=1+Math.floor(r()*r()*5);return B(e,`coin`,Math.min(5,Math.max(1,t)))}let s=a?.drops?.find(e=>e.level===n.level)??a?.drops?.[0];if(s&&(s.catch1!=null||s.catch2!=null)){let n=Bf(r,[{key:`1`,p:s.catch1??0},{key:`2`,p:s.catch2??0},{key:`3`,p:s.catch3??0}]);return Ed(e,`net`,t,Number(n))}if(o===`plant`||n.producerId===`dog`)return B(e,a?.line??`plant`,1);if(s){let i=!!a?.side&&n.level>=(a.sideFrom??99),o=Bf(r,[{key:`hard`,p:i?s.hard:0},{key:`e1`,p:s.e1+(i?0:s.hard)},{key:`e2`,p:s.e2},{key:`e3`,p:s.e3},{key:`rare`,p:s.rare}]);if(o==='hard'&&a?.side){
  const sideLevel=n.producerId==='food'&&n.level===5?Number(Bf(r,[{key:'1',p:95},{key:'2',p:4},{key:'3',p:1}])):1;
  return B(e,a.side,sideLevel);
}let c=o===`e2`?2:o===`e3`?3:o===`rare`?4:1,l=Math.min(sf(t,a?.line??`food`),c);if(e.lesson===`focus`&&n.producerId===`food`){let t=e.orders.find(e=>e.scripted)?.slots.find(e=>e.line===`food`)?.level??3;l=Math.min(l,Math.max(1,t-1))}return B(e,a?.line??`food`,Math.max(1,l))}if(n.producerId==='net')return B(e,'fish',r()<.92?1:2);let c=a?.line??`food`,l=Math.min(sf(t,c),Nf(t,i,r));if(e.lesson===`focus`&&n.producerId===`food`){let t=e.orders.find(e=>e.scripted)?.slots.find(e=>e.line===`food`)?.level??3;l=Math.min(l,Math.max(1,t-1))}return B(e,c,Math.max(1,l))}function Hf(e,t,n){let r=Sd(t.row,t.col)?e.board[t.row][t.col]:null;if(!r||r.kind!==`product`)return{ok:!1,reason:`not-product`,events:[]};let i=n.items.lines.find(e=>e.id===r.line);if(!i?.collect)return{ok:!1,reason:`not-collect`,events:[]};let a=zd(n,r.line,r.level);return e.board[t.row][t.col]=null,i.collect===`gem`?e.gems+=a:e.coins+=a,{ok:!0,events:[{type:`toast`,text:i.collect===`gem`?`钻石 +${a}`:`铜钱 +${a}`}]}}function Uf(){return [1]}function Wf(e,t){let n=Uf(e,t),r=n.includes(e.spawnMult)?e.spawnMult:1;return e.spawnMult=n[(n.indexOf(r)+1)%n.length]??1,e.spawnMult}const shopOffers=[
 {key:'cash',id:'piggy',name:'纸钞宝箱',price:25},
 {key:'energy',id:'chest',name:'体力宝箱',price:10},
 {key:'free',id:'welcome',name:'免费宝箱',price:0},
];
function shopAvailable(state,key,now){
 return state.shopPurchases?.[key]!==yd(now);
}
function buyShopOffer(state,cfg,rng,offer,now){
 if(!shopAvailable(state,offer.key,now))return {ok:false,events:[]};
 if(state.gems<offer.price)return {ok:false,events:[{type:'toast',text:'钻石不够'}]};
 state.gems-=offer.price;
 (state.shopPurchases??={})[offer.key]=yd(now);
 if(state.shopGuide==='claim'&&offer.key==='free')state.shopGuide=null;
 state.shopReceipt=offer.key;
 return {ok:true,events:Jm(state,cfg,rng,offer,true)};
}
function qf(e,t,n,r){let i=Sd(t.row,t.col)?e.board[t.row][t.col]:null;return!i||i.kind!==`potion`&&i.kind!==`gem`?{ok:!1,reason:`not-consumable`,events:[]}:e.armed?.row!==t.row||e.armed?.col!==t.col?(e.armed={row:t.row,col:t.col},e.chainPop={kind:i.kind,tier:i.tier},{ok:!0,reason:`arm`,events:[]}):(e.armed=null,e.chainPop=null,i.kind===`potion`?Jf(e,t,n,r):Rm(e,t,n))}function Jf(e,t,n,r){let i=Sd(t.row,t.col)?e.board[t.row][t.col]:null;if(!i||i.kind!==`potion`)return{ok:!1,reason:`not-potion`,events:[]};let a=Wd(n,i);return e.board[t.row][t.col]=null,e.energy+=a,e.energy>=n.economy.energyMax&&(e.energyTs=r),{ok:!0,events:[{type:`drink`,amount:a,row:t.row,col:t.col}]}}function Yf(e,t,n,r){if(r.coins)e.coins+=r.coins;else if(r.gems){let t=kd(e,r.gems),i=nf(e,n.row,n.col);i?e.board[i.row][i.col]=t:rf(e,t)}else if(r.item){let t=nf(e,n.row,n.col);t?e.board[t.row][t.col]=r.item:rf(e,r.item)}}function Xf(e,t,n,r){let i=r.shift();return i&&Yf(e,t,n,i),r.length}function Zf(box,rng,tier=1){
  if(box==='welcome')return rng()<.5?7:8;
  if(box==='red')return tier===2?12:8;
  if(box==='surprise')return 6;
  if(box==='green')return 10;
  if(box==='smart'||box==='food')return 6;
  return box==='meat'?9:5;
}function Qf(e,t,n){let r=n.match(/^(猫粮母棋|饮料母棋|玩具母棋|猫窝母棋|花盆母棋|渔网母棋)(\d+)/);if(r)return Ed(e,r[1]===`猫粮母棋`?`food`:r[1]===`饮料母棋`?`bev`:r[1]===`玩具母棋`?`toy`:r[1]===`猫窝母棋`?`bed`:r[1]===`花盆母棋`?`plant`:`boat`,t,Number(r[2]));let i=n.match(/^(金币|钻石|体力|猫粮|肉类|饮料|猫薄荷|花草)(\d+)/),a=Number(i?.[2]??1);return i?.[1]===`钻石`?kd(e,a):i?.[1]===`体力`?Ud(e,t,L.resources.energy[a-1]??2):B(e,i?.[1]===`金币`?`coin`:i?.[1]===`肉类`?`meat`:i?.[1]===`饮料`?`bev`:i?.[1]===`猫薄荷`?`mint`:i?.[1]===`花草`?`plant`:`food`,a)}function $f(e,t,n){let r=Object.entries(e),i=r.reduce((e,[,t])=>e+t,0)||1,a=[];for(let e=0;e<t;e++){let e=n()*i,t=r[r.length-1]?.[0]??`体力1`;for(let[n,i]of r)if(e-=i,e<=0){t=n;break}a.push(t)}return a}function ep(e){let t=L.chests.find(t=>t.id===e);return t&&t.table&&typeof t.table==`object`?t.table:null}function tp(e,t,n,r){let i=n.box??`energy`;if(i===`energy`){let i=t.economy.newbieChestFixed&&e.chestsOpened<t.economy.newbieChestCount?t.economy.newbieChest.slice():Array.from({length:5},()=>Sf(t,r));e.chestsOpened+=1,n.drops=i.map(n=>({item:Ud(e,t,n)})),rp(e,t,r)}else if(i===`smart`){let a=e.orders.flatMap(e=>e.slots.map(e=>({line:e.line,level:e.level})));n.drops=Array.from({length:Zf(i,r)},()=>{let n=a.length?a[Math.floor(r()*a.length)]:null;return{item:n?B(e,n.line,n.level):Ud(e,t,2)}})}else n.drops=$f(ep(i===`welcome`?`welcome`:i===`red`?(n.tier===2?`red2`:`red1`):i===`surprise`?`surprise1`:i===`green`?`green1`:i===`food`?`food_box`:`meat_box`)??{体力1:1},Zf(i,r,n.tier),r).map(n=>({item:Qf(e,t,n)}))}function np(e,t,n,r,i=0){let a=Sd(t.row,t.col)?e.board[t.row][t.col]:null;
if(a?.kind==='chest'&&a.box==='pick'){
  e.producerPick={row:t.row,col:t.col,uid:a.uid};
  return {ok:true,events:[]};
}if(!a||a.kind!==`chest`)return{ok:!1,reason:`not-chest`,events:[]};if(a.box===`welcome`&&a.readyAt&&i&&a.readyAt>i){if(a.welcomeStage==='free'||!e.welcomeFreeUsed)e.welcomeFreeUsed=!0;else{let t=n.economy.giftRushGems??2;if(!a.confirmGem)return a.confirmGem=!0,{ok:!1,reason:`wait`,events:[{type:`toast`,text:`再点一次，花 ${t} 钻石立刻打开`}]};if(e.gems<t)return{ok:!1,reason:`gems`,events:[{type:`toast`,text:`钻石不够`}]};e.gems-=t}a.readyAt=i}return a.drops||tp(e,n,a,r),nf(e,t.row,t.col)?(Xf(e,n,t,a.drops??[])<=0&&(e.board[t.row][t.col]=null),e.chestLesson===2&&(e.chestLesson=3),delete a.welcomeGuide,delete a.welcomeStage,{ok:!0,events:[{type:`openChest`,row:t.row,col:t.col,count:1}]}):{ok:!1,reason:`full`,events:[{type:`toast`,text:`棋盘已满`}]}}function rp(e,t,n){if(n()>=(t.economy.lateProducerChance??0))return;let r=t.producers,i=r[Math.floor(n()*r.length)];if(!i)return;let a=n()<.5?1:2;rf(e,Ed(e,i.id,t,a))}function ip(e,t,n){return e.freeRefillUsed?{ok:!1,reason:`used`,events:[]}:(e.freeRefillUsed=!0,e.energy=Math.max(e.energy,t.economy.freeRefill),e.energy>=t.economy.energyMax&&(e.energyTs=n),{ok:!0,events:[{type:`refill`,amount:t.economy.freeRefill,mode:`free`}]})}function ap(e,t,n){let r=yd(n);return e.adDay!==r&&(e.adDay=r,e.adUsedToday=0),e.adUsedToday>=t.economy.adDailyMax?{ok:!1,reason:`ad-limit`,events:[{type:`toast`,text:`今天的广告次数用完了`}]}:(e.adUsedToday+=1,e.energy+=t.economy.adEnergy,e.stats.adClicks+=1,gf(e,n,`ad`),e.energy>=t.economy.energyMax&&(e.energyTs=n),{ok:!0,events:[{type:`refill`,amount:t.economy.adEnergy,mode:`ad`},{type:`toast`,text:`体力 +${t.economy.adEnergy}`}]})}function op(e,t,n){let r=yd(t);return bd(e.firstPlayDate,r)<n.economy.dailyChestFromDay?!1:e.dailyChestDate!==r}function sp(e,t,n){return op(e,t,n)?(e.dailyChestDate=yd(t),e.stats.adClicks+=1,gf(e,t,`ad`),rf(e,Id(e)),{ok:!0,events:[{type:`grant`,kind:`chest`,name:n.items.chestName,row:-1,col:-1,pending:!0},{type:`toast`,text:`今日宝箱放进奖励栏了`}]}):{ok:!1,reason:`unavailable`,events:[]}}function cp(state, cfg) {
  if (state.lesson !== 'focus') return;
  if (cfg && (state.orderSeq ?? 1) === 1) Ap(state, cfg);
  const first = state.orders.find(order => order.earlyNo === 1 || order.scripted);
  if (first && Lp(state, first)) state.lesson = 'deliver';
}function lp(e,t,n,r){
if (!allowsFirstOrderDrop(firstOrderAction(e), t, n)) return { ok: false, reason: 'tutorial', events: [] };
if(!Sd(t.row,t.col)||!Sd(n.row,n.col))return{ok:!1,reason:`oob`,events:[{type:`bounce`}]};let i=e.board[t.row][t.col];if(!i)return{ok:!1,reason:`empty`,events:[]};if(V(e,t.row,t.col))return{ok:!1,reason:`locked`,events:[{type:`bounce`}]};if(t.row===n.row&&t.col===n.col)return{ok:!0,events:[]};let a=V(e,n.row,n.col);if(a){if(a.cover===`gift`)return{ok:!1,reason:`gift`,events:[{type:`toast`,text:`点解锁打开礼物`},{type:`bounce`}]};if(a.veil===`full`)return{ok:!1,reason:`lock`,events:[{type:`toast`,text:`这格还盖着`},{type:`bounce`}]};let o=a.buried;if(o.kind===`producer`&&i.kind===`producer`&&r&&i.producerId===o.id&&i.level===o.level&&i.level<jd(r,i.producerId)){let a=i.level+1;return e.board[t.row][t.col]=null,e.board[n.row][n.col]=Ed(e,i.producerId,r,a),e.locks=e.locks.filter(e=>e.row!==n.row||e.col!==n.col),Pf(e,r,i.producerId,a,e.board[n.row][n.col]),(H(e,r,`unlock`)||H(e,r,`mergeC`)||H(e,r,`mergeD`))&&U(e,r),ef(e,n.row,n.col,r),Ap(e,r),{ok:!0,events:[{type:`merge`,row:n.row,col:n.col,line:i.line,level:a,kind:`product`},{type:`unlock`,row:n.row,col:n.col,line:i.line,level:a}]}}if(o.kind===`product`&&i.kind===`product`&&i.line===o.line&&i.level===o.level&&i.level<(r?sf(r,i.line):of)){let a=i.level+1;return e.board[t.row][t.col]=null,e.board[n.row][n.col]=B(e,i.line,a),e.locks=e.locks.filter(e=>e.row!==n.row||e.col!==n.col),hf(e,i.line,a),nh(e,i.line,a),r&&H(e,r,`unlock`)&&U(e,r),cp(e,r),ef(e,n.row,n.col,r),{ok:!0,events:[{type:`merge`,row:n.row,col:n.col,line:i.line,level:a,kind:`product`},{type:`unlock`,row:n.row,col:n.col,line:i.line,level:a}]}}return(o.kind===`coin`||o.kind===`gem`||o.kind===`potion`)&&o.line&&o.level&&i.kind===`product`&&i.line===o.line&&i.level===o.level?(e.board[t.row][t.col]=null,e.locks=e.locks.filter(e=>e.row!==n.row||e.col!==n.col),o.kind===`coin`&&(e.coins+=o.amount),o.kind===`gem`&&r&&(e.gems+=Nd(r,o.tier)),o.kind===`potion`&&r&&(e.energy+=Bd(r,o.tier)),ef(e,n.row,n.col,r),{ok:!0,events:[{type:`toast`,text:o.kind===`coin`?`铜钱 +${o.amount}`:o.kind===`gem`?`获得钻石`:`获得体力`},{type:`unlock`,row:n.row,col:n.col,line:o.line,level:o.level}]}):{ok:!1,reason:`lock`,events:[{type:`toast`,text:`要同级同种才能揭开`},{type:`bounce`}]}}let o=e.board[n.row][n.col];
if(i.kind==='chest'&&i.box==='red'&&(i.tier??1)===1&&!i.drops
   &&o?.kind==='chest'&&o.box==='red'&&(o.tier??1)===1&&!o.drops){
  o.tier=2;
  e.board[t.row][t.col]=null;
  return {ok:true,events:[{type:'merge',row:n.row,col:n.col,line:'red',level:2,kind:'chest'}]};
}
if(!o)return e.board[n.row][n.col]=i,e.board[t.row][t.col]=null,{ok:!0,events:[{type:`move`,fromRow:t.row,fromCol:t.col,toRow:n.row,toCol:n.col}]};if(lf(i,o,i.kind===`producer`&&r?jd(r,i.producerId):r&&i.kind===`product`?sf(r,i.line):of)){if(o.kind===`product`&&i.kind===`product`){let i=o.level+1;return e.board[n.row][n.col]=r?cf(e,r,o.line,i):B(e,o.line,i),e.board[t.row][t.col]=null,hf(e,o.line,i),nh(e,o.line,i),r&&(H(e,r,`merge`)||H(e,r,`bagMerge`))&&U(e,r),cp(e,r),e.mintStep===`merge`&&o.line===`mint`&&(e.mintStep=e.orders.some(t=>t.slots.some(e=>e.line===`mint`)&&Lp(e,t))?`deliver`:`produce`),ef(e,n.row,n.col,r),{ok:!0,events:[{type:`merge`,row:n.row,col:n.col,line:o.line,level:i,kind:`product`}]}}if(o.kind===`potion`&&i.kind===`potion`){let r=o.tier+1;return e.board[n.row][n.col]=Od(e,r),e.board[t.row][t.col]=null,ef(e,n.row,n.col),{ok:!0,events:[{type:`merge`,row:n.row,col:n.col,line:`potion`,level:r,kind:`potion`}]}}if(o.kind===`gem`&&i.kind===`gem`){let r=o.tier+1;return e.board[n.row][n.col]=kd(e,r),e.board[t.row][t.col]=null,ef(e,n.row,n.col),{ok:!0,events:[{type:`merge`,row:n.row,col:n.col,line:`gem`,level:r,kind:`potion`}]}}if(o.kind===`producer`&&i.kind===`producer`&&r){let i=Math.min(jd(r,o.producerId),o.level+1);return e.board[n.row][n.col]=Ed(e,o.producerId,r,i),e.board[t.row][t.col]=null,Pf(e,r,o.producerId,i,e.board[n.row][n.col]),o.producerId===`food`&&H(e,r,`merge`)&&i===archiveUnlockLevel(e,r)&&U(e,r),o.producerId===`food`&&H(e,r,`producerL2`)&&i===2&&U(e,r),o.producerId===`food`&&H(e,r,`producerL3`)&&i>=3&&U(e,r),ef(e,n.row,n.col,r),Ap(e,r),{ok:!0,events:[{type:`merge`,row:n.row,col:n.col,line:o.line,level:i,kind:`product`}]}}}return e.board[t.row][t.col]=o,e.board[n.row][n.col]=i,{ok:!0,events:[{type:`swap`,aRow:t.row,aCol:t.col,bRow:n.row,bCol:n.col}]}}function up(e,t){let n=t.economy.orderRewardScale;if(e.big)return Math.round(t.economy.l3Coins*t.economy.bigOrderL3Times*n);let r=t.economy.earlyOrderCoinFloor??0,i=e.slots.reduce((e,n)=>{let i=zd(t,n.line,n.level);return e+(i>0?i:n.level>=2?r:0)},0);return Math.round(i*n)}function dp(state, now) {
  if(state.phase==='opening')return;
  for(const order of state.orders){
    if(Lp(state,order))order.readyAt??=now;
    else order.readyAt=undefined;
  }
  state.orders.sort((a,b)=>{
    if(a.readyAt!=null||b.readyAt!=null){
      return (a.readyAt??Infinity)-(b.readyAt??Infinity);
    }
    return (a.earlyNo??Infinity)-(b.earlyNo??Infinity);
  });
}function fp(e,t,n,counts){let r=t.slots[n];if(!r)return!1;let i=0;for(let e=0;e<=n;e++){let n=t.slots[e];n&&n.line===r.line&&n.level===r.level&&(i+=1)}return ((counts??orderPieceCounts(e)).get(r.line+':'+r.level)??0)>=i}function pp(e,t){let n=0,r=e=>{e?.kind===`producer`&&e.producerId===t&&(n=Math.max(n,e.level))};xd(e.board,e=>r(e));for(let t of e.pending)r(t);for(let t of e.rewards)r(t);return n}function mp(e,t,n,r){let i=t.items.lines.find(e=>e.id===n)?.levels.length??of;if(r<1||r>i)return!1;let a=t.economy.producerOutputLevel??t.economy.producerSpawnLevel,o=t.producers.find(e=>e.line===n&&e.kind!==`consumable`);if(o&&o.line!==`net`)return pp(e,o.id)>=a;let s=t.producers.find(e=>e.side===n);return s?pp(e,s.id)>=(t.economy.producerSideLevel??5):!1}function hp(e,t){let n=[];for(let r of t.producers)r.kind!==`consumable`&&r.line!==`net`&&(pp(e,r.id)<=0&&!e.hasProducer[r.id]||(n.push(r.line),r.side&&pp(e,r.id)>=(t.economy.producerSideLevel??5)&&n.push(r.side)));return n.length||n.push(`food`),[...new Set(n)]}function gp(e,t){let n=e.unlocked[t]??0;return n>=6?6:n>=4?n:3}function _p(e,t){if((t.economy.testOrderGuests??0)<1||e.phase===`story`)return;let n=[`ajiang`,`ghost`],r=n.filter(t=>!e.orders.some(e=>e.customerId===t));for(let t of r){let r=e.orders.find(e=>!n.includes(e.customerId));r?r.customerId=t:(e.orderCounter+=1,e.orders.push({id:`test${e.orderCounter}`,customerId:t,slots:[{line:`food`,level:1,filled:!1}],big:!1}))}}function vp(e){return md(e())}function yp(e,t,n,r){let i=new Set(e.orders.flatMap(e=>e.slots.map(e=>e.line))),a=r.map(n=>{let a=n===e.newestLine?t.economy.newChainWeight||3:1;return i.size===1&&i.has(n)&&r.length>1&&(a*=.2),i.size>0&&!i.has(n)&&(a*=3),a}),o=a.reduce((e,t)=>e+t,0)||1,s=n()*o;for(let e=0;e<r.length;e++)if(s-=a[e]??0,s<=0)return r[e]??r[0]??`food`;return r[0]??`food`}function bp(e,t,n,r){let i=()=>yp(e,t,n,r),a=[],o=t.economy.earlyOrderAChance??.45;if(n()<o)a.push({line:i(),level:t.economy.earlyOrderALevel??5,filled:!1});else{let e=t.economy.earlyOrderBMin??2,o=Math.max(e,t.economy.earlyOrderBMax??3)-e+1,s=i();a.push({line:s,level:e+Math.floor(n()*o),filled:!1});let c=r.filter(e=>e!==s),l=c.length&&n()<(t.economy.mixLineChance??.8)?c[Math.floor(n()*c.length)]??s:i();a.push({line:l,level:e+Math.floor(n()*o),filled:!1})}if(!a.every(n=>mp(e,t,n.line,n.level)))return null;let s=vp(n);return e.orderCounter+=1,{id:`o${e.orderCounter}`,customerId:s,slots:a,big:!1,chest:!1}}function xp(e,t,n){let r=hp(e,t);if(!r.length)return null;if(e.level<=(t.economy.earlyOrderUntil??3))return bp(e,t,n,r);let i=r[0]??`food`;e.orderBias&&r.includes(e.orderBias)?(i=e.orderBias,e.orderBias=null):r.length&&(i=yp(e,t,n,r));let a=gp(e,i),o=a>=6&&n()<t.orders.bigChance,s=[];if(o)s.push({line:i,level:6,filled:!1});else{let o=Math.max(1,Math.min(a,5)-2);if(s.push({line:i,level:3+Math.floor(n()*o),filled:!1}),n()<t.orders.twoSlotChance){let a=r.filter(e=>e!==i),o=a.length&&n()<(t.economy.mixLineChance??.8)?a[Math.floor(n()*a.length)]??i:r[Math.floor(n()*r.length)]??i,c=Math.min(gp(e,o),5),l=Math.max(1,c-2);s.push({line:o,level:3+Math.floor(n()*l),filled:!1})}}let c=vp(n),l=e.phase===`play`&&n()<t.economy.chestOrderChance;e.orderCounter+=1;let u={id:`o${e.orderCounter}`,customerId:c,slots:s,big:o,chest:l};return u.slots.every(n=>mp(e,t,n.line,n.level))?u:null}function Sp(e,t){let n=0,r=e=>{e?.kind===`producer`&&e.producerId===t&&(n=Math.max(n,e.level))};xd(e.board,e=>r(e));for(let t of e.pending)r(t);return n}var Cp=new Set([`3,1`,`4,1`,`4,2`,`4,3`,`4,4`,`7,6`]);function wp(e,t){let n=t.producers.find(e=>e.id===`bev`)?.produceFrom??4;if(Sp(e,`bev`)>=n){e.hasProducer.bev=!0;return}let r=Ed(e,`bev`,t,n),i=tf(e)[0];if(i)e.board[i.row][i.col]=r;else{let t=e.locks.find(e=>e.cover!==`gift`&&e.veil===`full`&&!Cp.has(`${e.row},${e.col}`));t?(e.locks=e.locks.filter(e=>e!==t),e.board[t.row][t.col]=r):e.pending.push(r)}e.hasProducer.bev=!0}function Tp(e,t){let n=e.producers.find(e=>e.side===t);if(n&&(n.sideFrom??n.produceFrom)!=null)return{id:n.id,from:n.sideFrom??n.produceFrom??99};let r=e.producers.filter(e=>e.line===t&&e.produceFrom!=null),i=r.find(e=>e.kind!==`consumable`)??r[0];return!i||i.produceFrom==null?null:{id:i.id,from:i.produceFrom}}function Ep(e,t,n){return Op(e,t,n)}function Dp(e,t){e.orderedLines??(e.orderedLines=[]);for(let n of t)e.orderedLines.includes(n.line)||e.orderedLines.push(n.line)}function Op(e,t,n){let r=Tp(t,n);return r?Sp(e,r.id)>=r.from:!1}function recordedSmileEligible(state, order) {
  if(state.level<4)return false;
  if(order.smileTiming==='afterClaim')return (state.smileRound??1)>=(order.round??1);
  return order.smileTiming!=='none';
}
function refreshRecordedSmile(state, order) {
  const spec=ze(order.earlyNo);
  if(!spec)return;
  order.paySmile=recordedSmileEligible(state,spec)?spec.smile:0;
  order.smilePending=order.paySmile?0:spec.smile;
  order.smileWait=order.smilePending?(state.level<4?'unlock':'claim'):undefined;
}
function kp(state,cfg,spec){
  state.orderCounter++;
  const order={id:'e'+spec.no,customerId:spec.no===1?'xiaotao':md(spec.no*.17%1),
    slots:spec.items.map(({line,level})=>({line,level,filled:false})),big:false,scripted:spec.no===1,
    earlyNo:spec.no,payCoins:spec.coins};
  refreshRecordedSmile(state,order);
  state.orders.push(order);
  Dp(state,spec.items);
}
function recordedOrderUnlocked(state, order) {
  if(order.no===5)return Sp(state,'food')>=5;
  if(order.no===18)return Sp(state,'bev')>=5;
  if(order.no===50)return Sp(state,'boat')>=5;
  if(order.no===128)return Sp(state,'toy')>=5&&(state.smileRound??1)>=15;
  return true;
}
function Ap(state,cfg){
  state.orderSeq??=1;
  if(['home1','talk1','merge','mergeC','mergeD'].includes(state.lesson)||state.orderSeq>131)return;
  while(state.orderSeq<=131){
    const next=ze(state.orderSeq);
    if(!next||!recordedOrderUnlocked(state,next))break;
    if(next.no===1&&!Lp(state,{slots:next.items}))break;
    if(next.no===3&&!state.tasksDone.includes('s1'))break;
    if(next.no>=5&&!state.tasksDone.includes('s2'))break;
    const round=state.smileRound??1;
    const smileCap=round===1?3:round<=5?4:round<=11?5:6;
    const cap=next.no<=4?1:next.no<=15||state.level<4?2:Math.min(next.maxOnScreen,smileCap);
    if(state.orders.length>=cap)break;
    state.orderSeq++;
    kp(state,cfg,next);
  }
}
var jp=[`food`,`meat`,`bev`,`mint`,`fish`],Mp=new Set([`food`,`bev`]);function Np(e,t,n){return Mp.has(e)?t>=10&&n()<.25?n()<.5?7:8:3+Math.floor(n()*4):e===`toy`||e===`wand`||e===`bed`?3+Math.floor(n()*4):3+Math.floor(n()*(t>=10?4:3))}function Pp(e,t,n,r=!1){let i=n.reduce((e,t)=>e+qe(t.line,t.level),0),a=n.some(e=>Mp.has(e.line)?e.level>=8:e.level>=6),o=a?2:1,s=e.smiles>=t.economy.smileGoal;return e.orderCounter+=1,Dp(e,n),{id:`l${e.orderCounter}`,customerId:md(e.orderCounter*.37%1),slots:n.map(e=>({line:e.line,level:e.level,filled:!1})),big:a,payCoins:i,paySmile:s?0:o,smilePending:s?o:0,smileWait:s?`claim`:void 0,blocker:r}}function Fp(e,t,n){let r=[`food`,`meat`,`bev`,`mint`,`toy`,`wand`,`bed`,`fish`,`plant`].filter(n=>Ep(e,t,n));if(!r.length)return null;let i=r.find(t=>!(e.orderedLines??[]).includes(t));if(i)return Pp(e,t,[{line:i,level:Np(i,e.level,n)}]);let a=t.economy.smileGoal;if(e.level>=(t.economy.blockFromLevel??10)&&e.smiles>=a-1&&e.smiles<a){let r=[Ep(e,t,`fish`)?{line:`fish`,level:6}:null,Ep(e,t,`plant`)?{line:`plant`,level:e.level>=10?6:5}:null,Ep(e,t,`mint`)?{line:`mint`,level:6}:null,Ep(e,t,`meat`)?{line:`meat`,level:6}:null,Ep(e,t,`bev`)?{line:`bev`,level:8}:null].filter(e=>!!e),i=r[Math.floor(n()*r.length)];if(i)return e.lateBlock=!0,Pp(e,t,[i],!0)}let o=t.economy.foodDrinkShare??L.ordersLate.foodDrinkShare,s=r.filter(e=>jp.includes(e)),c=r.filter(e=>!jp.includes(e)),l=n()<o&&s.length?s:c.length?c:r,u=t=>e.orders.filter(e=>e.slots[0]?.line===t).length>=2,d=l.filter(e=>!u(e));d.length&&(l=d);let f=l[Math.floor(n()*l.length)]??r[0];if(!f)return null;let p=n(),m=p<.45?1:p<.9?2:3;return Pp(e,t,Array.from({length:m},()=>({line:f,level:Np(f,e.level,n)})))}function Ip(e,t,n){if(Ap(e,t),(e.orderSeq??1)<=131||e.lateBlock||e.smiles>=t.economy.smileGoal)return;let r=Math.min(t.orders.maxActive,L.ordersLate.maxOnScreen),i=0;for(;e.orders.length<r&&i<8;){let r=Fp(e,t,n);if(!r||(e.orders.push(r),i+=1,r.blocker))break}}function orderPieceCounts(state) {
  const locked = new Set(state.locks.map(({row, col}) => row * state.board[0].length + col));
  const width = state.board[0].length;
  const counts = new Map();
  xd(state.board, (piece, row, col) => {
    if (!piece || piece.kind !== 'product' || piece.tag === 'bubble' || locked.has(row * width + col)) return;
    const key = piece.line + ':' + piece.level;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  return counts;
}
function Lp(state, order, counts = orderPieceCounts(state)) {
  const needed = new Map();
  for (const {line, level} of order.slots) {
    const key = line + ':' + level;
    const count = (needed.get(key) ?? 0) + 1;
    if (count > (counts.get(key) ?? 0)) return false;
    needed.set(key, count);
  }
  return true;
}
function Rp(e,t){if(!Lp(e,t))return[];let n=new Map;for(let e of t.slots){let t=`${e.line}:${e.level}`;n.set(t,(n.get(t)??0)+1)}let r=[];return xd(e.board,(t,i,a)=>{if(!t||t.kind!==`product`||t.tag===`bubble`||V(e,i,a))return;let o=`${t.line}:${t.level}`,s=n.get(o)??0;s<=0||(r.push({row:i,col:a}),n.set(o,s-1))}),r}function zp(e,t){for(let n of Rp(e,t))e.board[n.row][n.col]=null}function Bp(e){let t=[],n=new Map;xd(e.board,(r,i,a)=>{if(!r||r.kind!==`product`||r.tag===`bubble`||V(e,i,a))return;let o=`${r.line}:${r.level}`,s=n.get(o);s?s.push({row:i,col:a}):n.set(o,[{row:i,col:a}]),e.orders.some(e=>e.slots.some(e=>e.line===r.line&&e.level===r.level))&&t.push(`${i},${a}`)});let r=new Set,i=new Map;for(let[e,t]of n)i.set(e,t.slice());for(let t of e.orders){let e=new Map;for(let n of t.slots){let t=`${n.line}:${n.level}`;e.set(t,(e.get(t)??0)+1)}let n=!0;for(let[t,r]of e)if((i.get(t)?.length??0)<r){n=!1;break}if(n)for(let[t,n]of e){let e=i.get(t)??[];for(let t=0;t<n;t++){let t=e.shift();t&&r.add(`${t.row},${t.col}`)}}}return{check:t,ready:[...r]}}function Vp(e,t){if(e.payCoins!=null)return{coins:e.payCoins,xp:0,smiles:e.paySmile??0};let n=up(e,t);return e.chest&&(n=Math.round(n*t.economy.chestRewardTimes)),{coins:n,xp:0,smiles:e.paySmile??0}}function Hp(e){let t=B(e,`food`,2);return t.kind===`product`&&(t.tag=`bag`),t}function Up(e){let t=[];for(let n of e.orders)for(let e of n.slots)e.level>=3&&t.push({line:e.line,level:e.level});return t}function Wp(e,t,n){let r=Up(e);if(r.length)return r[Math.floor(n()*r.length)]??r[0];let i=hp(e,t);return{line:i[Math.floor(n()*Math.max(1,i.length))]??`food`,level:3}}function Gp(e,t,n,r){let i=[];for(let a=0;a<r;a++){let r=Wp(e,t,n),a=B(e,r.line,r.level);hf(e,r.line,r.level),rf(e,a),i.push(Ld(t,r.line,r.level))}return i}function Kp(e,t,n,r,i){let a=e.orders.find(e=>e.id===t);if(!a)return{ok:!1,reason:`no-order`,events:[]};if(!Lp(e,a))return{ok:!1,reason:`short`,events:[{type:`toast`,text:`棋盘上还没齐`}]};zp(e,a);let o=Vp(a,n);
if(a.earlyNo===4&&!e.tasksDone.includes('s2'))e.chapterTwoPending=true;
e.coins+=o.coins,e.smiles+=o.smiles,e.stats.ordersDone+=1,gf(e,i,`order`);let s=a.big||a.chest?Kd(n,a.customerId,!0):void 0;if(e.orders=e.orders.filter(e=>e.id!==t),a.blocker&&(e.lateBlock=!1),(e.phase===`play`||e.lesson===`deliver`)&&Ip(e,n,r),a.scripted&&e.lesson===`deliver`&&(e.lesson=`free`),e.smileLesson===`order`&&((a.paySmile??0)>0||(a.smilePending??0)>0)&&(e.smileLesson=`off`),dp(e,i),a.chest&&Gp(e,n,r,n.economy.chestBonusItems),e.mintStep===`deliver`&&a.slots.some(e=>e.line===`mint`)&&(e.mintStep=`off`),a.scripted&&H(e,n,`deliver`)){U(e,n),e.bagPhase=`place`;let t=n.board.roles.bagSpot,r=e.board[t.row][t.col];r&&e.pending.unshift(r),e.board[t.row][t.col]=Hp(e);let i=tf(e)[0];i?e.board[i.row][i.col]=Hp(e):e.pending.push(Hp(e))}return{ok:!0,events:[{type:`deliver`,orderId:t,coins:o.coins,xp:o.xp,smiles:o.smiles,big:a.big,chest:!!a.chest,customerId:a.customerId,dialogue:s},...bm(e,n,r)]}}function qp(e,t,n){let r=t.economy.smileGoal;if(e.smiles<r)return{ok:!1,reason:`smiles`,events:[]};let i=e.smiles-r;e.smiles=0;let a=e.smileRound??1;e.smileRound=a+1;for(const order of e.orders){if(order.earlyNo)refreshRecordedSmile(e,order);else if(order.smileWait==='claim'&&order.smilePending){order.paySmile=(order.paySmile??0)+order.smilePending;order.smilePending=0;order.smileWait=undefined;}}t.economy.smileGoal=rt(a+1)??10,e.lateBlock=!1,i>0&&rf(e,{uid:Td(e,`s`),kind:`rewardBox`,box:`smile`,n:i});let o=[];for(let n of nt(a))for(let r=0;r<n.count;r++){let r=B(e,n.line,n.level);hf(e,n.line,n.level);let i=tf(e)[0];i?e.board[i.row][i.col]=r:rf(e,r),o.push(n.name||Ld(t,n.line,n.level))}return e.smileModal={names:o},e.guide===`smile`&&(e.guide=`none`),Ip(e,t,n),{ok:!0,events:[{type:`smile`,count:o.length}]}}function Jp(e,t,n){return e.level>=(t.economy.smileUnlockLevel??4)}function Yp(e){return e.moved||Math.abs(e.dx)>=8?`scroll`:e.onComplete?`complete`:e.onIcon?`icon`:`none`}function Xp(e,t){return t<=0||e<=0?0:e*t/(e+t)}function Zp(e,t,n,r=120){let i=e-t,a=Math.max(0,n);return i<0?-Xp(-i,r):i>a?a+Xp(i-a,r):i}function Qp(e,t,n,r){let i=Math.max(0,r);if(t.w<=0)return Math.min(i,Math.max(0,e));let a=e;return t.x<8&&(a=e+t.x-8),t.x+t.w>n-8&&(a=e+t.x+t.w-(n-8)),Math.min(i,Math.max(0,a))}function $p(e,t,n){let r=Math.max(0,n),i=Math.min(r,Math.max(0,e));if(!(t>0))return i;let a=Math.round(i/Math.min(t,r||t))*Math.min(t,r||t);return Math.min(r,Math.max(0,a))}function em(e){return e.opening.pages.reduce((e,t)=>e+t.beats.length,0)}function tm(e,t){if(e.phase!==`story`)return;let n=e.storyStep+1;n>=em(t)?(e.storySeen=!0,e.storyStep=em(t),e.phase=`opening`,e.openingStep=0,e.lesson=`home1`):e.storyStep=n}function nm(e){e.phase===`story`&&(e.storySeen=!0,e.phase=`opening`,e.openingStep=0,e.lesson=`home1`)}var rm=`点击棋子，在这里查看详细信息。`;function im(e,t,n=0){if(t.kind===`product`){let n=e.items.lines.find(e=>e.id===t.line),r=t.tag===`bag`?`购物袋`:Ld(e,t.line,t.level),i=n?.name??t.line,a=n?.collect===`gem`?`再点一次收钻石`:n?.collect===`coin`?`再点一次收金币`:`两个相同的可以合成`;return{title:r,usage:`${gm(t.level)} · ${i} · ${a}`}}if(t.kind===`producer`){if(t.producerId==='piggy')return{title:Gd(e,t.producerId),usage:'1级（最高级） · 母棋 · 剩余 '+t.charges+' 次'};let r=jf(e,t,n),i=r?`冷却中，还剩 ${ft(r.left)}`:`剩余体力 ${t.charges}`;return{title:ba(t.producerId,t.level)??Gd(e,t.producerId),usage:`${gm(t.level)} · 母棋 · ${i}`}}if(t.kind===`potion`){let n=`${Bd(e,t.tier)}点体力`;return{title:e.copy.infoUse.replace(`{amount}`,String(Bd(e,t.tier))),usage:e.copy.infoChain.replace(`{amount}`,n)}}if(t.kind===`gem`){let n=`${Nd(e,t.tier)}颗钻石`;return{title:e.copy.infoUse.replace(`{amount}`,String(Nd(e,t.tier))),usage:e.copy.infoChain.replace(`{amount}`,n)}}return t.kind===`rewardBox`?{title:`${t.box===`purple`?`紫礼盒`:`购物袋`}（奖励）`,usage:`点开得到一些棋子。`}:{title:`${t.box==='welcome'?'新人礼包':t.box==='energy'?e.items.chestName:({red:t.tier===2?'红色高级宝箱':'红色宝箱',green:'绿色宝箱',smart:'聪明宝箱',food:'食物礼盒',meat:'海南方糕补给箱',surprise:'惊喜礼盒',pick:'母棋挑选宝箱'})[t.box]??e.items.chestName}`,usage:t.box==='welcome'?'点击打开礼包领取奖励。':`再点一次，出一瓶体力。出完这只宝箱就消失。`}}function am(e,t,n){return(e.seen?.[t]??[]).includes(n)}function om(state,piece){return state.phase==='play'&&piece?.kind==='product';}
function productSalePrice(level){return level<4?0:level<=10?2:10;}
function removeBoardProduct(state,cell){
  const piece=state.board[cell.row]?.[cell.col];
  if(!om(state,piece)||V(state,cell.row,cell.col))return {ok:false,events:[]};
  const coins=productSalePrice(piece.level);
  state.board[cell.row][cell.col]=null;
  state.coins+=coins;
  state.sale={cell:{row:cell.row,col:cell.col},piece,coins};
  return {ok:true,events:[{type:'toast',text:coins?`+${coins} 金币`:'已删除'}]};
}
function dm(e,t){if(H(e,t,`stashOut`)){let t=e.pending.findIndex(e=>e.kind===`product`&&e.tag===`bag`);return t>=0?t:0}return 0}function fm(e,t,n){if(!e.storageOpen)return{ok:!1,reason:`closed`,events:[]};if(e.phase===`opening`&&!H(e,t,`stashIn`))return{ok:!1,reason:`tutorial`,events:[]};if(!Sd(n.row,n.col))return{ok:!1,reason:`oob`,events:[]};let r=e.board[n.row][n.col];if(!r)return{ok:!1,reason:`empty`,events:[]};if(V(e,n.row,n.col))return{ok:!1,reason:`locked`,events:[]};if(H(e,t,`stashIn`)&&r.kind===`product`&&r.tag===`bag`)return{ok:!1,reason:`tutorial`,events:[]};let i=Math.max(1,t.economy.storageCapacity||1);return e.pending.length>=i?{ok:!1,reason:`full`,events:e.phase===`opening`?[]:[{type:`toast`,text:`暂存区满了`}]}:(e.board[n.row][n.col]=null,e.pending.push(r),e.storageLesson===2&&(e.storageLesson=3),H(e,t,`stashIn`)&&U(e,t),{ok:!0,events:[]})}function pm(e,t,n,r){if(e.phase===`opening`&&!H(e,t,`stashOut`))return{ok:!1,reason:`tutorial`,events:[]};let i=e.pending[r];return i?H(e,t,`stashOut`)&&(i.kind!==`product`||i.tag!==`bag`)?{ok:!1,reason:`tutorial`,events:[]}:!Sd(n.row,n.col)||e.board[n.row][n.col]||V(e,n.row,n.col)?{ok:!1,reason:`blocked`,events:[]}:(e.pending.splice(r,1),e.board[n.row][n.col]=i,e.storageLesson===3&&(e.storageLesson=4),H(e,t,`stashOut`)&&U(e,t),{ok:!0,events:[{type:`placePending`,row:n.row,col:n.col}]}):{ok:!1,reason:`empty`,events:[]}}function mm(e,t,n,r){return e.phase===`opening`&&!mf(e,r,t,n)?{ok:!1,reason:`tutorial`,events:[]}:lp(e,t,n,r)}var hm=[`零`,`一`,`二`,`三`,`四`,`五`,`六`,`七`,`八`,`九`,`十`];function gm(e){return`${hm[e]??String(e)}级`}function _m(e,t){let n=e.economy.levelTaskThresholds.length?e.economy.levelTaskThresholds:[30],r=Math.max(0,t-1);if(r<n.length)return n[r];let i=n[n.length-1]??30;for(let e=n.length;e<=r;e++)i+=15;return i}function vm(e,t,n,r,i,a=!1){let o=t.producers.find(e=>e.id===r);if(!o)return[];let s=pp(e,r)>0,c=i??(s?1:t.economy.firstProducerLevel??4);e.hasProducer[r]=!0,e.newestLine=o.line,e.orderBias=o.line,e.producerLesson=r;let l=Ed(e,r,t,c),u=a?null:tf(e)[0];return u?(e.board[u.row][u.col]=l,ym(e,t,n,o.line),e.notice={text:`${o.name}放到棋盘上了。点一下，看看它能出什么。`},[{type:`grant`,kind:`producer`,name:o.name,row:u.row,col:u.col,pending:!1},{type:`toast`,text:`${o.name}到了`}]):(rf(e,l),ym(e,t,n,o.line),e.notice={text:`${o.name}先放在奖励框里，棋盘空了再拿出来。`},[{type:`grant`,kind:`producer`,name:o.name,row:-1,col:-1,pending:!0},{type:`toast`,text:`${o.name}先放进奖励框`}])}function ym(e,t,n,r){if(e.orderBias=r,e.phase===`play`)for(let r=e.orders.length-1;r>=0;r--){let i=e.orders[r];if(i.scripted||i.earlyNo!=null||i.slots.some(e=>e.filled))continue;let a=xp(e,t,n);a&&(e.orders[r]=a);return}}function bm(e,t,n){let r=[];for(let n=0;n<40;n++){let n=_m(t,e.level);if(e.xp<n)break;if(e.xp-=n,e.level+=1,e.level>=(t.economy.smileUnlockLevel??4))for(const order of e.orders)refreshRecordedSmile(e,order);if(e.level===3&&e.earlyLevelThreeRewardsClaimed)continue;let i=t.economy.levelRewards.find(t=>t.level===e.level)?.rewards.map(e=>({...e}))??[],a={level:e.level,rewards:i};e.levelModal?e.levelQueue.push(a):e.levelModal=a;let o=i.map(e=>e.name).join(`、`);r.push({type:`levelup`,level:e.level,text:o?`升到${gm(e.level)}：${o}`:`升到${gm(e.level)}`})}return e.level>=t.economy.storageUnlockLevel&&(e.storageOpen=!0,e.storageLesson===0&&(e.storageLesson=1)),r}function xm(state,cfg,rng){
 const modal=state.levelModal;
 if(!modal)return{ok:false,events:[]};
 const {level}=modal;
 const rewards=modal.rewards.filter(reward=>reward.id!=='gift'&&!(level===3&&['pack','energy'].includes(reward.id)));
 const gift=modal.rewards.filter(reward=>reward.id==='gift').flatMap(reward=>reward.bundle??[]);
 const events=rewards.flatMap(reward=>Jm(state,cfg,rng,reward,true));
 if(modal.level===2&&state.rewards.some(isArchiveReward))state.levelRewardGuide='claim';
 const extra=level===3
   ? [{id:'pack',name:'钻石 ×10',gems:10},{id:'energy',name:'体力 ×100',energy:100}]
   : gift.length?gift:tt(it(level)).rewards;
 if(extra.length)state.giftModal={mode:'claim',title:'新手大礼包',rewards:extra,starterChest:true,shopTutorial:level===3,
   lockText:level===2?'再完成 4 个剧情任务，即可领取下一档奖励':level>=4&&level<11?'达到 '+(level+1)+' 级可领取下一档礼包':''};
 if(modal.level===4&&!state.smileTaught){state.smileTaught=true;state.smileLesson=state.giftModal?'wait':'order';}
 state.levelModal=state.levelQueue.shift()??null;
 return{ok:true,events};
}function Sm(e,t,n,r){let i=r===`purple`?t.economy.purpleBoxCount:t.economy.bagBoxCount,a=[],o=r===`purple`?Math.max(0,i-2):i;for(let r=0;r<o;r++){let r=Wp(e,t,n),i=B(e,r.line,r.level);hf(e,r.line,r.level),a.push({item:i})}return r===`purple`&&(a.push({coins:t.economy.boxCoin??8}),a.push({gems:t.economy.boxGem??1})),a}function Cm(e,t,n,r){let i=Sd(t.row,t.col)?e.board[t.row][t.col]:null;return!i||i.kind!==`rewardBox`?{ok:!1,reason:`not-box`,events:[]}:i.box===`smile`?(e.board[t.row][t.col]=null,e.smiles+=i.n??1,{ok:!0,events:[{type:`toast`,text:`笑脸 +${i.n??1}`}]}):(i.drops||(i.drops=Sm(e,n,r,i.box)),Xf(e,n,t,i.drops)<=0&&(e.board[t.row][t.col]=null),{ok:!0,events:[{type:`openChest`,row:t.row,col:t.col,count:1}]})}function wm(e,t,n){let r=V(e,t.row,t.col);if(!r||r.cover!==`gift`)return{ok:!1,reason:`not-gift`,events:[]};e.locks=e.locks.filter(e=>e.row!==t.row||e.col!==t.col);let i=r.buried;i.kind===`coin`?e.coins+=i.amount:i.kind===`gem`?e.board[t.row][t.col]=kd(e,i.tier):i.kind===`potion`?e.board[t.row][t.col]=Od(e,i.tier):i.kind===`producer`&&n?e.board[t.row][t.col]=Ed(e,i.id,n,i.level):i.kind===`product`&&(e.board[t.row][t.col]=B(e,i.line,i.level),hf(e,i.line,i.level)),ef(e,t.row,t.col),n&&(H(e,n,`giftTap`)||H(e,n,`giftRush`))&&U(e,n);let a=i.kind===`product`||i.kind===`producer`?i.level:i.kind===`coin`?1:i.tier,o=i.kind===`product`?i.line:i.kind===`producer`?i.id:i.kind;return{ok:!0,events:[{type:`unlock`,row:t.row,col:t.col,line:o,level:a}]}}function Tm(e,t,n,r){let i=V(e,t.row,t.col);return!i||i.cover!==`gift`?{ok:!1,reason:`not-gift`,events:[]}:i.giftUntil==null?(i.giftUntil=r+n.economy.giftCooldownMs,H(e,n,`giftTap`)&&U(e,n),{ok:!0,events:[{type:`toast`,text:`冷却开始`}]}):r>=i.giftUntil?wm(e,t,n):{ok:!0,reason:`cooling`,events:[]}}function Em(e,t,n,r){let i=Sd(t.row,t.col)?e.board[t.row][t.col]:null;if(!i||i.kind!==`producer`)return{ok:!1,reason:`not-producer`,events:[]};if(r===`gem`){let t=n.economy.giftRushGems??2;if(e.gems<t)return{ok:!1,reason:`gems`,events:[{type:`toast`,text:`钻石不够`}]};e.gems-=t}return i.charges=Ad(n,i.level),i.cooldownUntil=0,{ok:!0,events:[{type:`toast`,text:r===`ad`?`广告看完，母棋恢复了`:`母棋恢复了`}]}}function Dm(e,t){return e.chestLesson===1?`reward`:e.chestLesson===2&&e.chestCell?`chest`:e.producerLesson?Ef(e,e.producerLesson)?`producer`:`reward`:t&&H(e,t,`giftRush`)?`rush`:e.guide===`buildBtn`?`build`:e.guide===`repairBtn`?`repair`:e.guide===`backBtn`?`back`:e.guide===`smile`?`smile`:null}function Om(e){return e?.kind===`chest`}function km(e){for(let t=0;t<e.board.length;t++)for(let n=0;n<(e.board[t]?.length??0);n++)if(Om(e.board[t]?.[n]))return{row:t,col:n};return null}function Am(e,t){let n=uf(t,e);if(!n)return!0;let r=t=>e.board.some(e=>e.some(e=>e?.kind===`producer`&&e.producerId===`food`&&e.level===t));if(n.id===`merge`){let n=t.board.roles.mergeA,r=t.board.roles.mergeB,i=t=>e.board[t.row]?.[t.col],a=i(n),o=i(r);return a?.kind===`producer`&&a.producerId===`food`&&o?.kind===`producer`&&o.producerId===`food`}return n.id===`mergeC`?r(archiveUnlockLevel(e,t)):n.id===`unlock`?r(2):n.id!==`mergeD`||r(3)}function jm(e){return[e.phase,e.openingStep,e.chestLesson,e.producerLesson??``,e.mintStep,e.storageLesson,e.guide].join(`|`)}function Mm(e,t){return!!(e.phase===`opening`||Dm(e,t)||e.storageLesson>0&&e.storageLesson<4||e.mintStep===`select`||e.mintStep===`produce`||e.mintStep===`merge`||e.mintStep===`deliver`)}function Nm(e,t){e.phase===`opening`&&(e.phase=`play`,e.openingStep=t.copy.tutorial.length,e.storySeen=!0),e.chestLesson<3&&(e.chestLesson=3),e.chestCell=null,e.producerLesson=null,(e.mintStep===`select`||e.mintStep===`produce`||e.mintStep===`merge`||e.mintStep===`deliver`||e.mintStep===`talk`)&&(e.mintStep=`off`),e.storageLesson>0&&e.storageLesson<4&&(e.storageLesson=4),e.guide!==`none`&&(e.guide=`none`),e.notice=null}function Pm(e){return e.kind===`rewardBox`&&e.box===`blue`?{uid:e.uid,kind:`chest`}:e}function Fm(e,t){let n=[];e.rewards=e.rewards.map(Pm),e.pending=e.pending.map(Pm),e.board.forEach(e=>{e.forEach((t,n)=>{t&&(e[n]=Pm(t))})});let r=tf(e).length;if(e.chestLesson===1){let t=e.rewards.findIndex(e=>Om(e));if(t<0||r===0)e.chestLesson=3,e.chestCell=null,n.push(`chest`);else if(t>0){let[n]=e.rewards.splice(t,1);n&&e.rewards.unshift(n)}}if(e.chestLesson===2){let t=e.chestCell;if(!Om(t?e.board[t.row]?.[t.col]:null)){let t=km(e);t?e.chestCell=t:r>0&&e.rewards.some(e=>Om(e))?e.chestLesson=1:(e.chestLesson=3,e.chestCell=null,n.push(`chest`))}}if(t&&e.phase===`opening`&&!Am(e,t)&&(e.phase=`play`,e.openingStep=t.copy.tutorial.length,e.lesson=`free`,n.push(`opening`)),e.producerLesson){let t=Ef(e,e.producerLesson),i=e.rewards.some(t=>t.kind===`producer`&&t.producerId===e.producerLesson);if(t&&r===0)e.producerLesson=null,n.push(`producer`);else if(!t){if(i&&r>0){let t=e.rewards.findIndex(t=>t.kind===`producer`&&t.producerId===e.producerLesson);if(t>0){let[n]=e.rewards.splice(t,1);n&&e.rewards.unshift(n)}}else e.producerLesson=null,n.push(`producer`)}}if(e.guide===`smile`&&t&&e.smiles<t.economy.smileGoal&&(e.guide=`none`,n.push(`smile`)),(e.guide===`buildTalk`||e.guide===`buildBtn`||e.guide===`repairBtn`||e.guide===`backBtn`)&&t&&!Wm(e,t)&&(e.guide=`none`,n.push(`build`)),e.giftPrompt&&(e.giftPrompt=null,n.push(`gift`)),e.storageLesson===3&&r===0&&(e.storageLesson=4,n.push(`storage`)),e.mintStep===`select`||e.mintStep===`produce`?e.board.some(e=>e.some(e=>e?.kind===`producer`&&e.producerId===`bev`&&e.level>=5))||(e.mintStep=`off`,n.push(`mint`)):e.mintStep===`merge`?e.board.some(e=>e.some(e=>e?.kind===`product`&&e.line===`mint`))||(e.mintStep=`off`,n.push(`mint`)):e.mintStep===`deliver`&&(e.orders.some(t=>t.slots.some(e=>e.line===`mint`)&&Lp(e,t))||(e.mintStep=`off`,n.push(`mint`))),e.storageLesson===2&&(e.board.some(e=>e.some(e=>e))||(e.storageLesson=4,n.push(`storage`))),t&&e.phase===`opening`&&!uf(t,e)&&(e.phase=`play`,e.openingStep=t.copy.tutorial.length,e.storySeen=!0,n.push(`opening`)),cp(e,t),t&&e.phase===`opening`){let r=0;for(;e.phase===`opening`&&r<6&&!Am(e,t);)U(e,t),r+=1,n.push(`opening`)}if(t&&e.phase===`opening`&&r===0&&uf(t,e)?.id===`produce`&&(U(e,t),n.push(`produce`)),t&&H(e,t,`giftRush`)){let r=t.board.roles?.gift,i=r?V(e,r.row,r.col):void 0;i&&i.cover===`gift`&&i.giftUntil!=null||(U(e,t),n.push(`rush`))}return n}function Im(e,t,n,r){let i=V(e,t.row,t.col);if(!i||i.cover!==`gift`)return{ok:!1,reason:`not-gift`,events:[]};if(r===`gem`){let t=n.economy.giftRushGems??2;if(e.gems<t)return{ok:!1,reason:`gems`,events:[{type:`toast`,text:`钻石不够`}]};e.gems-=t}return r===`free`&&(e.giftFreeUsed=!0),e.giftPrompt=null,i.giftUntil=0,wm(e,t,n)}function Lm(e,t,n){if(rh(e,n),!(H(e,t,`giftTap`)||H(e,t,`giftRush`)))for(let r of e.locks.slice())r.cover!==`gift`||r.giftUntil==null||n<r.giftUntil||wm(e,{row:r.row,col:r.col},t)}function Rm(e,t,n){let r=Sd(t.row,t.col)?e.board[t.row][t.col]:null;if(!r||r.kind!==`gem`)return{ok:!1,reason:`not-gem`,events:[]};let i=Nd(n,r.tier);return e.board[t.row][t.col]=null,e.gems+=i,e.armed=null,e.chainPop=null,{ok:!0,events:[{type:`toast`,text:`钻石 +${i}`}]}}function zm(e,t,n){let r=Fd(t,e.gemBuys);return e.gems<r?{ok:!1,reason:`gems`,events:[{type:`toast`,text:`钻石不够`}]}:(e.gems-=r,e.gemBuys+=1,e.energy+=t.economy.energyGemAmount,e.energy>=t.economy.energyMax&&(e.energyTs=n),{ok:!0,events:[{type:`refill`,amount:t.economy.energyGemAmount,mode:`gem`},{type:`toast`,text:`体力 +${t.economy.energyGemAmount}`}]})}function Bm(e,t){e.phase===`opening`&&(t?H(e,t,`enter`)&&U(e,t):e.openingStep===0&&(e.openingStep=1))}function Vm(e,t,n){H(e,t,`build`)&&(e.storySeen=!0,e.phase=`play`,e.openingStep=t.copy.tutorial.length,Ip(e,t,n))}function Hm(e,t,n){let r=[];for(let i of t.producers){if(!i.grant.startsWith(`afterStep:`))continue;let a=i.grant.slice(10),o=t.buildings.steps.find(e=>e.id===a);o&&o.tasks.every(t=>e.tasksDone.includes(t.id))&&r.push(...vm(e,t,n,i.id))}return r}function Um(e){return e.buildings.steps.flatMap(e=>e.tasks)}function Wm(e,t){return Um(t).find(t=>!e.tasksDone.includes(t.id))??null}function Gm(e,t){return Math.max(1,Math.round(e.price*t.economy.buildPriceScale))}function Km(e,t,n,r,i,a,deferXp=false){let o=Wm(e,r);if(!o||o.id!==t)return{ok:!1,reason:`locked`,events:[{type:`toast`,text:`还没轮到这件`}]};if(e.decorate)return{ok:!1,reason:`decorate`,events:[{type:`toast`,text:`先定下装修`}]};let s=Gm(o,r);if(e.coins<s)return{ok:!1,reason:`coins`,events:[{type:`toast`,text:`铜钱不够`}]};e.coins-=s,e.tasksDone.push(o.id),deferXp?e.storyXpPending=r.economy.xpPerTask:e.xp+=r.economy.xpPerTask,e.storyForce=!1,e.storyCard=null;let c=Number(o.id.replace(/\D/g,``));if(c===11&&(e.bubbleDue=!0),o.id.startsWith(`s`)&&Zm(e,r,i,c),o.choices?.length){let t=o.choices.findIndex(e=>e.id===n);e.decorate={taskId:o.id,index:t>=0?t:0}}else sh(e,r,o.id);gf(e,a,`build`);let l=[{type:`build`,taskId:o.id,name:o.name}];if(!deferXp)l.push(...bm(e,r,i));l.push(...Hm(e,r,i));let u=r.buildings.steps[0]?.tasks[0]?.id;return e.phase===`opening`&&u&&e.tasksDone.includes(u)&&(e.phase=`play`,e.openingStep=r.copy.tutorial.length,Ip(e,r,i)),{ok:!0,events:l}}function qm(e,t){let n=tf(e)[0];n?e.board[n.row][n.col]=t:rf(e,t)}function Jm(e,t,n,r,queue=false){if(r.id===`gift`)return(r.bundle??[]).flatMap(r=>Jm(e,t,n,r,queue));if(r.id===`pack`)return e.gems+=r.gems??0,[{type:`toast`,text:`钻石 +${r.gems??0}`}];if(r.id===`energy`)return e.energy+=r.energy??0,[{type:`toast`,text:`体力 +${r.energy??0}`}];if(r.id===`product`&&r.line){let t=B(e,r.line,r.pieceLevel??1);return hf(e,r.line,r.pieceLevel??1),(queue?rf:qm)(e,t),[{type:`grant`,kind:`box`,name:r.name,row:-1,col:-1,pending:!0}]}if(r.id===`welcome`||r.id===`red`||r.id===`green`||r.id===`surprise`||r.id===`pick`||r.id===`smart`||r.id===`foodbox`||r.id===`meatbox`||r.id===`chest`){let t=r.id===`foodbox`?`food`:r.id===`meatbox`?`meat`:r.id===`chest`?`energy`:r.id,n={uid:Td(e,`c`),kind:`chest`,box:t,tier:r.tier,readyAt:t===`welcome`?0:void 0};return !queue&&t===`energy`&&e.chestLesson===0&&(e.chestLesson=1),(queue?rf:qm)(e,n),[{type:`grant`,kind:`chest`,name:r.name,row:-1,col:-1,pending:!0}]}if(t.producers.some(e=>e.id===r.id)){if(queue){rf(e,Ed(e,r.id,t,r.producerLevel??1));return []}let i=gradeOneTeapotReward(r),a=vm(e,t,n,r.id,r.producerLevel??1,i);if(i)revealTeapotLocks(e);return a.filter(e=>e.type!==`toast`)}return[]}function Ym(e){e.smileLesson===`wait`&&!e.giftModal&&(e.smileLesson=`order`)}function Xm(e,t,n){let r=e.giftModal;if(!r)return{ok:!1,reason:`none`,events:[]};if(r.mode===`locked`)return e.giftModal=null,Ym(e),{ok:!0,events:[]};let i=r.rewards.flatMap(r=>Jm(e,t,n,r));return e.giftModal=r.lockText?{mode:'locked',lockText:r.lockText}:null,Ym(e),{ok:!0,events:i}}function Zm(e,t,n,r){let i=Be(r)?.reward;if(typeof i!=`string`||!i||i===`—`)return;let a=et(i),o=a.find(e=>e.id===`gift`),s=[...o?.bundle??[]];for(let r of a)r.id!==`gift`&&(o&&(r.id===`energy`||r.id===`pack`)?s.push(r.id===`energy`?{...r,name:`体力 ×${r.energy??0}`}:r):Jm(e,t,n,r));s.length&&(e.giftModal={mode:`claim`,title:`新手大礼包`,rewards:s,starterChest:true,lockText:(at(r).match(/达到[^。）]*/)?.[0]??at(r).match(/到达[^。）]*/)?.[0]??``).replace(/^出现弹窗：?/,``)})}function Qm(e,t){if(e.lesson&&e.lesson!==`free`||!storyAvailable(e,t))return;let n=Wm(e,t);n&&(e.storyCard={no:Number(n.id.replace(/\D/g,``))||1})}function $m(e){e.storyForce||(e.storyCard=null)}function eh(e,t){return storyAvailable(e,t)}function th(e,t,n){let r=e.board[t.row]?.[t.col];if(!r||r.kind!==`product`||r.tag!==`bubble`)return{ok:!1,reason:`none`,events:[]};let i=n.economy.giftRushGems??2;return e.gems<i?{ok:!1,reason:`gems`,events:[{type:`toast`,text:`钻石不够`}]}:(e.gems-=i,r.tag=void 0,r.bubbleUntil=void 0,{ok:!0,events:[{type:`toast`,text:`花了 ${i} 钻石，气泡破了`}]})}function nh(e,t,n){if(!e.bubbleDue||e.bubbleDropped)return;e.bubbleDue=!1,e.bubbleDropped=!0;let r=B(e,t,n);r.kind===`product`&&(r.tag=`bubble`,r.bubbleUntil=0),qm(e,r)}function rh(e,t){let n=n=>{if(n.kind===`chest`&&n.box===`welcome`&&!n.welcomeGuide&&!n.readyAt&&(n.readyAt=t+12e4),n.kind===`product`&&n.tag===`bubble`){if(!n.bubbleUntil)n.bubbleUntil=t+12e4;else if(t>=n.bubbleUntil)return B(e,`coin`,1)}return n};e.board.forEach(e=>{e.forEach((t,r)=>{t&&(e[r]=n(t))})}),e.rewards=e.rewards.map(e=>n(e)),e.pending=e.pending.map(e=>n(e))}function storyAvailable(state, cfg) {
  const task = Wm(state, cfg);
  if(!task?.id.startsWith('s')||state.coins<Gm(task,cfg))return false;
  if(task.id==='s1')return state.orderSeq>=3&&!state.orders.some(order=>order.earlyNo===2);
  return task.id!=='s2'||state.chapterTwoPending;

}
function firstStoryGuide(state, cfg) {
  return !state.hammerGuideSeen && (state.lesson === 'free' || state.lesson === 'book') && Wm(state, cfg)?.id === 's1' && storyAvailable(state, cfg);
}
function syncEarlyStoryProgress(state, cfg) {
  if(state.level>3||state.tasksDone.includes('s5')&&(state.level===3||!state.storyXpPending))return;
  const completed=new Set(state.tasksDone.filter(id=>/^s[1-5]$/.test(id))).size;
  const earned=Math.max(0,completed-(state.storyXpPending?1:0))*cfg.economy.xpPerTask;
  const threshold=_m(cfg,1);
  if(state.level===3){
    const unclaimed=[state.levelModal,...state.levelQueue].some(modal=>modal?.level===3);
    if(!unclaimed)state.earlyLevelThreeRewardsClaimed=true;
    state.level=earned>=threshold?2:1;
    if(state.levelModal?.level===3)state.levelModal=null;
    state.levelQueue=state.levelQueue.filter(modal=>modal.level!==3);
  }
  state.xp=Math.max(0,earned-(state.level===2?threshold:0));
}
function syncRecordedOrders(state, cfg) {
  syncEarlyStoryProgress(state,cfg);
  const obsoleteNotice=state.notice?.text??'';
  if(/商城开了。每天可以领/.test(obsoleteNotice)){
    state.notice=null;state.shopOpen=false;state.shopGuide='entry';
  }else if(/领取奖励栏.*(冷饮机|饮料母棋|饮料机)/.test(obsoleteNotice))state.notice=null;
  for (const order of state.chapterTwoHeldOrders??[]) {
    if(!state.orders.some(active=>active.id===order.id))state.orders.push(order);
  }
  state.chapterTwoHeldOrders=null;
  state.spawnMult=1;
  state.dailyTasksOpen=false;
  const welcome=welcomeGuideCell(state)?.item;
  if(welcome?.readyAt)welcome.readyAt=Math.min(welcome.readyAt,Date.now()+120000);
  // The recorded sequence never issues generated orders before its last entry.
  if(state.orderSeq<=131)state.orders=state.orders.filter(order=>!/^l\d+$/.test(order.id));

  if(!state.tasksDone.includes('s2')&&state.orderSeq>4&&!state.orders.some(order=>order.earlyNo===4)){
    state.chapterTwoPending=true;
  }

  if(chapterTwoInvite(state,cfg) && state.storyCard?.no===2 && !state.buildStory){
    state.storyCard=null;
    state.storyForce=false;
    state.storyFromHammer=false;
  }

  for (const order of state.orders) {
    const recorded = ze(order.earlyNo);
    if(recorded){
      order.slots = recorded.items.map(({line,level})=>({line,level,filled:false}));
      order.payCoins = recorded.coins;
      refreshRecordedSmile(state,order);
    }
    if (order.earlyNo === 2 && order.customerId === 'baiwuchang') order.customerId = md(0.34);

  }
  if (state.lesson === 'focus' && state.orderSeq === 2 && state.orders.length === 1
    && state.orders[0].earlyNo === 1 && !Lp(state, state.orders[0])) {
    state.orders = [];
    state.orderSeq = 1;
  }
  if(state.phase==='play'&&state.lesson==='free')Ip(state,cfg,Math.random);
  if (state.storyMarkerTask) state.storyMarkerTask = null;
  if (!state.storyFromHammer) {
    state.storyCard = null;
    state.storyForce = false;
  }

}
function ah(e){return Number(e.replace(/\D/g,``))||1}function oh(e,t,n){if(e.lesson&&e.lesson!==`free`){(e.guide===`buildTalk`||e.guide===`backTalk`||e.guide===`buildBtn`||e.guide===`repairBtn`||e.guide===`backBtn`)&&(e.guide=`none`);return}if(Wm(e,t)?.id.startsWith(`s`)){(e.guide===`buildTalk`||e.guide===`backTalk`||e.guide===`buildBtn`||e.guide===`repairBtn`||e.guide===`backBtn`)&&(e.guide=`none`),n===`board`&&e.guide===`none`&&e.level<(t.economy.guideUntilLevel??5)&&e.smiles>=t.economy.smileGoal&&(e.guide=`smile`);return}if(e.phase!==`play`||e.decorate||e.buildStory){e.decorate&&(e.guide===`repairBtn`||e.guide===`backBtn`)&&(e.guide=`none`);return}let r=Wm(e,t),i=r?Gm(r,t):1/0,a=!!r&&e.coins>=i,o=t.economy.guideShows??3;n===`house`&&r&&!a?e.guide!==`backBtn`&&e.guide!==`backTalk`&&e.backGuideCount<o?(e.backGuideCount+=1,e.guide=`backBtn`):e.backGuideCount>=o&&e.guide===`backBtn`&&(e.guide=`none`):n===`house`&&a&&(e.guide===`buildBtn`||e.guide===`buildTalk`)?e.guide=`repairBtn`:n===`board`&&e.guide===`backBtn`?e.guide=`backTalk`:(n===`board`&&e.guide===`repairBtn`&&(e.guide=`none`),n===`board`&&a&&r&&e.guidedTask!==r.id&&e.guide===`none`&&e.buildGuideCount<o?(e.buildGuideCount+=1,e.guidedTask=r.id,e.guide=`buildTalk`):n===`board`&&e.guide===`none`&&e.level<(t.economy.guideUntilLevel??5)&&e.smiles>=t.economy.smileGoal&&(e.guide=`smile`))}function sh(e,t,n){t.stories?.[n]?.length&&(e.buildStory={taskId:n,index:0})}const firstStoryLines=[
  {speaker:'温如月',text:'客人快到了，咱们先把客栈收拾一下。'},
  {speaker:'小桃',text:'好呀，我去把门口的灯点上！'},
];
function storyLines(state,cfg,taskId) {
  return taskId==='s1' && state.storyFromHammer ? firstStoryLines : cfg.stories?.[taskId] ?? [];
}
function ch(e,t){let n=e.buildStory;if(!n)return;let r=storyLines(e,t,n.taskId);n.index+1>=r.length?e.buildStory=null:n.index+=1}function lh(e,t){let n=Wm(e,t);e.guide===`buildTalk`?(e.guide=`buildBtn`,e.guidedTask=n?.id??e.guidedTask):e.guide===`backTalk`&&(e.guide=`none`)}function uh(e,t){e.decorate&&(e.decorate.index=t)}function dh(e,t){let n=e.decorate;if(!n)return{ok:!1,reason:`none`,events:[]};let r=Um(t).find(e=>e.id===n.taskId),i=r?.choices?.[n.index];return!r||!i?{ok:!1,reason:`none`,events:[]}:(e.styles[r.id]=i.id,e.decoration=i.id,e.decorate=null,sh(e,t,r.id),{ok:!0,events:[{type:`toast`,text:`${r.name} · ${i.name}`}]})}function fh(e,t){df(e,t)}function ph(e,t,n){if(e.phase===`play`)return;let r=e.phase===`story`||e.openingStep<t.copy.tutorial.length;e.storySeen=!0,e.phase=`play`,e.openingStep=t.copy.tutorial.length,e.lesson=`free`,e.showHelp=r,pp(e,`food`)<t.economy.producerSpawnLevel&&(e.hasProducer.food=!0,rf(e,Ed(e,`food`,t,t.economy.producerSpawnLevel))),Ip(e,t,n)}var mh=`1120-reset`;function hh(e,t){let n={v:2,state:e,economy:t.economy,curve:mh};return JSON.stringify(n)}
function gh(e,t){try{var n,r;let i=JSON.parse(e);if(!i||i.v!==2||!i.state||!Array.isArray(i.state.board)||i.state.board.length!==9||!i.state.board.every(e=>Array.isArray(e)&&e.length===7))return null;let a={xpPerTask:t.economy.xpPerTask,orderXp:t.economy.orderXp,levelTaskThresholds:t.economy.levelTaskThresholds.slice(),levelRewards:t.economy.levelRewards};i.economy&&(t.economy={...t.economy,...i.economy}),Ge(t);t.economy.xpPerTask=a.xpPerTask;t.economy.orderXp=a.orderXp;t.economy.levelTaskThresholds=a.levelTaskThresholds;let o=i.state;if(i.curve!==mh){t.economy.xpPerTask=a.xpPerTask,t.economy.orderXp=a.orderXp,t.economy.levelTaskThresholds=a.levelTaskThresholds,t.economy.levelRewards=a.levelRewards;let e=(o.tasksDone??[]).filter(e=>String(e).startsWith(`s`)).length*(t.economy.xpPerTask||15),n=1,r=e;for(;n<99;){let e=_m(t,n);if(r<e)break;r-=e,n+=1}if(o.level>n)o.level=n,o.xp=r,o.levelModal=null,o.levelQueue=[];else{let e=0;for(let n=1;n<o.level;n++)e+=_m(t,n);o.xp=Math.max(0,o.xp-e)}}o.pending||(o.pending=[]),o.rewards||(o.rewards=[]),o.styles||(o.styles={}),o.decorate??(o.decorate=null),o.gems??(o.gems=0),o.gemBuys??(o.gemBuys=0),o.playedMs??(o.playedMs=0),o.armed??(o.armed=null),o.chainPop??(o.chainPop=null),o.guide??(o.guide=`none`),o.guidedTask??(o.guidedTask=null),o.notice??(o.notice=null),o.giftPrompt??(o.giftPrompt=null),o.giftFreeUsed??(o.giftFreeUsed=!1),o.buildStory??(o.buildStory=null),o.buildGuideCount??(o.buildGuideCount=0),o.backGuideCount??(o.backGuideCount=0),o.chestLesson??(o.chestLesson=3),o.chestCell??(o.chestCell=null),o.producerLesson??(o.producerLesson=null),o.newestLine??(o.newestLine=null),o.orderSeq??(o.orderSeq=1),o.heldOrders??(o.heldOrders=[]),o.orderedLines??(o.orderedLines=[]),o.lateBlock??(o.lateBlock=!1),o.smileRound??(o.smileRound=1),o.storyCard??(o.storyCard=null),o.storyForce??(o.storyForce=!1),o.giftModal?.mode===`locked`&&(o.giftModal=null,o.smileLesson===`wait`&&(o.smileLesson=`order`)),o.giftModal??(o.giftModal=null),o.smileTaught??(o.smileTaught=!1),o.smileLesson??(o.smileLesson=`off`),o.welcomeFreeUsed??(o.welcomeFreeUsed=!1),o.bubbleDue??(o.bubbleDue=!1),o.bubbleDropped??(o.bubbleDropped=!1),o.storyStep??(o.storyStep=0),o.lesson??(o.lesson=o.phase===`play`?`free`:o.phase===`opening`?t.copy.tutorial[o.openingStep]?.id||`merge`:`home1`),o.lesson!==`home1`&&o.lesson!==`talk1`&&o.lesson!==`merge`&&o.lesson!==`mergeC`&&o.lesson!==`mergeD`&&o.lesson!==`focus`&&o.lesson!==`deliver`&&o.lesson!==`book`&&o.lesson!==`home2`&&o.lesson!==`home3`&&o.lesson!==`free`&&(o.lesson=`free`),o.storyBookOn??(o.storyBookOn=o.phase===`play`&&((o.stats?.ordersDone??0)>0||o.level>=5)),o.soundMuted??(o.soundMuted=!1),o.phase===`story`&&o.storyStep>=em(t)&&(o.storySeen=!0,o.phase=`opening`,o.openingStep??(o.openingStep=0)),o.storageOpen??(o.storageOpen=(o.stats?.ordersDone??0)>0),o.storySeen??(o.storySeen=o.phase===`play`||(o.openingStep??0)>0),!o.storySeen&&o.phase===`opening`&&o.openingStep===0&&(o.phase=`story`),o.orders||(o.orders=[]),o.tasksDone||(o.tasksDone=[]),o.unlocked||(o.unlocked={}),o.seen||(o.seen={}),o.producerSeen||(o.producerSeen={}),o.storageLesson??(o.storageLesson=o.level>=(t.economy.storageUnlockLevel??5)?4:0),o.storageOpen=o.level>=(t.economy.storageUnlockLevel??5),o.sale??(o.sale=null);let s=(e,t)=>{e?.kind===`producer`&&(e.level==null||e.level<1)&&(e.level=1),e?.kind===`rewardBox`&&e.box===`blue`&&t({uid:e.uid,kind:`chest`})};o.board.forEach(e=>e.forEach((t,n)=>s(t,t=>{e[n]=t}))),o.pending.forEach((e,t)=>s(e,e=>{e&&(o.pending[t]=e)})),o.rewards.forEach((e,t)=>s(e,e=>{e&&(o.rewards[t]=e)}));for(let e of o.locks)e.veil||(e.veil=`half`);return o.hasProducer||(o.hasProducer={}),o.locks||(o.locks=[]),o.levelQueue||(o.levelQueue=[]),o.levelModal??(o.levelModal=null),o.smileModal??(o.smileModal=null),o.smiles??(o.smiles=0),o.spawnMult??(o.spawnMult=1),Uf(o,t).includes(o.spawnMult)||(o.spawnMult=1),o.mintStep??(o.mintStep=`off`),restoreEarlyTeapotLocks(o, Ta, Sp),(o.phase===`play`||o.lesson===`focus`||o.lesson===`deliver`)&&Ap(o,t),Fm(o,t),o.phase===`opening`&&!Am(o,t)&&Nm(o,t),o.shopOpen??(o.shopOpen=!1),o.shopClaimDate??(o.shopClaimDate=null),o.shopPackClaimed??(o.shopPackClaimed=!1),o.detailLine??(o.detailLine=null),o.meatGuided??(o.meatGuided=!1),o.bevGuided??(o.bevGuided=!1),o.mintGuided??(o.mintGuided=!1),o.adUsedToday??(o.adUsedToday=0),o.adDay||(o.adDay=yd(o.playStartedAt||Date.now())),o.stats||(o.stats={pieceTaps:0,ordersDone:0,adClicks:0,visits:[],log:[]}),(n=o.stats).visits||(n.visits=[]),(r=o.stats).log||(r.log=[]),Fm(o,t),o}catch{return null}}function _h(e,t,n){return[[1,0],[-1,0],[0,1],[0,-1]].some(([r,i])=>{let a=t+(r??0),o=n+(i??0);return Sd(a,o)&&!V(e,a,o)})}function vh(e){let t=[];xd(e.board,(n,r,i)=>{n&&n.kind===`product`&&n.tag!==`bag`&&!V(e,r,i)&&t.push({row:r,col:i,line:n.line,level:n.level})});let n=[];for(let r of e.locks){if(r.cover===`gift`||r.veil===`full`||r.buried.kind!==`product`||e.board[r.row]?.[r.col])continue;let i=r.buried,a=t.find(e=>e.line===i.line&&e.level===i.level&&e.level<of);if(!a)continue;let o=Math.abs(a.row-r.row)+Math.abs(a.col-r.col)===1;(_h(e,r.row,r.col)||o)&&n.push({from:{row:a.row,col:a.col},to:{row:r.row,col:r.col}})}return n}function yh(e){return vh(e).map(e=>e.to)}var xh={ordersPerScreen:3,peekRatio:0,boardMargin:.01,yBasis:`height`,rewardFont:.028,orderArea:{x:0,y:.07,w:1,h:.232},rewardEntry:{x:.015,y:.256,w:.18,h:.04},group:{w:130,h:160,portrait:{x:2,y:-2,w:118,h:118},complete:{x:18,y:64,w:42,h:14},plate:{x:8,y:112,w:112,h:42.67},tabletop:{x:.1,y:.06,w:.8,h:.42},reward:{x:93,y:10,w:35,h:33.4},icon:{w:22,h:22}},itemName:{h:.042}},W={x:0,y:0,w:0,h:0};function G(e,t,n){return e.w>0&&e.h>0&&t>=e.x&&n>=e.y&&t<e.x+e.w&&n<e.y+e.h}function Sh(e){let t=e=>({x:e.x+e.w/2,y:e.y+e.h/2});return{coin:{x:e.coinSlot.x+e.coinSlot.w*.035,y:e.coinSlot.y+e.coinSlot.h*.43},level:t(e.avatarSlot),energy:t(e.energySlot)}}function Ch(e,t,n){if(e.mode===`board`&&e.board.cell>0)return ae(e.board,T(e.board),t,n);let{x:r,y:i,cell:a}=e.board;return{x:r+n*a,y:i+t*a,w:a,h:a}}function K(e,t,n){let r=Ch(e,t,n);return{x:r.x+r.w/2,y:r.y+r.h/2}}function wh(e,t,n){let r=Dm(t,n);if(!r)return null;let i=e=>e.w>0&&e.h>0?e:null;if(r===`reward`)return Th(e,Eh(e));if(r===`chest`&&t.chestCell)return Ch(e,t.chestCell.row,t.chestCell.col);if(r===`producer`){for(let n=0;n<t.board.length;n++)for(let r=0;r<(t.board[n]?.length??0);r++){let i=t.board[n]?.[r];if(i?.kind===`producer`&&i.producerId===t.producerLesson)return Ch(e,n,r)}return Th(e,Eh(e))}return r===`build`?Th(e,i(e.houseBtn)):r===`repair`?Th(e,i(e.buildBtn)):r===`back`?Th(e,i(e.backBtn)):r===`smile`?Th(e,i(e.smileSlot)):r===`rush`?Th(e,i(e.rushBtn)):null}function Th(e,t){return!t||t.w<=0||t.h<=0||t.x+t.w<=2||t.x>=e.w-2||t.y+t.h<=0||t.y>=e.h?null:t}function Eh(e){if(e.mode===`board`)return e.chestBtn.w>0?e.chestBtn:null;let t=e.chestBtn.w>0?e.chestBtn:e.rewardTray;if(t.w<=0)return null;let n=e.badgeChest;if(!n||n.w<=0)return t;let r=Math.min(t.x,n.x),i=Math.min(t.y,n.y);return{x:r,y:i,w:Math.max(t.x+t.w,n.x+n.w)-r,h:Math.max(t.y+t.h,n.y+n.h)-i}}function Dh(e,t,n){let r=e.board;if(r.cell<=0)return null;if(e.mode===`board`){for(let r=0;r<9;r++)for(let i=0;i<7;i++)if(G(Ch(e,r,i),t,n))return{row:r,col:i};return null}return t<r.x||n<r.y||t>=r.x+r.cell*7||n>=r.y+r.cell*9?null:{col:Math.min(6,Math.floor((t-r.x)/r.cell)),row:Math.min(8,Math.floor((n-r.y)/r.cell))}}function Oh(e){let{w:t,h:n}=e,r=Math.max(0,e.insetTop),i=Math.max(0,e.insetBottom),a=Math.max(.72,t/390),o=e.mode===`board`,s=xh,c=o?{x:s.orderArea.x*t,y:r+s.orderArea.y*n,w:s.orderArea.w*t,h:s.orderArea.h*n}:W,l=o?Math.max(32,Math.round(c.y-r)):Math.round(48*a),u=o?Math.round(74*a):0,d={x:0,y:r,w:t,h:l},f=o?{x:0,y:n-i-u,w:t,h:u}:W,p=Math.round(58*a),m=Math.round(8*a),h=Math.round(50*a),g=o?{x:8,y:f.y+(u-p)/2,w:p,h:p}:W,_=o?{x:t-8-p,y:f.y+(u-p)/2,w:p,h:p}:W,v=o?{x:g.x+g.w+m,y:f.y+(u-h)/2,w:_.x-m-(g.x+g.w+m),h}:W,y=g,b={x:0,y:0,cell:0};if(o){let e=Math.max(3,Math.round(s.boardMargin*t)),n=c.y+c.h+Math.round(2*a),r=f.y-Math.round(2*a),i=Math.max(40,r-n),o=Math.floor((t-e*2)/7),l=Math.floor(i/9),u=Math.max(8,Math.min(o,l)),d=u*7,p=u*9;b={x:Math.floor((t-d)/2),y:n+Math.max(0,Math.floor((i-p)/2)),cell:u}}let x=o?e.orderCount:0,S=o?{x:s.rewardEntry.x*t,y:r+s.rewardEntry.y*n,w:s.rewardEntry.w*t,h:s.rewardEntry.h*n}:W,ee=t/Math.max(1,s.ordersPerScreen+s.peekRatio),C=s.group,w=ee/C.w,te=c.h>0?c.h/C.h:w;w>te&&(w=te);let T=(e,t,n)=>({x:0+t*ee+e.x*w-n,y:c.y+e.y*w,w:e.w*w,h:e.h*w}),ne=Math.max(C.plate.x+C.plate.w,C.portrait.x+C.portrait.w,C.reward.x+C.reward.w)*w,E=x?0+(x-1)*ee+ne:0,re=Math.max(0,E-t),ie=mt(e.orderScroll,0,re),D=[],ae=[],oe=[],O=[],k=[],ce=[],le=[],ue=[];for(let n=0;n<x;n++){let r=T(C.plate,n,ie),i=T(C.portrait,n,ie),a=T(C.reward,n,ie);D.push(r),oe.push(r),k.push(i),O.push(a),ce.push(a),ae.push(T(C.complete,n,ie));let o=Math.max(1,e.orderSlots[n]??1),s=C.tabletop,c={x:r.x+s.x*r.w,y:r.y+s.y*r.h,w:s.w*r.w,h:s.h*r.h},l=c.w/o,u=Math.max(8,Math.min(t*.103,l-4)),d=r.y+r.h-1-u;for(let e=0;e<o;e++){let t={x:c.x+e*l+(l-u)/2,y:d,w:u,h:u};le.push({order:n,slot:e,rect:t})}}let de=Math.round(54*a),fe=e.showRush?Math.round(58*a):0,pe=e.showRush?Math.round(44*a):0,A=v.w>0&&fe>0?{x:v.x+v.w-fe-pe-10,y:v.y+6,w:fe,h:v.h-12}:W,j=A.w>0?{x:A.x+A.w+4,y:A.y,w:pe,h:A.h}:W,me=v.w>0&&fe===0?{x:v.x+v.w-de-6,y:v.y+6,w:de,h:v.h-12}:W,he=v.w>0?{x:(me.w>0?me.x:A.w>0?A.x:v.x+v.w)-Math.round(26*a),y:v.y+4,w:Math.round(22*a),h:Math.round(22*a)}:W,M=Math.max(22,Math.round(26*a)),ge={x:t-M-6,y:r+4,w:M,h:M},N=o?{x:ge.x-M-6,y:r+4,w:M,h:M}:W,_e=o&&e.showShop?{x:N.x-M-6,y:r+4,w:M,h:M}:W,ve=Math.round(56*a),P=e.showSkip?{x:ge.x-8-ve,y:r+6,w:ve,h:Math.round(30*a)}:W,ye=Math.round(30*a),be=e.mode===`story`&&P.w>0?{x:P.x-6-ye,y:P.y,w:ye,h:P.h}:W,F=e.showDaily?{x:ge.x,y:ge.y+M+4,w:M,h:M}:W,xe=o?Math.max(36,Math.min(t*.145,l-8)):0,Se=o?{x:t*.02,y:r+(l-xe)/2,w:xe,h:xe}:e.mode===`house`?{x:8,y:d.y+6,w:Math.round(46*a),h:l-12}:W,Ce=o?Math.max(4,t*.012):4,I=o?Math.min(l*.62,t*.095):Math.round(34*a),we=Se.w>0?Se.x+Se.w+Ce:8,Te=o?Math.max(40,ge.x-8-we):Math.round(64*a)*3,Ee=o?Math.min(t*.22,(Te-Ce*2)/3):Math.round(64*a),De=o?r+(l-I)/2:d.y+(l-I)/2,Oe=we,ke=Se.w>0?{x:Oe,y:De,w:Ee,h:I}:W;Oe+=Se.w>0?Ee+Ce:0;let Ae=Se.w>0?{x:Oe,y:De,w:Ee,h:I}:W;Oe+=Se.w>0?Ee+Ce:0;let je=Se.w>0?{x:Oe,y:De,w:Ee,h:I}:W,Me=o&&S.w>0?{x:S.x+S.w*.12,y:S.y+S.h*.68,w:S.w*.76,h:S.h*.22}:W,Ne=e.showSheet?Math.min(220,Math.round(n*.3)):0,Pe=e.mode===`house`?e.choiceCount>0?176:138:0,Fe=e.showSheet?{x:12,y:n-Ne-i-8,w:t-24,h:Ne}:W,Ie=e.showSheet?{x:Fe.x+18,y:Fe.y+Fe.h-58,w:Fe.w-36,h:42}:W,L=e.showSheet?{x:Fe.x+Fe.w-78,y:Fe.y+8,w:64,h:26}:W,Le=e.mode===`house`?{x:0,y:d.y+d.h,w:t,h:n-(d.y+d.h)-Pe-i}:W,Re=e.mode===`house`?{x:10,y:Le.y+Le.h,w:t-20,h:Pe}:W,ze=e.mode===`house`?{x:12,y:Le.y+10,w:72,h:34}:W,Be=e.mode===`house`?{x:t-12-34,y:Le.y+10,w:34,h:34}:W,Ve=e.mode===`house`?{x:t-12-34,y:Le.y+48,w:34,h:34}:W,He=e.mode===`house`?{x:t-12-34,y:Le.y+86,w:34,h:34}:W,Ue=W,We=[];if(e.mode===`house`){if(e.choiceCount>0){let t=(Re.w-24-8*(e.choiceCount-1))/e.choiceCount;for(let n=0;n<e.choiceCount;n++)We.push({x:Re.x+12+n*(t+8),y:Re.y+Re.h-52,w:t,h:38})}else Ue={x:Re.x+12,y:Re.y+Re.h-52,w:Re.w-24,h:38}}const toolsWidth = Math.min(340, t - 24);
const R = e.tuner ? { x: (t - toolsWidth) / 2, y: (n - 194) / 2, w: toolsWidth, h: 194 } : W;
const Ge = e.tuner ? { x: R.x + R.w - 74, y: R.y + 12, w: 58, h: 34 } : W;
const toolsEnergy = e.tuner ? { x: R.x + 16, y: R.y + 79, w: R.w - 32, h: 42 } : W;
const et = e.tuner ? { ...toolsEnergy, y: R.y + 133 } : W;
let tt=Math.min(320,t-36),nt=e.modal?{x:(t-tt)/2,y:(n-240)/2,w:tt,h:240}:W,rt=e.modal?{x:nt.x+18,y:nt.y+150,w:nt.w-36,h:38}:W,it=e.modal?{x:nt.x+18,y:nt.y+194,w:nt.w-36,h:32}:W,at=Math.min(320,t-36),ot=e.help?{x:(t-at)/2,y:(n-250)/2,w:at,h:250}:W,st=e.help?{x:ot.x+18,y:ot.y+ot.h-52,w:ot.w-36,h:36}:W,ct=e.showEnter?{x:(t-Math.round(168*a))/2,y:n*.42,w:Math.round(168*a),h:Math.round(56*a)}:W,z=o||e.mode===`house`?se({w:t,h:n,isBoard:o,insetTop:r,insetBottom:i,capsule:e.capsule??null,orderCount:o?e.orderCount:0,orderSlots:o?e.orderSlots:[],orderReady:o?e.orderReady:[],orderScroll:e.orderScroll,showRush:e.showRush,guestCanvasScale:e.guestCanvasScale,showStory:e.showStory,showHammer:o&&e.showHammer,firstHammer:o&&e.firstHammer,showDaily:o&&e.showDaily,showTask:e.showTask,showChest:e.showChest}):null;return{w:t,h:n,mode:e.mode,hotspot:e.mode===`story`?{x:(t-Math.round(180*a))/2,y:n*.36,w:Math.round(180*a),h:Math.round(120*a)}:W,skip:P,muteBtn:be,hud:z?.hud??d,orders:z?.orders??D,completes:z?.completes??ae,orderPlates:z?.orderPlates??oe,tableSlots:z?.tableSlots??[],orderPitch:z?.orderPitch??0,orderRewards:z?.orderRewards??O,orderGuests:z?.orderGuests??k,orderCharms:z?.orderRewards??ce,orderIcons:z?.orderIcons??le,orderNames:ue,sellBtn:z?.sellBtn??me,chainBtn:z?.chainBtn??he,orderClip:z?.orderClip??c,hammer:z?.hammer??W,firstHammer:z?.firstHammer??false,orderMaxScroll:z?.orderMaxScroll??re,hint:W,board:z?.board??b,counter:z?.counter??W,rewardTray:z?.rewardTray??S,dock:z?.dock??f,pendingBtn:z?.pendingBtn??y,houseBtn:z?.houseBtn??_,tuneBtn:ge,multBtn:e.mode===`house`?W:z?.multBtn??N,shopBtn:z?.shopBtn??_e,shop:!!e.shop,detail:!!e.detail,dailyBtn:z?.dailyEntry??F,sheet:Fe,sheetBtn:Ie,sheetSkip:L,map:Le,backBtn:ze,zoomIn:Be,zoomOut:Ve,zoomReset:He,taskPanel:Re,buildBtn:Ue,choiceBtns:We,tunerCard:R,tunerClose:Ge,tunerEnergy:toolsEnergy,tunerWipe:et,modalCard:nt,modalPrimary:rt,modalGhost:it,helpCard:ot,helpOk:st,rushBtn:z?.rushBtn??A,adBtn:z?.adBtn??j,enterBtn:ct,renovateBtn:W,infoBar:z?.infoBar??v,avatarSlot:z?.avatarSlot??Se,energySlot:z?.energySlot??ke,coinSlot:z?.coinSlot??Ae,gemSlot:z?.gemSlot??je,smileSlot:z?.smileSlot??Me,energyPlus:z?.energyPlus??W,gemPlus:z?.gemPlus??W,chestBtn:z?.chestBtn??W,storyBtn:z?.storyBtn??W,taskBtn:z?.taskBtn??W,bookIcon:z?.bookIcon??W,chestIcon:z?.chestIcon??W,taskIcon:z?.taskIcon??W,badgeStory:z?.badgeStory??W,badgeChest:z?.badgeChest??W,badgeTask:z?.badgeTask??W,showStorage:e.showStorage,storageHot:e.storageHot??e.showStorage,showTuner:e.tuner,showModal:e.modal,showHelp:e.help}}function kh(frame){
 return {card:designBox(frame,34,593,1046,752),close:designBox(frame,920,585,106,106)};
}
function Ah(e){let t=Math.min(e.w-28,340),n=Math.min(e.h*.62,460);return{x:(e.w-t)/2,y:e.h*.16,w:t,h:n}}function jh(e,t,n){if (e.showTuner) {
  if (G(e.tunerClose, t, n)) return { kind: 'tunerClose' };
  if (G(e.tunerEnergy, t, n)) return { kind: 'tunerEnergy' };
  if (G(e.tunerWipe, t, n)) return { kind: 'tunerWipe' };
  return { kind: G(e.tunerCard, t, n) ? 'tunerIdle' : 'tunerClose' };
}
if(e.showModal)return G(e.modalPrimary,t,n)?{kind:`modalPrimary`}:G(e.modalGhost,t,n)?{kind:`modalGhost`}:G(e.modalCard,t,n)?{kind:`swallow`}:{kind:`modalClose`};if(e.showHelp)return G(e.helpOk,t,n)?{kind:`helpOk`}:{kind:`swallow`};if(G(e.skip,t,n))return{kind:`skip`};if(e.muteBtn.w>0&&G(e.muteBtn,t,n))return{kind:`mute`};if(e.mode===`story`)return{kind:`hotspot`};if(e.mode===`house`){let r=ce(e);return G(e.energyPlus,t,n)?{kind:`refill`}:G(e.gemPlus,t,n)?{kind:`shop`}:G(e.multBtn,t,n)?{kind:`mult`}:G(shopHitBox(e),t,n)?{kind:`shop`}:G(r.hit,t,n)?{kind:`back`}:{kind:`map`}}if(e.shop){let r=kh(e);return G(r.close,t,n)?{kind:`shopClose`}:{kind:`swallow`}}if(e.detail)return G(Ah(e),t,n)?{kind:`swallow`}:{kind:`detailClose`};if(G(e.tuneBtn,t,n))return{kind:`tune`};if(G(e.energyPlus,t,n))return{kind:`refill`};if(G(e.gemPlus,t,n))return{kind:`shop`};let r=Eh(e);if(r&&G(e.orderClip,t,n)&&G(r,t,n))return{kind:`reward`};if(G(e.orderClip,t,n)&&G(e.hammer,t,n))return{kind:`storyHammer`};if(G(e.storyBtn,t,n))return{kind:`storyBook`};if(G(e.taskBtn,t,n))return{kind:`swallow`};if(G(e.multBtn,t,n))return{kind:`mult`};if(G(shopHitBox(e),t,n))return{kind:`shop`};if(G(e.sheetSkip,t,n))return{kind:`skip`};if(G(e.sheetBtn,t,n))return{kind:`sheet`};if(G(e.sheet,t,n))return{kind:`swallow`};if(G(e.enterBtn,t,n))return{kind:`enter`};if(G(e.dailyBtn,t,n))return{kind:`daily`};if(G(e.pendingBtn,t,n))return{kind:`pending`};if(r&&G(e.orderClip,t,n)&&G(r,t,n))return{kind:`reward`};if(G(e.houseBtn,t,n))return{kind:`house`};if(G(e.sellBtn,t,n))return{kind:`sell`};if(e.rushBtn.w>0&&G(e.rushBtn,t,n))return{kind:`rush`};if(e.adBtn.w>0&&G(e.adBtn,t,n))return{kind:`adRush`};if(G(e.chainBtn,t,n))return{kind:`chain`};if(G(e.orderClip,t,n)){for(let r=0;r<e.completes.length;r++)if(G(e.completes[r],t,n))return{kind:`complete`,index:r};for(let r of e.orderIcons)if(G(r.rect,t,n))return{kind:`orderIcon`,order:r.order,slot:r.slot};let r=Dh(e,t,n);if(r)return{kind:`cell`,...r};for(let r=0;r<e.orders.length;r++)if(G(e.orders[r],t,n))return{kind:`order`,index:r};return{kind:`orderStrip`}}let i=Dh(e,t,n);return i?{kind:`cell`,...i}:null}function Mh(e){let t=Math.min(340,e.w-24),n={x:(e.w-t)/2,y:Math.max(8,e.dock.y-210-8),w:t,h:210};return{card:n,close:{x:n.x+n.w-40,y:n.y+8,w:28,h:28}}}function Nh(e){let t=Math.min(300,e.w-28),n={x:(e.w-t)/2,y:e.h-176-18,w:t,h:176};return{card:n,swatches:[0,1,2].map(e=>({x:n.x+22+e*((n.w-44)/3),y:n.y+46,w:(n.w-44)/3-8,h:52})),ok:{x:n.x+22,y:n.y+112,w:n.w-44,h:44},close:{x:n.x+n.w-36,y:n.y+8,w:26,h:26}}}function Ph(e){return{x:e.w/2-90,y:e.h/2+78,w:180,h:40}}function Fh(e){let t=Math.min(320,e.w-32),n={x:(e.w-t)/2,y:e.h*.58,w:t,h:148};return{card:n,ok:{x:n.x+20,y:n.y+96,w:n.w-40,h:36}}}function Ih(e){return{x:e.w/2-90,y:e.h/2+96,w:180,h:40}}var Rh=1500;function zh(e){return e<.5?2*e*e:1-(-2*e+2)**2/2}function Bh(e,t,n,r,i,a){let o=e%Rh/Rh;if(a===`tap`||r==null||i==null){let e=Math.sin(o*Math.PI*2);return{x:t,y:n+(e<0?e*8:0),visible:!0}}if(o>.86)return{x:t,y:n,visible:!0};let s=zh(o<.14?0:o>.72?1:(o-.14)/.58);return{x:t+(r-t)*s,y:n+(i-n)*s,visible:!0}}function Vh(e){return{x:e.x+e.w/2,y:e.y+e.h/2}}function Hh(e,t){for(let n=0;n<e.board.length;n++)for(let r=0;r<(e.board[n]?.length??0);r++){let i=e.board[n]?.[r];if(i?.kind===`producer`&&i.producerId===`food`&&i.level>=t&&!V(e,n,r))return{row:n,col:r}}return null}function Uh(e,t){let n=[];for(let r=0;r<e.board.length;r++)for(let i=0;i<(e.board[r]?.length??0);i++){let a=e.board[r]?.[i];a?.kind===`producer`&&a.producerId===`food`&&a.level===t&&!V(e,r,i)&&n.push({row:r,col:i})}return n.length<2||!n[0]||!n[1]?null:[n[0],n[1]]}function Wh(e,t){for(let n=0;n<e.board.length;n++)for(let r=0;r<(e.board[n]?.length??0);r++){let i=e.board[n]?.[r];if(i?.kind===`product`&&i.tag!==`bag`&&!V(e,n,r))return K(t,n,r)}return null}function Gh(e,t){for(let n of[{row:4,col:4},{row:5,col:3},{row:3,col:2}])if(!e.board[n.row]?.[n.col]&&!V(e,n.row,n.col))return K(t,n.row,n.col);for(let n=0;n<e.board.length;n++)for(let r=0;r<(e.board[n]?.length??0);r++)if(!e.board[n]?.[r]&&!V(e,n,r))return K(t,n,r);return null}function Kh(e,t,n,r){let i=uf(e,t);if(!i||i.gesture===`none`)return null;let a=0,o=0,s=null,c=null;if(i.id===`enter`&&n.enterBtn.w>0){let e=Vh(n.enterBtn);a=e.x,o=e.y}else if(i.id===`merge`){let t=K(n,e.board.roles.mergeA.row,e.board.roles.mergeA.col),r=K(n,e.board.roles.mergeB.row,e.board.roles.mergeB.col);a=t.x,o=t.y,s=r.x,c=r.y}else if(i.id===`mergeC`||i.id===`unlock`){const level=i.id===`mergeC`?archiveUnlockLevel(t,e):2;let r=K(n,e.board.roles.mergeB.row,e.board.roles.mergeB.col);for(let e=0;e<t.board.length;e++)for(let i=0;i<(t.board[e]?.length??0);i++){let a=t.board[e]?.[i];a?.kind===`producer`&&a.producerId===`food`&&a.level===level&&(r=K(n,e,i))}const target=K(n,e.board.roles.unlock.row,e.board.roles.unlock.col);a=r.x,o=r.y,s=target.x,c=target.y}else if(i.id===`mergeD`&&e.board.roles.mergeD){let r=K(n,e.board.roles.unlock.row,e.board.roles.unlock.col);for(let e=0;e<t.board.length;e++)for(let i=0;i<(t.board[e]?.length??0);i++){let a=t.board[e]?.[i];a?.kind===`producer`&&a.producerId===`food`&&a.level===3&&(r=K(n,e,i))}let i=K(n,e.board.roles.mergeD.row,e.board.roles.mergeD.col);a=r.x,o=r.y,s=i.x,c=i.y}else if(i.id===`producerL2`||i.id===`producerL3`){let e=Uh(t,i.id===`producerL3`?2:1)??Uh(t,1);if(!e)return null;let r=K(n,e[0].row,e[0].col),l=K(n,e[1].row,e[1].col);a=r.x,o=r.y,s=l.x,c=l.y}else if(i.id===`produce`){let r=Hh(t,3),i=r?K(n,r.row,r.col):K(n,e.board.roles.producer.row,e.board.roles.producer.col);a=i.x,o=i.y}else if(i.id===`deliver`)return null;else if(i.id===`stashIn`&&n.pendingBtn.w>0){let e=Wh(t,n),r=Vh(n.pendingBtn);if(!e)return null;a=e.x,o=e.y,s=r.x,c=r.y}else if(i.id===`stashOut`&&n.pendingBtn.w>0){let e=Vh(n.pendingBtn),r=Gh(t,n);if(!r)return null;a=e.x,o=e.y,s=r.x,c=r.y}else if(i.id===`bagMerge`){let e=[];for(let r=0;r<t.board.length;r++)for(let i=0;i<(t.board[r]?.length??0);i++){let a=t.board[r]?.[i];a?.kind===`product`&&a.tag===`bag`&&e.push(K(n,r,i))}if(e.length<2||!e[0]||!e[1])return null;a=e[0].x,o=e[0].y,s=e[1].x,c=e[1].y}else if(i.id===`giftTap`||i.id===`giftRush`){let t=K(n,e.board.roles.gift.row,e.board.roles.gift.col);a=t.x,o=t.y}else if(i.id===`build`&&n.houseBtn.w>0){let e=Vh(n.houseBtn);a=e.x,o=e.y}else return null;return Bh(r,a,o,s,c,i.gesture===`drag`?`drag`:`tap`)}function qh(e,t,n){if(e.storageLesson===2&&t.pendingBtn.w>0){let r=Wh(e,t)??K(t,3,2),i=Vh(t.pendingBtn);return Bh(n,r.x,r.y,i.x,i.y,`drag`)}if(e.storageLesson===3&&t.pendingBtn.w>0){let r=Vh(t.pendingBtn),i=Gh(e,t);return i?Bh(n,r.x,r.y,i.x,i.y,`drag`):null}return null}var Yh=previewArt4[3],Xh=previewArt4[4],Zh=previewArt4[5],Qh=previewArt4[6],$h=previewArt4[7],eg=previewArt4[8],tg=previewArt4[9],ng=previewArt4[10],rg=previewArt4[11],ig=previewArt4[12],ag=previewArt4[13],og=previewArt4[14],sg=previewArt4[15],cg=previewArt4[16],lg=previewArt4[17],ug=`JiangnanComic`,dg={p1_1:Yh,p1_2:Xh,p1_3:Zh,p1_4:Qh,p2_1:$h,p2_2:eg,p2_3:tg,p2_4:ng,p2b:ag,p4_1:rg,p4_2:ig,p4_3:og};function fg(e){let t=globalThis.Image;if(typeof t!=`function`)return null;let n=new t;return A(n,e),n}var pg=new Map(Object.entries(dg).map(([e,t])=>[e,fg(t)])),mg=fg(sg);function hg(){let e=globalThis.HTMLImageElement;return e?[...pg.values(),mg].filter(t=>t instanceof e):[]}var gg=null;function _g(){if(gg)return gg;let e=globalThis;if(!e.FontFace||!e.document?.fonts)return gg=Promise.resolve(),gg;let t=new e.FontFace(ug,`url(${cg})`,{weight:`400`,style:`normal`}),n=new e.FontFace(ug,`url(${lg})`,{weight:`700`,style:`normal`});return gg=Promise.all([t.load(),n.load()]).then(t=>{for(let n of t)e.document?.fonts.add(n)}).catch(()=>{gg=null}),gg}function vg(e,t){let n=t;for(let t=0;t<e.pages.length;t++){let r=e.pages[t].beats.length;if(n<r)return{page:t,index:n};n-=r}return null}function yg(e,t){let n=vg(e,t);return n?(e.pages[n.page]?.beats??[]).slice(0,n.index+1).some(e=>e.kind===`sila`):!1}function bg(e,t,n){return!yg(e,t)&&yg(e,n)}function xg(e,t){if(t<1)return null;let n=vg(e,t);return n?n.page>=e.pages.length-1?`gentle`:`tense`:null}function Sg(e,t){let n=vg(e,t);return n?e.pages[n.page]?.beats[n.index]?.cue??null:null}var Cg=previewArt4[18],wg=previewArt4[19],Tg=previewArt5[0],Eg=previewArt5[1],Dg=previewArt5[2],Og=previewArt5[3],kg=previewArt5[4],Ag=previewArt5[5],jg=previewArt5[6],Mg=previewArt5[7],Ng=previewArt5[8],Pg=previewArt5[9],Fg=previewArt5[10],Ig=previewArt5[11],Lg=1080,Rg=1920,zg={x:352,y:978,w:378,h:106},Bg={x:340,y:1031,w:157,h:239},Vg={x:47,y:852,w:986,h:700},Hg={x:0,y:847,w:1033,h:705},Ug={x:357,y:1629,w:366,h:127},Wg={x:327,y:1416,w:427,h:169},Gg={x:340,y:1501,w:157,h:239};function Kg(e,t){let n=e/Lg,r=Rg*n;return{x:0,y:r>t?t-r:0,w:e,h:r,scale:n}}function qg(e,t){return{x:e.x+t.x*e.scale,y:e.y+t.y*e.scale,w:t.w*e.scale,h:t.h*e.scale}}function Jg(e,t){return{x:e.x-t,y:e.y-t,w:e.w+t*2,h:e.h+t*2}}function Yg(e,t){let n=Math.min(e.x,t.x),r=Math.min(e.y,t.y);return{x:n,y:r,w:Math.max(e.x+e.w,t.x+t.w)-n,h:Math.max(e.y+e.h,t.y+t.h)-r}}function Xg(e){return Jg(Yg(zg,Bg),e)}function Zg(e){return{x:e.x+e.w/2,y:e.y+e.h/2}}function Qg(e=0,t=0){let n=Zg(Wg),r=Zg(Ug);return{x:Gg.x-n.x+r.x+e,y:Gg.y-n.y+r.y+t,w:Gg.w,h:Gg.h}}function $g(e,t,n){return t>=e.x&&n>=e.y&&t<e.x+e.w&&n<e.y+e.h}function e_(e,t,n){return{x:(t-e.x)/e.scale,y:(n-e.y)/e.scale}}function t_(e,t){let n=(Math.max(0,e-t)%900+900)%900/900;if(n<.35){let e=n/.35;return{dy:12*e,scale:1-.1*e}}if(n<.7){let e=(n-.35)/.35,t=1-(1-e)**3;return{dy:12*(1-t)-4*Math.sin(e*Math.PI),scale:.9+.14*t}}let r=(n-.7)/.3;return{dy:-4*(1-r),scale:1.04-.04*r}}function n_(e){"@babel/helpers - typeof";return n_=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},n_(e)}function r_(e,t){if(n_(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(n_(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function i_(e){var t=r_(e,`string`);return n_(t)==`symbol`?t:t+``}function q(e,t,n){return(t=i_(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var a_=3,o_=280;function s_(e){let t=globalThis.Image;if(typeof t!=`function`)return null;let n=new t;return A(n,e),n}function c_(e,t){if(typeof document>`u`)return null;let n=document.createElement(`video`);return A(n,e),n.loop=t,n.preload=`auto`,n.muted=!0,n.playsInline=!0,n.setAttribute(`playsinline`,``),n.setAttribute(`webkit-playsinline`,``),n.setAttribute(`muted`,``),n.style.cssText=`position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0;pointer-events:none`,document.body.appendChild(n),n.load(),n}var l_=class{constructor(){q(this,`stage`,`intro`),q(this,`dialog`,0),q(this,`doorAt`,0),q(this,`cueAt`,0),q(this,`dimAt`,0),q(this,`tapFadeAt`,0),q(this,`restartAt`,0),q(this,`tenseFadeAt`,0),q(this,`started`,!1),q(this,`soundOn`,!1),q(this,`v1`,null),q(this,`v2`,null),q(this,`v3`,null),q(this,`v4`,null),q(this,`shown`,null),q(this,`pending`,null),q(this,`tense`,null),q(this,`tenseWanted`,!1),q(this,`kicking`,!1),q(this,`holdIntro`,!1),q(this,`view`,{w:390,h:844}),q(this,`images`,{label:s_(Og),hand:s_(kg),dlg:[s_(Ag),s_(jg),s_(Mg),s_(Ng)],tap:s_(Pg),restart:s_(Fg),handRestart:s_(Ig)})}ensure(e){this.started||typeof document>`u`||(this.started=!0,this.v1=c_(Cg,!1),this.v2=c_(wg,!0),this.v3=c_(Tg,!0),this.v4=c_(Eg,!0),this.tense=new Audio(Dg),this.tense.loop=!0,this.tense.preload=`auto`,this.shown=this.v1,this.v1?.addEventListener(`ended`,()=>{(this.stage===`door`||this.stage===`intro`)&&this.cue(this.v2)}),this.kick(this.v1,!0),this.doorAt=e)}unlockSound(){if(this.soundOn)return;let e=this.stage===`rain`||this.stage===`restart`?this.v4:this.v1;this.unmute(e),this.tenseWanted&&this.tense&&this.tenseFadeAt===0&&this.unmuteAudio(this.tense)}status(){let e=this.shown===this.v1?`01`:this.shown===this.v2?`02`:this.shown===this.v3?`03`:this.shown===this.v4?`04`:``,t=[this.images.label,this.images.hand,this.images.tap,this.images.restart,...this.images.dlg];return{stage:this.stage,dialog:this.dialog,clip:e,time:this.v1?.currentTime??0,paused:this.v1?.paused??!0,muted:this.shown?.muted??!0,soundOn:this.soundOn,art:t.every(e=>(e?.naturalWidth??0)>0)}}tap(e,t,n,r){return this.unlockSound(),this.stage===`intro`?`none`:this.stage===`door`?(this.inDesign(e,t,Xg(r.economy.openingHitPad??160))&&this.enterCue(n),`none`):this.stage===`cue`?(this.beginDim(n),`none`):this.stage===`dim`?`none`:this.stage===`talk`?(this.dialog>=3?this.enterRain(n):this.dialog+=1,`none`):this.stage===`rain`?(this.tapFadeAt===0&&(this.tapFadeAt=n),`none`):this.stage===`restart`&&this.inDesign(e,t,Wg)?`enter`:`none`}stop(){for(let e of[this.v1,this.v2,this.v3,this.v4])e?.pause();this.tense&&(this.tense.pause(),this.tense.currentTime=0),this.tenseWanted=!1}replay(e){if(this.stage=`intro`,this.dialog=0,this.doorAt=e,this.cueAt=0,this.dimAt=0,this.tapFadeAt=0,this.restartAt=0,this.tenseFadeAt=0,this.tenseWanted=!1,this.pending=null,this.holdIntro=!0,this.tense){this.tense.pause(),this.tense.volume=1;try{this.tense.currentTime=0}catch{}}for(let e of[this.v2,this.v3,this.v4])e?.pause();let t=this.v1;if(t){t.pause();try{t.currentTime=0}catch{}this.shown=t,this.kick(t,!0)}}draw(e,t,n,r,i){this.view={w:t,h:n},this.ensure(r),this.advance(r,i);let a=Kg(t,n);if(e.fillStyle=`#000`,e.fillRect(0,0,t,n),this.paintVideo(e,a),this.stage===`cue`)this.paintImage(e,a,this.images.tap,Ug,1),this.paintHand(e,a,this.images.hand,Qg(i.economy.openingTapHandX??0,i.economy.openingTapHandY??0),r,this.cueAt);else if(this.stage===`dim`||this.stage===`talk`){let o=Math.max(1,i.economy.openingDimMs??600);if(e.fillStyle=`rgba(0,0,0,${Math.max(0,Math.min(.6,(r-this.dimAt)/o*.6))})`,e.fillRect(0,0,t,n),this.stage===`dim`)return;this.paintImage(e,a,this.images.dlg[this.dialog]??null,this.dialog%2==0?Vg:Hg,1),this.paintImage(e,a,this.images.tap,Ug,1)}else if(this.stage===`rain`||this.stage===`restart`){let t=this.tapFadeAt===0?1:Math.max(0,1-(r-this.tapFadeAt)/o_);t>.02&&this.paintImage(e,a,this.images.tap,Ug,t),this.stage===`restart`&&(this.paintImage(e,a,this.images.restart,Wg,1),this.paintHand(e,a,this.images.handRestart,Gg,r,this.restartAt))}else if(this.stage===`door`){let t=Math.max(0,Math.min(1,(r-this.doorAt)/280));this.paintImage(e,a,this.images.label,zg,t),this.paintHand(e,a,this.images.hand,Bg,r,this.doorAt)}}advance(e,t){let n=this.v1;if(this.holdIntro){if(!n||n.currentTime<.4)this.holdIntro=!1;else{try{n.currentTime=0}catch{}return}}(this.stage===`intro`||this.stage===`door`)&&n&&n.paused&&!n.ended&&this.kick(n,!0),this.stage===`intro`&&n&&n.currentTime>=a_&&this.enterDoor(e),(this.stage===`intro`||this.stage===`door`)&&n?.ended&&this.cue(this.v2),this.stage===`dim`&&e-this.dimAt>=Math.max(0,t.economy.openingDimMs??600)&&(this.stage=`talk`,this.dialog=0),this.stage===`rain`&&this.tapFadeAt>0&&e-this.tapFadeAt>=o_&&(this.stage=`restart`,this.restartAt=e),this.fadeTense(e),this.pending&&this.pending.readyState>=2&&(this.pending.currentTime>.02||this.pending.loop)&&(this.shown&&this.shown!==this.pending&&this.shown.pause(),this.shown=this.pending,this.pending=null)}enterDoor(e){this.stage=`door`,this.doorAt=e,this.tenseWanted=!0,this.tense&&(this.tense.volume=1,this.tense.muted=!this.soundOn,this.tense.play().catch(()=>void 0))}enterCue(e){this.stage=`cue`,this.cueAt=e,this.dialog=0,this.v1?.pause(),this.v2?.pause(),this.cue(this.v3)}beginDim(e){this.stage=`dim`,this.dimAt=e}enterRain(e){if(this.stage=`rain`,this.tenseFadeAt=e,this.v3?.pause(),this.v4){try{this.v4.currentTime=0}catch{}this.kick(this.v4,this.soundOn),this.cue(this.v4)}}fadeTense(e){if(!this.tense||this.tenseFadeAt===0)return;let t=(e-this.tenseFadeAt)/350;this.tense.volume=Math.max(0,1-t),t>=1&&(this.tense.pause(),this.tenseFadeAt=0,this.tenseWanted=!1)}cue(e){if(e&&e!==this.shown&&e!==this.pending){if(e.ended)try{e.currentTime=0}catch{}e.play().catch(()=>void 0),this.pending=e}}async kick(e,t){if(e&&!this.kicking){this.kicking=!0;try{if(e.paused){e.muted=!0;try{await e.play()}catch{return}}}finally{this.kicking=!1}t&&await this.unmute(e)}}async unmute(e){if(e){if(e.paused){e.muted=!0;try{await e.play()}catch{return}}e.muted=!1;try{await e.play(),this.soundOn=!0}catch{e.muted=!0}}}async unmuteAudio(e){e.muted=!1;try{await e.play(),this.soundOn=!0}catch{e.muted=!0}}paintVideo(e,t){let n=this.shown;!n||n.readyState<2||e.drawImage(n,t.x,t.y,t.w,t.h)}paintImage(e,t,n,r,i){if(!n||i<=0||(n.naturalWidth||0)<=0)return;let a=qg(t,r);e.save(),e.globalAlpha=i,e.drawImage(n,a.x,a.y,a.w,a.h),e.restore()}paintHand(e,t,n,r,i,a){if(!n||(n.naturalWidth||0)<=0)return;let o=t_(i,a),s=qg(t,r),c=s.x+s.w/2,l=s.y+s.h/2;e.save(),e.translate(c,l+o.dy*t.scale),e.scale(o.scale,o.scale),e.drawImage(n,-s.w/2,-s.h/2,s.w,s.h),e.restore()}inDesign(e,t,n){let r=this.viewSize(),i=e_(Kg(r.w,r.h),e,t);return $g(n,i.x,i.y)}viewSize(){return this.view}},u_=null;function d_(){return u_||(u_=new l_),u_}function f_(e){d_().replay(e)}var p_=1440,m_=2560,h_=2560,g_={x:720,y:1280},__=4e3,v_=2999,y_={x:2051,y:1540,w:197,h:272},b_={x:2168,y:1622,w:160,h:217},x_={x:2096,y:1807,w:318,h:264},S_=[];const houseMapAspect = 2048 / 1673;
function w_(x,y,width,height){
  const scale=height*.73/m_;
  const mapWidth=m_*houseMapAspect;
  const horizontalTravel=Math.max(0,(mapWidth-width/scale)/2);
  const verticalTravel=height*.09/scale;
  return {
    x:Math.max(g_.x-horizontalTravel,Math.min(g_.x+horizontalTravel,x)),
    y:Math.max(g_.y-verticalTravel,Math.min(g_.y+verticalTravel,y)),
    scale,
  };
}
function T_(width,height){
  const scale=height*.73/m_;
  return w_(g_.x-width*.167/scale,g_.y,width,height);
}
function E_(e,t,n,r,i){return{x:e/2+(r-n.x)*n.scale,y:t/2+(i-n.y)*n.scale}}function D_(e,t,n,r){let i=r.x*(p_/__),a=r.y*(m_/v_),o=r.w*(p_/__),s=r.h*(m_/v_),c=E_(e,t,n,i,a);return{x:c.x,y:c.y,w:o*n.scale,h:s*n.scale}}function O_(e,t,n){return D_(e,t,n,y_)}function k_(e,t,n){return D_(e,t,n,b_)}function A_(e,t,n){return D_(e,t,n,x_)}function j_(e,t,n){return S_.map(r=>{let i=E_(e,t,n,r.x,r.y);return{...r,screenX:i.x,screenY:i.y,screenW:r.w*n.scale,screenH:r.h*n.scale}})}var M_={tense:previewArt5[12],gentle:previewArt5[13],rain:previewArt5[14],crickets:previewArt5[15],hmm:previewArt5[16],snore:previewArt5[17],hmph:previewArt5[18],tear:previewArt5[19]},N_={tense:.42,gentle:.38,rain:.28,crickets:.16,hmm:.85,snore:.62,hmph:.8,tear:.9},P_=.65;function F_(e){let t=new Map,n=new Map,r=[],i=null,a=null,o=!1,effectsMuted=!1,s=-1,c=null,l=!1,u=new Map,d=null,f=null,p=null,m=null,h=null,g=0,_=e=>{r.push(e),r.length>40&&r.shift()},v=e=>{let n=M_[e];if(!n)return Promise.resolve(null);let r=t.get(e);return r||(r=fetch(n).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),t.set(e,r)),r},y=(e,t,n=P_)=>{if(!i)return;let r=i.currentTime,a=e.gain.value;e.gain.cancelScheduledValues(r),e.gain.setValueAtTime(a,r),e.gain.linearRampToValueAtTime(t,r+n)},b=()=>{if(i)return i;if(i=e(),!i)return null;a=i.createGain(),a.gain.value=+!o,a.connect(i.destination);for(let e of[`tense`,`gentle`,`rain`]){let t=i.createGain();t.gain.value=0,t.connect(a),u.set(e,{gain:t,source:null})}return i},x=()=>{if(p)return p;let e=b();return e?(p=Promise.all(Object.keys(M_).map(async t=>{if(n.has(t))return;let r=await v(t);if(!(!r||r.byteLength<32))try{let i=await e.decodeAudioData(r.slice(0));n.set(t,i)}catch{_(`decode-fail:${t}`)}})).then(()=>{if(l&&ee(),m&&n.has(m)&&h&&Sg(h,s)===m){let e=m;m=null,C(e)}else m=null}),p):Promise.resolve()},S=e=>{let t=b(),r=u.get(e),i=n.get(e);if(!t||!r||!i||r.source)return;let a=t.createBufferSource();a.buffer=i,a.loop=!0,a.connect(r.gain),a.start(),r.source=a},ee=()=>{S(`tense`),S(`gentle`),S(`rain`);let e=l&&c===`tense`?N_.tense:0,t=l&&c===`gentle`?N_.gentle:0,n=l&&c===`gentle`?N_.rain:0,r=u.get(`tense`),i=u.get(`gentle`),a=u.get(`rain`);r?.source&&y(r.gain,e),i?.source&&y(i.gain,t),a?.source&&y(a.gain,n)},C=e=>{if(effectsMuted){_(`silent:${e}`);return}let t=b(),r=n.get(e);if(!r){m=e,_(`wait:${e}`);return}if(!t||!a){_(`miss:${e}`);return}let i=e===`crickets`,s=i?f:d;if(s){try{s.stop()}catch{}i?f=null:d=null}let c=t.createBufferSource(),l=t.createGain();l.gain.value=N_[e]??.5,c.buffer=r,c.connect(l),l.connect(t.destination),c.start(),i?f=c:d=c,c.onended=()=>{d===c&&(d=null),f===c&&(f=null)},_(`play:${e}`)};return{preload(){for(let e of Object.keys(M_))v(e)},whenReady(){return x()},setEffectsMuted(muted){effectsMuted=muted;if(muted){for(const source of [d,f])if(source)try{source.stop()}catch{}d=f=null;}},setMuted(e){o=e,b()&&a&&y(a,+!e,.12),_(e?`mute`:`unmute`)},sync(e,t,n){let r=b();if(r?.state===`suspended`){let e=r.resume();e&&typeof e.catch==`function`&&e.catch(()=>{})}if(x(),l=n,h=e,c=n?xg(e,t):null,ee(),!n){for(let e of[d,f])if(e)try{e.stop()}catch{}d=null,f=null,s!==-2&&_(`stop`),s=-2;let e=++g;setTimeout(()=>{if(!(e!==g||l))for(let e of u.values()){try{e.source?.stop()}catch{}e.source=null}},730)}else if(g+=1,t!==s){let n=Sg(e,t);n&&C(n),c&&_(`bed:${c}`),s=t}},trace(){return r.slice()}}}function I_(e){let t=null,n=!1,r=()=>{if(t||(t=e()),t?.state===`suspended`)try{let e=t.resume?.();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}return t},i=(e,t,i,a,o,s)=>{if(n)return;let c=r();if(c)try{let n=c.createOscillator(),r=c.createGain();n.type=o,n.frequency.setValueAtTime(Math.max(40,t),e),Math.abs(i-t)>1&&n.frequency.exponentialRampToValueAtTime(Math.max(40,i),e+a),r.gain.setValueAtTime(s,e),r.gain.exponentialRampToValueAtTime(1e-4,e+a),n.connect(r),r.connect(c.destination),n.start(e),n.stop(e+a+.02)}catch{}};return{unlock(){r()},setMuted(e){n=e},now(){return r()?.currentTime??0},merge(){let e=this.now();i(e,740,1240,.18,`sine`,.16),i(e+.01,1110,1660,.16,`triangle`,.06)},spawn(){let e=this.now();i(e,420,680,.12,`sine`,.1)},land(e){i(e,560,380,.07,`sine`,.07)},coinStart(){let e=this.now();i(e,980,1320,.09,`sine`,.1),i(e+.06,1320,1680,.1,`sine`,.07)},coinTick(e){i(e,1680,1880,.045,`sine`,.06)},error(){let e=this.now();i(e,240,140,.16,`sine`,.1)},build(){let e=this.now();i(e,523,523,.09,`sine`,.08),i(e+.08,659,659,.09,`sine`,.08),i(e+.16,784,784,.14,`sine`,.08)},ui(){i(this.now(),620,860,.05,`sine`,.05)}}}var L_=previewArt5[20],R_=new URL('./producer-energy.png', import.meta.url).href,z_={bg:previewArt5[22],desk:previewArt5[23],counter:previewArt5[24],board:previewArt5[25],shadow:previewArt5[26],check:previewArt5[27],done:previewArt5[28],pay:previewArt5[29],smileOrder:previewArt5[30],plus:previewArt5[31],barEnergy:previewArt5[32],barCoin:previewArt5[33],barGem:previewArt5[34],iconEnergy:previewArt5[35],iconCoin:previewArt5[36],iconGem:previewArt5[37],portrait:previewArt5[38],frame:previewArt5[39],plate:previewArt5[40],complete:previewArt5[41],bubble:previewArt5[42],energy:previewArt5[43],coin:previewArt5[44],gem:previewArt5[45],smile:previewArt5[46],smileFull:previewArt5[47],shop:previewArt5[48],badgeShop:previewArt5[49],badgeSmall:previewArt5[50],badgeTask:previewArt5[51],speed1:previewArt5[52],speed2:previewArt5[53],speed4:previewArt5[54],speed8:previewArt5[55],stash:previewArt5[56],info:previewArt5[57],build:previewArt5[58],taskFrame:previewArt5[59],taskIcon:previewArt5[60],chestFrame:previewArt5[61],chestIcon:previewArt5[62],book:previewArt5[63],avatar:previewArt5[64],avatarFrame:previewArt5[65],levelBadge:previewArt5[66],selectFrame:previewArt5[67],readyCell:previewArt5[68],orderTick:previewArt5[69],chainCardShort:previewArt5[70],chainCardLong:previewArt5[71],chainCardMaker:previewArt5[72],chainTitle:previewArt5[73],chainClose:previewArt5[74],chainCell:previewArt5[75],chainUnknown:previewArt5[76],chainSelect:previewArt5[77],chainTray:previewArt5[78],chainSlot:previewArt5[79],chainInfo:previewArt5[80],chainBadge:previewArt5[81],chainRule:previewArt5[82]};function B_(e){let t=globalThis.Image;if(typeof t!=`function`)return null;let n=new t;return A(n,e),n}var V_=new Map(Object.keys(z_).map(e=>[e,B_(z_[e])]));const mergeArtKeys=[
 'counter','stash','info','build','frame','barEnergy','barCoin','barGem','iconEnergy','iconCoin',
 'iconGem','plus','plate','done','desk','mergeScene','mergeGrid','shop','speed1','speed2','speed4','speed8',
];
function makeMergeArt(key){
 const image=new Image();
 image.fetchPriority='low';
 image.src=new URL(key==='mergeGrid'?'./hainan-art/board.webp':`./merge-ui/${key}.webp`,import.meta.url).href;
 return image;
}
const mergeArtImages=new Map(mergeArtKeys.map(key=>[key,makeMergeArt(key)]));
const hainanImages=new Map(
  [...Object.keys(hainanUI),...Object.keys(houseHud).map(key=>'house-'+key),'background','mergeGrid','house-map'].map(key=>{
    const image=new Image();
    image.fetchPriority=key==='house-map'?'high':'low';
    image.src=new URL(`./hainan-ui/${key==='mergeGrid'?'board':key}.webp`,import.meta.url).href;
    return [key,image];
  })
);
async function loadMergeArt(){
 await Promise.all([...Array.from(mergeSkin.values(), Wb),...Array.from(hainanImages.values(), Wb),storyFontReady]);
 await Promise.all(mergeArtKeys.map(async key=>{
   const image=mergeArtImages.get(key);
   await Wb(image);
   if(image.naturalWidth)return;
   const retry=makeMergeArt(key);
   mergeArtImages.set(key,retry);
   await Wb(retry);
 }));
}
let mergeArtActive=false;function H_(e){const fresh=mergeArtActive?hainanImages.get(e===`chainInfo`?`alert`:e):null;if(fresh?.naturalWidth)return fresh;const img=mergeArtActive?mergeArtImages.get(e):null;return img?.naturalWidth?img:V_.get(e)??null}function U_(){let e=globalThis.HTMLImageElement;return e?[...V_.values()].filter(t=>t instanceof e):[]}function W_(e){return e>=8?`speed8`:e>=4?`speed4`:e>=2?`speed2`:`speed1`}var G_={x:193,y:787,w:155,h:139},K_=185,q_=181,J_={dx:-6,dy:-7,w:162,h:153},Y_={dx:104,dy:-12,w:51,h:44},X_={x:208,y:609,w:664,h:128},Z_={x:938,y:534,w:114,h:115},Q_={x:213,w:656,h:14},$_={x:181,w:718,h:236},ev={w:160,h:160},tv={w:47,h:48},nv={x:118,y:627,w:845,h:918},rv={x:118,y:625,w:845,h:1102},iv={x:118,y:625,w:845,h:1334};function av(e,t,n,r){return{x:e,y:t,w:n,h:r}}function ov(e,t){return ie(e,t)}function sv(e,t){let n=e.producers.find(e=>e.side===t);if(n)return{id:n.id,from:n.sideFrom??n.produceFrom??1};let r=e.producers.filter(e=>e.line===t),i=r.find(e=>e.kind!==`netSource`&&e.kind!==`consumable`&&e.produceFrom!=null)??r.find(e=>e.kind===`consumable`)??r[0];return i?{id:i.id,from:i.produceFrom??1}:null}function cv(e,t){let n=0;for(let r of e.board)for(let e of r)e&&lv(e,t)&&(n+=1);return n}function lv(e,t){return t.kind===`product`?e.kind===`product`&&e.line===t.line&&e.level===t.level:e.kind===`producer`&&e.producerId===t.producerId&&e.level===t.level}function uv(e,t){return t.kind===`product`?am(e,t.line,t.level):(e.producerSeen?.[t.producerId??``]??[]).includes(t.level)}function dv(e,t){let n=e<=2?97:16,r=ev.w;e>1&&e*r+(e-1)*n>740&&(r=Math.max(108,Math.floor((740-(e-1)*n)/e)));let i=ev.h*(r/ev.w),a=540-(e*r+Math.max(0,e-1)*n)/2;return Array.from({length:e},(e,o)=>av(a+o*(r+n),t,r,i))}function fv(e,t,n){let r=e.producers.find(e=>e.id===t);if(!r)return{now:[],later:[]};if(r.kind===`plant`||t===`dog`||t===`plant`)return{now:[{kind:`product`,line:r.line,level:1}],later:[]};if(t===`basket`)return{now:[{kind:`product`,line:`food`,level:2},{kind:`product`,line:`food`,level:3}],later:[]};if(t===`piggy`)return{now:[{kind:`product`,line:`coin`,level:1}],later:[]};let i=r.drops??[],a=i.find(e=>e.level===n)??null,o=i.filter(e=>e.level>n),s=[];if(i.some(e=>e.catch1!=null||e.catch2!=null||e.catch3!=null))s.push({on:e=>(e.catch1??0)>0,piece:{kind:`producer`,producerId:`net`,line:`fish`,level:1}},{on:e=>(e.catch2??0)>0,piece:{kind:`producer`,producerId:`net`,line:`fish`,level:2}},{on:e=>(e.catch3??0)>0,piece:{kind:`producer`,producerId:`net`,line:`fish`,level:3}});else if(s.push({on:e=>e.e1>0,piece:{kind:`product`,line:r.line,level:1}},{on:e=>e.e2>0,piece:{kind:`product`,line:r.line,level:2}},{on:e=>e.e3>0,piece:{kind:`product`,line:r.line,level:3}},{on:e=>e.rare>0,piece:{kind:`product`,line:r.line,level:4}}),r.side){let e=r.sideFrom??99;s.push({on:(t,n)=>n>=e&&t.hard>0,piece:{kind:`product`,line:r.side,level:1}})}if(t===`net`)return{now:[{kind:`product`,line:`fish`,level:1},{kind:`product`,line:`fish`,level:2}],later:[]};let c=[],l=[];for(let e of s){let t=a?e.on(a,n):!1,r=o.some(t=>e.on(t,t.level));t?c.push(e.piece):r&&l.push(e.piece)}return{now:c,later:l}}function pv(e){let t=e%4,n=Math.floor(e/4);return av(G_.x+t*K_,G_.y+n*q_,G_.w,G_.h)}function mv(e,t,n,r,i){let a=pv(r);return{piece:n,rect:ov(e,a),select:ov(e,av(a.x+J_.dx,a.y+J_.dy,J_.w,J_.h)),badge:ov(e,av(a.x+Y_.dx,a.y+Y_.dy,Y_.w,Y_.h)),current:i,seen:uv(t,n),count:cv(t,n)}}function hv(e,t,n,r){return{piece:n,rect:ov(e,r),badge:ov(e,av(r.x+r.w-36,r.y-8,Y_.w,Y_.h)),seen:uv(t,n),count:cv(t,n)}}function gv(e,t){return t.source===`producer`&&t.producerId?ba(t.producerId,t.level)??e.producers.find(e=>e.id===t.producerId)?.name??`母棋`:Ld(e,t.line,t.level)||`棋子`}function _v(frame,cfg,state,entry) {
  const mother=entry.source==='producer';
  const id=entry.producerId??entry.line;
  const max=mother?jd(cfg,id):sf(cfg,entry.line);
  const cells=Array.from({length:max},(_,index)=>{
    const level=index+1;
    const piece=mother?{kind:'producer',producerId:id,line:entry.line,level}:{kind:'product',line:entry.line,level};
    return {piece,current:level===entry.level,seen:uv(state,piece),count:cv(state,piece)};
  });
  const products=mother?fv(cfg,id,entry.level):{now:[],later:[]};
  const netSource=mother&&id==='net'?cfg.producers.find(producer=>producer.kind==='netSource'):null;
  const source=netSource?{id:netSource.id,from:netSource.produceFrom??5}:mother?null:sv(cfg,entry.line);
  const layout=chainPanelLayout(frame,mother,max,!!source,!!(products.now.length||products.later.length));
  const output=piece=>({piece,count:cv(state,piece)});
  return {...layout, cells, mother, level:entry.level, titleText:gv(cfg,entry),
    now:products.now.map(output),later:products.later.map(piece=>({...output(piece),hidden:id==='bev'&&entry.level===4&&!(state.producerSeen?.bev??[]).some(level=>level>=5)})),
    source:source?{rect:layout.source,info:layout.sourceInfo,producerId:source.id,level:source.from,
      piece:{kind:'producer',producerId:source.id,level:source.from,line:entry.line}}:null};
}function vv(e){let t=e.now.length?dv(e.now.length,1406):[],n=t.length?Math.max(...t.map(e=>e.y+e.h)):1364,r=Math.max(1609,n+43),i=[],a=r+92;for(let t=0;t<e.later.length;t+=2){let n=Math.min(2,e.later.length-t);i.push(...dv(n,a)),a+=196}let o=i.length?a-196+ev.h:Math.max(n,1566),s=Math.max(iv.h,o+98-iv.y);return{now:t,later:i,laterRule:av(Q_.x,r+20,Q_.w,Q_.h),cardH:s}}function yv(e,t,n){return bv(e.close,t,n)?`close`:e.source&&(bv(e.source.rect,t,n)||bv(e.source.info,t,n))?`source`:bv(e.card,t,n)||bv(e.title,t,n)?`swallow`:`outside`}function bv(e,t,n){return t>=e.x&&t<e.x+e.w&&n>=e.y&&n<e.y+e.h}var Tv=previewArt5[83],Ev=previewArt5[84],Dv=previewArt5[85],Ov=previewArt5[86],kv=previewArt5[87],Av=previewArt5[88],jv=previewArt5[89],Mv=previewArt5[90],Nv=previewArt5[91],Pv=previewArt5[92],Fv=previewArt5[93],Iv=previewArt5[94],Lv=previewArt5[95],Rv=previewArt5[96],zv=previewArt5[97],Bv=previewArt5[98],Vv=previewArt5[99],Hv=previewArt5[100],Uv=previewArt5[101],Wv=previewArt5[102];function J(e){let t=globalThis.Image;if(typeof t!=`function`)return null;let n=new t;return A(n,e),n}var Gv={map:J(Tv),wenruyue:J(Ev),daughter:J(Dv),tree:J(Ov),settings:J(kv),shop:J(Av),storage:J(jv),build:J(Mv),badge:J(Nv),menu:J(Pv),arrow:J(Fv),home1:J(Iv),home2:J(Lv),home3:J(Rv),tut1:J(zv),tut2:J(Bv),tut3:J(Vv),tut4:J(Hv),tut5:J(Uv),tut6:J(Wv)},Kv=1024,qv={x:108,y:184,w:799,h:654};function Jv(e,t=1,n=78,r=91){let i=e.w/140,a={x:e.x+n*i,y:e.y+r*i,w:68*i*t,h:56*i*t};return{box:a,image:{x:a.x-qv.x/Kv*(a.w*Kv/qv.w),y:a.y-qv.y/Kv*(a.h*Kv/qv.h),w:a.w*(Kv/qv.w),h:a.h*(Kv/qv.h)}}}var Yv=`"975 Maru", "WenQuanYi Micro Hei", "Noto Sans CJK SC", "Droid Sans Fallback", sans-serif`,Y={paper:`#f4ead8`,paperDeep:`#e7d7bc`,cell:`#fbf6ec`,ink:`#2a2118`,soft:`#6f6254`,line:`#e0d2ba`,coin:`#b8432f`,energy:`#2c7a58`,gold:`#b8892c`,white:`#fffaf3`,danger:`#9c2f2f`,potion:`#2f6ea8`,chest:`#8a552c`};function Xv(e){let{ctx:t,frame:n}=e;
const {state, cfg, fx, realNow}=e;
const dialogueKey=n.mode==='house' ? (state.lesson==='home1'?'intro':null) :
  firstStoryGuide(state,cfg) && n.hammer.w ? 'hammer' : state.lesson;
if (fx.dialogueKey!==dialogueKey || e.curtain) {
  fx.dialogueKey=dialogueKey;
  fx.dialogueStartedAt=realNow;
}
mergeArtActive=n.mode===`board`;
e.orderCounts=state.orders.length?orderPieceCounts(state):null;
syncReadyOrders(fx.readyOrders, state.orders, order => Lp(state, order, e.orderCounts), realNow);
if (!mergeArtActive) e.fx.tutorialSpotlights.clear();if(t.clearRect(0,0,n.w,n.h),t.fillStyle=n.mode===`board`?`#000`:Y.paper,t.fillRect(0,0,n.w,n.h),n.mode===`story`){ay(e);return}n.mode===`house`?fb(e):(dy(e),drawStoryHammer(e),drawOrderRewardEntry(e),drawDailyEntry(e),_y(e),Ay(e),wb(e),xb(e),By(e),ob(e),Vy(e),_b(e),Uy(e)),n.showHelp&&Cb(e);let r=Ff(e.state);e.fx.diamondFlightAt!=null?drawDiamondFlight(t,n,e.realNow-e.fx.diamondFlightAt,onboardingImage('starter-diamond')??mergeArtImages.get('iconGem')):e.fx.levelFlight?drawLevelFlight(e):r===`producerPick`?drawProducerPick(e):r===`dailyTasks`?drawDailyTasks(e):r===`level`?Jy(e):r===`gift`?Ky(e):r===`giftLocked`?drawLockedGift(e):r===`smileIntro`?drawSmileIntro(e):r===`smile`?Yy(e):r===`story`?lb(e):r===`shop`?my(e):r===`detail`?hy(e):r===`talk`?e.state.notice?kb(e):Ob(e):r===`mint`?Db(e):Ob(e),Eb(e),n.showModal&&e.modal&&Tb(e),e.chain&&nb(e),n.showTuner&&Ab(e),py(e),Sb(e),drawPlayerPanels(e);
if(e.fx.crateRewardAt!=null&&e.state.crateRewards?.[0])drawCrateReward(t,n,e.state.crateRewards[0],e.realNow-e.fx.crateRewardAt);
Zv(e)}function clipOrderStrip(ctx,frame){
  ctx.beginPath();
  const box=frame.orderClip;
  ctx.rect(box.x,box.y,box.w,box.h);
  ctx.clip();
}
const producerPickOptions=['food','bev','boat'];
function producerPickLayout(frame){
  const w=Math.min(340,frame.w-24), x=(frame.w-w)/2, y=frame.h/2-116;
  return {card:{x,y,w,h:232},options:producerPickOptions.map((_,i)=>({x:x+18,y:y+60+i*48,w:w-36,h:40}))};
}
function drawLockedGift({ctx,frame,state}){
  const {card,options}=producerPickLayout(frame);
  shadeOnboarding(ctx,frame);
  X(ctx,card.x,card.y,card.w,card.h,16);
  ctx.fillStyle='#fff6e8';
  ctx.fill();
  Z(ctx,'新手大礼包',card.x+card.w/2,card.y+35,22,Y.ink);
  Qv(ctx,state.giftModal.lockText,card.w-32,16).forEach((line,index)=>
    Z(ctx,line,card.x+card.w/2,card.y+95+index*24,16,Y.ink));
  Q(ctx,options[2],'关闭','primary');
}
function drawDailyTasks({ctx,frame}){
  const {card,options}=producerPickLayout(frame);
  shadeOnboarding(ctx,frame);
  X(ctx,card.x,card.y,card.w,card.h,16);
  ctx.fillStyle='#fff6e8';
  ctx.fill();
  Z(ctx,'日常任务',card.x+card.w/2,card.y+35,22,Y.ink);
  Z(ctx,'暂无任务',card.x+card.w/2,card.y+102,16,Y.soft);
  Q(ctx,options[2],'关闭','primary');
}
function drawProducerPick({ctx,frame,cfg}){
  const {card,options}=producerPickLayout(frame);
  shadeOnboarding(ctx,frame);
  X(ctx,card.x,card.y,card.w,card.h,16);
  ctx.fillStyle='#fff6e8';
  ctx.fill();
  Z(ctx,'选择一枚 1 级母棋',card.x+card.w/2,card.y+30,19,Y.ink);
  options.forEach((box,i)=>Q(ctx,box,Gd(cfg,producerPickOptions[i]),'primary'));
}
function drawStoryHammer({ctx,frame,state,cfg,fx,realNow}){
  if(!frame.hammer.w||frame.firstHammer){fx.storyPromptId=null;return;}
  ctx.save();
  clipOrderStrip(ctx,frame);
  const task=Wm(state,cfg);
  if(fx.storyPromptId!==task?.id){
    fx.storyPromptId=task?.id;
    fx.storyPromptAt=realNow;
  }
  const age=Math.min(1,(realNow-fx.storyPromptAt)/420);
  const box=scaleBox(frame.hammer,1+Math.sin(age*Math.PI)*.13);
  paintHammer(ctx,box,900,false);
  if(state.tasksDone.includes('s2')){
    paintSkin(ctx,'alert',{x:box.x+box.w*.78,y:box.y+box.h*.06,w:box.w*.24,h:box.w*.24});
  }
  ctx.restore();
}
function drawOrderRewardEntry({ctx,frame,state,cfg,realNow}){
  const box=frame.rewardTray;
  const piece=state.rewards[rewardTrayIndex(state)];
  if(!box.w||!piece)return;
  const scale=box.w/139;
  ctx.save();
  clipOrderStrip(ctx,frame);
  paintSkin(ctx,'reward',box);
  iy(ctx,cfg,piece,{x:box.x+21*scale,y:box.y+27*scale,w:97*scale,h:97*scale},1,1,realNow);
  const badge={x:box.x+94*scale,y:box.y-14*scale,w:63*scale,h:58*scale};
  paintSkin(ctx,'reward-badge',badge);
  skinText(ctx,String(state.rewards.length),badge.x+badge.w*.5,badge.y+badge.h*.53,37*scale,'#fff');
  ctx.restore();
}
function drawDailyEntry({ctx,frame}){
  if(!frame.dailyBtn.w)return;
  ctx.save();
  clipOrderStrip(ctx,frame);
  paintSkin(ctx,'daily',frame.dailyBtn);
  ctx.restore();
}
function levelFlightAge(fx,now,index){return now-fx.levelFlight.at-index*flightSpacing;}
function buildingRewardScale(fx,now){
 const flight=fx.levelFlight;
 if(!flight)return 1;
 let scale=1;
 for(let index=0;index<flight.rewards.length;index++){
   const impact=(levelFlightAge(fx,now,index)-flightDuration)/140;
   if(impact>=0&&impact<=1)scale=Math.max(scale,1+.17*Math.sin(Math.PI*impact));
 }
 return scale;
}
function drawLevelFlight({ctx,frame,cfg,fx,realNow}){
 const target=frame.mode==='house'?onboardingBox(frame,'kitchen'):frame.houseBtn;
 fx.levelFlight.rewards.forEach((reward,index)=>{
   const age=levelFlightAge(fx,realNow,index);
   const progress=Math.max(0,age/flightDuration);
   if(progress>=1)return;
   const origin=levelRewardBox(frame,index,fx.levelFlight.rewards.length);
   const t=progress*progress*(3-2*progress);
   const x=origin.x+origin.w/2+(target.x+target.w/2-origin.x-origin.w/2)*t;
   const y=origin.y+origin.h/2+(target.y+target.h/2-origin.y-origin.h/2)*t-55*Math.sin(Math.PI*t);
   const size=origin.w*(1-.67*t);
   paintLevelReward(ctx,cfg,reward,{x:x-size/2,y:y-size/2,w:size,h:size},realNow);
 });
}
function roundedGuide(env, box, handBox = box, arrow = false) {
  const {ctx,frame,realNow} = env;
  const margin = Math.max(5,frame.w*.017);
  const target = {x: Math.max(2,box.x-margin),y:Math.max(2,box.y-margin),
    w:Math.min(frame.w-4,box.w+margin*2,frame.w-box.x+margin-2),h:box.h+margin*2};
  ctx.save();
  ctx.fillStyle='rgba(14,8,14,.62)';
  ctx.beginPath();
  ctx.rect(0,0,frame.w,frame.h);
  ctx.roundRect(target.x,target.y,target.w,target.h,Math.min(18,margin*2));
  ctx.fill('evenodd');
  ctx.restore();
  if(arrow) {
    const width=Math.min(86,frame.w*.23);
    const drift=4*Math.sin(realNow/150);
    paintPlayerArt(ctx,'tutorial-arrow',{x:handBox.x-width+width*.14+drift,
      y:handBox.y+handBox.h*.40-width*.32,w:width,h:width*.64});
  }
  if(handBox)drawGuideTap(env,handBox);
}
function drawGuideTap({ctx,frame,realNow},handBox){
  const beat=(realNow%1050)/1050;
  const down=beat<.29?M(beat/.29):beat<.38?1:beat<.61?1-M((beat-.38)/.23):0;
  const x=Math.min(frame.w*.89,handBox.x+handBox.w*.53);
  const y=handBox.y+handBox.h*.51;
  if(beat>=.29&&beat<.52){
    const ripple=(beat-.29)/.23;
    ctx.save();
    ctx.globalAlpha=.65*(1-ripple);
    ctx.strokeStyle='#fff4be';
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.arc(x,y,3+11*ripple,0,Math.PI*2);
    ctx.stroke();
    ctx.restore();
  }
  const lift=(1-down)*Math.min(9,frame.w*.023);
  zy(ctx,x+lift*.7,y+lift,Math.max(44,frame.w*.12)*(1.09-.09*down));
}
function storyMarkerBox(frame, state, cfg, camera) {
  if (frame.mode!=='house' || !state.storyMarkerTask || state.storyMarkerTask!==Wm(state,cfg)?.id
      || !storyAvailable(state,cfg) || Ff(state) || state.buildStory || state.storyXpPending) return null;
  const guest=O_(frame.w,frame.h,camera);
  const size=Math.max(30,Math.min(54,frame.w*.111));
  return {x:guest.x+guest.w*.56-size/2,y:guest.y-size*.78,w:size,h:size};
}
function drawStoryMarker(env, box) {
  const {ctx,state,cfg,realNow}=env;
  ctx.save();
  const bob=2.5*Math.sin(realNow/145);
  const x=box.x+box.w/2, y=box.y+box.h/2+bob;
  ctx.fillStyle='#ffd45d';
  ctx.strokeStyle='#743b24';
  ctx.lineWidth=2;
  ctx.beginPath();
  ctx.arc(x,y,box.w*.38,0,Math.PI*2);
  ctx.fill();
  ctx.stroke();
  $v(ctx,'!',x,y+1,box.w*.58);
  ctx.restore();
  if(firstStoryGuide(state,cfg))roundedGuide(env,box);
}
function chapterTwoInvite(state, cfg) {
  return state.chapterTwoPending && !state.chapterTwoInviteAcknowledged
    && Wm(state, cfg)?.id === 's2' && storyAvailable(state, cfg);
}
function drawPlayerPanels(env) {
  const {ctx,frame,state,cfg,fx,realNow} = env;
  if(frame.mode==='board' && chapterTwoInvite(state,cfg) && frame.hammer.w && !Ff(state)
     && !env.curtain && !env.chain && !env.warehouse && !frame.showTuner){
    const invite = onboardingBox(frame,'chapter2-invite');
    const designHammer = onboardingBox(frame,'chapter2-hammer');
    const normalScale = frame.hammer.h / designHammer.h;
    const x = frame.hammer.x + (invite.x - designHammer.x) * normalScale;
    const scale = Math.min(normalScale, (frame.w - x - 8) / invite.w);
    if (scale > 0) paintOnboarding(ctx,frame,'chapter2-invite', {
      x, y:frame.counter.y - invite.h * scale, w:invite.w * scale, h:invite.h * scale,
    });
  }
  if(frame.mode==='board'&&frame.firstHammer&&frame.hammer.w&&!Ff(state)&&!env.curtain){
    paintSkin(ctx,'intro-guest',ie(frame,{x:317,y:271,w:257,h:316}));
    // Overlay the counter lip so the character stays behind it.
    paintSkin(ctx,'counter',frame.counter);
    paintHammer(ctx,frame.hammer,realNow,true);
    paintSkin(ctx,'intro-dialogue',ie(frame,{x:586,y:293,w:461,h:222}));
    const scale=T(frame.board);
    for(const [text,x,y,size,color] of [
      ['小西瓜',719,315,36,'#fff'],
      ['店里太乱啦！我们先收拾',832,403,35,'#39669b'],
      ['一下吧！',832,450,35,'#39669b'],
    ]){
      const point=ie(frame,{x,y,w:0,h:0});
      skinText(ctx,text,point.x,point.y,size*scale,color);
    }
  }
  const marker=storyMarkerBox(frame,state,cfg,env.cam);
  if(marker&&!env.profile&&!env.modal&&!env.curtain)drawStoryMarker(env,marker);
  if (frame.mode==='house' && (state.firstStoryReturn||state.kitchenReturnHint) && !state.shopGuide && !state.storyXpPending && !fx.levelFlight && !Ff(state) && !state.buildStory) {
    if (fx.cleaningAt==null || realNow-fx.cleaningAt>=cleaningMs) paintOnboarding(ctx,frame,'arrow',kitchenArrow(frame,realNow));
  }
  if(frame.mode==='board'&&!Ff(state)&&!env.curtain){
    if(state.levelRewardGuide==='claim'&&frame.rewardTray.w&&tf(state).length){
      const tray=frame.rewardTray;
      shadeOnboarding(ctx,frame);
      X(ctx,tray.x,tray.y,tray.w,tray.h,tray.w*.23);
      ctx.fillStyle='#fbfdff';ctx.fill();ctx.lineWidth=Math.max(2,tray.w*.036);ctx.strokeStyle='#40b7f4';ctx.stroke();
      const piece=state.rewards.find(isArchiveReward);
      if(piece)iy(ctx,cfg,piece,{x:tray.x+tray.w*.05,y:tray.y+tray.h*.05,w:tray.w*.9,h:tray.h*.9},1,1,realNow);
      drawRewardDialogue(ctx,frame,'claim');
    }
    if(state.levelRewardGuide==='merge'){
      const pair=archiveTutorialPair(state);
      if(pair){
        const from=Ch(frame,pair.from.row,pair.from.col),to=Ch(frame,pair.to.row,pair.to.col);
        roundedGuide(env,encloseSpotlights([from,to]),null);
        drawRewardDialogue(ctx,frame,'merge',encloseSpotlights([from,to]));
      }
    }
  }
  if(frame.mode==='board'&&state.levelRewardGuide==='produce'&&!Ff(state)&&!env.curtain&&!env.chain){
    const cell=Cd(state).find(({item})=>item.uid===state.rewardProducerTapUid);
    if(cell){
      const box=Ch(frame,cell.row,cell.col);
      roundedGuide(env,box);
      drawSelectionFrame(ctx,H_('selectFrame'),box,{scale:1,opacity:1});
      drawRewardDialogue(ctx,frame,'produce',box);
    }
  }
  if(frame.mode==='board'&&!Ff(state)&&!env.curtain&&!env.modal&&!env.profile&&!env.warehouse&&!env.chain&&!state.levelRewardGuide){
    const welcome=welcomeGuideCell(state);
    if(welcome){
      const stage=welcome.item.welcomeStage;
      if(stage){
        const hourglass=welcomeDockAction(frame);
        roundedGuide(env,ie(frame,hainanUI.detail),null);
        drawOnboardingDialogue(ctx,frame,stage==='free'?'welcome-2':'welcome-1',realNow-(fx.welcomeStageAt??0));
        drawGuideTap(env,hourglass);
      }else{
        const box=Ch(frame,welcome.row,welcome.col);
        roundedGuide(env,box);
        drawOnboardingDialogue(ctx,frame,'welcome-0',realNow-(fx.welcomeStageAt??0),box.y>frame.h*.62?630:undefined);
      }
    }else if(starterRewardHand(state)&&frame.rewardTray.w){
      drawGuideTap(env,frame.rewardTray);
    }
  }
  if(frame.mode==='board'&&state.teaGuide&&!Ff(state)&&!env.curtain&&!env.chain&&!frame.showTuner&&!env.profile&&!env.warehouse&&!state.levelRewardGuide){
    const target=Cd(state).find(({item})=>item.uid===state.teaGuide.uid);
    if(target){
      const details=state.teaGuide.stage==='details';
      const button=details?frame.chainBtn:Ch(frame,target.row,target.col);
      if(button.w){
        roundedGuide(env,button,null);
        drawRewardDialogue(ctx,frame,details?'teaDetails':'teaProduce',button);
        drawGuideTap(env,button);
      }
    }
  }
  if(frame.mode==='board'&&state.phase==='play'&&!Ff(state)&&!env.curtain&&!env.modal&&!env.profile&&!env.warehouse&&!env.chain&&!frame.showTuner
    &&!state.teaGuide&&!state.levelRewardGuide&&!starterRewardHand(state)&&!welcomeGuideCell(state)&&state.smileLesson!=='order'&&(!state.lesson||state.lesson==='free')){
    const clip=frame.orderClip;
    const complete=frame.completes.find((button,index)=>button.w>0&&state.orders[index]&&Lp(state,state.orders[index])
      &&G(clip,button.x+button.w/2,button.y+button.h/2));
    if(complete)drawGuideTap(env,complete);
  }
  if (env.profile) drawProfile(ctx,frame,state,env.profile,_m(cfg,state.level),realNow);
  if (env.warehouse) drawWarehouse(ctx,frame,state.pending,env.warehouse.page,
    (piece,box)=>iy(ctx,cfg,piece,box,1,realNow));
  if(frame.mode==='house'&&state.shopGuide==='entry'&&!Ff(state)&&!state.buildStory&&!fx.levelFlight&&fx.diamondFlightAt==null&&!env.curtain&&!env.profile){
    const box=shopHitBox(frame);
    shadeOnboarding(ctx,frame);
    drawShopEntry(ctx,frame,state,realNow);
    drawOnboardingDialogue(ctx,frame,'shop-intro',Infinity);
    drawGuideTap(env,box);
  }
  if (frame.mode==='house') {
    if (state.buildStory?.taskId==='s1' && state.storyFromHammer) {
      drawHainanStory(ctx,frame,state.buildStory.index+1,realNow-(fx.storyLineAt??0));
    }else if(['s2','s3','s4','s5','s6'].includes(state.buildStory?.taskId)&&state.storyFromHammer){
      drawChapterStory(ctx,frame,state.buildStory.index+1,realNow-(fx.storyLineAt??0),state.buildStory.taskId);
    }
    if (fx.cleaningAt!=null && realNow-fx.cleaningAt<cleaningMs) {
      drawCleaning(ctx,frame,realNow-fx.cleaningAt);
    }
    drawMainTaps(ctx, fx.mainTaps ?? [],realNow);
    if (fx.storyXpStartedAt!=null) drawStoryXp(ctx,frame,state.storyXpPending,realNow-fx.storyXpStartedAt);
  }
}
function Zv(env){
  if(!env.curtain)return;
  const {ctx,frame}=env;
  const {curtain:top,front:bottom}=we();
  if(!top?.naturalWidth||!bottom?.naturalWidth)return;
  const elapsed=Math.max(0,env.curtain.progress*shutterDuration);
  const seam=frame.h/2;
  const scale=Math.max(frame.w/top.naturalWidth,frame.h/(top.naturalHeight+bottom.naturalHeight));
  const width=top.naturalWidth*scale;
  const topHeight=top.naturalHeight*scale;
  const bottomHeight=bottom.naturalHeight*scale;
  const x=(frame.w-width)/2;
  const travel=seam+2;
  let gap=0;
  if(elapsed<shutterCloseMs){
    const t=elapsed/shutterCloseMs;
    gap=travel*(1-t*t);
  }else if(elapsed<shutterCloseMs+shutterReboundMs){
    const t=(elapsed-shutterCloseMs)/shutterReboundMs;
    gap=frame.h*.022*4*t*(1-t);
  }else if(elapsed>shutterCloseMs+shutterHoldMs){
    const t=Math.min(1,(elapsed-shutterCloseMs-shutterHoldMs)/shutterOpenMs);
    gap=travel*ge(t);
  }
  ctx.drawImage(top,x,seam-topHeight-gap+.5,width,topHeight);
  ctx.drawImage(bottom,x,seam+gap-.5,width,bottomHeight);
}
function X(e,t,n,r,i,a){let o=Math.max(0,Math.min(a,r/2,i/2));e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+r,n,t+r,n+i,o),e.arcTo(t+r,n+i,t,n+i,o),e.arcTo(t,n+i,t,n,o),e.arcTo(t,n,t+r,n,o),e.closePath()}function Z(e,t,n,r,i,a,o=`center`,s=`middle`,c=600){e.fillStyle=a,e.font=`${c} ${Math.round(i)}px ${Yv}`,e.textAlign=o,e.textBaseline=s,e.fillText(t,n,r)}function Qv(e,t,n,r,i=500){e.font=`${i} ${Math.round(r)}px ${Yv}`;let a=[];for(let r of t.split(`
`)){let t=``;for(let i of r){let r=t+i;e.measureText(r).width>n&&t?(a.push(t),t=i):t=r}a.push(t)}return a}function Q(e,t,n,r){t.w<=0||(X(e,t.x,t.y,t.w,t.h,10),e.fillStyle=r===`primary`?Y.danger:r===`gold`?`#f6e7c2`:Y.white,e.fill(),e.lineWidth=1.5,e.strokeStyle=r===`primary`?Y.danger:Y.ink,e.stroke(),Z(e,n,t.x+t.w/2,t.y+t.h/2,Math.min(16,t.h*.42),r===`primary`?Y.white:Y.ink))}function $v(e,t,n,r,i){e.font=`700 ${Math.round(i)}px ${Yv}`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=Math.max(2,i*.16),e.strokeStyle=`rgba(255,250,243,0.94)`,e.strokeText(t,n,r),e.fillStyle=Y.ink,e.fillText(t,n,r)}function ey(e,t,n,r,i){if(t>=6){e.beginPath(),e.arc(n,r,i,0,Math.PI*2),e.fill(),e.lineWidth=3,e.strokeStyle=Y.gold,e.stroke();return}let a=[3,4,4,5,6][t-1]??4,o=t===3?Math.PI/4:-Math.PI/2;e.beginPath();for(let t=0;t<a;t++){let s=o+t*2*Math.PI/a,c=n+Math.cos(s)*i,l=r+Math.sin(s)*i;t===0?e.moveTo(c,l):e.lineTo(c,l)}e.closePath(),e.fill()}function ty(box, placement) { return pieceRect(box, placement, ga) }function ny(e,t){let n=e.economy.potionScales??[.7,.77,.85,.92,1];return sa*(n[Math.min(n.length,Math.max(1,t))-1]??1)}function ry(ctx,image,box,scale){
 if(!image.naturalWidth||!image.naturalHeight)return;
 const bounds=pa(image);
 const crop=Math.max(bounds.w,bounds.h)>=.12?bounds:{x:0,y:0,w:1,h:1};
 const sourceWidth=crop.w*image.naturalWidth;
 const sourceHeight=crop.h*image.naturalHeight;
 const fit=scale*Math.min(box.w/sourceWidth,box.h/sourceHeight);
 if(!Number.isFinite(fit)||fit<=0)return;
 const w=sourceWidth*fit,h=sourceHeight*fit;
 ctx.drawImage(image,crop.x*image.naturalWidth,crop.y*image.naturalHeight,sourceWidth,sourceHeight,
   box.x+(box.w-w)/2,box.y+(box.h-h)/2,w,h);
}function iy(ctx,cfg,piece,cell,scale,alpha,now,unlimited=false){
  paintStandardPiece(ctx,cfg,piece,cell,scale,alpha,now,unlimited);
  ctx.save();
  ctx.globalAlpha*=alpha;
  const x=cell.x+cell.w/2,y=cell.y+cell.h*.4;
  ctx.translate(x,y);
  ctx.scale(scale,scale);
  ctx.translate(-x,-y);
  paintPieceCrown(ctx,cfg,piece,cell);
  ctx.restore();
}
function paintStandardPiece(e,t,n,r,i,a,o,s=!1){let c=r.x+r.w/2,l=r.y+r.h*.4;if(e.save(),e.globalAlpha=a,e.translate(c,l),e.scale(i,i),e.translate(-c,-l),n.kind!==`chest`&&paintResource(e,resourceKey(n),r)){e.restore();return}if(n.kind===`product`&&n.line===`dog`&&!suppliedItems.dog?.[n.level]){let t=`狗`;X(e,r.x+4,r.y+r.h*.22,r.w-8,r.h*.42,6),e.fillStyle=`#8a5a32`,e.fill(),Z(e,t,c,l,Math.max(11,r.w*.22),`#fff6e4`);let i=Math.max(12,r.w*.28);X(e,r.x+r.w-i-2,r.y+2,i,i*.72,4),e.fillStyle=`rgba(42,33,24,0.82)`,e.fill(),Z(e,String(n.level),r.x+r.w-i/2-2,r.y+i*.36+2,i*.5,`#fff6e4`),e.restore();return}if(n.kind===`product`&&n.line===`coin`&&drawPaperCoin(e,r,n.level)){e.restore();return}if(n.kind===`producer`&&paintProducerSprite(e,n.producerId,n.level,r)){e.restore();return}let u=n.kind===`product`||n.kind===`producer`?n:null,d=u?wa(u.line,u.level):null;if(d&&u){const placement=n.kind===`product`?suppliedItems[u.line]?.[u.level]:null;if(placement&&Ey(e,d,r,placement)){e.restore();return}ry(e,d,r,sa);let t=Math.max(12,r.w*.28);X(e,r.x+r.w-t-2,r.y+2,t,t*.72,4),e.fillStyle=`rgba(42,33,24,0.82)`,e.fill(),Z(e,String(u.level),r.x+r.w-t/2-2,r.y+t*.36+2,t*.5,`#fff6e4`)}else if(n.kind===`product`){let i=r.w*(.16+n.level*.045);e.fillStyle=Rd(t,n.line),ey(e,n.level,c,l+r.h*.08,i),$v(e,String(n.level),c,l+r.h*.08,i*.92)}else if(n.kind===`producer`){let i=r.w*.12,a={x:r.x+i,y:r.y+i,w:r.w-i*2,h:r.h-i*2};X(e,a.x,a.y,a.w,a.h,8),e.fillStyle=`#d9d3cc`,e.fill(),e.lineWidth=3,e.strokeStyle=Rd(t,n.line),e.stroke(),$v(e,String(n.level),c,l+r.h*.05,Math.max(16,r.w*.32)),!s&&n.charges<=0&&n.cooldownUntil>o&&Z(e,ft(n.cooldownUntil-o),c,r.y+r.h*.82,Math.max(9,r.w*.14),Y.danger)}else if(n.kind===`potion`){let i=ca(n.tier);i&&ry(e,i,r,ny(t,n.tier))}else if(n.kind===`gem`){let i=Nd(t,n.tier),a=r.w*(.16+n.tier*.04);e.fillStyle=`#d23b62`,ey(e,n.tier+2,c,l,a),$v(e,String(i),c,l,a*.7),Z(e,`钻石`,c,r.y+r.h*.84,Math.max(10,r.w*.14),Y.ink)}else if(n.kind===`chest`){let t=H_(`chestIcon`);if(!paintResource(e,resourceKey(n),r)&&t?.naturalWidth)ry(e,t,r,.9);let i=n.drops?.length??5,a=Math.max(14,r.w*.3);if(X(e,r.x+r.w-a-1,r.y+2,a,a*.72,4),e.fillStyle=`rgba(42,33,24,0.82)`,e.fill(),Z(e,String(i),r.x+r.w-a/2-1,r.y+a*.36+2,a*.46,`#fff6e4`),n.box===`welcome`&&n.readyAt&&n.readyAt>o){let t=ft(n.readyAt-o),i=r.w*.72,a=Math.max(14,r.h*.22);X(e,c-i/2,r.y+2,i,a,4),e.fillStyle=`rgba(42,24,12,0.88)`,e.fill(),Z(e,t,c,r.y+2+a/2,Math.max(9,r.w*.16),`#fffaf2`)}}else if(n.kind===`rewardBox`){let t=n.box===`purple`?`#7a4ea3`:`#e07a3d`,i=n.box===`purple`?`紫盒`:`购物袋`,a=r.w*.58;X(e,c-a/2,l-a/2,a,a,6),e.fillStyle=t,e.fill(),Z(e,i,c,l,Math.max(10,r.w*.16),Y.white),n.drops&&Z(e,`×${n.drops.length}`,c,r.y+r.h*.84,Math.max(10,r.w*.14),Y.ink)}e.restore()}function ay(e){d_().draw(e.ctx,e.frame.w,e.frame.h,e.realNow,e.cfg)}var oy=new Map;function $(e,t,n){if(n.w<=0||n.h<=0)return;let r=H_(t);!r||(r.naturalWidth||0)<=0||e.drawImage(r,n.x,n.y,n.w,n.h)}var sy={ajiang:{x:28,y:-255,w:227,h:260,coinY:-122},ghost:{x:12,y:-257,w:244,h:266,coinY:-113},mengpo:{x:-4,y:-264,w:269,h:320,coinY:-113},jin:{x:5,y:-239,w:272,h:288,coinY:-122},liuyan:{x:44,y:-251,w:222,h:267,coinY:-113},xiaotao:{x:16,y:-251,w:258,h:266,coinY:-113},zhongkui:{x:-3,y:-264,w:294,h:301,coinY:-122}};function cy(e,t){let n=e.fx.orderSlide;return!n||t<n.index?0:(1-(1-(1-Math.min(1,(e.realNow-n.start)/Math.max(1,n.dur)))**3))*e.frame.orderPitch}function ly(e,t){return t?{...e,x:e.x+t}:e}function uy(e,t,n,r,i,a=.07){let o=H_(t);if(!o||r<=0||i<=0||(o.naturalWidth||0)<=0)return;let s=o.naturalWidth||1,c=o.naturalHeight||1,l=Math.max(8,Math.min(Math.floor(s*a),Math.floor(s/2)-4)),u=l/c*r;e.drawImage(o,0,0,l,c,-u-2,n,u,r),e.drawImage(o,l,0,s-l*2,c,-2,n,i+4,r),e.drawImage(o,s-l,0,l,c,i+2,n,u,r)}function paintMergeBackground(ctx,key,box,verticalAnchor){
 const img=H_(key);
 if(!img?.naturalWidth||!img.naturalHeight||box.w<=0||box.h<=0)return;
 const scale=Math.max(box.w/img.naturalWidth,box.h/img.naturalHeight);
 const sw=Math.min(img.naturalWidth,box.w/scale),sh=Math.min(img.naturalHeight,box.h/scale);
 ctx.drawImage(img,(img.naturalWidth-sw)/2,(img.naturalHeight-sh)*verticalAnchor,sw,sh,box.x,box.y,box.w,box.h);
}
function paintMergeIcon(ctx,key,box){
 const img=H_(key);
 if(!img?.naturalWidth||!img.naturalHeight||box.w<=0||box.h<=0)return;
 const scale=Math.min(box.w/img.naturalWidth,box.h/img.naturalHeight);
 const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
 ctx.drawImage(img,box.x+(box.w-w)/2,box.y+(box.h-h)/2,w,h);
}
function hainanOrderSlot(count,index){
  const slots=count===1?[133]:count===2?[71,193]:[32,134,236];
  const size=count===3?100:115;
  return {x:slots[index]??slots.at(-1),y:-15,w:size,h:size};
}
const guestExitMs=360;
const guestPlacements=[
  [13,308,205,278],[4,272,277,374],[-8,269,289,344],[-24,266,316,380],
  [17,273,235,333],[10,270,237,324],[28,273,245,313],[14,254,294,361],[25,277,227,304],
];
function guestNumber(order){
  if(order.earlyNo===1||order.id==='e1'||order.scripted&&!order.earlyNo)return 0;
  if(order.earlyNo)return 1+(Math.max(2,order.earlyNo)-2)%8;
  let hash=0;
  for(const char of String(order.id))hash=(hash*31+char.charCodeAt(0))>>>0;
  return 1+hash%8;
}
function guestBox(order,slot,scale){
  const [x,y,w,h]=guestPlacements[guestNumber(order)];
  return {x:slot.x+x*scale,y:slot.y+(y-555)*scale,w:w*scale,h:h*scale};
}
function drawGuest(ctx,order,slot,scale){
  paintSkin(ctx,'guest-'+guestNumber(order),guestBox(order,slot,scale));
}
function drawStaticGuests(env, onlyIndex){
  const {ctx,frame,state,fx,realNow}=env;
  const exits=(fx.guestExits??[]).filter(exit=>realNow-exit.startedAt<guestExitMs);
  fx.guestExits=exits;
  const scale=T(frame.board);
  ctx.save();
  ctx.beginPath();
  const counter=ie(frame,{x:0,y:578,w:1080,h:0}).y;
  const top=ie(frame,{x:0,y:0,w:1080,h:0}).y;
  ctx.rect(frame.orderClip.x,top,frame.orderClip.w,counter-top);
  ctx.clip();
  const guests=state.orders.flatMap((order,index)=>{
    const slot=frame.tableSlots[index];
    return slot&&(onlyIndex==null||index===onlyIndex)&&!exits.some(exit=>exit.index===index)
      ? [{order,index,slot}] : [];
  });
  for(const {order,index,slot} of guests){
    paintReadyOrderGlow(ctx,guestBox(order,slot,scale),orderReadyAge(env,order));
  }
  for(const {order,index,slot} of guests){
    drawGuest(ctx,order,slot,scale);
  }
  for(const exit of exits){
    if(onlyIndex!=null&&onlyIndex!==exit.index)continue;
    const age=Math.max(0,(realNow-exit.startedAt)/guestExitMs);
    const size=1-.42*age;
    const box=guestBox(exit.order,exit.slot,exit.scale);
    const origin=box.x+box.w/2;
    ctx.save();
    ctx.translate(origin,counter+box.h*.93*age*age);
    ctx.scale(size,size);
    ctx.translate(-origin,-counter);
    drawGuest(ctx,exit.order,exit.slot,exit.scale);
    ctx.restore();
  }
  ctx.restore();
}
function dy(env){
  const {ctx,frame}=env;
  paintSkin(ctx,'dining-room',ie(frame,{x:0,y:0,w:1080,h:579}));
  if(!frame.firstHammer)drawStaticGuests(env);
  paintSkin(ctx,'counter',frame.counter);
  paintSkin(ctx,'wood',ie(frame,{x:0,y:756,w:1080,h:1584}));
  paintSkin(ctx,'board',ie(frame,hainanUI.mergeBoard));
  paintSkin(ctx,'stash',frame.pendingBtn);
  paintSkin(ctx,'build',frame.houseBtn);
  fy(env);
}
function drawShopEntry(ctx,frame,state,now){
  if(state.level<3)return;
  paintSkin(ctx,'shop',frame.shopBtn);
  if(shopOffers.some(offer=>offer.price===0&&shopAvailable(state,offer.key,now))){
    paintSkin(ctx,'shop-alert',ie(frame,{x:986,y:148,w:41,h:43}));
  }
}
function drawHainanHud(env){
  const {ctx,frame,state,cfg,realNow}=env;
  const scale=frame.avatarSlot.w/hainanUI.levelBase.w;
  const draw=(name,x,y,w,h)=>paintSkin(ctx,name,ie(frame,{x,y,w,h}));
  paintSkin(ctx,'avatar',frame.avatarSlot);
  const star=ie(frame,{x:30,y:203,w:56,h:55});
  paintSkin(ctx,'star',star);
  const progress=Math.max(0,Math.min(1,state.xp/_m(cfg,state.level)));
  ctx.save();
  ctx.beginPath();
  ctx.rect(star.x,star.y+star.h*(1-progress),star.w,star.h*progress);
  ctx.clip();
  paintSkin(ctx,'star-fill',star);
  ctx.restore();
  skinText(ctx,String(state.level),star.x+star.w*.49,star.y+star.h*.54,32*scale,'#fff','#214b79');
  for(const [name,slot,icon,value] of [
    ['energy',frame.energySlot,[190,169,58,71],state.energy],
    ['coin',frame.coinSlot,[410,169,88,73],Math.max(0,state.coins-env.fx.incoming)],
    ['gem',frame.gemSlot,[697,170,71,63],state.gems],
  ]){
    ctx.save();
    X(ctx,slot.x,slot.y,slot.w,slot.h,slot.h*.48);
    ctx.fillStyle='rgba(74,46,9,.78)';
    ctx.fill();
    ctx.strokeStyle='#bb8f3c';
    ctx.lineWidth=3.4*scale;
    ctx.stroke();
    ctx.restore();
    draw(name,...icon);
    skinText(ctx,String(value),slot.x+slot.w-12*scale,slot.y+slot.h*.52,37*scale,'#fff',null,'right');
  }
  paintSkin(ctx,'plus',frame.energyPlus);
  if(state.level>=3)paintSkin(ctx,'plus',frame.gemPlus);
  if(frame.mode==='board')$(ctx,W_(1),frame.multBtn);
  drawShopEntry(ctx,frame,state,realNow);
}
function fy(env){
  const previous=mergeArtActive;
  mergeArtActive=true;
  try{drawHainanHud(env)}finally{mergeArtActive=previous}
}
function py(e){let{ctx:t,frame:n}=e;n.tuneBtn.w>0&&n.mode===`board`&&(X(t,n.tuneBtn.x,n.tuneBtn.y,n.tuneBtn.w,n.tuneBtn.h,6),t.fillStyle=`rgba(255,250,243,0.72)`,t.fill(),Z(t,`调`,n.tuneBtn.x+n.tuneBtn.w/2,n.tuneBtn.y+n.tuneBtn.h/2,11,Y.soft))}function shopHitBox(frame){
  const box=frame.shopBtn;
  const scale=box.w/91;
  return {x:box.x,y:box.y-11*scale,w:106*scale,h:95*scale};
}
function drawShopTile(env,offer){
 const {ctx,frame,state,realNow}=env;
 const box=onboardingBox(frame,'shop-'+offer.key);
 paintOnboarding(ctx,frame,'shop-'+offer.key,box);
 const stock=shopAvailable(state,offer.key,realNow)?1:0;
 Z(ctx,'剩余：'+stock,box.x+box.w/2,box.y+box.h*.57,box.w*.091,'#fffaf2');
 if(!stock){
   X(ctx,box.x+box.w*.12,box.y+box.h*.70,box.w*.76,box.h*.24,box.h*.11);
   ctx.fillStyle='#85796c';ctx.fill();
   Z(ctx,'已领取',box.x+box.w/2,box.y+box.h*.82,box.w*.13,'#fff');
 }
}
function my(env){
 const {ctx,frame,state,realNow}=env;
 shadeOnboarding(ctx,frame,.52);
 const card=kh(frame);
 paintOnboarding(ctx,frame,'shop-panel');
 for(const offer of shopOffers)drawShopTile(env,offer);
 const refresh=onboardingBox(frame,'shop-refresh');
 paintOnboarding(ctx,frame,'shop-refresh',refresh);
 const midnight=new Date(realNow);midnight.setHours(24,0,0,0);
 const mins=Math.max(0,Math.ceil((midnight-realNow)/60000));
 Z(ctx,`刷新时间：${Math.floor(mins/60)}时${mins%60}分`,refresh.x+refresh.w/2,refresh.y+refresh.h*.50,refresh.h*.53,'#fff');
 paintOnboarding(ctx,frame,'close',card.close);
 if(state.shopReceipt){
   shadeOnboarding(ctx,frame,.60);
   paintOnboarding(ctx,frame,'shop-success');
   if(state.shopReceipt==='free'){
     ctx.save();
     ctx.shadowColor='#ffdf45';ctx.shadowBlur=frame.w*.064;
     paintOnboarding(ctx,frame,'shop-success-item');
     ctx.restore();
   }
   else {
     const prize=shopOffers.find(offer=>offer.key===state.shopReceipt);
     if(prize)paintLevelReward(ctx,env.cfg,prize,designBox(frame,415,1040,250,250),realNow);
   }
   const prompt=designBox(frame,540,1720,0,0);
   Z(ctx,'点击任意位置继续',prompt.x,prompt.y,Math.min(21,frame.w*.05),'#fff');
 }else if(state.shopGuide==='claim'&&shopAvailable(state,'free',realNow)){
   const box=onboardingBox(frame,'shop-free');
   roundedGuide(env,box,null);
   drawOnboardingDialogue(ctx,frame,'shop-tutorial',Infinity);
   drawGuideTap(env,{...box,y:box.y+box.h*.61,h:box.h*.32});
 }
}
function hy(e){let{ctx:t,frame:n,cfg:r,state:i}=e,a=Ah(n),o=i.detailLine,s=r.items.lines.find(e=>e.id===o);t.fillStyle=`rgba(28,22,16,0.45)`,t.fillRect(0,0,n.w,n.h),X(t,a.x,a.y,a.w,a.h,14),t.fillStyle=`#fff8ec`,t.fill(),Z(t,`哇！新的饮料机！`,a.x+a.w/2,a.y+28,18,`#9c2f2f`),Z(t,`看看里面有什么吧`,a.x+a.w/2,a.y+52,13,`#6f6254`),(s?.levels??[]).forEach((e,n)=>{let r=a.y+78+n*28;r>a.y+a.h-24||Z(t,`${e.level}  ${e.name}`,a.x+18,r,14,`#2a2118`,`left`)}),Z(t,`点外面关掉`,a.x+a.w/2,a.y+a.h-18,12,`#6f6254`)}function gy(e){let t=e.buried;return t.kind===`product`?{uid:`buried`,kind:`product`,line:t.line,level:t.level}:t.kind===`producer`?{uid:`buried`,kind:`producer`,producerId:t.id,line:t.id,level:t.level,charges:0,cooldownUntil:0}:t.kind===`potion`?{uid:`buried`,kind:`potion`,tier:t.tier}:t.kind===`gem`?{uid:`buried`,kind:`gem`,tier:t.tier}:null}function _y(e){if(e.frame.hint.h<=0||!e.hintText)return;let{ctx:t,frame:n}=e;Z(t,e.hintText,n.w/2,n.hint.y+n.hint.h/2,14,Y.ink)}function vy(e,t,n){return Ch(e,t,n)}function yy(ctx,cell){
  ctx.save();
  ctx.fillStyle='#5DADF4';
  ctx.fillRect(cell.x,cell.y,cell.w,cell.h);
  ctx.restore();
}function by(e,t,n,r,i){let a=H_(`orderTick`);if(!a||(a.naturalWidth||0)<=0)return;let o=Jv(t,n,r,i);e.drawImage(a,o.image.x,o.image.y,o.image.w,o.image.h)}function Sy(e){let t=new Set;e.drag&&!e.drag.pending&&t.add(`${e.drag.row},${e.drag.col}`);for(let n of e.flyers)for(let e of n.hide)t.add(`${e.row},${e.col}`);return t}var wy={food:`food`,bev:`bev`,toy:`toy`,bed:`bed`,boat:`fish`,plant:`plant`,net:`fish`,piggy:`coin`};function Ty(e){let t=e.buried;return t.kind===`product`?{uid:`buried`,kind:`product`,line:t.line,level:t.level}:t.kind===`producer`?{uid:`buried`,kind:`producer`,producerId:t.id,line:wy[t.id]??t.id,level:t.level,charges:1,cooldownUntil:0}:t.kind===`potion`?{uid:`buried`,kind:`potion`,tier:t.tier}:t.kind===`gem`?{uid:`buried`,kind:`product`,line:`gemline`,level:t.tier}:t.kind===`coin`?{uid:`buried`,kind:`product`,line:t.line??`coin`,level:t.level??1}:null}function Ey(e,t,n,r,i=`center`){if((t.naturalWidth||0)<=0)return!1;if(suppliedPlacementSet.has(r)){const p=ty(n,r);return e.drawImage(t,p.x,p.y,p.w,p.h),!0}let a=n.w*r.w,o=n.h*r.h,s=i===`offset`?n.x+n.w*r.x:n.x+(n.w-a)/2,c=i===`offset`?n.y+n.h*r.y:n.y+(n.h-o)/2;return e.drawImage(t,s,c,a,o),!0}function Dy(e,t,n){let r=va(`food`,t),i=wa(`food`,t);return!!(r&&i&&Ey(e,i,n,r,`offset`))}function Oy(e,t,n,r,i){let a=n.buried;if(a.kind===`product`){let t=va(a.line,a.level),n=wa(a.line,a.level);if(t&&n&&Ey(e,n,r,t,a.line===`food`?`offset`:`center`))return}if(a.kind===`producer`&&paintProducerSprite(e,a.id,a.level,r))return;let o=Ty(n);o&&iy(e,t,o,r,1,1,i)}function orderReadyAge(env, order) {
  const start = env.fx.readyOrders.get(order.id);
  return start == null ? null : env.realNow - start;
}
function drawReadyButton(env, order, box, art = 'done') {
  const age = orderReadyAge(env, order);
  if (age == null || !box?.w) return;
  const ctx = env.ctx;
  ctx.save();
  ctx.translate(box.x + box.w / 2, box.y + box.h / 2);
  const scale = readyButtonScale(age);
  ctx.scale(scale, scale);
  (art==='done'?paintSkin:$)(ctx,art,{x:-box.w/2,y:-box.h/2,w:box.w,h:box.h});
  ctx.restore();
}
function ky(env, onlyIndex){
  const {ctx,frame,state,cfg,realNow}=env;
  if(frame.mode!=='board'||frame.firstHammer)return;
  ctx.save();
  clipOrderStrip(ctx,frame);
  state.orders.forEach((order,index)=>{
    if (onlyIndex != null && index !== onlyIndex) return;
    const card=frame.tableSlots[index];
    if(!card)return;
    const scale=card.w/hainanUI.orderCard.w;
    const region=(x,y,w,h)=>({x:card.x+x*scale,y:card.y+y*scale,w:w*scale,h:h*scale});
    const exposure=(card.x+card.w/2)/frame.w+.19;
    paintSkin(ctx,'tray-shadow',region(-9,60,361,68));
    paintSkin(ctx,'tray',card);
    const reward=Vp(order,cfg);
    const badge=frame.orderRewards[index];
    paintSkin(ctx,'order-price',badge);
    paintSkin(ctx,'order-coin',region(223,-56,43,36));
    skinText(ctx,`+${reward.coins}`,badge.x+66*scale,badge.y+badge.h/2,33*scale,'#fff1d8','#315a82','left');
    if(reward.smiles>0){
      $(ctx,'smileOrder',region(94,-56,44,36));
      Z(ctx,`+${reward.smiles}`,card.x+141*scale,badge.y+badge.h/2,31*scale,'#fff1d8','left','middle',800);
    }
    const cells=order.slots.map((_,slotIndex)=>
      frame.orderIcons.find(entry=>entry.order===index&&entry.slot===slotIndex)?.rect);
    for(const cell of cells){
      if(cell)drawTableItemShadow(ctx,cell,realNow);
    }
    order.slots.forEach((item,slotIndex)=>{
      const cell=cells[slotIndex];
      if(!cell)return;
      const sprite=wa(item.line,item.level);
      const piece={kind:'product',line:item.line,level:item.level};
      drawSunlitSprite(ctx,cell,exposure,realNow,layer=>{
        if(paintResource(layer,resourceKey(piece),cell)||!sprite?.naturalWidth||!sprite.naturalHeight)return;
        // Tray artwork uses the full transparent sprite, including its edges.
        const fit=.85*Math.min(cell.w/sprite.naturalWidth,cell.h/sprite.naturalHeight);
        const w=sprite.naturalWidth*fit,h=sprite.naturalHeight*fit;
        layer.drawImage(sprite,cell.x+(cell.w-w)/2,cell.y+(cell.h-h)/2,w,h);
      });
      paintPieceCrown(ctx,cfg,piece,cell);
      if(fp(state,order,slotIndex,env.orderCounts))paintSkin(ctx,'check',{x:cell.x+cell.w*.12,y:cell.y+cell.h*.28,w:cell.w*.83,h:cell.h*.67});
    });
  });
  state.orders.forEach((order,index)=>{
    if (onlyIndex != null && index !== onlyIndex) return;
    const box=frame.completes[index];
    if(box?.w)drawReadyButton(env,order,box);
  });
  ctx.restore();
}
function paintProducerSprite(ctx,id,level,cell) {
  if(id==='piggy'&&paintResource(ctx,'piggy',cell))return true;
  const image=Ca(id,level), placement=xa(id,level);
  if(!image?.naturalWidth||!placement)return false;
  const box=ty(cell,placement);
  ctx.drawImage(image,box.x,box.y,box.w,box.h);
  return true;
}
function maxPieceLevel(cfg,item) {
  if (item.kind==='producer') return item.producerId==='piggy' ? 1 : jd(cfg,item.producerId);
  if (item.kind==='product') return sf(cfg,item.line);
  if (item.kind==='potion') return cfg.items.potions.length;
  if (item.kind==='gem') return cfg.items.gems.length;
  if (item.kind==='chest' && resourceKey(item)) return 1;
  return Infinity;
}
function paintPieceCrown(ctx,cfg,item,cell) {
  const level=item.level??item.tier??1;
  if (item.tag!=='bubble' && level===maxPieceLevel(cfg,item)) paintResource(ctx,'crown',cell);
}
function paintBoardPiece(ctx, cfg, item, box, artBox, scale, now, unlimited, crown = true) {
  drawAtScale(ctx, artBox, scale, () => {
    if (item.kind==='producer' && paintProducerSprite(ctx,item.producerId,item.level,artBox)) {
      if(crown)paintPieceCrown(ctx,cfg,item,box);
      return;
    }
    const placement=item.kind==='product' && !resourceKey(item) ? va(item.line,item.level) : null;
    const sprite=placement&&wa(item.line,item.level);
    if (sprite&&Ey(ctx,sprite,artBox,placement,item.line==='food'?'offset':'center')) {
      if(crown)paintPieceCrown(ctx,cfg,item,box);
      return;
    }
    if(crown)iy(ctx,cfg,item,box,1,1,now,unlimited);
    else paintStandardPiece(ctx,cfg,item,box,1,1,now,unlimited);
  });
}
function coveredPieceBox(cell) {
  return {x:cell.x+cell.w*.05,y:cell.y+cell.h*.05,w:cell.w*.9,h:cell.h*.9};
}
function halfCoveredPieceBox(cell, buried) {
  const placement=buried.kind==='producer'?xa(buried.id,buried.level):va(buried.line,buried.level);
  if(!placement)return cell;
  const extent=Math.max(placement.w,placement.h);
  if(extent<=0)return cell;
  const scale=Math.max(.74,Math.min(.82,extent))/extent;
  const w=cell.w*scale,h=cell.h*scale;
  return {
    x:cell.x+cell.w*.5-(placement.x+placement.w/2)*w,
    y:cell.y+cell.h*.46-(placement.y+placement.h/2)*h,
    w,h
  };
}
function idleMergePair(env){
  const {state,showMergeHint,frame,fx,cfg}=env;
  if(!showMergeHint||frame.mode!=='board'||state.lesson&&state.lesson!=='free'||state.smileLesson==='order'||env.curtain||env.chain||env.modal||env.profile||env.warehouse||fx.drag||fx.pops.length)return null;
  if(state.levelRewardGuide==='merge'){
    const pair=archiveTutorialPair(state);
    return pair?[pair.from,pair.to]:null;
  }
  const cells=Cd(state).filter(({row,col})=>!V(state,row,col));
  for(const lock of state.locks){
    if(lock.veil!=='half'||lock.cover==='gift'||lock.buried.kind!=='producer'||state.board[lock.row][lock.col])continue;
    const from=cells.find(({item})=>item.kind==='producer'&&item.producerId===lock.buried.id&&item.level===lock.buried.level&&item.level<jd(cfg,item.producerId));
    if(from)return [from,lock];
  }
  const unlock=vh(state).find(({from})=>state.board[from.row][from.col]?.tag!=='bubble');
  if(unlock)return [unlock.from,unlock.to];
  for(let a=0;a<cells.length;a++){
    const from=cells[a];
    const to=cells.slice(a+1).find(other=>lf(from.item,other.item,
      from.item.kind==='product'?sf(cfg,from.item.line):from.item.kind==='producer'?jd(cfg,from.item.producerId):of));
    if(to)return [from,to];
  }
  return null;
}
function paintIdleNudge(ctx,cell,row,col,partner,cue,paint){
  if(!partner||cue<=.001){paint();return;}
  const distance=Math.hypot(partner.col-col,partner.row-row);
  ctx.save();
  ctx.beginPath();ctx.rect(cell.x,cell.y,cell.w,cell.h);ctx.clip();
  ctx.translate((partner.col-col)/distance*cell.w*.06*cue,(partner.row-row)/distance*cell.h*.06*cue);
  drawAtScale(ctx,cell,1+.08*cue,paint);
  ctx.restore();
}
function Ay(e){let{ctx:t,frame:n,state:r,cfg:i,realNow:a,animNow:o,fx:s}=e;if(n.board.cell<=0)return;
const hint=idleMergePair(e);
const hintKey=hint?.map(({row,col})=>`${row},${col}:${r.board[row][col]?.uid??'covered'}`).join('|');
if(s.idleMergeHint?.key!==hintKey)s.idleMergeHint=hintKey?{key:hintKey,started:a}:null;
const nudgeMs=720, pauseMs=1000, burstMs=3*nudgeMs;
const hintAge=(a-(s.idleMergeHint?.started??a))%(burstMs+pauseMs);
const cue=hintAge<burstMs?Math.sin(Math.PI*(hintAge%nudgeMs)/nudgeMs)**2:0;
let c=i.boardTheme,l=Sy(s),d=Bp(r),f=new Set(d.check),p=new Set(d.ready),m=new Set(yh(r).map(e=>`${e.row},${e.col}`)),h=n.mode===`board`,readyBadges=[];if(!h){let e=n.orderClip.h>0?n.orderClip.y+n.orderClip.h:n.hud.y+n.hud.h,r=n.dock.h>0?n.dock.y:n.h;t.fillStyle=c.mat,t.fillRect(0,e,n.w,Math.max(0,r-e))}for(let d=0;d<9;d++)for(let g=0;g<7;g++){let _=vy(n,d,g),v=`${d},${g}`,y=Math.max(6,(_.w-4)*.18);h||(X(t,_.x+2,_.y+2,_.w-4,_.h-4,y),t.fillStyle=(d+g)%2==0?c.cellLight:c.cellDark,t.fill(),t.lineWidth=1,t.strokeStyle=c.cellLine,t.stroke()),p.has(v)&&!l.has(v)&&yy(t,_);let x=V(r,d,g),S=r.board[d][g],ee=Md(r,i);const vortex=s.mergeVortices.get(v);
if(vortex)drawMergeVortex(t,_,Math.max(0,a-vortex.birth),vortexOpenness(vortex,a));if(x&&!S){if(x.cover===`gift`){let e=gy(x);e&&iy(t,i,e,_,1,.45,a),t.fillStyle=`rgba(180,140,60,0.45)`,X(t,_.x+3,_.y+3,_.w-6,_.h-6,6),t.fill();let n=x.giftUntil==null?0:x.giftUntil-a;Z(t,x.giftUntil==null?`礼物`:n>0?ft(n):`可开`,_.x+_.w/2,_.y+_.h*.72,Math.max(9,_.w*.16),Y.ink)}else {
  const cell=coveredPieceBox(oe(n.board,T(n.board),d,g));
  const half=x.veil==='half';
  const hopping=s.crateBreaks?.some(spot=>spot.row===d&&spot.col===g&&a-spot.at<crateHopMs);
  if(!hopping){
    const partner=half&&hint?.[1].row===d&&hint[1].col===g?hint[0]:null;
    if(half)paintIdleNudge(t,_,d,g,partner,cue,()=>Oy(t,i,x,halfCoveredPieceBox(cell,x.buried),a));
    drawCrateCover(t,cell,d,g,half);
  }
}if(m.has(v)){let e=Math.max(0,Math.min(1,i.economy.lockPulse||0)),n=.5+.5*Math.sin(a/540);t.lineWidth=2.4+e*2.4*n,t.strokeStyle=`rgba(44,122,88,${.55+.4*e*n})`,X(t,_.x+2,_.y+2,_.w-4,_.h-4,6),t.stroke()}continue}if(!S||l.has(v))continue;let C=s.pops.find(e=>e.row===d&&e.col===g&&(!e.merge||e.resultUid===S.uid)),w=C?(C.merge?mergePose(o-C.birth,C.motion).resultScale:_e(o-C.birth,C.dur)):1;if(C&&!C.merge){let e=o-C.birth,n=Math.max(0,1-e/160);n>0&&(t.beginPath(),t.fillStyle=`rgba(255,250,243,${n*.7})`,t.arc(_.x+_.w/2,_.y+_.h*.4,_.w*.28,0,Math.PI*2),t.fill())}const tap = s.pieceTaps.get(S.uid)
const producer = S.kind === 'producer'
const scale = C ? w : tap ? pieceTapScale(a - tap.started, tap.from) : S.kind==='chest'&&S.box==='energy' ? 1+.035*Math.sin(a/290) : 1
if (scale > 0) {
  const art=oe(n.board,T(n.board),d,g);
  const partner=hint?.[0].row===d&&hint[0].col===g?hint[1]:hint?.[1].row===d&&hint[1].col===g?hint[0]:null;
  const crown=!!s.drag||e.selected?.row!==d||e.selected?.col!==g;
  paintIdleNudge(t,_,d,g,C||tap?null:partner,cue,()=>{
    paintBoardPiece(t,i,S,_,art,scale,a,ee&&producer,crown);
  });
}
if(scale<=0)continue;
if(S.kind===`product`&&S.tag===`bubble`)(t.beginPath(),t.strokeStyle=`rgba(120,190,230,0.95)`,t.lineWidth=3,t.arc(_.x+_.w/2,_.y+_.h/2,_.w*.42,0,Math.PI*2),t.stroke(),Z(t,S.bubbleUntil&&S.bubbleUntil>a?ft(S.bubbleUntil-a):`气泡`,_.x+_.w/2,_.y+_.h*.82,Math.max(8,_.w*.14),`#24556e`));
if (S.kind === 'producer' && kf(i, S)) {
  const cooldown = jf(i, S, a)
  const ready = Af(i, S, a)
  if (ready) drawProducerSparkles(t, _, a, (d * 7 + g) * 467)
  if (ready) readyBadges.push(_)
  else if (cooldown) Fy(t, _, cooldown.left, cooldown.total)
}
f.has(v)&&by(t,_,i.economy.tickScale??1,i.economy.tickOffsetX??78,i.economy.tickOffsetY??91)}

for (const broken of s.crateBreaks??[]) {
  const cell=coveredPieceBox(oe(n.board,T(n.board),broken.row,broken.col));
  drawCrateBreak(t,cell,broken.row,broken.col,a-broken.at);
}
for (const pop of s.pops) {
  if (!pop.inputs || r.board[pop.row]?.[pop.col]?.uid !== pop.resultUid) continue
  const pose = mergePose(o - pop.birth, pop.motion)
  if (pose.oldScale <= 0) continue
  const box = vy(n, pop.row, pop.col)
  const artBox = oe(n.board, T(n.board), pop.row, pop.col)
  for (const { item, dx, dy } of pop.inputs) {
    const shift = rect => ({ ...rect, x: rect.x + dx * (1 - pose.converge), y: rect.y + dy * (1 - pose.converge) })
    paintBoardPiece(t, i, item, shift(box), shift(artBox), pose.oldScale, a, false)
  }
}
if(e.selected&&!s.drag){
  const {row,col}=e.selected;
  if(r.board[row]?.[col]||V(r,row,col)){
    const cell=vy(n,row,col);
    const pose=selectionPose(e.realNow-e.selectedAt);
    t.save();
    t.globalAlpha*=pose.opacity;
    const offset=(1-pose.scale)/2;
    const scaled={x:cell.x+cell.w*offset,y:cell.y+cell.h*offset,w:cell.w*pose.scale,h:cell.h*pose.scale};
    const painted=paintResource(t,'selection',scaled);
    t.restore();
    if(!painted)drawSelectionFrame(t,H_(`selectFrame`),cell,pose);
    const item=r.board[row]?.[col];
    if(item&&!l.has(`${row},${col}`)){
      const tap=s.pieceTaps.get(item.uid);
      const pop=s.pops.find(effect=>effect.row===row&&effect.col===col&&(!effect.merge||effect.resultUid===item.uid));
      const scale=pop?(pop.merge?mergePose(o-pop.birth,pop.motion).resultScale:_e(o-pop.birth,pop.dur))
        :tap?pieceTapScale(a-tap.started,tap.from):1;
      if(scale>0)drawAtScale(t,oe(n.board,T(n.board),row,col),scale,()=>paintPieceCrown(t,i,item,cell));
    }
  }
}
for (const box of readyBadges) Ry(t, box, a);
if(ky(e),s.drag){let e=s.drag.pending?r.pending[s.drag.index??0]:r.board[s.drag.row]?.[s.drag.col],o=s.drag.pending?n.pendingBtn:vy(n,s.drag.row,s.drag.col);if(e){let n={x:s.drag.x-o.w/2,y:s.drag.y-o.h/2-16,w:o.w,h:o.h};t.save(),t.shadowColor=`rgba(42,33,24,0.28)`,t.shadowBlur=14,t.shadowOffsetY=6,iy(t,i,e,n,1.08,1,a),t.restore()}}}var jy=null;function My(){let e=globalThis;return!e.document||typeof e.Image!=`function`?null:(jy||(jy=new e.Image,A(jy,L_)),jy)}var Ny={x:8/284,y:14/310},Py=284/310;function Fy(e,t,n,r){let i=ty(t,Sa()),a=Math.min(i.w,i.h),o=i.x+(i.w-a)/2,s=i.y+(i.h-a)/2,c=o+a*.5,l=s+a*.5,u=a*.42,d=Math.max(0,Math.min(1,n/Math.max(1,r)));e.save(),e.beginPath(),e.fillStyle=`#fffaf3`,e.arc(c,l,u+a*.06,0,Math.PI*2),e.fill(),e.beginPath(),e.strokeStyle=`#e4d3bc`,e.lineWidth=Math.max(2,a*.14),e.arc(c,l,u,0,Math.PI*2),e.stroke(),e.beginPath(),e.strokeStyle=`#e08a14`,e.lineCap=`round`,e.arc(c,l,u,-Math.PI/2,-Math.PI/2+Math.PI*2*d),e.stroke(),e.restore()}var Iy=null;function Ly(){let e=globalThis;return!e.document||typeof e.Image!=`function`?null:(Iy||(Iy=new e.Image,A(Iy,R_)),Iy)}function Ry(ctx, cell, now) {
  const icon = Ly();
  if (!icon?.naturalWidth || !icon.naturalHeight) return;
  const box = producerEnergyBadgeRect(cell, icon.naturalWidth / icon.naturalHeight);
  ctx.drawImage(icon, box.x, box.y, box.w, box.h);
  const breath=(1+Math.sin(now/315))/2;
  ctx.save();
  ctx.globalAlpha=.48*breath;
  ctx.globalCompositeOperation='screen';
  ctx.drawImage(icon,box.x,box.y,box.w,box.h);
  ctx.restore();
}function zy(e,t,n,r=0){let i=Math.max(44,r||54),a=i*Py,o=My();o&&(o.naturalWidth||0)>0?e.drawImage(o,t-Ny.x*a,n-Ny.y*i,a,i):(e.save(),e.translate(t,n),e.fillStyle=`#fffaf3`,e.strokeStyle=Y.ink,e.lineWidth=1.5,e.beginPath(),e.ellipse(0,6,11,13,0,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.ellipse(0,-12,4,8,0,0,Math.PI*2),e.fill(),e.stroke(),e.restore())}function welcomeDockAction(frame){
  return ie(frame,{x:717,y:2191,w:119,h:127});
}
function By(env){
  const {ctx,frame,state,cfg,selected,realNow}=env;
  if(frame.mode!=='board'||!frame.infoBar.w)return;
  const lock=selected&&V(state,selected.row,selected.col);
  const piece=selected&&state.board[selected.row]?.[selected.col];
  const covered=lock?.veil==='half'?gy(lock):null;
  const welcome=welcomeGuideCell(state)?.item;
  const welcomeStage=welcome?.welcomeStage;
  const detail=welcomeStage?{
    title:'欢迎礼盒',usage:welcomeStage==='free'?'首次开启免费':'礼盒正在开启',
  }:piece?.tag==='bubble'?{
    title:im(cfg,piece,realNow).title,usage:'气泡剩余 '+ft(Math.max(0,(piece.bubbleUntil??realNow)-realNow)),
  }:lock?.cover==='gift'?{
    title:'礼物',usage:lock.giftUntil>realNow?'冷却中':'点一下开始冷却',
  }:piece||covered?im(cfg,piece??covered,realNow):null;
  const undo=!detail&&state.sale;
  paintSkin(ctx,detail||undo?'detail':'info',ie(frame,detail||undo?hainanUI.detail:hainanUI.info));
  if(undo){
    paintSkin(ctx,'alert',frame.chainBtn);
    paintSkin(ctx,'undo',frame.sellBtn);
    return;
  }
  if(!detail)return;
  const scale=T(frame.board);
  const title=ie(frame,{x:214,y:2141,w:362,h:61});
  if(!welcomeStage&&piece?.tag!=='bubble'&&(piece?.kind==='product'||piece?.kind==='producer'))paintSkin(ctx,'alert',frame.chainBtn);
  ctx.font=`800 ${Math.round(36*scale)}px ${Yv}`;
  ctx.textBaseline='middle';
  ctx.textAlign='center';
  ctx.fillStyle='#fff1da';
  ctx.fillText(detail.title,title.x+title.w/2,title.y+title.h/2,title.w-24*scale);
  Z(ctx,detail.usage,frame.infoBar.x+36*scale,frame.infoBar.y+118*scale,26*scale,'#493021','left');
  if(welcomeStage){
    const action=welcomeDockAction(frame);
    const icon={x:action.x+action.w*.22,y:action.y+action.h*.04,w:action.w*.56,h:action.h*.58};
    paintOnboarding(ctx,frame,'welcome-hourglass',icon);
    skinText(ctx,welcomeStage==='free'?'免费':ft(Math.max(0,welcome.readyAt-realNow)),
      action.x+action.w/2,action.y+action.h*.79,33*scale,'#215b8a');
    return;
  }
  if(piece?.tag==='bubble'){
    const action=welcomeDockAction(frame);
    const icon={x:action.x+action.w*.20,y:action.y+action.h*.03,w:action.w*.60,h:action.h*.56};
    paintSkin(ctx,'gem',icon);
    skinText(ctx,String(cfg.economy.giftRushGems??2),action.x+action.w/2,action.y+action.h*.78,33*scale,'#215b8a');
    return;
  }
  if(om(state,piece)&&!lock){
    const price=productSalePrice(piece.level);
    paintSkin(ctx,price?'sell':'delete',frame.sellBtn);
    if(price)Z(ctx,`+${price}`,frame.sellBtn.x-12*scale,frame.sellBtn.y+frame.sellBtn.h/2,33*scale,'#493021','right');
  }
  if(frame.rushBtn.w>0){
    Q(ctx,frame.rushBtn,H(state,cfg,'giftRush')?'免费':String(cfg.economy.giftRushGems),'primary');
    Q(ctx,frame.adBtn,'广告','primary');
  }
}
function Vy({ ctx, frame, state, cfg, realNow, fx }) {
  const tracks = fx.tutorialSpotlights
  const step = uf(cfg, state)
  if (state.lesson === 'focus') {
    const boxes = focusTutorialBoxes({ frame, state })
    const targets = new Map()
    if (boxes.length) targets.set('merge', paddedSpotlight(encloseSpotlights(boxes), Math.max(5, frame.board.cell * 0.17)))
    drawSpotlightMask(ctx, frame, updateSpotlights(tracks, targets, realNow))
    return
  }
  fx.focusHand = null
  if (!step || ['talk1', 'deliver', 'book', 'home1', 'home2', 'home3'].includes(state.lesson)) {
    tracks.clear()
    return
  }
  const targets = new Map()
  const pad = Math.max(5, frame.board.cell * 0.17)
  if (step.id === 'giftRush') {
    const button = wh(frame, state, cfg) ?? frame.rushBtn
    if (button.w <= 0) {
      tracks.clear()
      return
    }
    targets.set('gift', paddedSpotlight(button, pad))
    drawSpotlightMask(ctx, frame, updateSpotlights(tracks, targets, realNow))
    zy(ctx, button.x + button.w / 2, button.y + button.h / 2, frame.board.cell)
    return
  }
  const boxes = Hy({ frame, state, cfg })
  if (boxes.length && ['merge', 'mergeC', 'unlock', 'mergeD'].includes(step.id)) {
    targets.set('merge', paddedSpotlight(encloseSpotlights(boxes), pad))
  } else {
    for (const [index, box] of boxes.entries()) {
      targets.set(box.spotKey ?? `control:${step.id}:${index}`, paddedSpotlight(box, pad))
    }
  }
  if (frame.skip.w > 0) targets.set('skip', paddedSpotlight(frame.skip, 3))
  drawSpotlightMask(ctx, frame, updateSpotlights(tracks, targets, realNow))
  const hand = Kh(cfg, state, frame, realNow)
  if (hand?.visible) zy(ctx, hand.x, hand.y, frame.board.cell)
}
function Hy(e){let{frame:t,state:n,cfg:r}=e,i=[],a=(e,n)=>{let r=vy(t,e,n);i.push({...r, spotKey:`cell:${e},${n}`})},o=uf(r,n);if(o?.id===`enter`&&i.push(t.enterBtn),o?.id===`merge`&&(a(r.board.roles.mergeA.row,r.board.roles.mergeA.col),a(r.board.roles.mergeB.row,r.board.roles.mergeB.col)),o?.id===`mergeC`||o?.id===`unlock`){const level=o.id===`mergeC`?archiveUnlockLevel(n,r):2;for(let e=0;e<9;e++)for(let t=0;t<7;t++){let r=n.board[e]?.[t];r?.kind===`producer`&&r.producerId===`food`&&r.level===level&&a(e,t)}a(r.board.roles.unlock.row,r.board.roles.unlock.col)}if(o?.id===`mergeD`&&r.board.roles.mergeD){for(let e=0;e<9;e++)for(let t=0;t<7;t++){let r=n.board[e]?.[t];r?.kind===`producer`&&r.producerId===`food`&&r.level===3&&a(e,t)}a(r.board.roles.mergeD.row,r.board.roles.mergeD.col)}if(o?.id===`producerL2`||o?.id===`producerL3`){let e=0;for(let t=0;t<9;t++)for(let r=0;r<7;r++){let i=n.board[t]?.[r];i?.kind===`producer`&&i.producerId===`food`&&i.level===2&&(e+=1)}let t=o.id===`producerL3`&&e>=2?2:1;for(let e=0;e<9;e++)for(let r=0;r<7;r++){let i=n.board[e]?.[r];i?.kind===`producer`&&i.producerId===`food`&&i.level===t&&a(e,r)}}if(o?.id===`produce`){let e=!1;for(let t=0;t<9;t++)for(let i=0;i<7;i++){let o=n.board[t]?.[i];o?.kind===`producer`&&o.level>=r.economy.producerSpawnLevel&&(a(t,i),e=!0)}e||a(r.board.roles.producer.row,r.board.roles.producer.col)}if(o?.id===`deliver`&&t.completes[0]&&i.push(t.completes[0]),o?.id===`stashIn`){for(let e=0;e<9;e++)for(let t=0;t<7;t++){let r=n.board[e]?.[t];r?.kind===`product`&&r.tag!==`bag`&&a(e,t)}i.push(t.pendingBtn)}if(o?.id===`stashOut`&&i.push(t.pendingBtn),o?.id===`bagMerge`)for(let e=0;e<9;e++)for(let t=0;t<7;t++){let r=n.board[e]?.[t];r?.kind===`product`&&r.tag===`bag`&&a(e,t)}return o?.id===`giftTap`&&a(r.board.roles.gift.row,r.board.roles.gift.col),o?.id===`build`&&i.push(t.houseBtn),i.filter(e=>e.w>0)}function Uy(e){let{ctx:t,frame:n,state:r,cfg:i,realNow:a}=e,o=r.storageLesson;if(r.phase!==`play`||o<1||o>3||wh(n,r,i))return;let s=i.copy.storageLesson[o-1]??``;t.save(),t.fillStyle=`rgba(12,10,8,0.72)`,t.beginPath(),t.rect(0,0,n.w,n.h);let c=[n.skip];if(o>=2&&c.push(n.pendingBtn),o===2){for(let e=0;e<9;e++)for(let t=0;t<7;t++)if(r.board[e]?.[t]){let r=vy(n,e,t);c.push({x:r.x-2,y:r.y-2,w:r.w+4,h:r.h+4})}}for(let e of c)e.w<=0||(t.moveTo(e.x+e.w,e.y),t.arcTo(e.x,e.y,e.x,e.y+e.h,8),t.arcTo(e.x,e.y+e.h,e.x+e.w,e.y+e.h,8),t.arcTo(e.x+e.w,e.y+e.h,e.x+e.w,e.y,8),t.arcTo(e.x+e.w,e.y,e.x+e.w,e.y+e.h,8));t.fill(`evenodd`),t.restore();let l={x:12,y:n.dock.y-(o===1?112:88),w:n.w-24,h:o===1?100:76};X(t,l.x,l.y,l.w,l.h,12),t.fillStyle=Y.white,t.fill(),Qv(t,s,l.w-24,15).slice(0,3).forEach((e,n)=>Z(t,e,l.x+12,l.y+22+n*20,15,Y.ink,`left`)),o===1&&Z(t,`点击任意处继续`,l.x+l.w/2,l.y+l.h-16,13,Y.soft);let u=qh(r,n,a);u?.visible&&zy(t,u.x,u.y,n.board.cell)}function Gy(e,t,n){$(e,`bubble`,t);let r={x:t.x+t.w*.34,y:t.y+t.h*.12,w:t.w*.6,h:t.h*.7};X(e,r.x,r.y,r.w,r.h,8),e.fillStyle=`#f6e4c4`,e.fill(),Z(e,`+${n}`,t.x+t.w*.72,t.y+t.h*.48,Math.max(10,t.h*.28),`#6a3a22`,`right`,`middle`,700)}function diamondGift(state){
 const rewards=state.giftModal?.rewards;
 return rewards?.length===1&&rewards[0].id==='pack'?rewards[0].gems:0;
}
function Ky(env){
 const {ctx,frame,state,realNow,fx,cfg}=env;
 const gift=state.giftModal;
 if(!gift)return;
 const diamonds=diamondGift(state);
 if(((gift.chestTaps??0)<3||realNow-(fx.giftChestAt??-Infinity)<310)){
   drawStarterChest(ctx,frame,realNow-(fx.giftChestAt??-Infinity));
   return;
 }
 if(diamonds){
   drawDiamondGift(ctx,frame,diamonds,realNow-fx.giftOpenedAt,onboardingImage('starter-diamond')??mergeArtImages.get('iconGem'));
   return;
 }
 ctx.fillStyle='rgba(12,10,8,.55)';
 ctx.fillRect(0,0,frame.w,frame.h);
 const box={x:28,y:frame.h/2-150,w:frame.w-56,h:270};
 X(ctx,box.x,box.y,box.w,box.h,14);
 ctx.fillStyle=Y.white;ctx.fill();
 Z(ctx,gift.title,frame.w/2,box.y+37,20,Y.ink);
 gift.rewards.forEach((reward,index)=>{
   const item=levelRewardBox(frame,index,gift.rewards.length);
   const icon={...item,y:box.y+58,w:Math.min(item.w,72),h:Math.min(item.h,72)};
   icon.x+=(item.w-icon.w)/2;
   paintLevelReward(ctx,cfg,reward,icon,realNow);
   Z(ctx,reward.name,icon.x+icon.w/2,icon.y+icon.h+16,13,Y.ink);
 });
 Q(ctx,Ph(frame),'领取','primary');
}
function drawSmileIntro({ctx,frame}){
  const {card,options}=producerPickLayout(frame);
  shadeOnboarding(ctx,frame);
  X(ctx,card.x,card.y,card.w,card.h,16);
  ctx.fillStyle='#fff6e8';
  ctx.fill();
  Z(ctx,'笑脸评分开启',card.x+card.w/2,card.y+35,22,Y.ink);
  Z(ctx,'完成带笑脸的订单，集满 6 个笑脸领奖。',card.x+card.w/2,card.y+103,Math.min(16,card.w/22),Y.ink);
  Q(ctx,options[2],'知道了','primary');
}
function paintLevelReward(ctx,cfg,reward,box,now){
 const chestArt={chest:'energy-chest',welcome:'welcome',piggy:'piggy',gemChest:'gem-chest'}[reward.id];
 if(chestArt&&paintResource(ctx,chestArt,box)){paintResource(ctx,'crown',box);return;}
 if(reward.id==='pack'||reward.id==='energy'){
   const image=mergeArtImages.get(reward.id==='pack'?'iconGem':'iconEnergy');
   if(image?.naturalWidth){ctx.drawImage(image,box.x,box.y,box.w,box.h);return;}
 }
 if(paintProducerSprite(ctx,reward.id,reward.producerLevel??1,box))return;
 if(reward.line){
   const piece=wa(reward.line,reward.pieceLevel??1);
   if(piece){ry(ctx,piece,box,.85);return;}
 }
 const lines=Qv(ctx,(reward.name??'奖励').replace('猫粮母棋','点心餐车'),box.w+5,11).slice(0,3);
 lines.forEach((line,index)=>Z(ctx,line,box.x+box.w/2,box.y+box.h/2+(index-(lines.length-1)/2)*15,11,'#fff7e5'));
}
function Jy({ctx,frame,state,cfg,fx,realNow}){
 const modal=state.levelModal;
 if(modal){
   const timing=levelClipTiming(fx.levelClip,realNow-fx.levelOpenedAt);
   drawLevelUp(ctx,frame,{...modal,rewards:modal.rewards.filter(reward=>modal.level!==3||!['pack','energy'].includes(reward.id))},timing.age,(reward,box)=>paintLevelReward(ctx,cfg,reward,box,realNow),timing);
 }
}
function Yy(e){let t=e.state.smileModal;if(!t)return;let{ctx:n,frame:r}=e;n.fillStyle=`rgba(12,10,8,0.55)`,n.fillRect(0,0,r.w,r.h);let i={x:24,y:r.h/2-150,w:r.w-48,h:280};X(n,i.x,i.y,i.w,i.h,14),n.fillStyle=Y.white,n.fill(),Z(n,`笑脸开奖 · ${t.names.length} 个`,i.x+i.w/2,i.y+28,18,Y.ink),t.names.slice(0,8).forEach((e,t)=>{Z(n,e,i.x+20+t%2*(i.w/2-10),i.y+64+Math.floor(t/2)*26,14,Y.ink,`left`)}),Q(n,Ih(r),`放进奖励栏`,`primary`)}function Xy(e){let t=H_(e);return t&&(t.naturalWidth||0)>0?t:null}function Zy(e,t,n){let r=Xy(t);!r||n.w<=0||n.h<=0||e.drawImage(r,n.x,n.y,n.w,n.h)}function Qy(e,t,n){let r=Xy(t);if(!r||n.w<=0||n.h<=0)return;let i=r.naturalWidth||1,a=r.naturalHeight||1,o=n.w*(a/i);if(n.h<=o+1){e.drawImage(r,n.x,n.y,n.w,n.h);return}let s=Math.round(a*.38),c=Math.round(a*.24),l=Math.max(1,a-s-c),u=n.w/i,d=s*u,f=c*u,p=Math.max(1,n.h-d-f);e.drawImage(r,0,0,i,s,n.x,n.y,n.w,d),e.drawImage(r,0,s,i,l,n.x,n.y+d,n.w,p),e.drawImage(r,0,s+l,i,c,n.x,n.y+d+p,n.w,f)}function $y(e,t,n){if(t.kind===`product`&&t.line===`coin`&&drawPaperCoin(e,n,t.level))return;if(t.kind===`product`&&t.line===`food`&&Dy(e,t.level,n))return;let r=t.kind===`producer`&&t.producerId?Ca(t.producerId,t.level):wa(t.line,t.level);r&&ry(e,r,n,sa*.92)}function eb(e,t,n){n<=0||(Zy(e,`chainBadge`,t),Z(e,String(n),t.x+t.w*.52,t.y+t.h*.48,t.h*.48,`#fffaf3`,`center`,`middle`,700))}function tb(e,t,n){Zy(e,`chainRule`,t);let r=Math.max(16,t.h*2.4);e.font=`700 ${Math.round(r)}px ${Yv}`;let i=e.measureText(n).width+r*.9,a=t.x+t.w/2,o=t.y+t.h/2;X(e,a-i/2,o-r*.72,i,r*1.44,r*.3),e.fillStyle=`#fbf3e4`,e.fill(),Z(e,n,a,o,r,`#7a4a28`,`center`,`middle`,700)}function nb({ctx,frame,cfg,state,chain}) {
  if (!chain) return;
  const panel=_v(frame,cfg,state,chain);
  const producer=cfg.producers.find(item=>item.id===panel.source?.producerId);
  drawChainPanel(ctx,frame,{...panel,source:panel.source?.rect},{
    title:panel.titleText,level:panel.level,mother:panel.mother,cells:panel.cells,
    now:panel.now,later:panel.later,source:panel.source?.piece,
    sourceUsesEnergy:!!producer&&producer.kind!=='plant'&&producer.id!=='dog'
  },(piece,rect)=>{
    if(!paintResource(ctx,resourceKey(piece),rect))$y(ctx,piece,rect);
    paintPieceCrown(ctx,cfg,piece,rect);
  });
}function rb(e,t){t.current?Zy(e,`chainSelect`,t.select):t.seen?Zy(e,`chainCell`,t.rect):Zy(e,`chainUnknown`,t.rect),t.seen?$y(e,t.piece,ab(t.rect,.12)):t.current&&Z(e,`?`,t.rect.x+t.rect.w/2,t.rect.y+t.rect.h/2,t.rect.h*.46,`#d7c7a4`),eb(e,t.badge,t.count)}function ib(e,t){Zy(e,`chainSlot`,t.rect),$y(e,t.piece,ab(t.rect,.16)),eb(e,t.badge,t.count)}function ab(e,t){let n=e.w*t,r=e.h*t;return{x:e.x+n,y:e.y+r,w:e.w-n*2,h:e.h-r*2}}function ob(e){if(e.frame.sheet.h<=0)return;let{ctx:t,frame:n,cfg:r,state:i}=e,a=r.buildings.steps[0]?.tasks[0];X(t,n.sheet.x,n.sheet.y,n.sheet.w,n.sheet.h,14),t.fillStyle=Y.white,t.fill(),t.strokeStyle=Y.ink,t.lineWidth=1.5,t.stroke(),Q(t,n.sheetSkip,`跳过`,`ghost`);let o=a?Gm(a,r):0,s=i.coins>=o;Q(t,n.sheetBtn,`${a?.name??`挂招牌`} · ${o} 铜钱`,s?`primary`:`ghost`)}function sb(e,t,n,r=1){let i=Gv[t];!i||r<=0||(i.naturalWidth||0)<=0||(e.save(),e.globalAlpha=r,e.drawImage(i,n.x,n.y,n.w,n.h),e.restore())}function cb(e,t,n,r,i){if(!eh(n,r)||t.w<=0)return;let a=Wm(n,r),o=a?String(Gm(a,r)):``,s=n.level>=2?1+.08*Math.sin(i/180):1;e.save(),e.translate(t.x+t.w/2,t.y+t.h/2),e.scale(s,s),e.translate(-(t.x+t.w/2),-(t.y+t.h/2)),e.fillStyle=`#fffaf2`,e.strokeStyle=`#6a3a22`,e.lineWidth=2,e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,16),e.fill(),e.stroke(),Z(e,o,t.x+t.w*.36,t.y+t.h/2,t.h*.42,`#6a3a22`,`center`,`middle`,700);let c=Math.min(t.h*.62,28),l=t.x+t.w-c*.85;e.beginPath(),e.fillStyle=`#d23b3b`,e.arc(l,t.y+t.h/2,c*.55,0,Math.PI*2),e.fill(),Z(e,`!`,l,t.y+t.h/2,c*.7,`#fffaf2`,`center`,`middle`,700),e.restore()}function lb({ctx, frame, state, cfg, fx, realNow}) {
  const task = Wm(state, cfg);
  if (task) drawHainanTask(ctx,frame,task.id==='s1'?'没有中奖！':task.id==='s2'?'阿哥来了？！':task.id==='s3'?'闺蜜到访':task.id==='s4'?'平台合作！':task.id==='s5'?'加入平台':task.id==='s6'?'闹事！！':task.name,
    Gm(task,cfg),mergeArtImages.get('iconCoin'),realNow-(fx.taskOpenedAt ?? realNow-hainanTaskEntryMs),task.id);
}
function kitchenArrow(frame, now) {
  const box=onboardingBox(frame,'arrow');
  const drift=ue(now);
  return {...box,x:box.x+drift.x*box.w/180,y:box.y+drift.y*box.w/180};
}
function drawHouseMap(ctx,width,height,camera){
  ctx.fillStyle='#bea290';
  ctx.fillRect(0,0,width,height);
  const image=hainanImages.get('house-map');
  if(!image?.naturalWidth)return;
  const h=m_*camera.scale;
  const w=h*houseMapAspect;
  const center=E_(width,height,camera,g_.x,g_.y);
  ctx.drawImage(image,center.x-w/2,center.y-h/2,w,h);
}
function db(e,t,n){!t||(t.naturalWidth||0)<=0||n.w<=0||n.h<=0||e.drawImage(t,n.x,n.y,n.w,n.h)}function fb(e){let{ctx:t,frame:n,state:r,cfg:i,realNow:a}=e,o=ce(n);drawHouseMap(t,n.w,n.h,e.cam),paintOnboarding(t,n,'kitchen',scaleBox(onboardingBox(n,'kitchen'),buildingRewardScale(e.fx,a))),fy(e);
if (r.lesson==='home1') {
  shadeOnboarding(t,n);
  drawOnboardingDialogue(t,n,'intro',a-e.fx.dialogueStartedAt);
  paintOnboarding(t,n,'kitchen');
  paintOnboarding(t,n,'arrow',kitchenArrow(n,a));
}
let c=(a-(e.settingsAt??0))/220,l=M(Math.max(0,Math.min(1,c))),u=e.settingsOpen?l:1-l;if(u>.02){let e=o.menu,n=o.settings,r=n.x+n.w/2,i=n.y+n.h/2,a=e.x+e.w/2,s=e.y+e.h/2;t.save(),t.translate(r+(a-r)*u,i+(s-i)*u),t.scale(u,u);let c=Gv.menu;c&&(c.naturalWidth||0)>0&&t.drawImage(c,-e.w/2,-e.h/2,e.w,e.h),t.restore()}}function focusTutorialCells(state) {
  const action = firstOrderAction(state);
  if (action?.kind === 'produce') return [action.at];
  const producer = Hh(state, 4);
  return vb(state) ?? (producer ? [producer] : []);
}
function focusTutorialBoxes({ frame, state }) {
  const [cart] = focusTutorialCells(state);
  if (!cart) return [];
  const existing = Cd(state).filter(({item})=>item.kind==='product' && item.line==='food' && item.level===1);
  const open = tf(state).sort((a,b)=>
    Math.abs(a.row-cart.row)+Math.abs(a.col-cart.col)-Math.abs(b.row-cart.row)-Math.abs(b.col-cart.col));
  return [cart,...existing,...open.slice(0,Math.max(0,2-existing.length))]
    .map(({row,col})=>Ch(frame,row,col));
}
function gb(ctx,box,holes) {
  ctx.save();ctx.fillStyle='rgba(0,0,0,.6)';ctx.beginPath();ctx.rect(box.x,box.y,box.w,box.h);
  for (const hole of holes) if(hole.w>0&&hole.h>0) ctx.rect(hole.x,hole.y,hole.w,hole.h);
  ctx.fill('evenodd');ctx.restore();
}
function _b(env) {
  const {ctx,frame,state}=env;
  const guides={talk1:'01',merge:'02',mergeC:'03',mergeD:'03',focus:'04',deliver:'05'};
  const guide=guides[state.lesson];
  if (!guide || state.lesson==='focus' && state.discoveryDone) return;
  if (state.lesson==='talk1' || state.lesson==='deliver') shadeOnboarding(ctx,frame);
  if (state.lesson==='deliver') {
    const index=state.orders.findIndex(order=>order.earlyNo===1||order.scripted);
    if (index>=0) {
      drawStaticGuests(env,index);
      ky(env,index);
    }
  }
  drawOnboardingDialogue(ctx,frame,'guide-'+guide,env.realNow-env.fx.dialogueStartedAt);
}
function vb(e){let t=[];for(let n=0;n<9;n++)for(let r=0;r<7;r++){let i=e.board[n]?.[r];i?.kind===`product`&&i.line===`food`&&!V(e,n,r)&&t.push({row:n,col:r,level:i.level})}for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++)if(t[e]?.level===t[n]?.level)return[t[e],t[n]];return null}function bb(e,t){let n=Math.min(1,Math.max(0,(t-e.birth)/Math.max(1,e.dur))),r=e.ease===`spawn`?N(n):M(n);return{x:e.fromX+(e.toX-e.fromX)*r,y:e.fromY+(e.toY-e.fromY)*r}}function xb(e){let{ctx:t,frame:n,cfg:r,fx:i,animNow:a,realNow:o}=e,s=n.board.cell||64;for (const flyer of i.flyers) {
  if (flyer.ease === 'produce') {
    const [destination] = flyer.hide
    const box = vy(n, destination.row, destination.col)
    const artBox = oe(n.board, T(n.board), destination.row, destination.col)
    const elapsed = a - flyer.birth
    const pose = spawnPose(
      { x: flyer.fromX, y: flyer.fromY },
      { x: box.x + box.w / 2, y: box.y + box.h / 2 },
      box.w, elapsed, flyer.dur,
    )
    const dx = pose.x - box.x - box.w / 2
    const dy = pose.y - box.y - box.h / 2
    const move = rect => ({ ...rect, x: rect.x + dx, y: rect.y + dy })
    const flightTime = flyer.dur * spawnLandingPoint
    drawSpawnLanding(t, box, elapsed - flightTime, flyer.dur - flightTime)
    paintBoardPiece(t, r, flyer.item, move(box), move(artBox), pose.scale, o)
  } else {
    const at = bb(flyer, a)
    iy(t, r, flyer.item, { x: at.x - s / 2, y: at.y - s / 2, w: s, h: s }, 1, 1, o)
  }
}for (const pop of i.pops) {
  if (pop.merge) drawMergeSparkles(t, vy(n, pop.row, pop.col), a - pop.birth - pop.motion.shrinkTime, pop.dur - pop.motion.shrinkTime);
}
for(const coin of i.coins){
 const progress=(a-coin.birth-coin.delay)/coin.dur;
 if(progress<0||progress>1)continue;
 const {x,y,scale}=rewardFlightPose(coin,progress);
 const width=Math.max(18,n.w*.077)*scale;
 paintMergeIcon(t,'iconCoin',{x:x-width/2,y:y-width*.4,w:width,h:width*.8});
}for(let e of i.floaters){let n=a-e.birth;n<0||n>e.dur||(t.globalAlpha=1-n/e.dur,Z(t,e.text,e.x,e.y-n*.04,16,e.color),t.globalAlpha=1)}if(i.banner&&o<i.banner.until){let e=Math.min(n.w-24,320),r={x:(n.w-e)/2,y:n.hud.y+n.hud.h+8,w:e,h:36};X(t,r.x,r.y,r.w,r.h,8),t.fillStyle=`#2a2118`,t.fill(),Z(t,i.banner.text,r.x+r.w/2,r.y+r.h/2,14,Y.white)}}function Sb(e){let{ctx:t,frame:n,fx:r,realNow:i}=e,a=n.showTuner?18:n.hud.y+n.hud.h+8;for(let e of r.toasts){let r=i-e.birth;if(r<0||r>e.dur)continue;t.globalAlpha=r>e.dur-300?(e.dur-r)/300:1;let o=Math.min(n.w-32,Math.max(120,e.text.length*16+28));X(t,(n.w-o)/2,a,o,32,8),t.fillStyle=`rgba(42,33,24,0.9)`,t.fill(),Z(t,e.text,n.w/2,a+16,14,Y.white),t.globalAlpha=1,a+=38}}function Cb(e){let{ctx:t,frame:n}=e;t.fillStyle=`rgba(28,22,16,0.46)`,t.fillRect(0,0,n.w,n.h);let r=n.helpCard;X(t,r.x,r.y,r.w,r.h,14),t.fillStyle=Y.white,t.fill(),Z(t,`温记点心铺`,r.x+r.w/2,r.y+28,18,Y.ink),Qv(t,`点砂锅拿出原料，两个一样的拖到一起合成。订单齐了点绿色完成。铜钱用来修铺子。`,r.w-36,15).forEach((e,n)=>{Z(t,e,r.x+18,r.y+62+n*24,15,Y.ink,`left`,`middle`,500)}),Q(t,n.helpOk,`知道了`,`primary`)}function wb(e){let t=e.state.chainPop;if(!t||e.frame.mode!==`board`)return;let{ctx:n,frame:r,cfg:i}=e,{card:a,close:o}=Mh(r);X(n,a.x,a.y,a.w,a.h,16),n.fillStyle=`#fff6e8`,n.fill(),n.strokeStyle=`#7a4ea3`,n.lineWidth=3,n.stroke(),Q(n,o,`×`,`ghost`);let s=t.kind===`gem`;Z(n,s?Pd(i,t.tier):Vd(i,t.tier),a.x+a.w/2,a.y+28,18,Y.ink),Z(n,`等级 ${t.tier}`,a.x+a.w/2,a.y+50,13,Y.soft);let c=s?i.items.gems.length:i.items.potions.length;for(let e=1;e<=c;e++){let r=(e-1)%5,o=a.x+18+r*62,c=a.y+70;if(X(n,o,c,54,54,8),n.fillStyle=e===t.tier?s?`#d23b62`:`#fff6e8`:`#d9c7a4`,n.fill(),e===t.tier&&(n.lineWidth=3,n.strokeStyle=`#3d6ea8`,n.stroke()),!s){let t=ca(e);t&&ry(n,t,{x:o,y:c,w:54,h:54},ny(i,e))}let l=s?Nd(i,e):Bd(i,e);s&&Z(n,String(l),o+27,c+27,14,Y.white)}let l=s?`${Nd(i,t.tier)}颗钻石`:`${Bd(i,t.tier)}点体力`;Z(n,i.copy.infoChain.replace(`{amount}`,l),a.x+a.w/2,a.y+a.h-28,12,Y.ink)}function Tb(e){let{ctx:t,frame:n,state:r,cfg:i}=e;t.fillStyle=`rgba(28,22,16,0.46)`,t.fillRect(0,0,n.w,n.h);let a=n.modalCard;if(X(t,a.x,a.y,a.w,a.h,14),t.fillStyle=Y.white,t.fill(),!r.freeRefillUsed)Z(t,`体力用完了`,a.x+a.w/2,a.y+36,18,Y.ink),Qv(t,`头一回，街坊请你喝一碗。体力回到一百。`,a.w-36,15).forEach((e,n)=>{Z(t,e,a.x+a.w/2,a.y+78+n*24,15,Y.soft,`center`,`middle`,500)}),Q(t,n.modalPrimary,`喝下`,`primary`),Q(t,n.modalGhost,`先不了`,`ghost`);else{let e=Fd(i,r.gemBuys),o=i.economy.energyGemAmount;Z(t,`体力不足`,a.x+a.w/2,a.y+28,18,Y.ink),Z(t,`钻石买 ${o} 体力 · 现价 ${e}`,a.x+a.w/2,a.y+58,14,Y.ink),Z(t,`持有 ${r.gems} 钻 · 下次更贵，封顶后不变`,a.x+a.w/2,a.y+82,12,Y.soft),Q(t,n.modalPrimary,e===0?`免费换体力`:`花 ${e} 钻`,`primary`),Q(t,n.modalGhost,`看广告 +${i.economy.adEnergy}`,`ghost`)}}function Eb(e){let t=e.state.buildStory;if(!t||['s1','s2','s3','s4','s5','s6'].includes(t.taskId)&&e.state.storyFromHammer)return;let n=storyLines(e.state,e.cfg,t.taskId)[t.index];if(!n)return;let{ctx:r,frame:i}=e,a=Fh(i);r.fillStyle=`rgba(12,10,8,0.45)`,r.fillRect(0,0,i.w,i.h),X(r,a.card.x,a.card.y,a.card.w,a.card.h,14),r.fillStyle=Y.white,r.fill(),Z(r,n.speaker,a.card.x+16,a.card.y+28,14,Y.soft,`left`),Qv(r,n.text,a.card.w-32,16).slice(0,3).forEach((e,t)=>{Z(r,e,a.card.x+16,a.card.y+56+t*22,16,Y.ink,`left`)})}function Db(e){let{ctx:t,frame:n,state:r,realNow:i}=e,a=[];if(r.mintStep===`deliver`&&n.completes[0])a.push(n.completes[0]);else for(let e=0;e<9;e++)for(let t=0;t<7;t++){let i=r.board[e]?.[t],o=i?.kind===`producer`&&i.producerId===`bev`&&i.level>=5,s=i?.kind===`product`&&i.line===`mint`;(r.mintStep===`select`||r.mintStep===`produce`)&&o&&a.push(vy(n,e,t)),r.mintStep===`merge`&&s&&a.push(vy(n,e,t))}t.save(),t.fillStyle=`rgba(12,10,8,0.72)`,t.beginPath(),t.rect(0,0,n.w,n.h);for(let e of a)t.moveTo(e.x+e.w,e.y),t.arcTo(e.x,e.y,e.x,e.y+e.h,8),t.arcTo(e.x,e.y+e.h,e.x+e.w,e.y+e.h,8),t.arcTo(e.x+e.w,e.y+e.h,e.x+e.w,e.y,8),t.arcTo(e.x+e.w,e.y,e.x+e.w,e.y+e.h,8);t.fill(`evenodd`),t.restore();let o=a[0];o&&r.mintStep!==`deliver`&&zy(t,o.x+o.w/2,o.y+o.h/2+Math.sin(i/280)*3,n.board.cell),Z(t,r.mintStep===`select`?`先点一下，选中饮料母棋`:r.mintStep===`produce`?`再点一次，产出猫薄荷`:r.mintStep===`merge`?`把两份猫薄荷拖到一起`:`交给客人`,n.w/2,n.dock.y-16,14,Y.white)}function Ob(e){let{ctx:t,frame:n,state:r,cfg:i,realNow:a}=e;if(r.lesson&&r.lesson!==`free`||r.phase===`opening`)return;let o=wh(n,r,i),s=r.guide;if(!o&&(!s||s===`none`))return;if(!o&&(s===`buildTalk`||s===`backTalk`)){let e=Fh(n);X(t,e.card.x,e.card.y,e.card.w,e.card.h,14),t.fillStyle=Y.white,t.fill(),Z(t,`温如月`,e.card.x+16,e.card.y+24,13,Y.soft,`left`),Qv(t,s===`buildTalk`?`铜钱够了，去把茶楼修起来吧！`:`铜钱还差一点，咱们继续接单赚铜钱吧！`,e.card.w-32,15).forEach((n,r)=>Z(t,n,e.card.x+16,e.card.y+52+r*20,15,Y.ink,`left`)),Q(t,e.ok,`继续`,`primary`);return}let c=o||(s===`buildBtn`?n.houseBtn:s===`repairBtn`?n.buildBtn:s===`backBtn`?n.backBtn:n.smileSlot);t.save(),t.fillStyle=`rgba(12,10,8,0.72)`,t.beginPath(),t.rect(0,0,n.w,n.h),c.w>0&&(t.moveTo(c.x+c.w,c.y),t.arcTo(c.x,c.y,c.x,c.y+c.h,8),t.arcTo(c.x,c.y+c.h,c.x+c.w,c.y+c.h,8),t.arcTo(c.x+c.w,c.y+c.h,c.x+c.w,c.y,8),t.arcTo(c.x+c.w,c.y,c.x+c.w,c.y+c.h,8)),t.fill(`evenodd`),t.restore(),c.w>0&&zy(t,c.x+c.w/2,c.y+c.h/2+Math.sin(a/280)*3,n.board.cell),s===`smile`&&Z(t,`笑脸满了`,n.w/2,c.y+c.h+18,14,Y.white)}function kb(e){if(e.state.lesson&&e.state.lesson!==`free`)return;let t=e.state.notice;if(!t)return;let{ctx:n,frame:r}=e,i=Fh(r);n.fillStyle=`rgba(12,10,8,0.35)`,n.fillRect(0,0,r.w,r.h),X(n,i.card.x,i.card.y,i.card.w,i.card.h,14),n.fillStyle=Y.white,n.fill(),Z(n,`温如月`,i.card.x+16,i.card.y+24,13,Y.soft,`left`),Qv(n,t.text,i.card.w-32,15).forEach((e,t)=>Z(n,e,i.card.x+16,i.card.y+52+t*20,15,Y.ink,`left`)),Q(n,i.ok,`继续`,`primary`)}function Ab({ ctx, frame, state, confirmReset }) {
  ctx.fillStyle = 'rgba(28,22,16,0.35)';
  ctx.fillRect(0, 0, frame.w, frame.h);
  const card = frame.tunerCard;
  X(ctx, card.x, card.y, card.w, card.h, 14);
  ctx.fillStyle = Y.paper;
  ctx.fill();
  Z(ctx, '试玩工具', card.x + 16, card.y + 29, 18, Y.ink, 'left');
  Z(ctx, `当前体力 ${state.energy}`, card.x + 16, card.y + 59, 13, Y.soft, 'left');
  Q(ctx, frame.tunerClose, '关闭', 'ghost');
  Q(ctx, frame.tunerEnergy, '获得 100 体力', 'ghost');
  Q(ctx, frame.tunerWipe, confirmReset ? '确认清空进度？' : '清空进度，重新开局', 'primary');
}
const jb=location.pathname.includes('/playtest/')?'jiangnan.shared-playtest.save.v1':'jiangnan.save.v1';function Mb(e){let t=st(),n=Cf(e.now(),t),r=e.storageGet(jb);if(r){let e=gh(r,t);if(e){n=e;syncRecordedOrders(n,t)}}nm(n);cp(n,t);let i=()=>Math.random();bm(n,t,i),_f(n,e.now());let a=he(),o=I_(()=>e.audio()),s=F_(()=>e.audio());let profileDraft=null, warehouse=null, panelPointer=null;
function syncAudioPreferences() {
  const {effects,music}=profileSettings(n);
  s.setMuted(!music);
  s.setEffectsMuted(!effects);
  o.setMuted(!effects);
}
s.preload(),syncAudioPreferences();let c=n.storyFromHammer&&n.buildStory||n.storyXpPending||n.firstStoryReturn||n.kitchenReturnHint||n.shopGuide||n.shopReceipt?`house`:n.lesson===`home1`||n.lesson===`home2`||n.lesson===`home3`?`house`:`board`,l=!1,u=0,d=null,f=null,p=!1,h=!1,g={x:700,y:980,scale:.85},_=!1,v=!1,y=0,b=0,x=0,S=0,C=-1,w=null,te=0,T=0,ne=null,E=null,re=null,ie=e.now(),D=``,ae=e.now(),oe=0,se=new Map,O=N();function k(e){return e<x?S:e-b}function ue(e,t){if(!(t<=0)){if(e<x){let n=e+t-x;n>0&&(x+=n,b+=n)}else S=e-b,x=e+t,b+=t}}function de(){return 280-mt(t.economy.snapStrength,0,1)*230}function fe(t){a.toasts.push({text:t,birth:e.now(),dur:1600}),a.toasts.length>3&&a.toasts.shift()}function pe(t,n,r,i){a.floaters.push({text:t,x:n,y:r,birth:k(e.now()),dur:700,color:i})}function A(){vf(n,e.now()),e.storageSet(jb,hh(n,t)),v=!1,y=e.now()}function j(){v=!0}function me(){if(H(n,t,`giftRush`))return!0;let r=w;if(!r)return!1;let i=e.now(),a=n.board[r.row]?.[r.col];if(a?.kind===`producer`&&a.charges<=0&&a.cooldownUntil>i&&!Md(n,t))return!0;let o=n.locks.find(e=>e.row===r.row&&e.col===r.col);return!a&&!!o&&o.cover===`gift`&&o.giftUntil!=null&&o.giftUntil>i}function ge(){return n.phase===`story`?`story`:c===`house`?`house`:`board`}function N(){let r=e.size(),i=ge();const counts=n.orders.length?orderPieceCounts(n):null;return Oh({w:r.w,h:r.h,insetTop:e.insets.top,insetBottom:e.insets.bottom,capsule:e.insets.capsule??null,mode:i,orderCount:n.orders.length,orderSlots:n.orders.map(e=>e.slots.length),orderReady:n.orders.map(order=>Lp(n,order,counts)),orderScroll:T,guestCanvasScale:t.economy.guestCanvasScale,showHint:!1,showSheet:!1,showSkip:n.buildStory!=null,showDaily:i==='board'&&n.level>=6&&n.phase==='play',showHouseBtn:!0,showStorage:n.storageLesson>=4,storageHot:n.storageOpen,showSmile:Jp(n,t,e.now()),showRush:me(),choiceCount:0,tuner:p,modal:f!=null,help:n.showHelp&&!p&&f==null,showEnter:H(n,t,`enter`),showInfo:!1,showShop:n.level>=3,showStory:n.lesson===`book`,firstHammer:firstStoryGuide(n,t)&&n.coins-a.incoming>=Gm(Wm(n,t),t),showHammer:storyAvailable(n,t)&&n.coins-a.incoming>=Gm(Wm(n,t),t),showTask:n.level>=5,showChest:i===`board`&&n.rewards.length>0&&!firstStoryGuide(n,t),shop:Ff(n)===`shop`,detail:Ff(n)===`detail`})}function _e(){let e=T_(O.w,O.h);g.x=e.x,g.y=e.y,g.scale=e.scale,_=!0}function ve(){_||_e();let e=w_(g.x,g.y,O.w,O.h);g.x=e.x,g.y=e.y,g.scale=e.scale}function P(n,r,i,o,s,c,l){a.flyers.push({item:n,fromX:r,fromY:i,toX:o,toY:s,hide:c,ease:l,birth:k(e.now()),dur:l===`produce`?spawnDuration(t.economy.animMs):l===`spawn`?t.economy.animMs:de()})}function be(from,to,amount,now){
  if(amount<=0)return;
  const count=Math.min(5,amount);
  const duration=rewardFlightMs, spacing=rewardStaggerMs, base=Math.floor(amount/count);
  for(let index=0;index<count;index++){
    const value=index===count-1?amount-base*(count-1):base;
    a.coins.push({fromX:from.x,fromY:from.y,toX:to.x,toY:to.y,birth:k(now),dur:duration,
      delay:index*spacing,value,bend:25+(index-(count-1)/2)*9});
    o.coinTick(o.now()+(t.economy.hitStopMs+index*spacing+duration)/1000);
  }
  a.incoming+=amount;
}function F(r,i){let s=e.now();!r.ok&&!i?.silent&&o.error();for(let e of r.events)if(e.type===`merge`){o.merge(),ue(s,t.economy.hitStopMs);a.pops.unshift({row:e.row,col:e.col,birth:k(s),
  dur:activeMergeMotion.shrinkTime+activeMergeMotion.growTime+activeMergeMotion.settleTime,
  merge:true,motion:activeMergeMotion,inputs:i?.mergeInputs,resultUid:n.board[e.row]?.[e.col]?.uid})}else if(e.type===`spawn`){const piece = n.board[e.row]?.[e.col]
if (piece) {
  const from = K(O, e.fromRow, e.fromCol)
  const to = K(O, e.row, e.col)
  P(piece, from.x, from.y, to.x, to.y, [{ row: e.row, col: e.col }], 'produce')
  o.land(o.now() + spawnDuration(t.economy.animMs) * spawnLandingPoint / 1000)
}
o.spawn();let s=Sh(O).energy;pe(`-1`,s.x,s.y,`#9c2f2f`)}else if(e.type===`deliver`)o.coinStart(),ue(s,t.economy.hitStopMs),be(i?.coinFrom??{x:O.w/2,y:O.hud.y+O.hud.h+80},Sh(O).coin,e.coins,s),e.dialogue&&(a.banner={text:e.dialogue,until:s+2400});else if(e.type===`toast`)fe(e.text);else if(e.type===`needEnergy`)f=`energy`,a.energyFlash=s+700;else if(e.type===`drink`){o.ui();let t=K(O,e.row,e.col);pe(`+${e.amount}`,t.x,t.y,`#2c7a58`)}else if(e.type===`refill`){o.build();let t=Sh(O).energy;pe(`+${e.amount}`,t.x,t.y,`#2c7a58`)}else if(e.type===`build`)o.build(),a.coinPunch=k(s);else if(e.type===`levelup`)a.banner={text:e.text,until:s+2400},o.build();else if(e.type===`grant`&&!e.pending)a.pops.push({row:e.row,col:e.col,birth:k(s),dur:t.economy.animMs});else if(e.type===`openChest`)o.spawn();else if(e.type===`takeReward`){let t=n.board[e.row][e.col],r=K(O,e.row,e.col),i={x:O.rewardTray.x+O.rewardTray.w/2,y:O.rewardTray.y+O.rewardTray.h/2};t&&P(t,i.x,i.y,r.x,r.y,[{row:e.row,col:e.col}],`spawn`),o.spawn()}else if(e.type===`placePending`){let t=n.board[e.row][e.col],r=K(O,e.row,e.col),i={x:O.pendingBtn.x+O.pendingBtn.w/2,y:O.pendingBtn.y+O.pendingBtn.h/2};t&&P(t,i.x,i.y,r.x,r.y,[{row:e.row,col:e.col}],`spawn`),o.spawn()}r.ok&&j()}function setMergeHover(next){
  const previous=a.hover;
  if(previous?.merge&&next?.merge&&sameCell(previous,next)) return;
  const now=e.now();
  if(previous?.merge){
    const key=`${previous.row},${previous.col}`;
    const vortex=a.mergeVortices.get(key);
    if(vortex) a.mergeVortices.set(key,{...vortex,from:vortexOpenness(vortex,now),changed:now,closing:true});
  }
  if(next?.merge){
    const key=`${next.row},${next.col}`;
    const vortex=a.mergeVortices.get(key);
    a.mergeVortices.set(key,{birth:vortex?.birth??now,changed:now,from:vortex?vortexOpenness(vortex,now):0,closing:false});
  }
  a.hover=next;
}
function xe(e,r){if(!a.drag){setMergeHover(null);return}let i=a.drag.pending?n.pending[a.drag.index??0]:n.board[a.drag.row]?.[a.drag.col];if(!i){setMergeHover(null);return}for(let t=0;t<O.orders.length;t++)if(G(O.orders[t],e,r)){setMergeHover({kind:`order`,index:t});return}let o=Dh(O,e,r);if(!o){setMergeHover(null);return}const source = a.drag;
const lock = V(n,o.row,o.col);
const target = lock ? (lock.veil==='half'&&lock.cover!=='gift' ? Ty(lock) : null) : n.board[o.row][o.col];
const maxLevel = i.kind==='producer' ? jd(t,i.producerId) : i.kind==='product' ? sf(t,i.line) : 11;
const pair = n.levelRewardGuide==='merge' ? archiveTutorialPair(n) : null;
const merge = !source.pending && !sameCell(source,o) && !!target &&
  (!lock || lock.buried.kind==='producer' || lock.buried.kind==='product') &&
  lf(i,target,maxLevel) && (n.phase!=='opening'||mf(n,t,source,o)) &&
  allowsFirstOrderDrop(firstOrderAction(n),source,o) &&
  (!pair || sameCell(source,pair.from)&&sameCell(o,pair.to) || sameCell(source,pair.to)&&sameCell(o,pair.from));
setMergeHover({kind:'cell',row:o.row,col:o.col,merge})}function Se(e,r){let i=a.drag;if(a.drag=null,setMergeHover(null),!i)return;if(i.pending){let a=i.index??0,o=n.pending[a],s={x:O.pendingBtn.x+O.pendingBtn.w/2,y:O.pendingBtn.y+O.pendingBtn.h/2},c=Dh(O,e,r);if(!o||!c){o&&P(o,e,r,s.x,s.y,[],`snap`);return}let l=pm(n,t,c,a);if(!l.ok){P(o,e,r,s.x,s.y,[],`snap`);return}F(l);return}let o=n.board[i.row]?.[i.col];if(!o)return;let s={row:i.row,col:i.col},c=K(O,s.row,s.col),l=()=>P(o,e,r,c.x,c.y,[s],`snap`);if(n.levelRewardGuide!==`merge`&&G(O.pendingBtn,e,r)&&n.storageOpen){let i=fm(n,t,s);if(!i.ok)l();else{let t={x:O.pendingBtn.x+O.pendingBtn.w/2,y:O.pendingBtn.y+O.pendingBtn.h/2};P(o,e,r,t.x,t.y,[s],`snap`),F(i)}return}let u=Dh(O,e,r);
if(n.levelRewardGuide==='merge'){
 const pair=archiveTutorialPair(n);
 if(pair&&(!u||!(sameCell(s,pair.from)&&sameCell(u,pair.to)||sameCell(s,pair.to)&&sameCell(u,pair.from)))){l();return;}
}
if(!u||u.row===s.row&&u.col===s.col||n.phase===`opening`&&!mf(n,t,s,u)){l();return}const destinationPiece=n.board[u.row]?.[u.col]??(V(n,u.row,u.col)?Ty(V(n,u.row,u.col)):null);let d=mm(n,s,u,t);if(!d.ok){l();return}let f=K(O,u.row,u.col),p=d.events[0];
if(p?.type==='merge' && u.row===2 && u.col===1 && !n.b3CoinDropped){
  const target=nf(n,u.row,u.col);
  if(target){
    const coin=B(n,'coin',1);
    n.board[target.row][target.col]=coin;
    n.b3CoinDropped=true;
    const to=K(O,target.row,target.col);
    P(coin,f.x,f.y,to.x,to.y,[target],'produce');
    A();
  }
}
if(p?.type===`move`)P(o,e,r,f.x,f.y,[u],`snap`),I(p.toRow,p.toCol);else if(p?.type===`swap`){let t=n.board[s.row]?.[s.col];P(o,e,r,f.x,f.y,[u],`snap`),t&&P(t,f.x,f.y,c.x,c.y,[s],`snap`),I(p.bRow,p.bCol)}else p?.type===`merge`?I(p.row,p.col):I(u.row,u.col);if(n.levelRewardGuide==='merge'&&p?.type==='merge'){
  n.levelRewardGuide='produce';
  n.rewardProducerTapUid=n.board[p.row][p.col]?.uid;
  delete n.levelRewardArchiveUid;
  A();
}F(d,p?.type===`merge`?{mergeInputs:[
  {item:o,dx:e-f.x,dy:r-f.y-16},
  ...(destinationPiece?[{item:destinationPiece,dx:0,dy:0}]:[]),
]}:undefined)}function resetPlaytestView() {
  a = he();
  nm(n);
  c = 'house';
  d = null;
  f = null;
  p = false;
  l = false;
  w = null;
  E = null;
  T = 0;
  ne = null;
  re = null;
  C = -1;
  se.clear();
  profileDraft = warehouse = panelPointer = null;
  syncAudioPreferences();
}
function openStoryFromOrder() {
  if (!storyAvailable(n,t)) return;
  if (n.lesson==='book') n.lesson='free';
  if (n.lesson!=='free') return;
  Qm(n,t);
  n.hammerGuideSeen=true;
  if(n.storyCard?.no===2) n.chapterTwoInviteAcknowledged=true;
  n.storyForce=Wm(n,t)?.id==='s1'||Wm(n,t)?.id==='s2';
  n.storyFromHammer=true;
  a.taskOpenedAt=e.now();
  o.ui();
  A();
}
function openTaskAtMarker() {
  if (!storyMarkerBox(O,n,t,g)) return;
  Qm(n,t);
  if (!n.storyCard) return;
  n.storyForce=firstStoryGuide(n,t);
  n.storyFromHammer=true;
  a.taskOpenedAt=e.now();
  o.ui();
  A();
}
function grantStoryXp() {
  syncEarlyStoryProgress(n,t);
  n.xp+=t.economy.xpPerTask;
  n.storyXpPending=0;
  a.storyXpStartedAt=null;
  o.land(o.now());
  F({ok:true,events:bm(n,t,i)});
  if(n.postStoryGift){
    n.giftModal=n.postStoryGift;
    n.postStoryGift=null;
  }
  A();
}
function crateRewardReady() { return a.crateRewardAt!=null&&e.now()-a.crateRewardAt>=270; }
function dismissCrateReward() {
  n.crateRewards.shift();
  a.crateRewardAt=n.crateRewards.length?e.now():null;
  o.ui();
  A();
}
function levelFlightActive(){return !!a.levelFlight||a.diamondFlightAt!=null;}
function collectLevelRewards(){
 const rewards=n.levelModal.rewards.filter(reward=>reward.id!=='gift'&&!(n.levelModal.level===3&&['pack','energy'].includes(reward.id)));
 if(levelClipTiming(a.levelClip,e.now()-a.levelOpenedAt).age<levelReadyMs(rewards.length))return;
 if(rewards.length)a.levelFlight={at:e.now(),rewards};
 F(xm(n,t,i));
 A();
}
function finishGift(){
 const shopTutorial=n.giftModal?.shopTutorial;
 F(Xm(n,t,i));
 if(shopTutorial)n.shopGuide='entry';
 A();
}
function claimGiftAt(x,y){
 const gift=n.giftModal;
 if((gift.chestTaps??0)<3){
   if(G(starterChestBox(O),x,y)){
     gift.chestTaps=(gift.chestTaps??0)+1;
     a.giftChestAt=e.now();
     if(gift.chestTaps===3)a.giftOpenedAt=e.now()+310;
     o.ui();A();
   }
   return;
 }
 if(e.now()-(a.giftChestAt??-Infinity)<310)return;
 if(diamondGift(n)){
   if(e.now()-a.giftOpenedAt>=diamondClaimMs&&G(diamondClaimButton(O),x,y)){
     a.diamondFlightAt=e.now();
     o.ui();
   }
 }else if(G(Ph(O),x,y))finishGift();
}
function cleaningActive() { return a.cleaningAt!=null && e.now()-a.cleaningAt<cleaningMs; }
function setStoryAnimation(key, at=e.now()) { a[key]=at; }
function taskReady() { return e.now()-(a.taskOpenedAt ?? -Infinity)>=hainanTaskEntryMs; }
function returnFromFirstStory() {
  n.firstStoryReturn=false;
  n.storyFromHammer=false;
  Ip(n,t,i);
  Ne('board');
  A();
}
function panelPress(x,y) {
  if (profileDraft) {
    const layout=profileLayout(O);
    if (G(layout.close,x,y)) { profileDraft=null; return; }
    if (G(layout.rename,x,y)) {
      const value=window.prompt('输入昵称',profileDraft.name);
      if (value!==null && profileDraft) profileDraft.name=Array.from(value.trim()).slice(0,16).join('');
      return;
    }
    if (G(layout.save,x,y)) {
      profileDraft.savedAt=e.now();
      n.profileAvatar=profileDraft.avatar;
      n.profileName=profileDraft.name;
      o.ui();
      A();
      return;
    }
    const toggle=layout.toggles.findIndex(box=>G(box,x,y));
    if (toggle>=0) {
      const key=['effectsOn','musicOn','mergeHintsOn'][toggle];
      const active=profileSettings(n)[['effects','music','hint'][toggle]];
      n[key]=!active;
      syncAudioPreferences();
      o.ui();
      A();
      return;
    }
    const avatar=layout.avatars.findIndex(box=>G(box,x,y));
    if (avatar>=0) { profileDraft.avatar=avatar; o.ui(); }
    return;
  }
  if (!warehouse) return;
  const layout=warehouseLayout(O);
  if (G(layout.close,x,y)) { warehouse=null; return; }
  const lastPage=Math.max(0,Math.ceil(n.pending.length/layout.slots.length)-1);
  if (G(layout.previous,x,y)) { warehouse.page=Math.max(0,warehouse.page-1); return; }
  if (G(layout.next,x,y)) { warehouse.page=Math.min(lastPage,warehouse.page+1); return; }
  const slot=layout.slots.findIndex(box=>G(box,x,y));
  const index=warehouse.page*layout.slots.length+slot;
  if (slot<0||!n.pending[index]) return;
  const cell=tf(n)[0];
  if (!cell) { fe('棋盘已满'); return; }
  const pending=pm(n,t,cell,index);
  if (pending.ok) {
    const piece=n.board[cell.row][cell.col], target=K(O,cell.row,cell.col), from=layout.slots[slot];
    P(piece,from.x+from.w/2,from.y+from.h/2,target.x,target.y,[cell],'spawn');
    o.ui();
    warehouse.page=Math.min(warehouse.page,Math.max(0,Math.ceil(n.pending.length/layout.slots.length)-1));
    A();
  }
}
function Ce(r){r.kind!==`tunerWipe`&&(h=!1);let d=e.now();if(r.kind==='storyHammer')openStoryFromOrder();
else if(r.kind==='storyMarker')openTaskAtMarker();
else if(r.kind==='profile'){const info=profileSettings(n);profileDraft={avatar:info.avatar,name:info.name,savedAt:-Infinity};o.ui();}
else if(r.kind==='pending'&&c==='board'&&n.storageLesson!==2&&n.storageLesson!==3)warehouse={page:0};
else if(r.kind===`enter`)Bm(n,t),o.ui(),j();else if(r.kind===`sell`){
  const selectedPiece=w&&n.board[w.row]?.[w.col];
  if (!selectedPiece && n.sale) {
    const {cell,piece,coins}=n.sale;
    const original=n.board[cell.row]?.[cell.col]===null&&!V(n,cell.row,cell.col);
    const target=original?cell:tf(n)[0];
    if(!target){fe('棋盘已满');return;}
    if(n.coins<coins){fe('金币不足，无法撤回');return;}
    n.board[target.row][target.col]=piece;
    n.coins-=coins;
    n.sale=null;
    I(target.row,target.col);
    o.ui();
    A();
    return;
  }
  if(!w)return;
  const result=removeBoardProduct(n,w);
  if(result.ok){w=null;F(result);A();}
}else if(r.kind===`chain`){if(n.phase!==`play`)return;let e=w?n.board[w.row]?.[w.col]:n.sale?.piece;if(e?.kind===`producer`)E={line:e.line,level:e.level,source:`producer`,producerId:e.producerId};else if(e?.kind===`product`)E={line:e.line,level:e.level,source:`order`};else return;o.ui()}else if(r.kind===`house`)n.lesson===`book`&&(n.lesson=`home2`),Ne(`house`);else if(r.kind===`complete`){
  
  const order=n.orders[r.index];
  const slot=O.tableSlots[r.index];
  const rewardBox=O.orderGuests[r.index]??O.orders[r.index];
  if(!order||!rewardBox||!Lp(n,order))return;
  const result=Kp(n,order.id,t,i,d);
  if(result.ok&&slot){
    (a.guestExits??=[]).push({
      order,index:r.index,slot,scale:O.board.cell/(hainanUI.mergeBoard.h/9),
      startedAt:d,
    });
  }
  F(result,{coinFrom:{x:rewardBox.x+rewardBox.w/2,y:rewardBox.y+rewardBox.h*.66}});
}else if(r.kind===`skip`){if(o.ui(),n.phase===`story`){nm(n),s.sync(t.opening,n.storyStep,!1),j();return}let e=n.openingStep<t.copy.tutorial.length;ph(n,t,i),e||fe(`可以自由合成了`),c=`board`,j()}else if(r.kind===`story`)ke(),o.ui(),j();else if(r.kind===`hotspot`)o.ui(),fh(n,t),j();else if(r.kind===`sheet`){let e=t.buildings.steps[0]?.tasks[0];if(!e)return;F(Km(n,e.id,null,t,i,d))}else if(r.kind===`helpOk`)n.showHelp=!1,o.ui(),j();else if(r.kind===`modalPrimary`){let e=n.freeRefillUsed?zm(n,t,d):ip(n,t,d);e.ok&&(f=null),F(e)}else if(r.kind===`modalGhost`){if(n.freeRefillUsed){let e=ap(n,t,d);e.ok&&(f=null),F(e);return}f=null,o.ui()}else if(r.kind===`modalClose`)f=null;else if(r.kind===`mult`)fe(`产出 ${Wf(n,t)} 倍`),j();else if(r.kind===`refill`)f=`energy`,j();else if(r.kind===`shop`){if(n.level>=3){n.shopOpen=true;j();}}else if(r.kind===`shopClose`)n.shopOpen=!1,j();else if(r.kind===`detailClose`)If(n),j();else if(r.kind===`tune`||r.kind===`tunerClose`)p=r.kind===`tune`,h=!1,o.ui();else if (r.kind === 'tunerEnergy') {
  yf(n, d, t);
  n.energy += 100;
  if (n.energy >= t.economy.energyMax) n.energyTs = d;
  o.ui();
  A();
} else if (r.kind === 'tunerWipe') {
  if (!h) {
    h = true;
    o.ui();
    return;
  }
  h = false;
  e.storageSet(jb, '');
  t = st();
  n = Cf(d, t);
  resetPlaytestView();
  A();
}else if(r.kind===`back`){n.storyMarkerTask=null;if(n.lesson===`home1`&&(n.lesson=`talk1`),n.lesson===`home3`){n.lesson=`free`,n.phase=`play`,n.openingStep=t.copy.tutorial.length;let e=Wm(n,t);e&&(n.guidedTask=e.id),n.guide=`none`,n.notice=null}Ne(`board`)}else if(r.kind===`settings`)l=!l,u=d,o.ui(),j();else if(r.kind===`storyBook`)n.lesson===`book`?(n.lesson=`home2`,Ne(`house`)):eh(n,t)&&(Qm(n,t),j());else if(r.kind===`zoom`)r.dir===0?(_=!1,O=N(),_e()):we(O.map.x+O.map.w/2,O.map.y+O.map.h/2,r.dir>0?1.12:.89),o.ui();else if(r.kind===`build`||r.kind===`choice`){let e=Wm(n,t);if(!e)return;let a=r.kind===`choice`?e.choices?.[r.index]?.id??null:null;F(Km(n,e.id,a,t,i,d))}else if(r.kind===`daily`&&n.level>=6){n.dailyTasksOpen=true;o.ui();}else if(r.kind===`reward`)F(af(n,t)),Fm(n,t);else if(r.kind===`rush`||r.kind===`adRush`){let e=w;if(!e)return;let i=n.locks.find(t=>t.row===e.row&&t.col===e.col),a=H(n,t,`giftRush`)?`free`:r.kind===`adRush`?`ad`:`gem`;i?.cover===`gift`&&!n.board[e.row]?.[e.col]?F(Im(n,e,t,a)):F(Em(n,e,t,a))}else if(r.kind!==`pending`&&r.kind!==`order`&&r.kind!==`orderStrip`&&r.kind!==`orderIcon`&&r.kind===`cell`){re=null;let e=n.locks.find(e=>e.row===r.row&&e.col===r.col);if(e?.cover===`gift`&&!n.board[r.row][r.col]){n.armed=null,n.chainPop=null,I(r.row,r.col),F(Tm(n,r,t,d));return}if(e&&!n.board[r.row][r.col]){if(n.armed=null,n.chainPop=null,n.phase===`opening`)return;I(r.row,r.col);return}let o=n.board[r.row]?.[r.col];if(!o){w=null,n.armed=null,n.chainPop=null;return}
const previousTap = a.pieceTaps.get(o.uid)
const from = previousTap ? pieceTapScale(d - previousTap.started, previousTap.from) : 1
a.pieceTaps.set(o.uid, { started: d, from })
if(o.kind===`potion`||o.kind===`gem`){let e=qf(n,r,t,d);if(e.reason===`arm`){I(r.row,r.col);return}w=null,F(e);return}n.armed=null,n.chainPop=null;let s=w?.row===r.row&&w?.col===r.col;
if(o.welcomeGuide){
  I(r.row,r.col);
  if(!o.welcomeStage){o.welcomeStage='cooldown';o.readyAt=d+t.economy.giftCooldownMs;setStoryAnimation('welcomeStageAt');A();}
  return;
}
if(I(r.row,r.col),!s && firstOrderAction(n)?.kind !== `produce`){n.mintStep===`select`&&o.kind===`producer`&&o.producerId===`bev`&&(n.mintStep=`produce`);return}if(o.kind===`producer`){
  const result=zf(n,r,t,i,d);
  F(result);
  if(n.lesson==='focus' && !n.discoveryDone){
    n.discoveryFlour=(n.discoveryFlour??0)+result.events.filter(event=>event.type==='spawn').length;
    if(n.discoveryFlour>=2){n.discoveryDone=true;n.phase='play';A();}
  }
}else if(o.kind===`product`&&t.items.lines.some(e=>e.id===o.line&&e.collect)){let e=Hf(n,r,t);e.ok&&(w=null),F(e)}else if(o.kind===`product`&&o.tag===`bubble`){return}else if(o.kind===`rewardBox`)F(Cm(n,r,t,i));else if(o.kind===`chest`){let e=new Set(Cd(n).map(e=>e.item.uid));F(np(n,r,t,i,d));for(let r of Cd(n))r.item.kind===`potion`&&!e.has(r.item.uid)&&a.pops.push({row:r.row,col:r.col,birth:k(d),dur:t.economy.animMs})}else if(ff(n))I(r.row,r.col);else return}}function I(t,n){w={row:t,col:n},te=e.now()}function we(e,t,n){let r=O.map.x+O.map.w/2,i=O.map.y+O.map.h/2,a=g.x+(e-r)/g.scale,o=g.y+(t-i)/g.scale;g.scale=mt(g.scale*n,.35,2.6),g.x=a-(e-r)/g.scale,g.y=o-(t-i)/g.scale}function Ee(){if(n.phase!==`opening`)return!1;let e=uf(t,n)?.id;return e===`merge`||e===`mergeC`||e===`mergeD`}function De(e){let t=jm(n);t!==D&&(D=t,ae=e,oe=0)}function Oe(e){if(Ff(n)===`mint`&&n.mintStep&&n.mintStep!==`off`&&n.mintStep!==`talk`&&n.mintStep!==`wait`){if(n.mintStep===`select`||n.mintStep===`produce`){if(e.kind!==`cell`)return!0;let t=n.board[e.row]?.[e.col];return!(t?.kind===`producer`&&t.producerId===`bev`&&t.level>=5)}if(n.mintStep===`merge`){if(e.kind!==`cell`)return!0;let t=n.board[e.row]?.[e.col];return t?.kind!==`product`||t.line!==`mint`}if(n.mintStep===`deliver`)return e.kind!==`complete`}if(n.phase!==`opening`||e.kind===`skip`)return!1;let r=uf(t,n);if(!r||r.type===`对话`)return!1;let i=(t,n)=>e.kind===`cell`&&e.row===t&&e.col===n;if(r.id===`merge`){let e=t.board.roles.mergeA,n=t.board.roles.mergeB;return!(i(e.row,e.col)||i(n.row,n.col))}if(r.id===`mergeC`||r.id===`unlock`){if(e.kind!==`cell`)return!0;let r=n.board[e.row]?.[e.col],a=t.board.roles.unlock;return!(r?.kind===`producer`||i(a.row,a.col))}if(r.id===`mergeD`){if(e.kind!==`cell`)return!0;let r=n.board[e.row]?.[e.col],a=t.board.roles.mergeD;return!(r?.kind===`producer`||a&&i(a.row,a.col))}return!0}function ke(){let r=n.storyStep,i=vg(t.opening,r)?.page;r===0&&s.sync(t.opening,0,!0),tm(n,t),a.comicFrom=r,a.comicFadeAt=e.now(),i!==vg(t.opening,n.storyStep)?.page&&(a.pagePushAt=e.now()),bg(t.opening,r,n.storyStep)&&(a.silaAt=e.now()+420,a.shakeUntil=a.silaAt+460),s.sync(t.opening,n.storyStep,n.phase===`story`)}function Ae(r,o){let s=jh(O,r,o);if(n.lesson===`book`&&s?.kind===`storyBook`)return n.guide=`none`,n.notice=null,n.lesson=`home2`,Ne(`house`),!0;if(n.lesson===`deliver`&&s?.kind===`complete`){if (!n.orders[s.index]) return !1;Ce(s);return !0}return!1}function je(e,r){if(c!==`house`||n.lesson!==`home1`&&n.lesson!==`home3`||!G(onboardingBox(O,'kitchen'),e,r))return!1;if(n.lesson===`home1`)n.lesson=`talk1`;else{n.lesson=`free`,n.phase=`play`,n.openingStep=t.copy.tutorial.length;let e=Wm(n,t);e&&(n.guidedTask=e.id),n.guide=`none`,n.notice=null}return Ne(`board`),!0}function Me(e,t){let r=n.lesson;if(!r||r===`free`||r===`merge`||r===`mergeC`||r===`mergeD`)return!1;let i=jh(O,e,t)??{kind:`swallow`};if(i.kind===`tune`)return!1;if(r===`home1`||r===`home3`)return i.kind!==`back`;if(r===`home2`)return n.lesson=`home3`,j(),!0;if(r===`talk1`)return n.lesson=`merge`,j(),!0;if(r===`focus`){if(n.discoveryDone)return !1;if(i.kind!==`cell`)return!0;
const action = firstOrderAction(n);
if (action) return action.kind === 'produce' ? !sameCell(i, action.at) : !sameCell(i, action.from) && !sameCell(i, action.to);
let e=n.board[i.row]?.[i.col];return e?.kind===`producer`&&e.producerId===`food`&&e.level>=4?!1:e?.kind!==`product`||e.line!==`food`}return r===`deliver`?i.kind!==`complete`:r===`book`&&i.kind!==`storyBook`&&i.kind!==`house`}function Ne(r){d||r!==c&&(r===`house`&&(H(n,t,`build`)&&Vm(n,t,i)),d={to:r,started:e.now(),freeze:null},o.ui(),j())}function Pe(e){if(!d)return 0;if(d.freeze!=null)return d.freeze;return(e-d.started)/shutterDuration}function Fe(r,a,s){if(o.unlock(),ie=e.now(),d)return;O=N();
if(levelFlightActive())return;
if(n.crateRewards?.length){
  if(G(crateRewardButton(O),r,a)&&crateRewardReady()){
    se.set(s,{id:s,x:r,y:a,sx:r,sy:a,hit:{kind:'crateReward'},moved:false});
  }
  return;
}
if (profileDraft||warehouse) { panelPointer={id:s,x:r,y:a}; return; }
const marker=storyMarkerBox(O,n,t,g);
if(marker&&!O.showModal){
  if(G(marker,r,a)){
    se.set(s,{id:s,x:r,y:a,sx:r,sy:a,hit:{kind:'storyMarker'},moved:false});
    return;
  }
  if(firstStoryGuide(n,t))return;
}
if (c==='house' && n.storyXpPending && !n.buildStory && !n.decorate) return;
if(c==='house'&&n.shopGuide==='entry'&&!Ff(n)&&!n.buildStory&&!p){
  if(G(shopHitBox(O),r,a)){
    n.shopOpen=true;
    n.shopGuide=shopAvailable(n,'free',e.now())?'claim':null;
    o.ui();A();
  }
  return;
}

if(c==='board'&&n.teaGuide&&!Ff(n)&&!p&&!E&&!n.levelRewardGuide){
  const guide=n.teaGuide;
  const target=Cd(n).find(({item})=>item.uid===guide.uid);
  if(!target){n.teaGuide=null;A();}
  else if(guide.stage==='produce'&&G(Ch(O,target.row,target.col),r,a)){
    I(target.row,target.col);
    const result=zf(n,target,t,i,e.now());F(result);
    if(result.events.some(event=>event.type==='spawn'))guide.stage='details';
    A();return;
  }else if(guide.stage==='details'&&G(O.chainBtn,r,a)){
    I(target.row,target.col);
    E={line:target.item.line,level:target.item.level,source:'producer',producerId:'bev'};
    n.teaGuide=null;o.ui();A();return;
  }
}
if(c==='board'&&!Ff(n)&&!p&&!E&&!n.levelRewardGuide){
  const welcome=welcomeGuideCell(n);
  const selected=w&&n.board[w.row]?.[w.col];
  if(!welcome?.item.welcomeStage&&selected?.tag==='bubble'&&G(welcomeDockAction(O),r,a)){
    const result=th(n,w,t);
    if(result.ok)w=null;
    F(result);
    A();
    return;
  }
  if(welcome?.item.welcomeStage&&G(welcomeDockAction(O),r,a)){
    if(welcome.item.welcomeStage==='cooldown'){
      welcome.item.welcomeStage='free';
      setStoryAnimation('welcomeStageAt');
    }else{
      const result=np(n,welcome,t,i,e.now());
      F(result);
    }
    A();return;
  }
}
if(c==='board'&&n.levelRewardGuide&&!Ff(n)&&!p){
  if(n.levelRewardGuide==='claim'&&G(O.rewardTray,r,a)){
    F(af(n,t));A();return;
  }
  if(n.levelRewardGuide==='produce'){
    const cell=Dh(O,r,a);
    if(cell&&n.board[cell.row]?.[cell.col]?.uid===n.rewardProducerTapUid){
      I(cell.row,cell.col);F(zf(n,cell,t,i,e.now()));A();
    }
    return;
  }
  if(n.levelRewardGuide==='merge'){
    const pair=archiveTutorialPair(n);
    const cell=Dh(O,r,a);
    if(pair&&(!cell||![pair.from,pair.to].some(item=>sameCell(item,cell))))return;
  }
}
if (c==='house' && n.firstStoryReturn && !Ff(n) && !n.buildStory) {
  if (cleaningActive()) return;
  const kind=G(onboardingBox(O,'kitchen'),r,a)?'storyReturn':'map';
  se.set(s,{id:s,x:r,y:a,sx:r,sy:a,hit:{kind},moved:false,camX:g.x,camY:g.y});
  return;
}
if (c==='board' && !n.levelRewardGuide && O.hammer.w && (firstStoryGuide(n,t) || chapterTwoInvite(n,t)) && !p && !Ff(n) && !O.showModal && !E) {
  if (G(O.hammer,r,a)) se.set(s,{id:s,x:r,y:a,sx:r,sy:a,hit:{kind:'storyHammer'},orderScroll:T,moved:false});
  return;
}
if (c==='house' && n.phase!=='story' && !p && !Ff(n) && !n.buildStory && !O.showModal && !E && n.lesson==='free' && G(O.avatarSlot,r,a)) {
  se.set(s,{id:s,x:r,y:a,sx:r,sy:a,hit:{kind:'profile'},moved:false});
  return;
}
if (p || n.phase !== 'story' && G(O.tuneBtn, r, a)) {
  const hit = p ? jh(O, r, a) : { kind: 'tune' };
  se.set(s, { id: s, x: r, y: a, sx: r, sy: a, hit, moved: false });
  return;
}
if(n.phase===`story`){d_().tap(r,a,e.now(),t)===`enter`&&(d_().stop(),nm(n),c=`house`,A(),j());return}if(je(r,a)||Ae(r,a))return;
if(c==='house' && !Ff(n) && !n.buildStory && !n.decorate && !p && G(onboardingBox(O,'kitchen'),r,a)){
  n.kitchenReturnHint=false;n.storyFromHammer=false;Ne('board');A();return;
}
if(c==='house'&&n.lesson==='home1'&&!Ff(n)&&jh(O,r,a)?.kind==='map'){
  se.set(s,{id:s,x:r,y:a,sx:r,sy:a,hit:{kind:'map'},moved:false,camX:g.x,camY:g.y});
  return;
}
if(l&&c===`house`&&jh(O,r,a)?.kind!==`settings`){l=!1,u=e.now(),j();return}if(Me(r,a))return;if(c===`house`&&jh(O,r,a)?.kind===`settings`){l=!l,u=e.now(),o.ui(),j();return}if(n.buildStory && c==='house'){
  if(['s1','s2','s3','s4','s5','s6'].includes(n.buildStory.taskId) && n.storyFromHammer){
    const taskId=n.buildStory.taskId;
    const later=taskId==='s3'||taskId==='s4'||taskId==='s5'||taskId==='s6';
    const skip=G(onboardingBox(O,later?'chapter3-skip':'skip'),r,a);
    const done=n.buildStory.index>=(taskId==='s6'?chapterSixSteps:taskId==='s5'?chapterFiveSteps:taskId==='s4'?chapterFourSteps:taskId==='s3'?chapterThreeSteps:taskId==='s2'?chapterTwoSteps:storyLineCount);
    if(skip || done && G(onboardingBox(O,later?'chapter3-continue':'continue'),r,a)){
      n.buildStory=null;
      if(taskId!=='s1'&&taskId!=='s2')n.kitchenReturnHint=true;
      else setStoryAnimation('cleaningAt');
      o.ui();
    }else if(!done){
      n.buildStory.index++;setStoryAnimation('storyLineAt');o.ui();
    }
  }else {ch(n,t);if(!n.buildStory)n.kitchenReturnHint=true;}
  A();return;
}let f=Ff(n);if(f==='smileIntro'){
  if(G(producerPickLayout(O).options[2],r,a)){n.smileLesson='off';o.ui();A();}
  return;
}if(f==='giftLocked'){
  const {options}=producerPickLayout(O);
  if(G(options[2],r,a))finishGift();
  return;
}if(f==='dailyTasks'){
  const {card,options}=producerPickLayout(O);
  if(G(options[2],r,a)||!G(card,r,a))n.dailyTasksOpen=false;
  return;
}if(f==='producerPick'){
  const index=producerPickLayout(O).options.findIndex(box=>G(box,r,a));
  if(index<0)return;
  const {row,col,uid}=n.producerPick;
  if(n.board[row]?.[col]?.uid===uid){
    n.board[row][col]=Ed(n,producerPickOptions[index],t,1);
    n.hasProducer[producerPickOptions[index]]=true;
  }
  n.producerPick=null;
  o.ui();
  A();
  return;
}if(f===`level`){collectLevelRewards();return}if(f===`gift`){claimGiftAt(r,a);return}if(f===`smile`){G(Ih(O),r,a)&&(n.smileModal=null);return}if(f===`detail`){jh(O,r,a)?.kind===`detailClose`&&(If(n),j());return}if(f===`talk`){G(Fh(O).ok,r,a)&&(n.notice?Lf(n):lh(n,t),j());return}if(f===`story`){
  if(!taskReady())return;
  if(G(onboardingBox(O,'close'),r,a)){
    if(n.storyForce)return;
    $m(n);n.storyFromHammer=false;A();
  }else if(G(designBox(O,252,1591,579,182),r,a)){
    const task=Wm(n,t);
    if(task){
      const result=Km(n,task.id,null,t,i,e.now(),true);
      if(result.ok){
        n.storyMarkerTask=null;
        if(['s1','s2','s3','s4','s5','s6'].includes(task.id)){
          n.firstStoryReturn=task.id==='s1'||task.id==='s2';
          if(task.id==='s2')n.chapterTwoPending=false;
          n.buildStory={taskId:task.id,index:0};
          if(task.id==='s6'&&n.giftModal){
            n.postStoryGift=n.giftModal;
            n.giftModal=null;
          }
          setStoryAnimation('storyLineAt',e.now()+shutterDuration);
        }else if(!n.buildStory&&!n.decorate){
          n.kitchenReturnHint=true;
        }
        Ne('house');
      }
      F(result);
      if(result.ok)A();
    }
  }
  return;
}if(f===`shop`){
  if(n.shopReceipt){n.shopReceipt=null;A();return;}
  if(G(kh(O).close,r,a)){
    n.shopOpen=false;
    if(n.shopGuide==='claim')n.shopGuide=shopAvailable(n,'free',e.now())?'entry':null;
    A();return;
  }
  const offer=shopOffers.find(offer=>G(onboardingBox(O,'shop-'+offer.key),r,a));
  if(offer&&(!n.shopGuide||offer.key==='free'))F(buyShopOffer(n,t,i,offer,e.now()));
  A();return;
}
if(c===`house`&&n.decorate){let e=Nh(O);if(G(e.close,r,a)){n.decorate=null,j();return}if(G(e.ok,r,a)){F(dh(n,t));return}let i=e.swatches.findIndex(e=>G(e,r,a));i>=0&&(uh(n,i),j());return}if(!f&&n.smiles>=t.economy.smileGoal&&G(O.smileSlot,r,a)){F(qp(n,t,i));return}if(E){let e=_v(O,t,n,E),i=yv(e,r,a);i===`source`&&e.source?(E={line:e.source.piece.line,level:e.source.level,source:`producer`,producerId:e.source.producerId},o.ui()):(i===`close`||i===`outside`)&&(E=null);return}let h=uf(t,n),_=jh(O,r,a)??{kind:`swallow`},v=n.phase===`opening`?null:wh(O,n,t);if(De(e.now()),Mm(n,t)){if(!(_.kind===`tune`||n.phase===`opening`&&_.kind===`skip`||(v?G(v,r,a):!Oe(_)))){if(oe+=1,!Ee()&&(oe>=3||e.now()-ae>(t.economy.guideTimeoutMs??3e3))){Nm(n,t),j();return}if(v&&!G(v,r,a)||Oe(_))return}}else if(!f&&v&&_.kind!==`tune`&&!G(v,r,a))return;c===`board`&&n.phase===`play`&&n.storageLesson===1?(_.kind===`skip`?n.storageLesson=4:_.kind!==`tune`&&(n.storageLesson=2),j()):c===`board`&&n.phase===`play`&&n.storageLesson>1&&n.storageLesson<4&&_.kind===`skip`?(n.storageLesson=4,j()):(c!==`board`||n.phase!==`play`||n.storageLesson!==2&&n.storageLesson!==3||_.kind===`cell`||_.kind===`pending`||_.kind===`skip`)&&(h?.type===`对话`&&_.kind!==`skip`?(df(n,t),o.ui(),j()):Oe(_)||se.set(s,{id:s,x:r,y:a,sx:r,sy:a,hit:_,moved:!1,camX:g.x,camY:g.y,orderScroll:T,downAt:e.now()}))}function Ie(e,r,o){let s=se.get(o);if(!s)return;s.x=e,s.y=r,!s.moved&&Math.hypot(e-s.sx,r-s.sy)>22&&(s.moved=!0);let l=s.hit;if (p || l.kind === `tune`) return;if(s.hit.kind===`map`&&s.moved&&c===`house`){let t=w_(s.camX-(e-s.sx)/g.scale,s.camY-(r-s.sy)/g.scale,O.w,O.h);g.x=t.x,g.y=t.y,g.scale=t.scale;return}let u=s.sy>=O.orderClip.y&&s.sy<O.orderClip.y+O.orderClip.h;if(s.moved&&(s.hit.kind===`order`||s.hit.kind===`orderStrip`||s.hit.kind===`orderIcon`||s.hit.kind===`storyHammer`||s.hit.kind===`reward`||s.hit.kind===`daily`||s.hit.kind===`complete`||u&&(s.hit.kind===`swallow`||s.hit.kind===`refill`))){(Mm(n,t)||O.hammer.w&&firstStoryGuide(n,t))||(ne=null,T=Zp(s.orderScroll,e-s.sx,O.orderMaxScroll,t.economy.orderOverscroll??120));return}s.moved&&s.hit.kind===`pending`&&C<0&&n.pending.length&&(a.drag={row:-1,col:-1,x:e,y:r,pending:!0,index:dm(n,t)},C=o);let d=Mm(n,t)?wh(O,n,t):null,h=!!d&&G(d,s.sx,s.sy);s.moved&&s.hit.kind===`cell`&&C<0&&O.mode===`board`&&!p&&!f&&!h&&n.board[s.hit.row]?.[s.hit.col]&&(n.armed=null,n.chainPop=null,a.drag={row:s.hit.row,col:s.hit.col,x:e,y:r},C=o),a.drag&&C===o&&(a.drag.x=e,a.drag.y=r,xe(e,r))}function L(r,i,s){
if(panelPointer?.id===s){
  const press=panelPointer;
  panelPointer=null;
  if(Math.hypot(r-press.x,i-press.y)<18)panelPress(r,i);
  return;
}
let l=se.get(s);if(se.delete(s),!l)return;
if (!l.moved && c==='house' && !p && !O.showModal && !Ff(n) && !n.buildStory && l.hit.kind!=='storyReturn') {
  a.mainTaps ??= [];
  a.mainTaps.push({x:r,y:i,time:e.now()});
}
if(l.hit.kind==='crateReward'){
  if(!l.moved&&G(crateRewardButton(O),r,i)&&crateRewardReady())dismissCrateReward();
  return;
}
if(l.hit.kind==='storyMarker'){
  const marker=storyMarkerBox(O,n,t,g);
  if(!l.moved&&marker&&G(marker,r,i))Ce(l.hit);
  return;
}
if (l.hit.kind==='storyReturn') {
  if(!l.moved && G(onboardingBox(O,'kitchen'),r,i)) returnFromFirstStory();
  return;
}
if (l.hit.kind==='storyHammer' && !l.moved) {
  if(G(O.hammer,r,i))Ce(l.hit);
  return;
}
if (p || l.hit.kind === 'tune') {
  const x = r === 0 && i === 0 ? l.x : r;
  const y = r === 0 && i === 0 ? l.y : i;
  const release = p ? jh(O, x, y)?.kind : G(O.tuneBtn, x, y) ? 'tune' : null;
  if (!l.moved && release === l.hit.kind) Ce(l.hit);
  return;
}
if(a.drag&&C===s){Se(r,i),C=-1;return}let u=Mm(n,t)?wh(O,n,t):null,d=r,f=i;if(r===0&&i===0&&(l.sx!==0||l.sy!==0)&&(d=l.x,f=l.y),u&&G(u,l.sx,l.sy)){let r=Math.hypot(d-l.sx,f-l.sy),i=G(u,d,f),a=e.now()-l.downAt<450;if(i||r<=64||a){let e=Dm(n,t);e===`reward`?Ce({kind:`reward`}):e===`chest`&&n.chestCell?Ce({kind:`cell`,row:n.chestCell.row,col:n.chestCell.col}):Ce(l.hit);return}}if(l.hit.kind===`order`||l.hit.kind===`orderStrip`||l.hit.kind===`orderIcon`||l.hit.kind===`storyHammer`||l.hit.kind===`reward`||l.hit.kind===`daily`||l.hit.kind===`complete`){let a=Yp({moved:l.moved,dx:r-l.sx,onComplete:l.hit.kind===`complete`,onIcon:l.hit.kind===`orderIcon`});if(Mm(n,t)){let e=wh(O,n,t);e&&G(e,r,i)&&G(e,l.sx,l.sy)&&Ce(l.hit);return}if(l.moved){let n=O.orderMaxScroll;T<-.5||T>n+.5?ne={from:T,to:T<0?0:n,start:e.now(),dur:Math.max(1,t.economy.orderBounceMs??320)}:T=mt(T,0,n)}if(!l.moved&&(l.hit.kind===`reward`&&G(O.rewardTray,r,i)||l.hit.kind===`daily`&&G(O.dailyBtn,r,i))){Ce(l.hit);return;}if(a===`complete`&&l.hit.kind===`complete`&&Ce(l.hit),a===`icon`&&l.hit.kind===`orderIcon`&&n.phase===`play`){let e=n.orders[l.hit.order]?.slots[l.hit.slot];e&&(w=null,re={line:e.line,level:e.level},E={line:e.line,level:e.level,source:`order`},o.ui())}}else if(!l.moved){if(c===`house`&&n.lesson===`free`&&!Ff(n)){let e=O_(O.w,O.h,g),r=k_(O.w,O.h,g),i=G(e,l.sx,l.sy)&&G(e,d,f),a=G(r,l.sx,l.sy)||G(r,d,f);if(i&&!a&&!Wm(n,t)?.id.startsWith(`s`)){Qm(n,t),j();return}}if(n.chainPop&&O.mode===`board`){let e=Mh(O);if(G(e.close,r,i)||G(e.card,r,i)){G(e.close,r,i)&&(n.chainPop=null,n.armed=null);return}}if(c===`house`&&n.decorate&&!Ff(n)){let e=Nh(O);if(G(e.close,r,i)){n.decorate=null,j();return}if(G(e.ok,r,i)){F(dh(n,t));return}let a=e.swatches.findIndex(e=>G(e,r,i));if(a>=0){uh(n,a),j();return}return}Ce(l.hit)}}e.onPointer(Fe,Ie,L),e.onWheel((e,t,n)=>{p?(O=N(),m=mt(m+n*.45,0,O.tunerMaxScroll)):c===`board`&&G(O.orderClip,e,t)&&!O.firstHammer&&(ne=null,T=mt(T+n,0,O.orderMaxScroll))}),e.onKey(key => {
  if (key === 'Escape') {
    if(n.dailyTasksOpen){n.dailyTasksOpen=false;return;}
    if(warehouse){warehouse=null;return;}
    if (levelFlightActive() || n.levelModal || n.giftModal || n.crateRewards?.length || profileDraft || warehouse || n.storyXpPending || n.firstStoryReturn || n.storyForce || n.storyMarkerTask && firstStoryGuide(n,t)) return;
    if (p) { p = false; h = false; }
    else if (f) f = null;
    else if (n.showHelp) { n.showHelp = false; j(); }
    else if (n.storyCard) { $m(n); n.storyFromHammer=false; A(); }
    else if (c === 'house') { n.storyMarkerTask=null; n.kitchenReturnHint=false; Ne('board'); }
  } else if ((key === 't' || key === 'T') && !f && !profileDraft && !warehouse && n.phase !== 'story') {
    p = !p;
    h = false;
  }
}),e.onHide(()=>{vf(n,e.now()),A()}),e.onShow(()=>{_f(n,e.now()),yf(n,e.now(),t)}),e.bindResize(()=>{O=N()});// Keep this sprite-heavy canvas on the CPU so long sessions do not retain a large GPU backing store.
const renderContext=e.canvas.getContext('2d',{alpha:false,willReadFrequently:true});
let Le=e.now(),Re=()=>{let r=e.now();if(Lm(n,t,r),dp(n,r),_p(n,t),Fm(n,t),De(r),Mm(n,t)&&n.lesson===`free`&&!Ee()&&r-ae>(t.economy.guideTimeoutMs??3e3)&&(Nm(n,t),j()),ne&&C<0){let e=(r-ne.start)/Math.max(1,ne.dur);e>=1?(T=ne.to,ne=null):T=ne.from+(ne.to-ne.from)*M(Math.min(1,e))}if(Dm(n,t)===`reward`){O=N();let e=Eh(O);if(e){let t=Qp(T,e,O.w,O.orderMaxScroll);Math.abs(t-T)>.5&&(T=t,ne=null)}}if(oh(n,t,c),Rf(n),H(n,t,`giftRush`)){let e=t.board.roles.gift;(w?.row!==e.row||w?.col!==e.col)&&I(e.row,e.col)}if (a.mainTaps) a.mainTaps=a.mainTaps.filter(tap=>r-tap.time<490);
if (c==='board' && firstStoryGuide(n,t) && n.coins-a.incoming>=Gm(Wm(n,t),t) && T!==0) {T=0;ne=null;}
let i=Math.min(1e3,Math.max(0,r-Le));Le=r,n.playedMs+=i,yf(n,r,t),xf(n,r,t),vf(n,r),a.incoming=Math.min(a.incoming,Math.max(0,n.coins));let o=k(r);for(let e of a.coins)if(!e.done&&o-e.birth-e.delay>=e.dur){e.done=!0;let t=Math.min(e.value,a.incoming);a.incoming=Math.max(0,a.incoming-t),t>0&&(a.coinPunch=o)}if(a.coins=a.coins.filter(e=>!e.done),a.coins.length===0&&a.incoming<=0&&(a.ghostOrder=null),a.flyers=a.flyers.filter(e=>o-e.birth<e.dur),a.pops=a.pops.filter(e=>o-e.birth<e.dur),a.floaters=a.floaters.filter(e=>o-e.birth<e.dur),a.toasts=a.toasts.filter(e=>r-e.birth<e.dur),a.banner&&r>a.banner.until&&(a.banner=null),d&&d.freeze==null){const elapsed=r-d.started;
if(elapsed>=shutterCloseMs)c=d.to;
if(elapsed>=shutterDuration)d=null}for (const [cell, vortex] of a.mergeVortices) {
  if (vortex.closing && r - vortex.changed >= vortexCloseMs) a.mergeVortices.delete(cell)
}
for (const [uid, tap] of a.pieceTaps) {
  if (r - tap.started >= pieceTapDuration) a.pieceTaps.delete(uid)
}
if(a.levelFlight&&r-a.levelFlight.at>flightDuration+(a.levelFlight.rewards.length-1)*flightSpacing+140)a.levelFlight=null;
if(a.levelShown!==n.levelModal){
  a.levelClip?.video.pause();
  a.levelShown=n.levelModal;
  a.levelOpenedAt=r;
  a.levelClip=n.levelModal?startLevelClip():null;
}
if(a.diamondFlightAt!=null&&r-a.diamondFlightAt>=diamondFlightMs){
  a.diamondFlightAt=null;
  finishGift();
}
if(!a.levelFlight&&a.giftShown!==n.giftModal){a.giftShown=n.giftModal;a.giftOpenedAt=r;}
const welcome=welcomeGuideCell(n)?.item;
const welcomeKey=welcome?welcome.uid+':'+(welcome.welcomeStage??'placed'):null;
if(a.welcomeKey!==welcomeKey){a.welcomeKey=welcomeKey;a.welcomeStageAt=r;}
if(c==='board'&&n.teaGuide){
 const target=Cd(n).find(({item})=>item.uid===n.teaGuide.uid);
 if(!target)n.teaGuide=null;
 else if(n.teaGuide.stage==='details'&&!sameCell(w,target))I(target.row,target.col);
}
if(c==='board'&&n.levelRewardGuide==='claim'&&T!==0){T=0;ne=null;}
if(n.levelRewardGuide==='merge'&&!archiveTutorialPair(n))n.levelRewardGuide=null;
if(n.levelRewardGuide==='produce'&&!Cd(n).some(({item})=>item.uid===n.rewardProducerTapUid)){
  n.levelRewardGuide=null;n.rewardProducerTapUid=null;
}
O=N();
const fractures=crateBreaks.get(n);
if(fractures?.length){
  (a.crateBreaks??=[]).push(...fractures.map(cell=>({...cell,at:r})));
  crateBreaks.delete(n);
  if(n.crateRewards?.length)A();
}
if(a.crateBreaks)a.crateBreaks=a.crateBreaks.filter(cell=>r-cell.at<crateBreakMs);
if(n.crateRewards?.length&&!a.crateBreaks?.length&&!d)a.crateRewardAt??=r;
const hammerTask=O.hammer.w?Wm(n,t)?.id:null;
if(hammerTask!==a.hammerTask){
  a.hammerTask=hammerTask;
  a.hammerShownAt=hammerTask?r:null;
}
if(c==='house'&&n.storyXpPending&&!n.buildStory&&!n.decorate&&!d&&(a.cleaningAt==null||r-a.cleaningAt>=cleaningMs)){
  a.storyXpStartedAt??=r;
  if(r-a.storyXpStartedAt>=storyXpFlightMs){
    grantStoryXp();
  }
}
c===`house`?ve():_=!1;let m=renderContext;if(m&&!m.isContextLost?.()){let i=e.dpr||1;m.setTransform(i,0,0,i,0,0),m.imageSmoothingEnabled=!0,m.imageSmoothingQuality=i<2?`medium`:`high`,Xv({ctx:m,frame:O,state:n,cfg:t,realNow:r,animNow:o,fx:a,cam:g,modal:f,hintText:``,selected:w,selectedAt:te,orderFocus:re,chain:E,showMergeHint:n.phase==='play'&&!Ff(n)&&!n.teaGuide&&(!n.levelRewardGuide||n.levelRewardGuide==='merge')&&!p&&r-ie>Math.min(2200,t.economy.idleHintMs),comicHand:n.phase===`story`?n.storyStep===0?`first`:r-ie>=3e3?`idle`:`off`:`off`,curtain:d?{progress:Pe(r)}:null,confirmReset:h,settingsOpen:l,settingsAt:u,profile:profileDraft,warehouse})}v&&r-y>500&&A(),e.raf(Re)};e.raf(Re),globalThis.__JIANGNAN__={get state(){return n},setView(e){c=e,O=N()},setOrderScroll(e){T=e,O=N()},select(e,t){I(e,t)},get selectedAt(){return te},drop(e,r){return lp(n,e,r,t)},produce(r,i){return zf(n,{row:r,col:i},t,Math.random,e.now())},get cfg(){return t},get frame(){return O},get view(){return c},get fx(){return a},cellCenter(e,t){return K(O,e,t)},orders(){return O.orders},hand(e){return Kh(t,n,O,e??Date.now())},hotspot(){return O.hotspot},storyMarker(){return storyMarkerBox(O,n,t,g)},skip(){return O.skip.w>0?O.skip:O.sheetSkip},mute(){return O.muteBtn},audioTrace(){return s.trace()},film(){return d_().status()},audioReady(){return s.whenReady()},buttons(){return{house:O.houseBtn,back:O.backBtn,build:O.buildBtn,sheet:O.sheetBtn,tune:O.tuneBtn,pending:O.pendingBtn}},curtainReady(){return Te()},curtainAt(t){d=t==null?null:{to:c===`board`?`house`:`board`,started:e.now(),freeze:t}},pump(){Ip(n,t,i)},openChain(e){E=e,j()},chainPopup(){return E?_v(O,t,n,E):null},startCurtain(e){Ne(e)},get curtain(){return d}}}var Pb=previewArt5[104],Fb=null;function Ib(e,t){let n=globalThis;return!n.document||typeof n.Image!=`function`?null:(e||(e=new n.Image,A(e,t)),e)}function Lb(){return Fb=Ib(Fb,Pb),Fb}var Rb={ruyue:previewArt5[105],zhao:previewArt5[106],liu:previewArt5[107]},zb=new Map;function Bb(){let e=globalThis;return e.wx?.createImage?e.wx.createImage():typeof e.Image==`function`?new e.Image:null}function Vb(e){if(!e)return null;let t=Rb[e];if(!t)return null;let n=zb.get(t);if(n)return n;let r=Bb();return r?(A(r,globalThis.wx&&t.startsWith(`./`)?t.slice(2):t),zb.set(t,r),r):null}function Hb(){let e=globalThis.HTMLImageElement;if(!e)return[];let t=[];for(let n of Object.keys(Rb)){let r=Vb(n);r instanceof e&&t.push(r)}return t}function Ub(){return[]}function Wb(image){
  if(!image||image.complete&&image.src)return Promise.resolve();
  return new Promise(resolve=>{
    const done=()=>{
      window.clearTimeout(timer);
      image.removeEventListener('load',done);
      image.removeEventListener('error',done);
      resolve();
    };
    const timer=window.setTimeout(done,6000);
    image.addEventListener('load',done);
    image.addEventListener('error',done);
    if(image.complete&&image.src)done();
  });
}
function Gb(src){const image=new Image();image.src=src;return image;}
function Kb(images){return images.filter(image=>image instanceof HTMLImageElement);}
async function downloadStartupMedia(onProgress) {
  let next = 0;
  let loaded = 0;
  let stopped = false;
  async function download(url, reload) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 90000);
    try {
      const response = await fetch(url, {
        cache: reload ? 'reload' : 'force-cache',
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('HTTP ' + response.status + ' for ' + url);
      await response.arrayBuffer();
    } finally {
      clearTimeout(timer);
    }
  }
  async function worker() {
    while (!stopped && next < startupMedia.length) {
      const url = new URL(startupMedia[next++], import.meta.url);
      try {
        await download(url, false).catch(() => download(url, true));
      } catch (error) {
        stopped = true;
        throw error;
      }
      onProgress(++loaded / startupMedia.length);
    }
  }
  await Promise.all(Array.from({length: 6}, worker));
}
async function qb(canvas){
  const boot=document.getElementById('boot');
  if(!boot)return ()=>{};
  window.playtestBootStarted?.();
  const fill=boot.querySelector('.boot-fill');
  const percent=boot.querySelector('.boot-pct');
  const track=boot.querySelector('.boot-track');
  const progress=value=>{
    fill.style.width=value+'%';
    percent.textContent=value+'%';
    track.setAttribute('aria-valuenow',String(value));
  };
  const resize=()=>{
    const box=canvas.getBoundingClientRect();
    Object.assign(boot.style,{transform:'none',left:box.left+'px',top:box.top+'px',width:box.width+'px',height:box.height+'px'});
  };
  resize();
  window.addEventListener('resize',resize);
  window.visualViewport?.addEventListener('resize',resize);
  progress(5);
  await downloadStartupMedia(ratio => progress(5 + Math.floor(89 * ratio)));
  const crateImages=loadCrateArt();
  const firstBoard=[
    ...['board','wood','dining-room','counter','info','stash','build','intro-guest','intro-story-base','intro-story-hammer'].map(key=>mergeSkin.get(key)),
    ...crateImages,
    ...[1,2,3,4,5,6,7,8].map(level=>wa('food',level)),
    ...[1,2,3,4].map(level=>Ca('food',level)),
    we().curtain,we().front,
  ];
  const critical=new Set([
    hainanImages.get('house-map'),
    ...['kitchen','arrow','intro-bubble','intro-portrait','guide-01-bubble','guide-02-bubble','chapter2-invite'].map(onboardingAsset),
    ...['avatar','star','energy','coin','gem','plus'].map(key=>mergeSkin.get(key)),
    ...firstBoard,
  ].filter(Boolean));
  const required = image => new Promise((resolve, reject) => {
    let retried = false;
    const stop = () => {
      clearTimeout(timer);
      image.removeEventListener('load', onLoad);
      image.removeEventListener('error', onError);
    };
    const onLoad = () => {
      stop();
      resolve();
    };
    const fail = () => {
      stop();
      reject(new Error('Required game image failed: ' + image.src));
    };
    const onError = () => {
      if (!retried && image.src && /^https?:/.test(image.src)) {
        retried = true;
        const retry = new URL(image.src);
        retry.searchParams.set('retry', '1');
        image.src = retry.href;
        return;
      }
      fail();
    };
    const timer = setTimeout(fail, 120000);
    image.fetchPriority = 'high';
    image.addEventListener('load', onLoad);
    image.addEventListener('error', onError);
    if (image.complete && image.src) {
      if (image.naturalWidth) onLoad();
      else onError();
    }
  });
  let loaded=0;
  const readiness=Promise.all(Array.from(critical,image=>required(image).then(()=>{
    loaded++;
    progress(94+Math.floor(5*loaded/critical.size));
  })));
  startBootImages(critical);
  await readiness;
  pe();
  loadPlayerArt();
  loadLevelArt();
  loadMergeArt().catch(console.warn);
  _g();
  progress(100);
  return ()=>{
    window.removeEventListener('resize',resize);
    window.visualViewport?.removeEventListener('resize',resize);
    boot.classList.add('is-done');
    window.setTimeout(()=>boot.remove(),320);
    canvas.classList.remove('is-booting');
  };
}
function Xb(e){const pixelRatio=()=>Math.min(window.matchMedia('(pointer: coarse)').matches?1.5:2,window.devicePixelRatio||1);let t=pixelRatio(),n={w:390,h:844},r={top:0,bottom:0,capsule:null},i=null,a=null,o=null,s=null,c=null,l=null,u=()=>{let e=document.getElementById(`safe-probe`);if(!e)return{top:0,right:0,bottom:0,left:0};let t=getComputedStyle(e),n=e=>{let t=Number.parseFloat(e);return Number.isFinite(t)?t:0};return{top:n(t.paddingTop),right:n(t.paddingRight),bottom:n(t.paddingBottom),left:n(t.paddingLeft)}},d=()=>{
  const viewport = window.visualViewport;
  const safe = u();
  const left = Math.max(0, viewport?.offsetLeft ?? 0);
  const top = Math.max(0, viewport?.offsetTop ?? 0);
  const viewportWidth = viewport?.width ?? window.innerWidth;
  const probeHeight = document.getElementById('viewport-height-probe')?.getBoundingClientRect().height;
  const visibleHeight = Math.min(window.innerHeight, viewport?.height ?? Infinity, probeHeight || Infinity);
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const bottomReserve = Math.max(0, safe.bottom - Math.max(0, window.innerHeight - top - visibleHeight), coarse ? 16 : 0);
  const width = Math.max(1, Math.floor(viewportWidth));
  const height = Math.max(1, Math.floor(visibleHeight - bottomReserve));

  t = pixelRatio();
  n = {w:width,h:height};
  Object.assign(e.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px'});
  const bufferWidth = Math.max(1,Math.round(width*t));
  const bufferHeight = Math.max(1,Math.round(height*t));
  if (e.width !== bufferWidth) e.width = bufferWidth;
  if (e.height !== bufferHeight) e.height = bufferHeight;
  r.top = Math.max(0,safe.top-top);
  r.bottom = 0;
};d();let f=()=>{d(),i?.()};window.visualViewport?.addEventListener(`resize`,f),window.visualViewport?.addEventListener(`scroll`,()=>{window.scrollTo(0,0),f()}),window.addEventListener(`orientationchange`,f),window.addEventListener(`resize`,f),document.addEventListener(`touchmove`,e=>{e.preventDefault()},{passive:!1}),document.addEventListener(`gesturestart`,e=>e.preventDefault());let p=(t,r)=>{let i=e.getBoundingClientRect();return{x:(t-i.left)/Math.max(1,i.width)*n.w,y:(r-i.top)/Math.max(1,i.height)*n.h}};return{kind:`web`,canvas:e,get dpr(){return t},insets:r,now:()=>Date.now(),size:()=>n,raf:e=>{requestAnimationFrame(e)},storageGet(e){try{return localStorage.getItem(e)}catch{return null}},storageSet(e,t){try{localStorage.setItem(e,t)}catch{}},onPointer(t,n,r){let i={passive:!1},a=(e,t)=>p(e,t);e.addEventListener(`touchstart`,e=>{e.preventDefault();for(let n of e.changedTouches){let e=a(n.clientX,n.clientY);t(e.x,e.y,n.identifier)}},i),e.addEventListener(`touchmove`,e=>{e.preventDefault();for(let t of e.changedTouches){let e=a(t.clientX,t.clientY);n(e.x,e.y,t.identifier)}},i);let o=e=>{e.preventDefault();for(let t of e.changedTouches){let e=a(t.clientX,t.clientY);r(e.x,e.y,t.identifier)}};e.addEventListener(`touchend`,o,i),e.addEventListener(`touchcancel`,o,i),e.addEventListener(`pointerdown`,n=>{if(n.pointerType===`touch`||n.button!==0)return;n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}let r=a(n.clientX,n.clientY);t(r.x,r.y,n.pointerId)},i),e.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`)return;let t=a(e.clientX,e.clientY);n(t.x,t.y,e.pointerId)});let s=e=>{if(e.pointerType===`touch`)return;let t=a(e.clientX,e.clientY);r(t.x,t.y,e.pointerId)};e.addEventListener(`pointerup`,s),e.addEventListener(`pointercancel`,s),e.addEventListener(`contextmenu`,e=>e.preventDefault())},onWheel(t){a=t,e.addEventListener(`wheel`,e=>{e.preventDefault();let t=p(e.clientX,e.clientY);a?.(t.x,t.y,e.deltaY)},{passive:!1})},onKey(e){o=e,window.addEventListener(`keydown`,e=>o?.(e.key))},onHide(e){s=e,document.addEventListener(`visibilitychange`,()=>{document.hidden?s?.():c?.()})},onShow(e){c=e},exportText(e,t){let n=new Blob([t],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=e,i.click(),URL.revokeObjectURL(r)},audio(){if(!l){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;l=new e}return l},bindResize(e){i=e,window.addEventListener(`resize`,()=>{d(),i?.()})}}}var Zb=document.querySelector(`#game`);if(!(Zb instanceof HTMLCanvasElement))throw Error(`找不到画布`);var Qb=Xb(Zb);qb(Zb).then(finishBoot=>{
  Mb(Qb);
  requestAnimationFrame(()=>requestAnimationFrame(finishBoot));
}).catch(error=>{
  console.error(error);
  globalThis.showPlaytestBootError?.();
});