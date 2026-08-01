"use client";

import { useEffect, useRef, useState } from "react";

const memories = [
  { src: "images/menna-child-1.jpg", note: "من أول ضحكة… كنتِ الحكاية الأحلى 💗" },
  { src: "images/menna-child-2.jpg", note: "كبرتِ، وكبر معكِ كل شيء جميل ✨" },
  { src: "images/menna-child-3.jpg", note: "ذكريات صغيرة… وحب لا يصغر أبدًا 🌸" },
  { src: "images/menna-child-4.jpg", note: "وكل سنة بتبقي أجمل وأقرب للقلب 🎀" },
];

const wishes = ["قلبها الحنون", "ضحكتها الحلوة", "روحها الجميلة", "إنها منّة وبس"];

function playCelebration() {
  const AC = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  const ctx = new AC();
  const notes = [261.63, 261.63, 293.66, 261.63, 349.23, 329.63, 261.63, 261.63, 293.66, 261.63, 392, 349.23, 261.63, 261.63, 523.25, 440, 349.23, 329.63, 293.66];
  const lengths = [.22,.12,.35,.35,.35,.7,.22,.12,.35,.35,.35,.7,.22,.12,.35,.35,.35,.35,.7];
  let at = ctx.currentTime;
  notes.forEach((frequency, i) => {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.0001, at);
    gain.gain.exponentialRampToValueAtTime(.16, at + .025);
    gain.gain.exponentialRampToValueAtTime(.0001, at + lengths[i]);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(at); oscillator.stop(at + lengths[i]);
    at += lengths[i] + .025;
  });
}

export default function Home() {
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [party, setParty] = useState(false);
  const [letter, setLetter] = useState(false);
  const [candles, setCandles] = useState([true, true, true]);
  const [muted, setMuted] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const begin = () => {
    if (started) return;
    setStarted(true); setCount(3);
    if (!muted) playCelebration();
    let n = 3;
    const timer = window.setInterval(() => {
      n -= 1;
      if (n === 0) { window.clearInterval(timer); setCount(null); setParty(true); setTimeout(() => heroRef.current?.scrollIntoView({ behavior: "smooth" }), 250); }
      else setCount(n);
    }, 850);
  };

  useEffect(() => {
    if (!party) return;
    const el = document.querySelector(".confetti-field");
    if (!el) return;
    el.innerHTML = Array.from({ length: 95 }, (_, i) => `<i style="--x:${Math.random()*100};--d:${Math.random()*2};--r:${Math.random()*540};--c:${i%5}"></i>`).join("");
  }, [party]);

  return (
    <main>
      <button className="sound" onClick={() => setMuted(!muted)} aria-label="تشغيل أو كتم الصوت">{muted ? "🔇" : "♫"}</button>
      <section className={`intro ${party ? "gone" : ""}`}>
        <div className="stars" />
        <p className="eyebrow">A LITTLE MAGIC FOR</p>
        <h1>Menna</h1>
        <p className="intro-copy">في حاجة صغيرة مستنياكي… بس لازم تفتحيها بنفسك</p>
        <button className={`gift ${started ? "opening" : ""}`} onClick={begin} aria-label="افتحي الهدية">
          <span className="gift-lid"><b /></span><span className="gift-box"><b /></span><span className="gift-glow" />
        </button>
        <button className="open-btn" onClick={begin}>افتحي المفاجأة ✨</button>
        {count && <div className="countdown">{count}</div>}
      </section>

      <section ref={heroRef} className={`hero ${party ? "revealed" : ""}`}>
        <div className="confetti-field" aria-hidden="true" />
        <div className="balloons" aria-hidden="true">{["🎈","🎈","🎈","🎈","🎈","🎈","🎈"].map((b,i)=><span key={i} style={{"--i":i} as React.CSSProperties}>{b}</span>)}</div>
        <div className="hero-copy">
          <p>TWENTY THREE LOOKS BEAUTIFUL ON YOU</p>
          <h2>Happy <em>23rd</em><br/>Birthday!</h2>
          <div className="gold-line" />
          <p className="arabic">يا أجمل منّة في الدنيا… النهارده مش يوم عادي، النهارده يوم ميلاد روح بتنوّر حياة كل اللي حواليها.</p>
        </div>
        <div className="portrait-wrap">
          <span className="big-number">23</span>
          <div className="portrait-frame">
            <img src="images/menna-23.jpg" alt="Menna celebrating her 23rd birthday" onError={e => { e.currentTarget.style.display="none"; e.currentTarget.parentElement?.classList.add("missing") }} />
            <div className="photo-placeholder"><span>MENNA</span><small>ضعي صورتها الحالية باسم<br/>menna-23.jpg</small></div>
          </div>
          <span className="spark s1">✦</span><span className="spark s2">✧</span><span className="spark s3">✦</span>
        </div>
        <a href="#memories" className="scroll-cue">انزلي كمّلي الحكاية <span>⌄</span></a>
      </section>

      <section id="memories" className="memories section">
        <p className="eyebrow">ONCE UPON A TIME…</p>
        <h2>من هنا بدأت الحكاية</h2>
        <p>اضغطي على كل صورة علشان تكتشفي رسالة صغيرة</p>
        <div className="memory-grid">
          {memories.map((m,i)=><article className="flip" key={m.src} tabIndex={0}><div className="flip-inner"><div className="flip-front"><img src={m.src} alt={`ذكرى من طفولة منّة ${i+1}`} onError={e=>e.currentTarget.parentElement?.classList.add("missing")}/><div className="memory-placeholder">صورة<br/>{i+1}</div><span>{String(i+1).padStart(2,"0")}</span></div><div className="flip-back"><span>✦</span><p>{m.note}</p></div></div></article>)}
        </div>
      </section>

      <section className="star-section section">
        <p className="eyebrow">A SKY FULL OF YOU</p><h2>كل نجمة… حاجة بحبها فيكِ</h2><p>المسي النجوم واكتشفي ✨</p>
        <div className="wish-sky">{wishes.map((w,i)=><button key={w} className={`wish w${i+1}`}><span>★</span><b>{w}</b></button>)}</div>
      </section>

      <section className="cake-section section">
        <p className="eyebrow">MAKE A WISH</p><h2>غمّضي عينيكِ وتمنّي</h2><p>اضغطي على الشموع علشان تطفيها 🎂</p>
        <div className="cake" aria-label="تورتة عيد الميلاد"><div className="candles">{candles.map((on,i)=><button aria-label={`إطفاء الشمعة ${i+1}`} className={on?"lit":"off"} key={i} onClick={()=>setCandles(c=>c.map((v,n)=>n===i?false:v))}><i/><span/></button>)}</div><div className="icing"/><div className="cake-body">23</div><div className="plate"/></div>
        {!candles.some(Boolean) && <p className="wish-made">أمنيتك وصلت للنجوم ✨</p>}
      </section>

      <section className="letter-section section">
        <p className="eyebrow">ONE LAST THING…</p><h2>رسالة من قلبي ليكِ</h2>
        <button className={`envelope ${letter?"open":""}`} onClick={()=>setLetter(true)}><span className="back"/><span className="paper"><b>إلى منّة 💌</b><em>لكِ في قلبي حبٌّ فوق الحب…<br/><br/>كل سنة وإنتِ أجمل صدفة، وأحنّ قلب، وأحلى صاحبة. أتمنى تكون سنة الـ23 بداية لكل حلم نفسك فيه، وتفضلي دايمًا منوّرة حياتي بضحكتك وروحك الحلوة.<br/><br/><strong>بحبك قد الدنيا وكل سنة وإنتِ طيبة 💗</strong></em></span><span className="front"/><span className="seal">M</span></button>
        <p className="tap">{letter?"من قلبي… ليكِ دائمًا":"اضغطي على الظرف"}</p>
      </section>

      <footer><span>✦</span><h2>Twenty-three & thriving.</h2><p>Made with all the love in the world for Menna ♡</p><button onClick={()=>{setParty(false);setStarted(false);setCandles([true,true,true]);setLetter(false);scrollTo({top:0,behavior:"smooth"})}}>نحتفل من الأول ↻</button></footer>
    </main>
  );
}
