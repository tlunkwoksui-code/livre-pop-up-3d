import{l as d,R as c}from"./index-BTPaTVJL.js";for(const e of["loading-screen","hint","ui-bar","ui-counter","top-actions","debug-panel"]){const t=document.getElementById(e);t&&(t.style.display="none")}document.getElementById("scene").style.display="none";document.title="POP-UP WORLD — Bibliothèque";const a=e=>String(e||"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);async function h(e){if(e==="demo")try{return(await(await fetch(c+"/books/demo/pages_popup.json")).json()).length}catch{return 0}let t=0;for(const s of["mise_en_page.json","book.json"])try{const i=(await(await fetch(`${c}/books/${e}/${s}`,{cache:"no-store"})).json()).pages||[],r=i.filter(o=>(o.elements||[]).length||o.paper&&(o.paper.srcL||o.paper.srcR)).length;t=Math.max(t,r||i.length)}catch{}return t}const n=document.createElement("div");n.id="home";n.innerHTML=`
  <header class="home-head">
    <div class="home-kicker">POP&#8209;UP&nbsp;WORLD</div>
    <h1>La bibliothèque</h1>
    <p>Choisissez un livre, puis tournez ses pages.</p>
  </header>
  <div class="home-shelf" id="home-shelf"></div>`;document.getElementById("app").appendChild(n);const p=n.querySelector("#home-shelf"),m=await d();for(const e of m){const t=await h(e.id),s=document.createElement("a");s.className="home-book"+(t?"":" is-empty"),s.href=`?livre=${encodeURIComponent(e.id)}`,s.style.setProperty("--cover",e.cover||"#c98b3a"),s.style.setProperty("--ink",e.ink||"#3a1d08"),s.innerHTML=`
    <div class="hb-cover">
      <div class="hb-frame">
        <div class="hb-title">${a(e.title)}</div>
        <div class="hb-sub">${a(e.subtitle)}</div>
        <div class="hb-author">${a(e.author)}</div>
      </div>
    </div>
    <div class="hb-pages"></div>
    <div class="hb-meta">${t} scène${t>1?"s":""}</div>`,p.appendChild(s)}
