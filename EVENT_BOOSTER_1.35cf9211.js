let e="zgJDbIZVlwZnbWttdYxA1sycG5ZV7RfO",t="https://app.ticketmaster.com/discovery/v2";function n(e){let t=e.images?.find(e=>"3_2"===e.ratio)||e.images?.[0],n=e._embedded?.venues?.[0],a=e._embedded?.attractions?.[0],d=e.dates?.start?.localDate,i=e.dates?.start?.localTime;return{id:e.id,name:e.name,image:t?.url||"",date:d?new Date(`${d}T${i||"00:00:00"}`).toLocaleDateString("en-GB"):"Date TBA",time:i||"",venue:n?.name||"Venue TBA",city:n?.city?.name||"",country:n?.country?.name||"",attractionId:a?.id||null,attractionName:a?.name||"",url:e.url||"#",info:e.info||e.pleaseNote||"No description available.",priceRanges:e.priceRanges||[]}}let a=document.getElementById("events"),d=document.getElementById("pagination"),i=document.getElementById("modal-backdrop"),o=document.getElementById("modal"),c=document.getElementById("modal-content"),s=document.getElementById("modal-close");function r(){i.hidden=!0,o.hidden=!0}s.addEventListener("click",r),i.addEventListener("click",r),document.addEventListener("keydown",e=>{"Escape"!==e.key||o.hidden||r()});let l=document.getElementById("search-form"),m=document.getElementById("search-input"),u=document.getElementById("country-toggle"),v=document.getElementById("country-label"),p=document.getElementById("country-list"),g=document.getElementById("events"),y={keyword:"",countryCode:"",page:0};async function _(i=0){y.page=i;try{g.innerHTML='<li class="events__empty">Loading...</li>';let o=await async function({keyword:a="",countryCode:d="",page:i=0}={}){let o=new URLSearchParams({apikey:e,size:"20",page:String(i),sort:"relevance,desc"});a.trim()&&o.set("keyword",a.trim()),d&&o.set("countryCode",d);let c=await fetch(`${t}/events.json?${o}`);if(!c.ok)throw Error("Failed to fetch events");let s=await c.json();return{events:(s._embedded?.events??[]).map(n),page:s.page?.number??0,totalPages:s.page?.totalPages??0}}({...y,page:i});!function(e){if(a.innerHTML="",!e.length){a.innerHTML='<li class="events__empty">No events found. Try another search.</li>';return}e.forEach(e=>{let t=document.createElement("li");t.className="event-card",t.dataset.id=e.id,t.innerHTML=`
      <div class="event-card__img-wrap">
        <img class="event-card__img" src="${e.image}" alt="${e.name}" loading="lazy" />
      </div>
      <h3 class="event-card__title">${e.name}</h3>
      <p class="event-card__date">${e.date}</p>
      <p class="event-card__venue">📍 ${e.venue}</p>
    `,a.appendChild(t)})}(o.events),function(e,t,n){if(d.innerHTML="",t<=1)return;let a=[];if(t<=7)for(let e=0;e<t;e++)a.push(e);else e<3?a.push(0,1,2,3,4,"...",t-1):e>t-4?a.push(0,"...",t-5,t-4,t-3,t-2,t-1):a.push(0,"...",e-1,e,e+1,"...",t-1);a.forEach(t=>{if("..."===t){let e=document.createElement("span");e.className="pagination__dots",e.textContent="...",d.appendChild(e);return}let a=document.createElement("button");a.className="pagination__btn",a.textContent=t+1,t===e&&a.setAttribute("aria-current","page"),a.addEventListener("click",()=>{t!==e&&n(t)}),d.appendChild(a)})}(o.page,o.totalPages,_)}catch(e){g.innerHTML=`<li class="events__empty">Error: ${e.message}</li>`}}u.addEventListener("click",()=>{p.hidden=!p.hidden}),l.addEventListener("submit",e=>{e.preventDefault(),y.keyword=m.value,_(0)}),g.addEventListener("click",a=>{let d=a.target.closest(".event-card");d&&d.dataset.id&&async function a(d){i.hidden=!1,o.hidden=!1,c.innerHTML='<p style="padding:20px;">Loading...</p>';try{var s;let i;s=await async function(a){let d=await fetch(`${t}/events/${a}.json?apikey=${e}`);if(!d.ok)throw Error("Event not found");return n(await d.json())}(d),i="",s.priceRanges.length>0?s.priceRanges.forEach(e=>{i+=`
        <div class="price-row">
          <span>|||| ${e.type||"Standard"} ${e.min}-${e.max} ${e.currency}</span>
          <button class="btn-buy" onclick="window.open('${s.url}', '_blank')">BUY TICKETS</button>
        </div>
      `}):i=`<div class="price-row"><button class="btn-buy" onclick="window.open('${s.url}', '_blank')">BUY TICKETS</button></div>`,c.innerHTML=`
    <img class="modal__img" src="${s.image}" alt="${s.name}" />
    <div class="modal__info">
      <div class="modal__section">
        <div class="modal__label">INFO</div>
        <div class="modal__text">${s.info}</div>
      </div>
      <div class="modal__section">
        <div class="modal__label">WHEN</div>
        <div class="modal__text">${s.date} ${s.time?`<br>${s.time} (${s.city}/${s.country})`:""}</div>
      </div>
      <div class="modal__section">
        <div class="modal__label">WHERE</div>
        <div class="modal__text">${s.city}, ${s.country}<br>${s.venue}</div>
      </div>
      <div class="modal__section">
        <div class="modal__label">WHO</div>
        <div class="modal__text">${s.attractionName||"Various Artists"}</div>
      </div>
      <div class="modal__prices">
        <div class="modal__label">PRICES</div>
        ${i}
      </div>
      
      <button class="btn-more" id="btn-more-from">MORE FROM THIS AUTHOR</button>
    </div>
  `,document.getElementById("btn-more-from").addEventListener("click",async d=>{let i=d.target;if(!s.attractionId)return alert("No other events from this author.");i.textContent="Loading...";let o=await async function(a,d){if(!a)return[];let i=new URLSearchParams({apikey:e,attractionId:a,size:"4",sort:"date,asc"}),o=await fetch(`${t}/events.json?${i}`);if(!o.ok)return[];let c=await o.json();return(c._embedded?.events??[]).map(n).filter(e=>e.id!==d).slice(0,3)}(s.attractionId,s.id);if(0===o.length){i.textContent="No more events";return}a(o[0].id)})}catch(e){c.innerHTML=`<p style="padding:20px;">Error: ${e.message}</p>`}}(d.dataset.id)}),[{code:"",name:"All countries"},{code:"US",name:"United States"},{code:"CA",name:"Canada"},{code:"GB",name:"Great Britain"},{code:"DE",name:"Germany"},{code:"FR",name:"France"},{code:"UA",name:"Ukraine"}].forEach(e=>{let t=document.createElement("li");t.textContent=e.name,t.addEventListener("click",()=>{y.countryCode=e.code,v.textContent=e.name,p.hidden=!0,_(0)}),p.appendChild(t)}),_(0);
//# sourceMappingURL=EVENT_BOOSTER_1.35cf9211.js.map
