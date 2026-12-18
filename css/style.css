/* ─────────────────────────────────────────
   TOKENS — Apple's exact color values
───────────────────────────────────────── */
:root {
  --black:   #000;
  --bg:      #000;
  --bg2:     #0a0a0a;
  --bg3:     #111;
  --card:    #1c1c1e;
  --card2:   #2c2c2e;
  --text:    #f5f5f7;
  --text2:   #a1a1a6;
  --text3:   #6e6e73;
  --border:  rgba(255,255,255,.1);
  --turq:    #2DD4BF;
  --teal:    #0891B2;
  --silver:  #94A3B8;
  --agreen:  #10B981;
  --apurple: #818CF8;
  --gold:    #ffd60a;
  --r:       18px;
  --apple:   cubic-bezier(0.25, 0.1, 0.25, 1);
  --spring:  cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* ─────────────────────────────────────────
   RESET
───────────────────────────────────────── */
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{
  background:var(--bg);
  color:var(--text);
  font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  overflow-x:clip;
  line-height:1.6;
}
a{color:inherit;text-decoration:none}
img{display:block;max-width:100%}

/* scrollbar */
::-webkit-scrollbar{width:0px}

/* ─────────────────────────────────────────
   UTILITIES
───────────────────────────────────────── */
.container{max-width:1080px;margin:0 auto;padding:0 36px}
section{padding:120px 0}

/* gradient text helper */
.gradient-text {
  background:linear-gradient(135deg, var(--turq) 0%, var(--teal) 100%);
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
  background-clip:text;
}

/* Apple-style pill label */
.pill {
  display:inline-flex;align-items:center;gap:5px;
  font-size:.72rem;font-weight:500;letter-spacing:.02em;
  color:var(--turq);
  background:rgba(45,212,191,.1);
  border:1px solid rgba(45,212,191,.2);
  border-radius:100px;padding:5px 13px;
}

/* ─────────────────────────────────────────
   SCROLL REVEAL — Apple easing
───────────────────────────────────────── */
.reveal{
  opacity:0;
  transform:translateY(16px) scale(.98);
  transition:opacity .65s var(--apple), transform .65s var(--apple);
}
.reveal.visible{opacity:1;transform:none}

/* ─────────────────────────────────────────
   NAV — Apple spec: 48px, blur, .72 opacity
───────────────────────────────────────── */
nav{
  position:fixed;top:0;left:0;right:0;z-index:200;
  height:48px;
  transition:background .4s, border-color .4s;
  border-bottom:1px solid transparent;
}
nav.solid{
  background:rgba(0,0,0,.72);
  backdrop-filter:saturate(180%) blur(20px);
  -webkit-backdrop-filter:saturate(180%) blur(20px);
  border-color:rgba(255,255,255,.08);
}
.nav-inner{
  display:flex;align-items:center;justify-content:space-between;
  height:100%;max-width:1080px;margin:0 auto;padding:0 36px;
}
.nav-logo{
  font-size:.88rem;font-weight:600;letter-spacing:-.01em;
  color:var(--text);
}
.nav-links{display:flex;gap:24px;list-style:none}
.nav-links a{font-size:.8rem;color:var(--text2);transition:color .2s}
.nav-links a:hover{color:var(--text)}

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
#hero{
  position:relative;height:100vh;min-height:650px;
  display:flex;flex-direction:column;
  align-items:center;justify-content:center;
  overflow:hidden;text-align:center;
  /* Brother Bear deep-indigo night sky */
  background:
    radial-gradient(ellipse 100% 55% at 50% 0%,   rgba(10,8,45,.95)   0%, transparent 70%),
    radial-gradient(ellipse 80%  40% at 50% 100%,  rgba(60,10,30,.60)  0%, transparent 60%),
    #000;
}

/* aurora — inspired by Apple Intelligence page */
/* ── AURORA CANVAS ── */
#aurora-canvas{
  position:absolute;inset:0;
  width:100%;height:100%;
  pointer-events:none;z-index:1;
  opacity:0;
  animation:auroraFade 3s .6s forwards;
}
@keyframes auroraFade{ to{opacity:1} }
@keyframes titleGlowIn{ to{opacity:1} }
/* ─────────────────────────────────────────
   PROGRESS BAR
───────────────────────────────────────── */
.prog{
  position:fixed;top:0;left:0;height:2px;width:0;
  background:linear-gradient(90deg,var(--turq),var(--teal));
  z-index:9999;transition:width .1s linear;
  box-shadow:0 0 8px rgba(45,212,191,.5);
}

/* ─────────────────────────────────────────
   HERO CONTENT
───────────────────────────────────────── */
.hero-content{
  position:relative;z-index:2;
  display:flex;flex-direction:column;align-items:center;gap:28px;
}
.hero-eyebrow{
  font-size:.78rem;font-weight:500;letter-spacing:.12em;
  text-transform:uppercase;color:var(--text3);
  opacity:0;animation:titleGlowIn .8s .4s forwards;
}
.hero-name{
  font-size:clamp(3.5rem,8vw,7rem);
  font-weight:700;letter-spacing:-.04em;
  line-height:.9;
  display:flex;flex-direction:column;align-items:center;
}
.line1,.line2{
  display:block;
  overflow:clip; /* clips letter animation overflow without creating a block formatting context —
                    overflow:hidden creates a BFC which breaks background-clip:text in all Safari */
}
/* per-letter reveal */
.letter{
  display:inline-block;
  opacity:0;transform:translateY(0.9em) skewX(-8deg);
  animation:letterIn .55s var(--spring) forwards;
}
@keyframes letterIn{
  to{opacity:1;transform:none}
}
/* Navajo silver-metallic gradient on the name */
.hero-name{
  background:linear-gradient(160deg,#e2e8f0 0%,#94a3b8 35%,#cbd5e1 60%,#64748b 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}
.hero-sub{
  font-size:clamp(.9rem,2vw,1.1rem);color:var(--text2);
  display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 4px;
  opacity:0;animation:titleGlowIn .7s 1.1s forwards;
}
.hl{color:var(--text);font-weight:500}
.hero-cta{
  display:flex;gap:16px;flex-wrap:wrap;justify-content:center;
  opacity:0;animation:titleGlowIn .7s 1.4s forwards;
}

/* ─────────────────────────────────────────
   BUTTONS
───────────────────────────────────────── */
.btn{
  display:inline-flex;align-items:center;justify-content:center;
  padding:14px 30px;border-radius:100px;
  font-size:.88rem;font-weight:600;letter-spacing:.01em;
  transition:transform .3s var(--spring), opacity .2s, box-shadow .3s;
  position:relative;overflow:hidden;
}
.btn-filled{
  background:linear-gradient(135deg,var(--turq),var(--teal));
  color:#000;
  box-shadow:0 0 24px rgba(45,212,191,.25);
}
.btn-filled::before{
  content:'';position:absolute;inset:0;
  background:radial-gradient(circle at var(--rx,50%) var(--ry,50%), rgba(255,255,255,.18) 0%, transparent 60%);
  opacity:0;transition:opacity .3s;
}
.btn-filled:hover::before{opacity:1}
.btn-filled:hover{box-shadow:0 0 36px rgba(45,212,191,.4)}
.btn-outline{
  border:1px solid rgba(255,255,255,.18);
  color:var(--text2);
}
.btn-outline:hover{border-color:rgba(255,255,255,.35);color:var(--text)}
.btn:active{transform:scale(.96)}

/* ─────────────────────────────────────────
   SCROLL DOWN
───────────────────────────────────────── */
.scroll-down{
  position:absolute;bottom:36px;left:50%;
  transform:translateX(-50%);
  display:flex;flex-direction:column;align-items:center;gap:8px;
  color:var(--text3);font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;
  opacity:0;animation:titleGlowIn .6s 2s forwards;z-index:2;
}
.chevron{
  width:16px;height:16px;
  border-right:2px solid var(--text3);border-bottom:2px solid var(--text3);
  transform:rotate(45deg);
  animation:chevronBounce 1.6s 2.5s ease-in-out infinite;
}
@keyframes chevronBounce{
  0%,100%{transform:rotate(45deg) translateY(0)}
  50%{transform:rotate(45deg) translateY(5px)}
}
#hero::after{
  content:'';position:absolute;inset:0;
  background:radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(0,0,0,.7) 100%);
  pointer-events:none;
}

/* ─────────────────────────────────────────
   SECTION TYPOGRAPHY
───────────────────────────────────────── */
.section-eyebrow{
  font-size:.72rem;font-weight:600;letter-spacing:.14em;
  text-transform:uppercase;color:var(--turq);margin-bottom:16px;
}
.section-hed{
  font-size:clamp(2.4rem,5vw,4rem);font-weight:700;
  letter-spacing:-.03em;line-height:1.05;color:var(--text);
}
/* heading line-mask reveal */
.line-wrap{display:block;overflow:hidden}
.line-inner{
  display:block;
  transform:translateY(100%);
  transition:transform .7s var(--spring);
}
.reveal.visible .line-inner{transform:none}

/* ─────────────────────────────────────────
   SECTION DIVIDERS
───────────────────────────────────────── */
.divider{
  width:40px;height:2px;
  background:linear-gradient(90deg,var(--turq),transparent);
  margin-bottom:60px;border-radius:2px;
}

/* ─────────────────────────────────────────
   SUMMARY
───────────────────────────────────────── */
#summary{background:var(--bg2);border-top:1px solid var(--border)}
.summary-inner{
  display:grid;grid-template-columns:1fr 1.2fr;gap:80px;align-items:start;
}
.summary-headline{
  font-size:clamp(2.4rem,5vw,3.8rem);font-weight:700;
  letter-spacing:-.03em;line-height:1.05;
}
.summary-headline em{
  font-style:normal;
  background:linear-gradient(135deg,var(--turq),var(--teal));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}
.summary-body p{
  font-size:1.05rem;line-height:1.75;color:var(--text2);margin-bottom:20px;
}
.summary-body p:last-child{margin-bottom:0}
.summary-body strong{color:var(--text);font-weight:500}

/* ─────────────────────────────────────────
   STATS
───────────────────────────────────────── */
#stats{background:var(--bg);border-top:1px solid var(--border)}
.stats-row{
  display:grid;grid-template-columns:repeat(4,1fr);
  gap:16px;text-align:center;
}
.stat-n{font-size:clamp(2.8rem,6vw,4.5rem);font-weight:700;letter-spacing:-.04em}
.stat-l{font-size:.8rem;color:var(--text3);letter-spacing:.06em;text-transform:uppercase;margin-top:6px}
/* stat burst animation */
.burst{animation:burst .4s var(--spring)}
@keyframes burst{
  0%{transform:scale(1)}
  50%{transform:scale(1.14)}
  100%{transform:scale(1)}
}

/* ─────────────────────────────────────────
   EXPERIENCE
───────────────────────────────────────── */
#experience{background:var(--bg2);border-top:1px solid var(--border)}
.exp-header{margin-bottom:64px}
.exp-list{display:flex;flex-direction:column;gap:0}
.exp-item{
  display:grid;grid-template-columns:220px 1fr;gap:40px;
  padding:48px 0;
  border-bottom:1px solid var(--border);
}
.exp-item:last-child{border-bottom:none}
.exp-meta{display:flex;flex-direction:column;padding-top:4px}
.exp-date{font-size:.75rem;color:var(--text3);letter-spacing:.04em;margin-bottom:6px}
.exp-co{
  font-size:.88rem;font-weight:600;color:var(--text2);
  margin-bottom:4px;
}
.exp-badge{
  display:inline-block;
  font-size:.62rem;font-weight:600;letter-spacing:.08em;
  text-transform:uppercase;
  padding:3px 8px;border-radius:4px;margin-top:10px;
}
.badge-current{background:rgba(45,212,191,.12);color:var(--turq)}
.badge-past{background:rgba(255,255,255,.06);color:var(--text3)}
.exp-role{
  font-size:1.35rem;font-weight:600;letter-spacing:-.015em;
  margin-bottom:20px;color:var(--text);
}
.exp-bullets{list-style:none;display:flex;flex-direction:column;gap:14px}
.exp-bullets li{
  font-size:.95rem;line-height:1.65;color:var(--text2);
  padding-left:18px;position:relative;
}
.exp-bullets li::before{
  content:'';position:absolute;left:0;top:.7em;
  width:5px;height:5px;border-radius:50%;
  background:var(--turq);opacity:.5;
}
/* Logo pill in experience */
.exp-logo-wrap{
  display:inline-flex;align-items:center;
  background:rgba(255,255,255,.07);
  border:1px solid rgba(255,255,255,.1);
  border-radius:8px;padding:5px 14px;
  margin-bottom:12px;height:36px;
}
.exp-logo-wrap img{
  height:20px;width:auto;max-width:120px;
  object-fit:contain;
  filter:brightness(0) invert(1);
  opacity:.85;
  transition:opacity .2s;
}
.exp-item:hover .exp-logo-wrap img{opacity:1}

/* ─────────────────────────────────────────
   SKILLS
───────────────────────────────────────── */
#skills{background:var(--bg);border-top:1px solid var(--border)}
.skills-intro{margin-bottom:64px}
.skill-tiles{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
  gap:16px;
}
.skill-tile{
  background:var(--card);border-radius:var(--r);
  padding:28px 24px;
  border:1px solid rgba(255,255,255,.06);
  transition:border-color .3s,transform .3s var(--spring);
}
.skill-tile:hover{border-color:rgba(45,212,191,.2);transform:translateY(-2px)}
.skill-tile-icon{
  width:36px;height:36px;border-radius:10px;
  background:rgba(45,212,191,.08);border:1px solid rgba(45,212,191,.15);
  display:flex;align-items:center;justify-content:center;
  color:var(--turq);margin-bottom:16px;
}
.skill-tile-name{
  font-size:.95rem;font-weight:600;color:var(--text);
  margin-bottom:10px;
}
.skill-tile-list{
  font-size:.8rem;line-height:1.65;color:var(--text3);
}

/* ─────────────────────────────────────────
   CERTIFICATIONS
───────────────────────────────────────── */
#certifications{ background:var(--bg); border-top:1px solid var(--border); }
.certs-intro{margin-bottom:64px}
.certs-grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
  gap:16px;
}
.cert-card{
  background:var(--card);border-radius:var(--r);
  padding:32px 24px;text-align:center;
  border:1px solid rgba(255,255,255,.06);
  position:relative;overflow:hidden;
  transition:transform .3s var(--spring), border-color .3s, box-shadow .3s;
  cursor:default;transform-style:preserve-3d;
}
.cert-card::before{
  content:'';position:absolute;inset:0;
  background:linear-gradient(160deg, rgba(255,214,10,.04) 0%, transparent 60%);
  opacity:0;transition:opacity .3s;
}
.cert-card:hover::before{opacity:1}
.cert-card:hover{
  border-color:rgba(255,214,10,.2);
  box-shadow:0 20px 48px rgba(0,0,0,.5), 0 0 32px rgba(255,214,10,.06);
}
.cert-card::after{
  content:'';position:absolute;inset:0;
  background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.04) 50%,transparent 70%);
  transform:translateX(-100%);transition:transform .7s ease;
}
.cert-card:hover::after{transform:translateX(100%)}
.cert-icon-wrap{
  width:88px;height:88px;border-radius:16px;
  background:transparent;border:none;
  display:flex;align-items:center;justify-content:center;
  margin:0 auto 20px;overflow:hidden;
}
.cert-badge-img{
  width:88px;height:88px;object-fit:contain;display:block;
  transition:transform .3s var(--spring);
  filter:drop-shadow(0 4px 12px rgba(0,0,0,.5));
}
.cert-card:hover .cert-badge-img{transform:scale(1.08)}
.cert-name{
  font-size:.95rem;font-weight:600;color:var(--text);
  margin-bottom:8px;line-height:1.3;
}
.cert-org{font-size:.75rem;color:var(--gold);font-weight:500;margin-bottom:6px}
.cert-date{font-size:.7rem;color:var(--text3);letter-spacing:.03em}
/* cert float animation */
@keyframes certFloat{
  0%,100%{transform:translateY(0)}
  50%{transform:translateY(-6px)}
}

/* ─────────────────────────────────────────
   EDUCATION
───────────────────────────────────────── */
#education{ background:var(--bg2); border-top:1px solid var(--border); }
.edu-grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
  gap:16px;
}
.edu-card{
  background:var(--card);border-radius:var(--r);
  padding:32px;border:1px solid rgba(255,255,255,.06);
  transition:border-color .3s;
}
.edu-card:hover{border-color:rgba(45,212,191,.2)}
.edu-type{
  font-size:.68rem;font-weight:600;letter-spacing:.12em;
  text-transform:uppercase;color:var(--turq);margin-bottom:10px;
}
.edu-title{font-size:1.05rem;font-weight:600;color:var(--text);margin-bottom:6px}
.edu-org{font-size:.8rem;color:var(--text2);margin-bottom:4px;font-weight:500}
.edu-date{font-size:.72rem;color:var(--text3);margin-bottom:14px}
.edu-desc{font-size:.88rem;line-height:1.65;color:var(--text3)}
.edu-gpa{
  font-size:.75rem;color:var(--turq);font-weight:500;
  margin-top:14px;letter-spacing:.02em;
}

/* ─────────────────────────────────────────
   CONTACT
───────────────────────────────────────── */
#contact{background:var(--bg);border-top:1px solid var(--border)}
.contact-hed{
  font-size:clamp(3.5rem,8vw,7rem);font-weight:700;
  letter-spacing:-.04em;line-height:1;
  margin-bottom:28px;
}
.contact-sub{
  font-size:1rem;color:var(--text2);max-width:420px;
  margin-bottom:48px;line-height:1.65;
}
.contact-row{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:48px}
.c-btn{
  display:inline-flex;align-items:center;gap:10px;
  padding:14px 24px;border-radius:12px;
  background:var(--card);border:1px solid rgba(255,255,255,.08);
  font-size:.88rem;color:var(--text2);
  transition:border-color .2s,color .2s,background .2s;
}
.c-btn:hover{border-color:rgba(45,212,191,.3);color:var(--text);background:var(--card2)}
.c-btn svg{flex-shrink:0;color:var(--turq)}
.site-footer{
  margin-top:80px;padding-top:32px;
  border-top:1px solid var(--border);
  display:flex;align-items:center;justify-content:space-between;
  flex-wrap:wrap;gap:12px;
}
.site-footer p{font-size:.75rem;color:var(--text3)}

/* ─────────────────────────────────────────
   ACTIVE NAV
───────────────────────────────────────── */
.nav-active{color:var(--text)!important}

/* ─────────────────────────────────────────
   CURSOR GLOW
───────────────────────────────────────── */
.cursor-glow{
  position:fixed;width:420px;height:420px;border-radius:50%;
  background:radial-gradient(circle,rgba(45,212,191,.07) 0%,transparent 70%);
  pointer-events:none;z-index:9998;
  transform:translate(-50%,-50%);
  transition:left .18s ease,top .18s ease;
}

@media(max-width:860px){
  .summary-inner{grid-template-columns:1fr;gap:48px}
  .exp-item{grid-template-columns:1fr;gap:12px}
  .exp-meta{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}
  .stats-row{grid-template-columns:repeat(2,1fr)}
  .nav-links{display:none}
  section{padding:80px 0}
  .container{padding:0 24px}
}
@media(max-width:480px){
  .stats-row{grid-template-columns:1fr}
  .hero-name{letter-spacing:-.03em}
}
@media(max-width:767px){
  /* overflow:hidden on .line1/.line2 breaks -webkit-background-clip:text in iOS Safari —
     disable the gradient and use a solid silver instead. Animation still works fine. */
  .hero-name{
    background:none;
    -webkit-background-clip:initial;
    background-clip:initial;
    -webkit-text-fill-color:initial;
    color:#e2e8f0;
  }
  /* Prevent hero text from reaching the screen edges on narrow phones */
  .hero-content{
    width:100%;
    padding:0 24px;
    box-sizing:border-box;
  }
  /* Subtitle dots separator — stack vertically on very narrow screens */
  .hero-sub{
    font-size:.82rem;
    gap:4px 6px;
  }
  /* Keep buttons side by side but constrained */
  .hero-cta{
    gap:12px;
  }
  .btn{
    padding:12px 22px;
  }
}
  
