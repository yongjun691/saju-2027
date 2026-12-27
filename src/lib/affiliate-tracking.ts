type Event = "affiliate_view" | "affiliate_click" | "banner_view";
type Emit = (name:Event,store:string,slot:string)=>void;
type Exposure = {
  href:string;
  store:string;
  slot:string;
  visible:boolean;
  sent:boolean;
  clicked:boolean;
  timer?:number;
};

const selector='a[data-store][data-slot], iframe[src^="https://ads-partners.coupang.com/"]';

// Track rendered placements, not URLs, names, scores or birth data.
export function observeAffiliates(emit:Emit) {
  const active = new Map<Element,Exposure>();
  function clear(x:Exposure) {
    if (x.timer!==undefined) window.clearTimeout(x.timer);
    x.timer=undefined;
  }
  function view(x:Exposure) {
    if (x.sent) return;
    clear(x);
    x.sent=true;
    emit(x.slot==="banner"?"banner_view":"affiliate_view",x.store,x.slot);
  }
  function update(el:Element,x:Exposure) {
    if (!x.visible || document.hidden) { clear(x); return; }
    if (!x.sent && x.timer===undefined) {
      x.timer=window.setTimeout(()=>{
        x.timer=undefined;
        if (active.get(el)===x && el.isConnected && x.visible && !document.hidden) view(x);
      },1000);
    }
  }
  const observer=new IntersectionObserver(entries=>{
    for (const entry of entries) {
      const x=active.get(entry.target);
      if (!x) continue;
      x.visible=entry.intersectionRatio>=0.5;
      update(entry.target,x);
    }
  },{threshold:0.5});
  function remove(el:Element) {
    const old=active.get(el);
    if (old) clear(old);
    active.delete(el);
    observer.unobserve(el);
  }
  function track(el:Element) {
    const banner=el.tagName==="IFRAME";
    const href=el.getAttribute(banner?"src":"href") || "";
    const store=banner?"coupang":el.getAttribute("data-store") || "";
    const slot=banner?"banner":el.getAttribute("data-slot") || "";
    const prev=active.get(el);
    if (prev && prev.href===href && prev.store===store && prev.slot===slot) return prev;
    if (prev) remove(el);
    const x:Exposure={href,store,slot,visible:false,sent:false,clicked:false};
    active.set(el,x);
    observer.observe(el);
    return x;
  }
  function refresh() {
    for (const el of active.keys()) if (!el.isConnected || !el.matches(selector)) remove(el);
    document.querySelectorAll(selector).forEach(track);
  }
  function visibility() {
    for (const [el,x] of active) update(el,x);
  }
  const changes=new MutationObserver(refresh);
  changes.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["href","src","data-store","data-slot"]});
  refresh();
  document.addEventListener("visibilitychange",visibility);
  return {
    click(link:HTMLAnchorElement) {
      if (!link.matches(selector)) return;
      const x=track(link);
      if (x.clicked) return;
      // A quick, intentional click is also evidence the link was seen.
      view(x);
      x.clicked=true;
      emit("affiliate_click",x.store,x.slot);
    },
    disconnect() {
      document.removeEventListener("visibilitychange",visibility);
      changes.disconnect();
      observer.disconnect();
      active.forEach(clear);
      active.clear();
    },
  };
}
