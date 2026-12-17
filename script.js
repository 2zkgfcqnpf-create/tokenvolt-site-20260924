(function () {
  "use strict";

  const root = document.getElementById("experience");
  const canvas = document.getElementById("circuit-canvas");
  const ctx = canvas.getContext("2d", { alpha: true });
  const enableCanvasEffects = Boolean(ctx);
  canvas.hidden = !enableCanvasEffects;
  const controls = Array.from(document.querySelectorAll("[data-scene]"));
  const navItems = Array.from(document.querySelectorAll(".nav-item"));
  const panels = Array.from(document.querySelectorAll("[data-panel]"));
  const stage = document.querySelector(".visual-stage");
  const leadForm = document.getElementById("lead-form");
  const formStatus = document.getElementById("form-status");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sceneOrder = panels.map(panel => panel.dataset.panel);
  const chargeDuration = 4200;

  const sceneConfig = {
    home: {
      depth: 1,
      pulse: [0.7, 0.46],
      intensity: 0.38,
      speed: 0.000072,
      tail: 0.1,
      routes: [
        [[0.42, 0.68], [0.51, 0.63], [0.6, 0.56], [0.7, 0.5], [0.84, 0.47], [0.98, 0.46]],
        [[0.49, 0.44], [0.58, 0.47], [0.66, 0.45], [0.75, 0.39], [0.91, 0.37]],
        [[0.53, 0.76], [0.59, 0.66], [0.68, 0.59], [0.81, 0.59], [0.96, 0.68]],
        [[0.6, 0.29], [0.65, 0.38], [0.73, 0.45], [0.84, 0.5], [0.97, 0.55]],
      ],
    },
    solutions: {
      depth: 2,
      pulse: [0.7, 0.465],
      intensity: 0.58,
      speed: 0.000084,
      tail: 0.09,
      routes: [
        [[0.34, 0.7], [0.46, 0.64], [0.57, 0.56], [0.7, 0.5], [0.84, 0.47], [0.98, 0.45]],
        [[0.4, 0.44], [0.52, 0.48], [0.62, 0.45], [0.71, 0.39], [0.9, 0.36]],
        [[0.47, 0.79], [0.55, 0.68], [0.67, 0.59], [0.82, 0.59], [0.97, 0.69]],
        [[0.55, 0.25], [0.62, 0.36], [0.71, 0.45], [0.84, 0.51], [0.98, 0.56]],
        [[0.46, 0.58], [0.57, 0.54], [0.67, 0.5], [0.79, 0.53], [0.93, 0.62]],
      ],
    },
    cases: {
      depth: 3,
      pulse: [0.69, 0.47],
      intensity: 0.78,
      speed: 0.0001,
      tail: 0.085,
      routes: [
        [[0.24, 0.72], [0.38, 0.64], [0.51, 0.57], [0.64, 0.51], [0.79, 0.45], [0.97, 0.42]],
        [[0.28, 0.44], [0.42, 0.47], [0.54, 0.45], [0.66, 0.39], [0.82, 0.36], [0.98, 0.39]],
        [[0.33, 0.84], [0.43, 0.72], [0.55, 0.62], [0.68, 0.59], [0.84, 0.65], [0.98, 0.76]],
        [[0.42, 0.21], [0.49, 0.33], [0.59, 0.43], [0.71, 0.5], [0.89, 0.54]],
        [[0.31, 0.59], [0.45, 0.56], [0.57, 0.53], [0.7, 0.54], [0.88, 0.62]],
        [[0.54, 0.78], [0.59, 0.66], [0.68, 0.56], [0.8, 0.49], [0.96, 0.45]],
      ],
    },
    about: {
      depth: 4,
      pulse: [0.675, 0.47],
      intensity: 0.98,
      speed: 0.00012,
      tail: 0.08,
      routes: [
        [[0.16, 0.74], [0.3, 0.65], [0.43, 0.57], [0.55, 0.52], [0.67, 0.47], [0.83, 0.42], [0.98, 0.4]],
        [[0.2, 0.41], [0.34, 0.44], [0.48, 0.47], [0.59, 0.49], [0.72, 0.52], [0.9, 0.58]],
        [[0.32, 0.88], [0.42, 0.73], [0.54, 0.62], [0.67, 0.47], [0.73, 0.34], [0.8, 0.17]],
        [[0.49, 0.13], [0.53, 0.28], [0.59, 0.4], [0.67, 0.47], [0.81, 0.53], [0.98, 0.65]],
        [[0.26, 0.6], [0.4, 0.57], [0.53, 0.53], [0.67, 0.47], [0.8, 0.44], [0.92, 0.3]],
        [[0.43, 0.8], [0.51, 0.67], [0.59, 0.57], [0.67, 0.47], [0.69, 0.33], [0.67, 0.18]],
      ],
    },
    contact: {
      depth: 5,
      pulse: [0.592, 0.472],
      intensity: 1.46,
      speed: 0.00029,
      tail: 0.052,
      routes: [
        [[0.03, 0.72], [0.14, 0.67], [0.26, 0.61], [0.39, 0.55], [0.52, 0.5], [0.64, 0.44], [0.78, 0.36]],
        [[0.08, 0.46], [0.21, 0.49], [0.33, 0.51], [0.47, 0.49], [0.59, 0.47], [0.74, 0.48], [0.94, 0.45]],
        [[0.22, 0.91], [0.31, 0.79], [0.41, 0.67], [0.5, 0.57], [0.59, 0.47], [0.66, 0.33], [0.73, 0.16]],
        [[0.37, 0.08], [0.42, 0.23], [0.48, 0.36], [0.54, 0.43], [0.59, 0.47], [0.72, 0.53], [0.91, 0.61]],
        [[0.98, 0.26], [0.88, 0.33], [0.78, 0.39], [0.68, 0.44], [0.59, 0.47], [0.48, 0.54], [0.36, 0.66]],
        [[0.98, 0.76], [0.87, 0.67], [0.77, 0.59], [0.67, 0.52], [0.59, 0.47], [0.49, 0.4], [0.36, 0.31]],
        [[0.6, 0.97], [0.6, 0.82], [0.59, 0.67], [0.59, 0.55], [0.59, 0.47], [0.59, 0.34], [0.6, 0.17]],
        [[0.04, 0.87], [0.18, 0.8], [0.33, 0.72], [0.47, 0.63], [0.59, 0.55], [0.73, 0.47], [0.92, 0.39]],
        [[0.13, 0.24], [0.26, 0.31], [0.39, 0.37], [0.5, 0.42], [0.59, 0.47], [0.71, 0.58], [0.84, 0.71]],
      ],
    },
  };

  sceneConfig.models = { ...sceneConfig.solutions, depth: 3 };
  sceneConfig.insights = { ...sceneConfig.cases, depth: 5 };
  const state = {
    view: "home",
    width: 0,
    height: 0,
    dpr: 1,
    burst: 0.48,
    chargeStartedAt: performance.now() - chargeDuration,
    lastTime: performance.now(),
    lastDrawnAt: 0,
    reducedMotion: reducedMotion.matches,
  };

  const frameInterval = 1000 / 30;

  function resize() {
    if (!enableCanvasEffects) return;
    state.width = stage.clientWidth;
    state.height = stage.clientHeight;
    state.dpr = Math.min(1.5, window.devicePixelRatio || 1);
    canvas.width = Math.round(state.width * state.dpr);
    canvas.height = Math.round(state.height * state.dpr);
    canvas.style.width = `${state.width}px`;
    canvas.style.height = `${state.height}px`;
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  }

  function pointsForRoute(route) {
    return route.map(([x, y]) => ({ x: x * state.width, y: y * state.height }));
  }

  function routeMetrics(points) {
    const lengths = [];
    let total = 0;
    for (let index = 0; index < points.length - 1; index += 1) {
      const length = Math.hypot(points[index + 1].x - points[index].x, points[index + 1].y - points[index].y);
      lengths.push(length);
      total += length;
    }
    return { lengths, total };
  }

  function pointAt(points, metrics, progress) {
    const target = Math.max(0, Math.min(1, progress)) * metrics.total;
    let travelled = 0;
    for (let index = 0; index < metrics.lengths.length; index += 1) {
      const next = travelled + metrics.lengths[index];
      if (target <= next) {
        const local = (target - travelled) / Math.max(1, metrics.lengths[index]);
        return {
          x: points[index].x + (points[index + 1].x - points[index].x) * local,
          y: points[index].y + (points[index + 1].y - points[index].y) * local,
        };
      }
      travelled = next;
    }
    return points[points.length - 1];
  }

  function traceRoute(points) {
    if (points.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let index = 1; index < points.length; index += 1) {
      ctx.lineTo(points[index].x, points[index].y);
    }
  }

  function chargeEnergyAt(time) {
    if (state.reducedMotion) return 0;
    const elapsed = time - state.chargeStartedAt;
    if (elapsed < 0 || elapsed >= chargeDuration) return 0;
    const attack = Math.min(1, elapsed / 240);
    const decayProgress = Math.max(0, Math.min(1, (elapsed - 1100) / (chargeDuration - 1100)));
    const decay = 1 - decayProgress * decayProgress * (3 - 2 * decayProgress);
    return Math.max(0, attack * decay);
  }

  function trailPoints(points, metrics, start, end) {
    const trail = [{ ...pointAt(points, metrics, start), progress: start }];
    let travelled = 0;
    metrics.lengths.forEach((length, index) => {
      travelled += length;
      const progress = travelled / Math.max(1, metrics.total);
      if (progress > start && progress < end) {
        trail.push({ ...points[index + 1], progress });
      }
    });
    trail.push({ ...pointAt(points, metrics, end), progress: end });
    return trail;
  }

  function drawPulse(points, metrics, head, strength, tailLength, _time, _routeIndex, chargeEnergy) {
    const normalizedHead = ((head % 1) + 1) % 1;
    const liveTail = Math.min(0.28, tailLength * 1.75 + 0.045 + chargeEnergy * 0.018);
    const trailStart = Math.max(0, normalizedHead - liveTail);
    const trail = trailPoints(points, metrics, trailStart, normalizedHead);
    if (trail.length < 2) return;

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let index = 0; index < trail.length - 1; index += 1) {
      const start = trail[index];
      const end = trail[index + 1];
      const startRatio = (start.progress - trailStart) / Math.max(0.001, normalizedHead - trailStart);
      const endRatio = (end.progress - trailStart) / Math.max(0.001, normalizedHead - trailStart);
      const glowGradient = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
      glowGradient.addColorStop(0, `rgba(30, 134, 255, ${0.006 + startRatio * startRatio * (0.042 + strength * 0.014)})`);
      glowGradient.addColorStop(1, `rgba(31, 213, 232, ${0.006 + endRatio * endRatio * (0.042 + strength * 0.014)})`);
      ctx.lineWidth = 2.2 + chargeEnergy * 0.35;
      ctx.strokeStyle = glowGradient;
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(end.x, end.y);
      ctx.stroke();

      const coreGradient = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
      coreGradient.addColorStop(0, `rgba(89, 207, 255, ${startRatio * startRatio * (0.02 + strength * 0.026)})`);
      coreGradient.addColorStop(1, `rgba(218, 255, 255, ${endRatio * endRatio * (0.22 + strength * 0.085 + chargeEnergy * 0.05)})`);
      ctx.lineWidth = 0.55 + endRatio * 0.38;
      ctx.strokeStyle = coreGradient;
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(end.x, end.y);
      ctx.stroke();
    }

    const tip = trail[trail.length - 1];
    const glowRadius = 4.5 + strength * 1.35 + chargeEnergy * 1.5;
    const glow = ctx.createRadialGradient(tip.x, tip.y, 0, tip.x, tip.y, glowRadius);
    glow.addColorStop(0, `rgba(248, 255, 255, ${Math.min(0.78, 0.42 + strength * 0.12 + chargeEnergy * 0.08)})`);
    glow.addColorStop(0.22, `rgba(79, 229, 238, ${0.14 + strength * 0.035})`);
    glow.addColorStop(1, "rgba(32, 96, 255, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(tip.x, tip.y, glowRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCore(config, time, strength) {
    const x = config.pulse[0] * state.width;
    const y = config.pulse[1] * state.height;
    const radius = 18 + state.burst * 10 + config.depth * 1.5;
    const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
    glow.addColorStop(0, `rgba(234, 255, 255, ${0.1 + state.burst * 0.09})`);
    glow.addColorStop(0.16, `rgba(54, 226, 235, ${0.07 + state.burst * 0.055})`);
    glow.addColorStop(0.55, `rgba(40, 106, 255, ${0.018 + strength * 0.008})`);
    glow.addColorStop(1, "rgba(25, 72, 205, 0)");
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function draw(time) {
    const config = sceneConfig[state.view];
    state.lastTime = time;
    const chargeEnergy = chargeEnergyAt(time);
    state.burst = state.reducedMotion ? 0.2 : chargeEnergy;
    ctx.clearRect(0, 0, state.width, state.height);
    const strength = config.intensity + chargeEnergy * 0.86;

    config.routes.forEach((route, routeIndex) => {
      const points = pointsForRoute(route);
      const metrics = routeMetrics(points);
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 0.55;
      ctx.strokeStyle = `rgba(36, 160, 226, ${0.012 + strength * 0.009})`;
      traceRoute(points);
      ctx.stroke();
      ctx.restore();

      const speed = state.reducedMotion ? 0 : Math.min(0.00048, config.speed * 2.4 + 0.00007 + routeIndex * 0.000006);
      const head = time * speed + routeIndex * 0.147;
      drawPulse(points, metrics, head, strength, config.tail, time, routeIndex, chargeEnergy);
    });

    drawCore(config, time, strength);
  }

  function animate(time) {
    if (!document.hidden && !state.reducedMotion && time - state.lastDrawnAt >= frameInterval) {
      state.lastDrawnAt = time;
      draw(time);
    }
    requestAnimationFrame(animate);
  }

  function charge() {
    root.classList.remove("is-charging");
    void root.offsetWidth;
    root.classList.add("is-charging");
    state.chargeStartedAt = performance.now();
    state.burst = state.reducedMotion ? 0.22 : 1;
  }

  const byId = id => document.getElementById(id);
  const toggle = byId("toggle");
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const modelList = Array.from(document.querySelectorAll("[data-model]"));
  const offline = location.protocol === "file:" || !root.dataset.leadEndpoint;
  const buying = byId("purchase");
  const salesOpen = !offline && location.protocol === "https:" && root.dataset.sales === "live";
  const warning = byId("pay-warning");
  if(salesOpen){
    byId("order-first").hidden=true;
    warning.textContent="微信扫码支付 1 元，请先核对收款方";
    warning.classList.add("enabled");
    byId("mail-link").hidden=false;
    byId("mail-tip").textContent="请补全信息后自行发送。也可复制上方内容，在常用邮箱撰写。";
  }
  document.querySelectorAll("[data-issue]").forEach(item=>item.addEventListener("click",()=>{
    const {issue,title}=item.dataset;
    byId("pay-id").textContent=issue;
    byId("pay-title").textContent=title;
    const subject="行业资讯核账申请 · "+issue;
    const message=["文章编号　"+issue,"标题　"+title,"金额　1.00 元","付款时间（北京时间，精确到分）　____","微信支付交易单号后 6 位　____","请核账后回复本邮箱并附上全文，谢谢。"].join("\r\n");
    byId("mail-draft").value="主题　"+subject+"\r\n\r\n"+message;
    byId("mail-help").open=false;
    if(salesOpen) byId("mail-link").href="mailto:contact@erlingerling.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(message);
    buying.showModal();
    buying.scrollTop=0;
  }));

  function menu(open) {
    root.classList.toggle("menu-open",open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label",open ? "收起导航" : "展开导航");
  }
  function filter(value) {
    filterButtons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.filter === value)));
    modelList.forEach(item => {
      item.hidden = value !== "all" && !item.dataset.cats.split(" ").includes(value);
      if (item.hidden) item.open = false;
    });
  }
  filterButtons.forEach(btn => btn.addEventListener("click",()=>filter(btn.dataset.filter)));
  filter("all");
  modelList.forEach(item=>item.addEventListener("toggle",()=>{
    if (item.open) modelList.forEach(other=>{if(other!==item) other.open=false;});
  }));
  toggle.addEventListener("click",()=>menu(!root.classList.contains("menu-open")));
  document.addEventListener("click", e=> {if(!e.target.closest("header")) menu(false);});
  document.addEventListener("keydown", e=> {
    if(e.key==="Escape" && root.classList.contains("menu-open")){menu(false);toggle.focus();}
  });
  document.querySelectorAll("[data-legal]").forEach(btn=>btn.addEventListener("click",()=>{
    const dialog=byId(btn.dataset.legal);
    dialog.showModal();
    dialog.scrollTop=0;
  }));
  document.querySelectorAll("dialog").forEach(d=>{
    d.querySelector("[data-close]").onclick=()=>d.close();
    d.addEventListener("click", e=>{
      const box=d.getBoundingClientRect();
      if(e.target===d&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))d.close();
    });
  });
  function setView(view, updateHash = false, focus = false) {
    if(!sceneOrder.includes(view)) view="home";
    state.view=view;
    root.dataset.view=view;
    const config=sceneConfig[view];
    root.style.setProperty("--pulse-x",config.pulse[0]*100+"%");
    root.style.setProperty("--pulse-y",config.pulse[1]*100+"%");
    menu(false);
    navItems.forEach(el=>{
      if(el.dataset.scene===view) el.setAttribute("aria-current","page");
      else el.removeAttribute("aria-current");
    });
    panels.forEach(panel=>panel.hidden=panel.dataset.panel!==view);
    const active=panels.find(panel=>!panel.hidden);
    if(updateHash && location.hash !== "#"+view){
      try { history.pushState(null,"","#"+view); } catch (_) {location.hash=view;}
    }
    if(focus){
      const heading=active.querySelector("h1,h2");
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
    }
    window.scrollTo(0,0);
    resize();
    charge();
    if(enableCanvasEffects) requestAnimationFrame(draw);
  }
  controls.forEach(control=>control.addEventListener("click",e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();
    const {scene,product,open}=control.dataset;
    if(product) byId("product").value=product;
    if(scene==="models"){
      filter("all");
      modelList.forEach(item=>item.open=item.dataset.model===open);
    }
    setView(scene,true,true);
    if(open){
      const selected=modelList.find(item=>item.open);
      if(selected)requestAnimationFrame(()=>selected.scrollIntoView({block:"nearest"}));
    }
  }));
  window.addEventListener("hashchange",()=>setView(location.hash.slice(1),false,true));
  window.addEventListener("resize",()=>{resize();if(enableCanvasEffects)requestAnimationFrame(draw);});
  reducedMotion.addEventListener("change",e=>{state.reducedMotion=e.matches;if(enableCanvasEffects)requestAnimationFrame(draw);});
  if(window.ResizeObserver)new ResizeObserver(()=>{resize();if(enableCanvasEffects)requestAnimationFrame(draw);}).observe(stage);
  const send=leadForm.querySelector("button[type=submit]");
  if(offline){
    send.textContent="检查填写";
    const preview=document.createElement("p");
    preview.className="preview";
    preview.textContent="离线预览仅校验表单，不发送数据。正式申请请联系商务邮箱。";
    send.closest(".submit-line").before(preview);
  }
  const idleLabel=send.innerHTML;
  function status(str,err=false){formStatus.textContent=str;formStatus.classList.toggle("error",err);}
  leadForm.addEventListener("input",e=>{e.target.removeAttribute("aria-invalid");status("");});
  leadForm.addEventListener("submit",async e=>{
    e.preventDefault();if(send.disabled)return;
    const data=Object.fromEntries(new FormData(leadForm));
    for(const k of ["name","company","phone","email","message"]) data[k]=data[k].trim();
    for(const el of leadForm.querySelectorAll("[required]")){
      if(!el.checkValidity()||!data[el.name]||(el.name==="phone"&&data.phone.replace(/\D/g,"").length<7)||(el.name==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))){
        el.setAttribute("aria-invalid","true");el.focus();
        status(el.name==="consent"?"请先阅读并同意隐私政策。":"请检查"+el.closest("label").firstChild.textContent.replace(" *","")+"。",true);return;
      }
    }
    if(offline){status("填写完整，预览模式未发送。");return;}
    const service=byId("product").value;
    data.message=["企业开户与咨询"+(service?" · "+service:""),data.message].filter(Boolean).join("\n");
    send.disabled=true;send.textContent="正在提交";status("");
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),12000);
    try{
      const res=await fetch(root.dataset.leadEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data),signal:controller.signal});
      if(!res.ok||!(await res.json()).ok)throw new Error();
      status("已收到申请，商务团队将与您联系。");leadForm.reset();
    }catch(_){status("暂未确认提交结果，请通过电话或邮箱联系商务团队。",true);}
    finally{send.disabled=false;send.innerHTML=idleLabel;clearTimeout(timer);}
  });
  setView(location.hash.slice(1));
  if(enableCanvasEffects)requestAnimationFrame(animate);
})();
