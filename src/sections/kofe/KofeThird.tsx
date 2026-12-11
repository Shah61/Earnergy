const IMAGE1 = '/kofe/nondairy.webp'
const IMAGE2 = '/kofe/arabica.webp'
const IMAGE3 = '/kofe/coconut.webp'
const IMAGE4 = '/kofe/vanilla.webp'
const IMAGE5 = '/kofe/tricalcium.webp'
const IMAGE6 = '/kofe/chicory.webp'
const IMAGE7 = '/kofe/stevia.webp'
const IMAGE8 = '/kofe/mct.webp'
const IMAGE9 = '/kofe/probiotic.webp'
const IMAGE10 = '/kofe/monkfruit.webp'
const CUP = '/kofe/cup.webp'
const PACKSHOT = '/kofe/kofebox.webp'

const WALL = [
  { src: '/photos/v2/newKofePoster.webp', alt: 'Kofé Spanish Latte — naturally sweetened, 25g x 5 sachets' },
  { src: '/photos/v2/newKofe4.webp', alt: 'Kofé sachets — dairy-free, with prebiotics and probiotics' },
  { src: '/photos/kofeWallpaper.webp', alt: 'Kofé Spanish Latte in a yellow cup surrounded by coffee beans' },
  { src: '/kofe2-poster.webp', alt: 'Coffee pouring into a glass cup' },
  { src: '/photos/v2/newKofe2.webp', alt: 'Kofé Spanish Latte — goodbye sugar, hello energy' },
  { src: '/photos/v2/newKofeing.webp', alt: 'Spanish Latte ingredient guide with a Kofé sachet and cup' },
  { src: '/photos/v2/newKofe.webp', alt: 'Two Kofé Spanish Latte boxes on a dark espresso backdrop' },
  { src: '/photos/v2/newKofe3.webp', alt: 'Kofé Spanish Latte boxes, 25g x 5 sachets' },
]
const WALL_TICKER = ['Arabica Coffee', 'MCT Oil', 'Monk Fruit', 'Coconut Milk', 'Prebiotics', 'Probiotics', 'Stevia', 'Chicory Inulin']

import { useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { useAppStore } from '@/stores/useAppStore'
import { BELIBELI_PRODUCTS, belibeliProductUrl } from '@/lib/belibeli'

type Ing = { src: string; name: string; desc: string }
const LEFT: Ing[] = [
  { src: IMAGE2, name: 'Arabica Coffee', desc: 'premium beans, natural focus' },
  { src: IMAGE3, name: 'Coconut Milk', desc: 'plant-based creaminess' },
  { src: IMAGE1, name: 'Nondairy Creamer', desc: 'silky body, zero dairy' },
  { src: IMAGE4, name: 'Vanilla', desc: 'warm, smooth aroma' },
  { src: IMAGE5, name: 'Tricalcium Phosphate', desc: 'an extra shot of calcium' },
]
const RIGHT: Ing[] = [
  { src: IMAGE10, name: 'Monk Fruit', desc: 'natural sweetness, no white sugar' },
  { src: IMAGE7, name: 'Stevia', desc: 'sweet, with zero sugar' },
  { src: IMAGE8, name: 'MCT Oil', desc: 'clean fuel for focus & energy' },
  { src: IMAGE6, name: 'Chicory Root Inulin', desc: 'prebiotic fibre for your gut' },
  { src: IMAGE9, name: 'Probiotic', desc: 'good bacteria, happy tummy' },
]

/* reveal order: cards appear one by one, alternating left / right */
const delayFor = (side: 'l' | 'r', i: number) => 0.15 + (i * 2 + (side === 'l' ? 0 : 1)) * 0.14

const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Anton&family=Caveat:wght@600;700&family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
.gd-root{--cream:#f3e9d7;--cream-lt:#f9f2e4;--esp:#241509;--esp-2:#3a2417;--latte:#c89a6b;--gold:#c9a25e;--yellow:#f5c518;
  --tx:#2a1a0e;--tx-soft:rgba(42,26,14,.7);--tx-kick:#a06a2f;
  font-family:"Manrope",system-ui,sans-serif;color:var(--tx);-webkit-font-smoothing:antialiased;background:var(--cream)}
.gd-root *{box-sizing:border-box;margin:0;padding:0}
.gd-zone{position:relative}
.gd-stage{position:relative;min-height:100svh;width:100%;overflow:hidden;background:var(--cream);
  background-image:radial-gradient(rgba(42,26,14,.07) 1.1px,transparent 1.1px);background-size:32px 32px;
  display:flex;flex-direction:column;align-items:center;
  padding:clamp(18px,3.5vh,44px) clamp(14px,3vw,48px) clamp(40px,6vh,64px)}

/* heading */
.gd-head{text-align:center;position:relative;z-index:5}
.gd-head .k{font-family:"Anton",sans-serif;font-size:clamp(10px,1.3vw,13px);letter-spacing:.4em;text-transform:uppercase;color:var(--gold)}
.gd-head h2{font-family:"Playfair Display",serif;font-weight:800;font-size:clamp(30px,4.4vw,54px);line-height:.94;color:var(--esp);letter-spacing:-.02em;margin:.08em 0 .04em}
.gd-head p{font-family:"Caveat",cursive;font-weight:700;font-size:clamp(20px,2.5vw,32px);color:var(--gold)}

/* cup flanked by the two card columns */
.gd-wrap{position:relative;z-index:2;flex:1;width:100%;max-width:1680px;margin:0 auto;
  display:flex;align-items:center;justify-content:center;gap:clamp(18px,3.4vw,64px);padding-top:clamp(10px,2vh,26px)}
.gd-col{display:flex;flex-direction:column;gap:clamp(10px,1.8vh,18px);width:clamp(240px,24vw,360px)}

.gd-center{position:relative;text-align:center;flex:0 0 auto}
.gd-center::before{content:"";position:absolute;left:50%;top:44%;width:130%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;
  background:radial-gradient(circle,rgba(201,162,94,.26) 0%,rgba(201,162,94,.1) 45%,transparent 70%);pointer-events:none}
.gd-center img{position:relative;height:clamp(240px,44vh,480px);width:auto;max-width:36vw;object-fit:contain;margin-left:auto;margin-right:auto;
  filter:drop-shadow(0 32px 40px rgba(20,10,4,.34));animation:gd-bob 6s ease-in-out infinite alternate}
@keyframes gd-bob{from{transform:translateY(-6px)}to{transform:translateY(6px)}}
@keyframes gd-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}

/* ingredient cards */
.gd-card{display:flex;align-items:center;gap:clamp(10px,1.1vw,16px);text-align:left;
  background:var(--cream-lt);border:1px solid rgba(42,26,14,.12);border-radius:14px;padding:clamp(9px,1.4vh,14px) clamp(10px,1.2vw,16px);
  box-shadow:0 10px 24px rgba(20,10,4,.08);opacity:0;transition:opacity .6s ease,transform .6s cubic-bezier(.2,.9,.3,1.2)}
.gd-col.l .gd-card{transform:translateX(-30px)}
.gd-col.r .gd-card{transform:translateX(30px)}
.gd-root.on .gd-card{opacity:1;transform:none}
.gd-card img{height:clamp(40px,6vh,58px);width:clamp(40px,6vh,58px);object-fit:contain;flex:0 0 auto;
  filter:drop-shadow(0 6px 10px rgba(15,8,3,.18))}
.gd-card .nm{font-family:"Anton",sans-serif;font-size:clamp(11px,1.05vw,14px);letter-spacing:.12em;text-transform:uppercase;color:var(--esp);line-height:1.25}
.gd-card .ds{margin-top:2px;font-family:"Caveat",cursive;font-weight:700;font-size:clamp(15px,1.4vw,19px);line-height:1.1;color:var(--tx-kick)}

/* scroll-on hint after reveal */
.gd-more{position:relative;z-index:2;margin-top:clamp(10px,2vh,20px);
  font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--tx-soft);
  opacity:0;transition:opacity .5s ease 1.9s}
.gd-root.on .gd-more{opacity:1}

/* ================= the wall ================= */
.gd-wall{position:relative;background:#2a1a0e;padding:clamp(58px,9vh,110px) 0 0;overflow:hidden}
.gd-wall-head{max-width:1180px;margin:0 auto clamp(30px,5vh,56px);padding:0 clamp(16px,4vw,48px);
  display:flex;align-items:flex-end;justify-content:space-between;gap:clamp(14px,3vw,40px)}
.gd-wall .k{font-family:"Anton",sans-serif;font-size:clamp(10px,1.3vw,13px);letter-spacing:.4em;text-transform:uppercase;color:var(--gold)}
.gd-wall h2{font-family:"Playfair Display",serif;font-weight:800;font-size:clamp(32px,5.6vw,72px);line-height:.96;
  letter-spacing:-.02em;color:var(--cream-lt);margin-top:.1em}
.gd-wall .scr{font-family:"Caveat",cursive;font-weight:700;font-size:clamp(20px,2.6vw,32px);color:var(--gold);margin-top:.1em}
.gd-wall-lead{max-width:30ch;text-align:right;text-wrap:pretty;font-size:clamp(13px,1.4vw,16px);line-height:1.65;color:rgba(243,233,215,.72)}

.gd-wall-belt-wrap{position:relative;width:100%;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;
  height:clamp(320px,60vh,640px);cursor:grab;user-select:none}
.gd-wall-belt-wrap:active{cursor:grabbing}
.gd-wall-belt{display:flex;height:100%;width:max-content}
.gd-wall-belt img{height:100%;width:auto;min-width:25vw;aspect-ratio:4/5;object-fit:cover;display:block;flex:0 0 auto}
@keyframes gd-wall-slide{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}

.gd-wall-ticker{position:relative;background:var(--gold);overflow:hidden;padding:clamp(11px,1.7vh,17px) 0}
.gd-wall-ticker-belt{display:flex;width:max-content;animation:gd-wall-slide 32s linear infinite reverse}
.gd-wall-ticker-set{display:flex;flex:0 0 auto}
.gd-wall-ticker .tk{display:flex;align-items:center;gap:clamp(14px,2vw,26px);
  font-family:"Anton",sans-serif;font-size:clamp(11px,1.3vw,14px);letter-spacing:.24em;text-transform:uppercase;
  color:#2a1a0e;white-space:nowrap;padding-left:clamp(14px,2vw,26px)}
.gd-wall-ticker .tk::after{content:"✦";color:#f9f2e4;font-size:.85em}

@media (max-width:780px){
  .gd-wall-head{flex-direction:column;align-items:flex-start;gap:8px}
  .gd-wall-lead{text-align:left;max-width:none}
  .gd-wall-belt-wrap{height:clamp(300px,50vh,440px)}
}

@media (prefers-reduced-motion:reduce){
  .gd-wall-ticker-belt{animation:none}
}

/* ================= 2-box bundle ================= */
.gd-outro{position:relative;min-height:88svh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;
  padding:clamp(50px,8vh,90px) 24px;overflow:hidden;
  background:radial-gradient(120% 90% at 50% 26%,var(--cream-lt) 0%,var(--cream) 52%,#e6d6bb 100%)}
.gd-outro .k{font-family:"Anton",sans-serif;font-size:clamp(10px,1.3vw,13px);letter-spacing:.4em;text-transform:uppercase;color:var(--tx-kick)}
.gd-outro h3{font-family:"Caveat",cursive;font-weight:700;font-size:clamp(34px,4.6vw,58px);line-height:1.05;color:var(--esp);margin:.14em 0 .1em}
.gd-outro .sub{font-family:"Caveat",cursive;font-weight:700;font-size:clamp(19px,2.4vw,30px);color:var(--gold)}
.gd-packs{position:relative;margin:clamp(18px,3.5vh,38px) 0 clamp(12px,2.4vh,26px);height:clamp(220px,34vh,380px);
  width:min(92vw,620px);display:flex;align-items:flex-end;justify-content:center}
.gd-packs img{height:100%;width:auto;object-fit:contain;filter:drop-shadow(0 26px 32px rgba(20,10,4,.3))}
.gd-packs .p1{transform:rotate(-7deg) translateX(12%)}
.gd-packs .p2{transform:rotate(6deg) translateX(-12%) translateY(-3%)}
.gd-outro .price{font-family:"Caveat",cursive;font-weight:700;font-size:clamp(42px,7vw,76px);color:var(--esp);
  border-bottom:5px solid var(--yellow);display:inline-block;padding:0 .14em .02em}
.gd-outro .price .per{font-family:"Caveat",cursive;font-weight:700;font-size:clamp(18px,2.4vw,28px);color:var(--tx-kick);margin-left:10px}
.gd-outro .scr{margin-top:14px;font-family:"Caveat",cursive;font-weight:700;font-size:clamp(24px,4vw,44px);color:var(--gold)}

/* mobile-only buy button — on desktop the header CTA already covers this */
.gd-outro .gd-buy{display:none;margin-top:22px;align-items:center;gap:10px;
  font-family:"Anton",sans-serif;font-size:13px;letter-spacing:.2em;text-transform:uppercase;text-decoration:none;
  color:var(--cream-lt);background:var(--esp);border-radius:999px;padding:15px 30px;
  box-shadow:0 16px 30px rgba(20,10,4,.3);transition:transform .25s ease,background .25s ease,color .25s ease}
.gd-outro .gd-buy .arr{transition:transform .25s ease}
.gd-outro .gd-buy:active{background:var(--yellow);color:var(--esp);transform:translateY(1px)}
@media (max-width:860px){
  .gd-outro .gd-buy{display:inline-flex}
}

/* ============ TABLET ============ */
@media (max-width:1100px){
  .gd-col{width:clamp(210px,26vw,280px)}
  .gd-center img{height:clamp(220px,36vh,380px)}
}

/* ============ PHONE: cup on top, cards flow in a 2-col grid ============ */
@media (max-width:780px){
  .gd-stage{padding-left:12px;padding-right:12px}
  .gd-wrap{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:stretch;padding-top:12px}
  .gd-center{grid-column:1/-1;order:-1;margin-bottom:8px}
  .gd-center img{height:min(30vh,250px);max-width:70vw}
  .gd-col{display:contents}
  .gd-col.l .gd-card{transform:translateY(16px)}
  .gd-col.r .gd-card{transform:translateY(16px)}
  .gd-card{flex-direction:column;text-align:center;gap:6px;padding:12px 8px}
  .gd-card img{height:46px;width:46px}
  .gd-more{display:none}
  .gd-packs{height:min(30vh,250px)}
}

/* ============ SMALL PHONE ============ */
@media (max-width:400px){
  .gd-card .nm{font-size:10px}
  .gd-card .ds{font-size:13.5px}
  .gd-center img{height:min(26vh,210px)}
}

@media (prefers-reduced-motion:reduce){
  .gd-center img{animation:none}
}
`

function PosterMarquee({ active }: { active: boolean }) {
  const viewport = useRef<HTMLDivElement>(null)
  const resumeAt = useRef(0)
  const mouseDrag = useRef<{ left: number; x: number } | null>(null)
  const pause = () => { resumeAt.current = Infinity }
  const resumeSoon = () => { resumeAt.current = performance.now() + 700 }

  useEffect(() => {
    const row = viewport.current
    if (!active || !row) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobile = window.matchMedia('(max-width: 780px)')
    // Start on the middle copy so the first swipe can go either way.
    let position = row.scrollWidth / 3
    row.scrollLeft = position
    resumeAt.current = 0
    let previousTime = 0
    let frame = 0
    const advance = (now: number) => {
      const elapsed = previousTime ? Math.min(now - previousTime, 50) : 0
      previousTime = now
      const width = row.scrollWidth / 3
      if (now < resumeAt.current) {
        position = row.scrollLeft
      } else if (width > 0) {
        const duration = WALL.length * (mobile.matches ? 9000 : 12000)
        position = width + (position + width * elapsed / duration) % width
        row.scrollLeft = position
      }
      frame = requestAnimationFrame(advance)
    }
    let visible = false
    const updatePlayback = () => {
      cancelAnimationFrame(frame)
      previousTime = 0
      position = row.scrollLeft
      if (visible && !reduceMotion.matches) frame = requestAnimationFrame(advance)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updatePlayback()
    })
    observer.observe(row)
    reduceMotion.addEventListener('change', updatePlayback)
    return () => {
      observer.disconnect()
      reduceMotion.removeEventListener('change', updatePlayback)
      cancelAnimationFrame(frame)
      mouseDrag.current = null
    }
  }, [active])

  return (
    <div ref={viewport} className="gd-wall-belt-wrap" data-lenis-prevent-horizontal=""
      role="region" aria-label="Kofé posters" tabIndex={active ? 0 : -1}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') pause() }}
      onPointerLeave={(event) => { if (event.pointerType === 'mouse' && !mouseDrag.current) resumeSoon() }}
      onTouchStart={pause} onTouchEnd={resumeSoon} onTouchCancel={resumeSoon}
      onWheel={resumeSoon} onKeyDown={resumeSoon}
      onScroll={() => {
        // Wait for native swipe momentum to settle before taking over.
        if (Number.isFinite(resumeAt.current) && performance.now() < resumeAt.current) resumeSoon()
      }}
      onPointerDown={(event) => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return
        mouseDrag.current = { left: event.currentTarget.scrollLeft, x: event.clientX }
        event.currentTarget.setPointerCapture(event.pointerId)
        pause()
      }}
      onPointerMove={(event) => {
        const drag = mouseDrag.current
        if (drag) event.currentTarget.scrollLeft = drag.left + drag.x - event.clientX
      }}
      onLostPointerCapture={() => {
        if (!mouseDrag.current) return
        mouseDrag.current = null
        resumeSoon()
      }}
    >
      <div className="gd-wall-belt">
        {[0, 1, 2].map((copy) => WALL.map((poster) => (
          <img key={`${copy}-${poster.src}`} src={poster.src} alt={copy === 1 ? poster.alt : ''}
            draggable={false} loading="lazy" decoding="async" />
        )))}
      </div>
    </div>
  )
}

export default function KofeBoard() {
  const { uplinecode } = useParams<{ uplinecode: string }>()
  const activeProduct = useAppStore((s) => s.activeProduct)
  useEffect(() => {
    if (activeProduct !== 'kofe') return
    const root = document.getElementById('gd-root')
    const zone = document.getElementById('gd-zone')
    if (!root || !zone) return

    let revealed = false
    const reveal = () => {
      if (revealed) return
      revealed = true
      root.classList.add('on')
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) reveal()
      },
      { threshold: [0.35, 0.5] },
    )
    observer.observe(zone)

    return () => {
      observer.disconnect()
      root.classList.remove('on')
    }
  }, [activeProduct])

  return (
    <div className="gd-root" id="gd-root">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="gd-zone" id="gd-zone" aria-label="Kofé — the ingredients">
        <div className="gd-stage" id="gd-stage">
          <div className="gd-head">
            <div className="k">Earnergy — Kofé</div>
            <h2>KOFE Ingredients</h2>
            <p>Spanish Latte</p>
          </div>

          <div className="gd-wrap">
            <div className="gd-col l">
              {LEFT.map((ing, i) => (
                <div className="gd-card" key={ing.name} style={{ transitionDelay: `${delayFor('l', i)}s` }}>
                  <img src={ing.src} alt={ing.name} draggable={false} />
                  <div>
                    <div className="nm">{ing.name}</div>
                    <div className="ds">{ing.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="gd-center">
              <img src={CUP} alt="Kofé Spanish Latte" draggable={false} />
            </div>

            <div className="gd-col r">
              {RIGHT.map((ing, i) => (
                <div className="gd-card" key={ing.name} style={{ transitionDelay: `${delayFor('r', i)}s` }}>
                  <img src={ing.src} alt={ing.name} draggable={false} />
                  <div>
                    <div className="nm">{ing.name}</div>
                    <div className="ds">{ing.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <section className="gd-wall" aria-label="Kofé range">
        <div className="gd-wall-head">
          <div>
            <div className="k">The ritual</div>
            <h2>Five sachets,<br />one smarter cup</h2>
            <div className="scr">goodbye sugar, hello energy</div>
          </div>
          <p className="gd-wall-lead">
            Ten functional ingredients in a 25g serve — creamy, dairy-free and
            naturally sweetened, no white sugar anywhere.
          </p>
        </div>

        <PosterMarquee active={activeProduct === 'kofe'} />

        <div className="gd-wall-ticker" aria-hidden="true">
          <div className="gd-wall-ticker-belt">
            {[0, 1].map((set) => (
              <span className="gd-wall-ticker-set" key={set}>
                {WALL_TICKER.map((word) => (
                  <span className="tk" key={word}>{word}</span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      <footer className="gd-outro" id="gd-after">
        <div className="k">Bundle deal</div>
        <h3>Grab the 2-Box Bundle</h3>
        <div className="sub">double the boxes, double the energy</div>
        <div className="gd-packs">
          <img className="p1" src={PACKSHOT} alt="Kofé Spanish Latte box" draggable={false} />
          <img className="p2" src={PACKSHOT} alt="" aria-hidden="true" draggable={false} />
        </div>
        <div className="price">RM 30<span className="per">for 2 boxes</span></div>
        <a
          className="gd-buy"
          href={belibeliProductUrl(BELIBELI_PRODUCTS.kofe, uplinecode)}
          target="_blank"
          rel="noreferrer"
        >
          Buy Now <span className="arr">↗</span>
        </a>
        <div className="scr">goodbye sugar, hello energy</div>
      </footer>
    </div>
  )
}
