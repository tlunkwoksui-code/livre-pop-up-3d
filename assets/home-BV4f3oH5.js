import{l as a,R as i}from"./index-N2Iopp2s.js";for(const e of["loading-screen","hint","ui-bar","ui-counter","top-actions","debug-panel"]){const t=document.getElementById(e);t&&(t.style.display="none")}document.getElementById("scene").style.display="none";document.title="POP-UP WORLD — Bibliothèque";const n=e=>String(e||"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);async function c(e){try{return e==="demo"?(await(await fetch(i+"/books/demo/pages_popup.json")).json()).length:((await(await fetch(`${i}/books/${e}/book.json`,{cache:"no-store"})).json()).pages||[]).filter(s=>(s.elements||[]).length).length}catch{return 0}}const o=document.createElement("div");o.id="home";o.innerHTML=`
  <header class="home-head">
    <div class="home-kicker">POP&#8209;UP&nbsp;WORLD</div>
    <h1>La bibliothèque</h1>
    <p>Choisissez un livre, puis tournez ses pages.</p>
  </header>
  <div class="home-shelf" id="home-shelf"></div>`;document.getElementById("app").appendChild(o);const l=o.querySelector("#home-shelf"),d=await a();for(const e of d){const t=await c(e.id),s=document.createElement("a");s.className="home-book"+(t?"":" is-empty"),s.href=`?livre=${encodeURIComponent(e.id)}`,s.style.setProperty("--cover",e.cover||"#c98b3a"),s.style.setProperty("--ink",e.ink||"#3a1d08"),s.innerHTML=`
    <div class="hb-cover">
      <div class="hb-frame">
        <div class="hb-title">${n(e.title)}</div>
        <div class="hb-sub">${n(e.subtitle)}</div>
        <div class="hb-author">${n(e.author)}</div>
      </div>
    </div>
    <div class="hb-pages"></div>
    <div class="hb-meta">${t?`${t} scène${t>1?"s":""}`:"En préparation"}</div>`,l.appendChild(s)}
