/* ============================================================
   INTRO: 1) Scooter loading screen  2) Home screen  3) Play
   Sab kuch code se bana 3D hai. Rang/text yahin badal sakte ho.
   ============================================================ */
(function () {
  const K = window.MK, T = K.T;
  const LOAD_SECONDS = 3.5;                       // loading kitni der chale
  const $ = (q) => document.querySelector(q);
  const mat = K.mat, V = (x, y, z) => new T.V(x, y, z);

  function put(parent, mesh, x = 0, y = 0, z = 0) { mesh.position.set(x, y, z); parent.add(mesh); return mesh; }
  function box(p, w, h, d, color, x, y, z) { const m = K.box(w, h, d, mat(color), x, y, z); p.add(m); return m; }
  function ball(p, r, color, x, y, z, sx = 1, sy = 1, sz = 1) { const m = put(p, K.mesh(new T.Sphere(r, 20, 14), mat(color)), x, y, z); m.scale.set(sx, sy, sz); return m; }
  function cyl(p, r1, r2, h, color, x, y, z) { return put(p, K.mesh(new T.Cyl(r1, r2, h, 24), mat(color)), x, y, z); }
  /* do points ke beech haath/pair/pipe */
  function limb(p, a, b, r1, r2, color) {
    const A = V(...a), B = V(...b), d = B.clone().sub(A), len = d.length();
    const m = K.mesh(new T.Cyl(r2, r1, len, 14), mat(color));
    m.position.copy(A.add(B).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); p.add(m);
    ball(p, r1, color, ...a); ball(p, r2, color, ...b);
    return m;
  }
  function sign(p, w, h, x, y, z) {
    const tex = K.canvasTex(512, 240, (c) => {
      c.fillStyle = "#f2a62b"; c.fillRect(0, 0, 512, 240);
      c.fillStyle = "#d92f24"; c.fillRect(14, 14, 484, 212);
      c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#fff";
      c.font = '900 82px "Baloo 2", "Arial Black", Arial'; c.fillText("Manak", 256, 76);
      c.fillStyle = "#ffe45c"; c.font = '900 62px "Baloo 2", "Arial Black", Arial'; c.fillText("Kirana Store", 256, 168);
    });
    return put(p, new T.Mesh(new T.Plane(w, h), new T.Basic({ map: tex })), x, y, z);
  }
  function baseScene() {
    const s = new T.Scene(); s.background = new T.Color("#6ec6f5");
    s.add(new T.Hemi(0xffffff, 0xc9a27a, 1.7));
    const sun = new T.Sun(0xfff2dc, 1.8); sun.position.set(-3, 8, 7); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 });
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; s.add(sun);
    return s;
  }
  function cloud(p, x, y, z, k) { const g = new T.Group(); [[0, 0, .6], [.6, -.1, .45], [-.6, -.12, .42], [.2, .25, .45]].forEach((c) => { const m = new T.Mesh(new T.Sphere(c[2], 16, 12), new T.Basic({ color: "#ffffff" })); put(g, m, c[0], c[1], 0); }); g.scale.set(k, k * .8, k * .3); return put(p, g, x, y, z); }
  function tree(p, x, z) { const g = new T.Group(); cyl(g, .12, .17, 1.4, "#8a5a35", 0, .7, 0); [[0, 1.8, .7], [.45, 1.55, .45], [-.45, 1.6, .5], [0, 2.3, .45]].forEach((c, i) => ball(g, c[2], i % 2 ? "#4fae3c" : "#63c247", c[0], c[1], 0)); return put(p, g, x, 0, z); }
  function house(p, x, z, color, h) {
    const g = new T.Group(); box(g, 2.5, h, 1, color, 0, h / 2, 0); box(g, 2.7, .18, 1.2, "#a8432f", 0, h + .08, 0);
    for (const dx of [-.62, .62]) { box(g, .62, .62, .05, "#fff4d6", dx, h - .65, .52); box(g, .5, .5, .05, "#4c9be8", dx, h - .65, .55); }
    box(g, 2.2, .16, .5, dxColor(x), 0, 1.35, .68); box(g, .8, 1.1, .05, "#7a4a2c", 0, .55, .52);
    return put(p, g, x, 0, z);
  }
  function dxColor(x) { return ["#e5372d", "#2f7bff", "#38a84f", "#f29a1f"][Math.abs(Math.round(x)) % 4]; }

  /* ---------- character ---------- */
  const SHOP = K.shop;
  let L = SHOP.look(K.state.wear);                                         // abhi pehne hue kapde
  function hero(look) { const m = K.person(look || L); m.carry.visible = false; m.bag.visible = false; return m; }

  /* ---------- 1. LOADING: scooter wala scene ---------- */
  function loadingScene() {
    const s = baseScene(), moving = [], wheels = [];
    box(s, 60, .2, 5, "#6b6f7c", 0, -.1, 0);
    box(s, 60, .2, 14, "#d9b68c", 0, -.14, -9);
    box(s, 60, .2, 6, "#d9b68c", 0, -.14, 5.5);
    box(s, 60, .14, .22, "#f4efe4", 0, .02, -2.5);
    for (let i = -10; i <= 10; i++) moving.push({ o: box(s, 1.1, .02, .14, "#ffe27a", i * 2.4, .02, 1.25), speed: 7, span: 50.4 });
    const colors = ["#f6c65b", "#7cc7c1", "#ef8f6b", "#b79be0", "#f3e0b5", "#8fc46b"];
    for (let i = 0; i < 10; i++) moving.push({ o: house(s, -15 + i * 3.4, -5.6, colors[i % 6], 2.3 + (i * 7 % 3) * .45), speed: 3.2, span: 34 });
    for (let i = 0; i < 7; i++) moving.push({ o: tree(s, -13 + i * 4.6, -3.7), speed: 4.2, span: 32.2 });
    [[-6, 6.5], [1, 7.3], [7, 6]].forEach((c) => moving.push({ o: cloud(s, c[0], c[1], -9, .9), speed: .5, span: 24 }));

    /* scooter (aage = +x) */
    const ride = new T.Group(); s.add(ride);
    const RED = "#e8362c", DARK = "#23232b";
    for (const x of [-.86, .92]) {
      const w = new T.Group(); put(ride, w, x, .36, 0);
      const tyre = cyl(w, .36, .36, .22, DARK, 0, 0, 0); tyre.rotation.x = Math.PI / 2;
      const rim = cyl(w, .19, .19, .24, "#d9dde5", 0, 0, 0); rim.rotation.x = Math.PI / 2;
      for (let k = 0; k < 3; k++) { const sp = box(w, .34, .05, .26, "#7d8392", 0, 0, 0); sp.rotation.z = k * Math.PI / 3; }
      wheels.push(w);
      ball(ride, .42, RED, x, .60, 0, 1, .42, .50);
    }
    box(ride, 1.15, .14, .50, RED, .12, .38, 0);                          // pair rakhne ki jagah
    ball(ride, .5, RED, -.62, .76, 0, 1.15, .66, .62);                    // peeche ki body
    box(ride, .86, .14, .40, DARK, -.40, 1.10, 0);                        // seat
    limb(ride, [.62, .42, 0], [.86, 1.12, 0], .17, .13, RED);
    ball(ride, .34, RED, .80, .82, 0, .55, 1.35, .90);                    // aage ki shield
    limb(ride, [.92, .55, 0], [.80, 1.55, 0], .055, .055, "#c7ccd6");
    limb(ride, [.80, 1.55, -.42], [.80, 1.55, .42], .045, .045, DARK);
    ball(ride, .17, RED, .86, 1.50, 0, 1, 1, 1.15); ball(ride, .09, "#fff6b0", 1.0, 1.50, 0, .6, 1, 1);
    const crate = new T.Group(); put(ride, crate, -1.12, 1.36, 0);          // saaman ka box
    box(crate, .56, .42, .56, "#d79a52", 0, 0, 0); box(crate, .60, .08, .60, "#b87b38", 0, .18, 0);
    [["#38a84f", -.14, -.1], ["#2f7bff", .12, .08], ["#ffd23f", -.06, .14], ["#e5372d", .14, -.14]].forEach((c, i) => box(crate, .16, .3 + i * .03, .14, c[0], c[1], .32, c[2]));

    /* rider: baitha hua */
    const man = hero(); man.legs.forEach((l) => (l.visible = false)); man.arms.forEach((a) => (a.visible = false));
    man.root.rotation.y = Math.PI / 2; man.root.position.set(-.30, .12, 0); ride.add(man.root);
    const b = man.body;                                                    // local: aage = +z
    ball(b, .27, L.pants, 0, 1.00, .02, 1, .75, .85);
    for (const k of [-1, 1]) {
      limb(b, [k * .17, 1.00, .02], [k * .27, .88, .55], .145, .12, L.pants);
      limb(b, [k * .27, .88, .55], [k * .20, .30, .66], .12, .10, L.pants);
      box(b, .22, .13, .36, "#f4f4f4", k * .20, .24, .72);
      limb(b, [k * .34, 1.64, 0], [k * .43, 1.40, .34], .10, .085, L.shirt);
      limb(b, [k * .43, 1.40, .34], [k * .37, 1.32, 1.08], .068, .058, L.skin);
      ball(b, .078, L.skin, k * .37, 1.32, 1.10);
    }

    const streaks = [];
    for (let i = 0; i < 7; i++) { const m = new T.Mesh(new T.Plane(.5, .018), new T.Basic({ color: "#ffffff", transparent: true, opacity: .75 })); put(s, m, -3 - i * .5, .5 + (i * 5 % 7) * .32, -.5); streaks.push(m); }

    return {
      scene: s,
      update(t, dt) {
        for (const m of moving) { m.o.position.x -= m.speed * dt; if (m.o.position.x < -m.span / 2) m.o.position.x += m.span; }
        for (const w of wheels) w.rotation.z -= dt * 18;
        streaks.forEach((m, i) => { m.position.x -= dt * 6; if (m.position.x < -5) m.position.x = -1.8 - (i % 3) * .3; });
        ride.position.y = Math.abs(Math.sin(t * 9)) * .035; ride.rotation.z = Math.sin(t * 4.5) * .012;
        man.head.rotation.y = -.72 + Math.sin(t * 1.4) * .08;              // chehra camera ki taraf
        crate.rotation.z = Math.sin(t * 9) * .02;
      },
      camera(cam, aspect) {
        const dist = Math.max(7.4, 4.0 / (2 * Math.tan(cam.fov * Math.PI / 360) * aspect));
        const up = aspect > 1 ? .42 : 0;                          // laptop par title ke neeche rahe
        cam.position.set(dist * .26, 1.75 + dist * .10 + up, dist * .96 * (1 + up * .2)); cam.lookAt(0, 1.28 + up, 0);
      },
    };
  }

  /* ---------- 2. HOME: dukaan ke saamne character ---------- */
  function homeScene() {
    const s = baseScene();
    box(s, 60, .2, 40, "#d3ab83", 0, -.1, -6);
    for (let i = -8; i <= 8; i++) for (let j = 0; j < 7; j++) box(s, .86, .02, .56, (i + j) % 2 ? "#c99f77" : "#ddb78f", i * .95 + (j % 2) * .45, .01, 2.6 - j * .68);
    const shop = new T.Group(); put(s, shop, 0, 0, -2.6);
    box(shop, 5.2, 3.7, .4, "#e9a24a", 0, 1.85, -.35);
    box(shop, 4.5, 2.0, .1, "#5e3720", 0, 1.35, -.12);
    const goods = ["#e5372d", "#ffd23f", "#38a84f", "#2f7bff", "#f58a1f", "#9b59d0", "#f4f1e6"];
    for (let r = 0; r < 4; r++) { const y = .42 + r * .49; box(shop, 4.5, .07, .32, "#a86a38", 0, y, .02); for (let i = 0; i < 19; i++) { const h = .24 + ((i * 7 + r * 3) % 4) * .045; if ((i + r) % 3) box(shop, .17, h, .16, goods[(i * 3 + r * 5) % 7], -2.12 + i * .235, y + h / 2 + .03, .08); else cyl(shop, .085, .085, h, goods[(i + r * 2) % 7], -2.12 + i * .235, y + h / 2 + .03, .08); } }
    for (let i = 0; i < 14; i++) { const x = -2.6 + i * .4, c = i % 2 ? "#fff6ea" : "#e5372d"; const a = box(shop, .4, .07, .85, c, x, 2.56, .25); a.rotation.x = .42; ball(shop, .2, c, x, 2.36, .64, 1, .75, .25); }
    sign(shop, 3.0, 1.30, 0, 3.42, .1);
    house(s, -4.3, -3.1, "#7cc7c1", 2.9); house(s, 4.3, -3.1, "#b79be0", 2.7); house(s, -7, -3.6, "#ef8f6b", 2.4); house(s, 7, -3.6, "#f6c65b", 3.1);
    tree(s, -2.95, -1.5); tree(s, 2.95, -1.7);
    [[-4, 5.6, 1], [3.6, 6.2, .8], [.4, 7.6, .7]].forEach((c) => cloud(s, c[0], c[1], -8, c[2]));
    for (const k of [-1, 1]) { for (let i = 0; i < 4; i++) box(s, .12, .62, .12, "#b8773c", k * (1.25 + i * .42), .31, .9); box(s, 1.5, .09, .08, "#d0914e", k * 1.9, .46, .9); }

    let man = null, spin = 0;
    function setLook(look) {                                              // home par kapde badalna
      if (man) s.remove(man.root);
      man = hero(look); put(s, man.root, 0, 0, .35);
      man.arms.forEach((a) => (a.visible = false));                        // haath bandhe hue (arms crossed)
      const b = man.body;
      for (const k of [-1, 1]) limb(b, [k * .35, 1.65, 0], [k * .45, 1.27, .07], .105, .088, look.shirt);
      limb(b, [.45, 1.27, .08], [-.23, 1.37, .31], .074, .062, look.skin); ball(b, .078, look.skin, -.28, 1.39, .27);
      limb(b, [-.45, 1.27, .09], [.23, 1.28, .37], .074, .062, look.skin); ball(b, .078, look.skin, .28, 1.30, .31);
    }
    setLook(L);

    return {
      scene: s, setLook, turn() { spin = performance.now(); },
      update(t) { const q = Math.min(1, (performance.now() - spin) / 900); man.root.rotation.y = q < 1 ? q * Math.PI * 2 : 0; man.body.scale.y = 1 + Math.sin(t * 2.2) * .006; man.head.rotation.y = Math.sin(t * .8) * .10; man.head.rotation.z = Math.sin(t * .6) * .02; },
      camera(cam, aspect, w, h) {
        const tan = Math.tan(cam.fov * Math.PI / 360), portrait = w < h;
        const inShop0 = () => !$("#shop").hidden;
        const card = $($("#shop").hidden ? "#home .hcard" : "#shop .panel").getBoundingClientRect();
        // khali jagah (card ke bahar) me character ko fit karo
        const area = portrait ? { x: 0, y: inShop0() ? 0 : 52, w, h: card.top - (inShop0() ? 0 : 52) } : { x: 0, y: 0, w: card.left, h };
        const inShop = !$("#shop").hidden, midY = inShop ? 1.55 : 2.05;
        const needH = (inShop ? 3.25 : 4.15) * h / area.h, needW = ($("#shop").hidden ? 3.3 : 1.9) * w / area.w / aspect;
        const dist = Math.max(needH, needW) / (2 * tan);
        cam.position.set(0, midY + .2, dist + .35); cam.lookAt(0, midY, .35);
        cam.setViewOffset(w, h, w / 2 - (area.x + area.w / 2), h / 2 - (area.y + area.h / 2) - (portrait ? (inShop ? 4 : 18) : 0), w, h);
      },
    };
  }

  /* ---------- 3. 3D chehre se profile photo ---------- */
  function makeAvatar() {
    const s = baseScene(); s.background = new T.Color("#8fd0ff");
    const man = hero(); s.add(man.root);
    const cam = new T.Camera(26, 1, .1, 30); cam.position.set(0, 2.30, 2.7); cam.lookAt(0, 2.22, 0);
    const r = K.renderer; r.setSize(innerWidth, innerWidth, false); r.render(s, cam);
    const c = document.createElement("canvas"); c.width = c.height = 256; c.getContext("2d").drawImage(r.domElement, 0, 0, 256, 256);
    dispatchEvent(new Event("resize"));
    return c.toDataURL("image/png");
  }

  /* ---------- flow ---------- */
  function refreshFace() { const f = makeAvatar(); document.querySelectorAll("#avatar, .face").forEach((i) => (i.src = f)); }
  refreshFace();
  const cam = new T.Camera(38, 1, .1, 80);
  let mode = "loading", cur = loadingScene(), t0 = performance.now(), last = t0, fromGame = false;
  const money = (n) => "\u20B9" + Math.floor(n).toLocaleString("en-IN");
  const num = (n) => Math.floor(n).toLocaleString("en-IN");

  K.draw = function () {
    if (mode === "game") return false;
    const now = performance.now(), dt = Math.min(.05, (now - last) / 1000), t = (now - t0) / 1000; last = now;
    const w = innerWidth, h = innerHeight; cam.aspect = w / h; cam.clearViewOffset();
    cur.camera(cam, w / h, w, h); cam.updateProjectionMatrix(); cur.update(t, dt);
    if (mode === "loading") {
      const p = Math.min(1, t / LOAD_SECONDS);
      $("#bar i").style.width = p * 100 + "%"; $("#pct").textContent = Math.round(p * 100) + "%";
      if (p >= 1) goHome();
    }
    K.renderer.render(cur.scene, cam);
    return true;
  };
  function coinsText() { $("#hcoins").textContent = $("#scoins").textContent = num(K.state.coins); }
  function goHome() {
    mode = "home"; L = SHOP.look(K.state.wear); cur = homeScene(); t0 = performance.now();
    document.body.classList.add("intro");
    $("#loading").hidden = true; $("#shop").hidden = true; $("#home").hidden = false; coinsText();
  }
  function play() { mode = "game"; $("#home").hidden = true; $("#shop").hidden = true; document.body.classList.remove("intro"); dispatchEvent(new Event("resize")); $("#play").click(); }

  /* ---------- WARDROBE / LEVELS / SETTINGS ---------- */
  let tab = "shirt", trying = null;                                         // trying = jo item dekh rahe ho
  function openShop(t) { tab = t; trying = null; $("#home").hidden = true; $("#shop").hidden = false; drawShop(); }
  function closeShop() { cur.setLook(SHOP.look(K.state.wear)); $("#shop").hidden = true; if (fromGame) { fromGame = false; play(); } else { $("#home").hidden = false; coinsText(); } }
  function say(text) { const m = $("#smsg"); m.textContent = text; m.classList.add("on"); clearTimeout(say.t); say.t = setTimeout(() => m.classList.remove("on"), 1900); }
  function wear(kind, id) { K.state.wear[kind] = id; L = SHOP.look(K.state.wear); K.applyLook(); K.save(); refreshFace(); cur.setLook(L); cur.turn(); }
  function choose(kind, item) {
    const st = K.state, owned = st.own[kind].includes(item.id);
    if (owned) { trying = null; wear(kind, item.id); say(item.name + " pehen liya"); }
    else if (trying !== item.id) { trying = item.id; cur.setLook(SHOP.look(Object.assign({}, st.wear, { [kind]: item.id }))); cur.turn(); say("Kharidne ke liye dobara dabao"); }
    else if (st.coins < item.price) say("Aur " + money(item.price - st.coins) + " chahiye");
    else { st.coins -= item.price; st.own[kind].push(item.id); trying = null; wear(kind, item.id); say("Khul gaya: " + item.name); }
    drawShop();
  }
  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function drawShop() {
    const st = K.state, body = $("#sbody"); const keep = body.scrollTop; body.innerHTML = ""; coinsText();
    document.querySelectorAll("#shop .tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
    $("#stitle").textContent = tab === "levels" ? "Levels" : tab === "set" ? "Settings" : "Wardrobe";
    body.className = tab === "levels" ? "levels" : tab === "set" ? "list" : "grid";
    if (tab === "levels") {
      for (let n = 1; n <= 100; n++) {
        const state = n < st.level ? "done" : n === st.level ? "now" : "lock";
        const c = el("div", "lv " + state); c.append(el("b", "", String(n)), el("span", "", state === "done" ? "\u2714" : state === "now" ? "\u25B6" : "\uD83D\uDD12")); body.append(c);
      }
    } else if (tab === "set") {
      const snd = el("button", "btn alt", $("#sound").textContent); snd.onclick = () => { $("#sound").click(); drawShop(); };
      const rst = el("button", "btn warn", "Reset Game"); rst.onclick = () => { if (rst.dataset.sure) $("#reset").click(); else { rst.dataset.sure = 1; rst.textContent = "Pakka? Sab mit jayega. Dobara dabao"; } };
      body.append(snd, rst);
    } else {
      for (const item of SHOP[tab]) {
        const owned = st.own[tab].includes(item.id), on = st.wear[tab] === item.id;
        const b = el("button", "item" + (on ? " on" : "") + (trying === item.id ? " try" : ""));
        const sw = el("i", "sw " + tab); sw.style.background = item.look.shirt || item.look.pants || item.look.shoe; if (item.look.collar || item.look.yoke) sw.style.borderColor = item.look.collar || item.look.yoke;
        const tagText = on ? "Pehna hua" : owned ? "Pehno" : trying === item.id ? "Kharido " + money(item.price) : money(item.price);
        b.append(sw, el("b", "", item.name), el("span", owned ? "have" : "cost", tagText)); b.onclick = () => choose(tab, item); body.append(b);
      }
    }
    body.scrollTop = keep;
    if (tab === "levels" && !keep) { const c = body.querySelector(".lv.now"); if (c) body.scrollTop = Math.max(0, c.offsetTop - body.offsetTop - 60); }
  }
  document.querySelectorAll("#home .menu button, #shop .tabs button").forEach((b) => b.addEventListener("click", () => { if ($("#shop").hidden) openShop(b.dataset.tab); else { tab = b.dataset.tab; trying = null; cur.setLook(SHOP.look(K.state.wear)); $("#sbody").scrollTop = 0; drawShop(); } }));
  $("#gear").addEventListener("click", () => openShop("set"));
  $("#sclose").addEventListener("click", closeShop);
  $("#hplay").addEventListener("click", play);
  $("#gohome").addEventListener("click", () => { K.pauseForHome(); goHome(); });
  $("#shopbtn").addEventListener("click", () => { K.pauseForHome(); goHome(); fromGame = true; openShop("shirt"); });
})();
