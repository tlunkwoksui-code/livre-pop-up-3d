import{l,R as c}from"./index-CGYT9TBv.js";for(const e of["loading-screen","hint","ui-bar","ui-counter","top-actions","debug-panel"]){const t=document.getElementById(e);t&&(t.style.display="none")}document.getElementById("scene").style.display="none";document.title="Livre pop-up par Teddy LKS";const a=e=>String(e||"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);async function p(e){if(e==="demo")try{return(await(await fetch(c+"/books/demo/pages_popup.json")).json()).length}catch{return 0}let t=0;for(const s of["mise_en_page.json","book.json"])try{const i=(await(await fetch(`${c}/books/${e}/${s}`,{cache:"no-store"})).json()).pages||[],d=i.filter(o=>(o.elements||[]).length||o.paper&&(o.paper.srcL||o.paper.srcR)).length;t=Math.max(t,d||i.length)}catch{}return t}const n=document.createElement("div");n.id="home";n.innerHTML=`
  <header class="home-head">
    <div class="home-kicker">Livre pop-up par Teddy LKS</div>
    <p>Choisissez un livre, puis tournez ses pages.</p>
  </header>
  <div class="home-shelf" id="home-shelf"></div>`;document.getElementById("app").appendChild(n);const h=n.querySelector("#home-shelf"),m=await l();for(const e of m){const t=await p(e.id),s=document.createElement("a");s.className="home-book"+(t?"":" is-empty"),s.href=`?livre=${encodeURIComponent(e.id)}`,s.style.setProperty("--cover",e.cover||"#c98b3a"),s.style.setProperty("--ink",e.ink||"#3a1d08"),s.innerHTML=`
    <div class="hb-cover">
      <div class="hb-frame">
        <div class="hb-title">${a(e.title)}</div>
        <div class="hb-sub">${a(e.subtitle)}</div>
        <div class="hb-author">${a(e.author)}</div>
      </div>
    </div>
    <div class="hb-pages"></div>
    <div class="hb-meta">${t} scène${t>1?"s":""}</div>`,h.appendChild(s)}
