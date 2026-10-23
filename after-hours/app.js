// 找到 HTML 中的主要内容区，后续把首页、题目和结果放进这里。
const app = document.querySelector("#app");
// 四种结果的数据。数组编号 0、1、2、3 会被题目的 map 引用。
const places = [
  {
    name: "不催人的面馆",
    short: "面馆",
    quote: "有些夜晚，吃好一顿饭就已经很好。",
    desc: "在这段散步里，你更常选择先照顾眼前的需要：一张能坐下的椅子、一口热汤、一个不用马上说话的人。你留下的灯，让人可以暂时不必表现得很好。",
    edge: "只是，照顾别人时，也可以给自己留一份热的。",
    tags: ["具体的关心", "可以歇一下", "不必马上振作"],
    color: "#b8c2ad",
  },
  {
    name: "没有观众的剧场",
    short: "剧场",
    quote: "今晚，喜欢本身就足够成为理由。",
    desc: "在这段散步里，你多次把机会留给还没准备好的表达。你在意一个人能不能试试，胜过他是否会做得漂亮。这盏灯照着的，是那些尚未被肯定的兴趣。",
    edge: "不过，上台也可以由自己决定。安静地喜欢，同样算数。",
    tags: ["允许尝试", "自己的声音", "不以掌声计价"],
    color: "#cbb6ad",
  },
  {
    name: "留声的电话亭",
    short: "电话亭",
    quote: "有些话没有过期，只是还没有找到听众。",
    desc: "在这段散步里，你更常为一个人的故事停下来。你注意那些没有说完的话，也愿意让回忆保有原来的样子。这盏灯，让想念可以有一个具体的去处。",
    edge: "但不必每一句话都得到答复，也不必一直替过去守夜。",
    tags: ["认真听见", "保留来处", "允许想念"],
    color: "#b8bcc8",
  },
  {
    name: "慢慢修理的小店",
    short: "修理店",
    quote: "还可以再试一次，不一定要马上换新的。",
    desc: "在这段散步里，你多次选择理解、修复和重新安排。比起迅速告别，你想先看看事情还有没有另一种可能。这盏灯，留给愿意动手改变一点什么的人。",
    edge: "也请记得，有些东西可以放下。修不好，不一定是你不够努力。",
    tags: ["愿意动手", "留一点余地", "重新开始"],
    color: "#bac6c3",
  },
];
// 题库：options 是选项文字，map 是每个选项对应的结果编号。
const questions = [
  {
    time: "23:07",
    title: "街角还亮着四盏灯。",
    context: "城市即将打烊。你可以走进一个地方，让它为你多开一会儿。",
    options: [
      "一间有热汤，也允许安静坐着的面馆",
      "没有观众，但可以自由上台的剧场",
      "能听见旧日留言的电话亭",
      "帮人修复普通物品的小店",
    ],
    map: [0, 1, 2, 3],
  },
  {
    time: "23:16",
    title: "门开了，有人迟疑着没进来。",
    context: "对方说：“我没什么事，只是不太想回去。”你先做什么？",
    options: [
      "倒杯温水，把旁边的椅子拉开",
      "问问他有没有一直想试、却没试过的事",
      "告诉他：想说的话，我可以听",
      "问他今晚有没有一件可以一起解决的小事",
    ],
    map: [0, 1, 2, 3],
  },
  {
    time: "23:29",
    title: "今晚只剩最后一点预算。",
    context: "店主把选择交给了你。下面四件事，只能做一件。",
    options: [
      "修好门口那块总是绊人的地板",
      "买一台录音机，留下来过这里的声音",
      "补一些食材，让晚到的人也能吃上饭",
      "腾出一小块空地，让人展示自己的作品",
    ],
    map: [3, 2, 0, 1],
  },
  {
    time: "23:42",
    title: "有人拿出一件很旧的东西。",
    context: "“其实已经没什么用了，但我一直带着。”你更想知道的是——",
    options: [
      "它原来是什么样的，还能修吗？",
      "它陪你经历过什么？",
      "带着它，会让你安心一些吗？",
      "如果用它做点新东西，你想做什么？",
    ],
    map: [3, 2, 0, 1],
  },
  {
    time: "00:03",
    title: "安静被一阵争执打断。",
    context: "一位客人想播放自己写的歌，另一位只想安静待着。你会如何安排？",
    options: [
      "先留出一片安静的位置，让疲惫的人歇着",
      "约定一首歌的时间，给表达一次机会",
      "先问问两个人，今晚为什么来到这里",
      "找出耳机，试着让两个愿望同时成立",
    ],
    map: [0, 1, 2, 3],
  },
  {
    time: "00:21",
    title: "一个人准备离开，又折返回来。",
    context: "“谢谢，今晚对我挺重要的。”如果他愿意，你想送他什么？",
    options: [
      "一份热的食物，明早也能好好吃饭",
      "一张空白节目单，下次可以写上自己的名字",
      "一段他自己留下的声音，带给以后的自己",
      "一件刚修好的小物，提醒他还有余地",
    ],
    map: [0, 1, 2, 3],
  },
  {
    time: "00:40",
    title: "天亮之前，你也该回家了。",
    context: "你决定留一盏灯。门口的小纸条，你想写哪一句？",
    options: [
      "“不用想好说什么，可以先坐下。”",
      "“今晚没有评委，想试就试。”",
      "“你说的那些，我会认真听。”",
      "“如果还舍不得，我们再想想办法。”",
    ],
    map: [0, 1, 2, 3],
  },
];
// 页面状态：step 为 -1 时在首页，answers 记录七道题的选择。
let step = -1,
  answers = Array(questions.length).fill(null),
  lastResult = null;
// 原创 SVG 插画。active 用来给当前结果对应的店铺点亮暖色灯光。
function scene(active = -1) {
  const glow = (i) => (active === i ? "#f4dca4" : "#d7d9c7");
  return `<svg class="art" viewBox="0 0 600 540" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="莫兰迪色的夜间街道，面馆、剧场、电话亭和修理店亮着灯"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#c4cdbf"/><stop offset="1" stop-color="#e5e4d7"/></linearGradient><linearGradient id="road" x2="0" y2="1"><stop stop-color="#aeb9aa"/><stop offset="1" stop-color="#d7d9cc"/></linearGradient></defs><path d="M32 450V244a268 268 0 0 1 536 0v206Z" fill="url(#sky)"/><circle cx="433" cy="102" r="33" fill="#eeead9"/><circle cx="445" cy="94" r="31" fill="#c6cebf"/><g fill="#eef0dd"><circle cx="171" cy="100" r="2"/><circle cx="315" cy="60" r="1.5"/><circle cx="498" cy="170" r="2"/><circle cx="248" cy="146" r="1.5"/></g><path d="M33 355h534v95H33z" fill="#b8c1b2"/><path d="M33 450h534v45H33z" fill="url(#road)"/><path d="m222 450-29 45m251-45 36 45" stroke="#e8e7db" stroke-width="2"/><g fill="#aab5a5"><path d="M55 277h64v101H55zM122 228h74v145h-74zM202 188h64v176h-64zM271 248h94v124h-94zM442 237h84v142h-84z"/></g><g fill="#cbd1bf"><path d="M138 247h12v23h-12zm25 0h12v23h-12zm-25 43h12v23h-12zm25 0h12v23h-12zm55-78h12v25h-12zm24 0h12v25h-12zm-24 45h12v25h-12zm24 0h12v25h-12zm216 0h14v24h-14zm29 0h14v24h-14z"/></g><g><path d="M74 315h137v129H74z" fill="#d1bdac"/><path d="M69 303h147v22H69z" fill="#8e9d87"/><path d="M88 352h50v67H88z" fill="${glow(0)}"/><path d="M151 352h43v92h-43z" fill="#778974"/><path d="M156 358h33v58h-33z" fill="${glow(0)}"/><path d="M113 353v66m-25-34h50" stroke="#9b9983" stroke-width="3"/><path d="M88 330h107v14H88z" fill="#e7ddc9"/><text x="141" y="340" text-anchor="middle" fill="#657363" font-size="8" letter-spacing="5">夜 食</text><path d="M80 425h63v5H80z" fill="#89947e"/><ellipse cx="106" cy="383" rx="10" ry="3" fill="#a69f82"/><path d="M102 375q-5-7 0-12m9 13q-5-7 0-12" fill="none" stroke="#f7f0d6" stroke-width="2"/></g><g><path d="M223 282h131v162H223z" fill="#b69f95"/><path d="M217 274h143v13H217z" fill="#9b8b82"/><path d="M239 340a49 49 0 0 1 98 0v104h-98z" fill="#7c8176"/><path d="M248 340a40 40 0 0 1 80 0v94h-80z" fill="${glow(1)}"/><path d="M249 340q20 12 15 92h-15zm78 0q-20 12-15 92h15z" fill="#aa8d84"/><path d="M274 433v-49h29v49" fill="#8f9a84"/><path d="M240 301h97v16h-97z" fill="#dfd2bf"/><text x="288" y="312" text-anchor="middle" font-size="9" fill="#746e60" letter-spacing="4">小 剧 场</text><path d="M229 445h120v7H229z" fill="#969c8b"/></g><g><path d="M379 331h55v115h-55z" fill="#a6adb7"/><path d="M375 324h63v10h-63z" fill="#858d98"/><path d="M387 344h39v80h-39z" fill="${glow(2)}"/><path d="M406 344v80m-19-42h39" stroke="#91999e" stroke-width="3"/><path d="M414 365q-8 8 0 16" fill="none" stroke="#6d7a78" stroke-width="5"/><path d="M384 430h45v12h-45z" fill="#8f999c"/></g><g><path d="M454 337h91v107h-91z" fill="#b9c5bc"/><path d="M448 325h103v16H448z" fill="#7c9285"/><path d="M464 352h70v14h-70z" fill="#e3e3ce"/><text x="499" y="362" text-anchor="middle" font-size="8" fill="#5c7466" letter-spacing="3">修 理 室</text><path d="M463 377h34v46h-34z" fill="${glow(3)}"/><path d="M507 377h29v67h-29z" fill="#7e9586"/><path d="m470 390 17 17m0-17-17 17" stroke="#8f9a85" stroke-width="3"/></g><g stroke="#667b69" fill="none"><path d="M356 444V241q0-17 17-17h16" stroke-width="4"/><path d="M382 224v13" stroke-width="3"/></g><path d="M370 239q12-13 24 0l5 9h-34z" fill="#6f826e"/><ellipse cx="382" cy="251" rx="12" ry="5" fill="#eee1b8"/><path d="m378 256-22 142h53l-23-142" fill="#efe3b0" opacity=".13"/><g fill="#8a9d84"><ellipse cx="60" cy="407" rx="13" ry="24"/><ellipse cx="49" cy="411" rx="10" ry="15"/></g><path d="M47 427h21l-3 18H50z" fill="#bcaa97"/><g fill="#667b69"><ellipse cx="330" cy="413" rx="5" ry="6"/><path d="M325 421h10l3 19h-17z"/><path d="m326 438-2 12m9-12 2 12" stroke="#667b69" stroke-width="3"/></g><path d="M37 453h527" stroke="#a3af9c"/><text x="50" y="482" fill="#7a8778" font-size="8" letter-spacing="3">SOMEWHERE TO STAY A LITTLE LONGER.</text></svg>`;
}
// 渲染首页，并给“走进这条街”按钮绑定点击事件。
function home() {
  step = -1;
  app.innerHTML = `<section class="hero fade-in"><div><p class="eyebrow"><span class="short-line"></span>VOL. 001 / 夜间漫游计划</p><h1>城市打烊之后，<br>你想留住<br><em>哪一盏灯？</em></h1><p class="intro">末班车驶过，街道慢慢安静下来。<br>如果今晚有一个地方，可以为你继续营业。<br>你会把灯，留在哪里？</p><button class="primary start" id="start">走进这条街 <span>↗</span></button><div class="meta"><span>7 个选择</span><span>约 2 分钟</span><span>无需登录</span></div></div><div class="art-wrap">${scene()}<div class="art-caption"><span><i class="caption-dot"></i>23:07 · 街灯还亮着</span><span>YOUR NIGHT, YOUR CHOICE</span></div></div></section><div class="below-hero"><strong>有些答案，要在慢下来之后才听得见。</strong><span>没有标准答案。沿着你此刻的心意走。</span></div>`;
  document.querySelector("#start").onclick = () => {
    answers.fill(null);
    step = 0;
    renderQuestion();
  };
}
function moveTop() {
  window.scrollTo({ top: 0, behavior: "instant" });
  const title = app.querySelector("h1,h2");
  if (title) {
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }
}
// 根据 step 渲染当前题目；选择后更新 answers，再允许继续。
function renderQuestion() {
  const q = questions[step];
  app.innerHTML = `<section class="question-layout fade-in"><aside class="question-aside">${scene(answers[0] === null ? -1 : questions[0].map[answers[0]])}<p class="aside-note">街道很安静。<br>你可以按自己的步调走。</p></aside><div><div class="progress-head"><span>夜间漫游 / ${q.time}</span><span>${String(step + 1).padStart(2, "0")} / 07</span></div><div class="progress-track" role="progressbar" aria-label="测试进度" aria-valuenow="${step + 1}" aria-valuemin="0" aria-valuemax="7"><div style="width:${((step + 1) / 7) * 100}%"></div></div><p class="eyebrow">${["初见", "来客", "取舍", "旧物", "分歧", "告别", "留灯"][step]} / CHAPTER ${String(step + 1).padStart(2, "0")}</p><h2 class="question-title">${q.title}</h2><p class="question-context">${q.context}</p><div class="options" role="group" aria-label="选择你的回答">${q.options.map((o, i) => `<button class="option ${answers[step] === i ? "selected" : ""}" aria-pressed="${answers[step] === i}" data-choice="${i}"><span class="letter">${"ABCD"[i]}</span><span>${o}</span></button>`).join("")}</div><div class="question-actions"><button class="text-button" id="back">← ${step === 0 ? "返回街口" : "上一个选择"}</button><button class="primary" id="next" ${answers[step] === null ? "disabled" : ""}>${step === 6 ? "留下这盏灯" : "继续往前走"} <span>→</span></button></div><p class="small-note">${step === 0 ? "选店只是起点，后面的选择也会影响结局。" : "可以回头修改。没有哪一种选择更好。"}</p></div></section>`;
  app.querySelectorAll("[data-choice]").forEach(
    (b) =>
      (b.onclick = () => {
        answers[step] = Number(b.dataset.choice);
        app.querySelectorAll("[data-choice]").forEach((x) => {
          const chosen = Number(x.dataset.choice) === answers[step];
          x.classList.toggle("selected", chosen);
          x.setAttribute("aria-pressed", chosen);
        });
        document.querySelector("#next").disabled = false;
      }),
  );
  document.querySelector("#back").onclick = () => {
    if (step === 0) home();
    else {
      step--;
      renderQuestion();
    }
    moveTop();
  };
  document.querySelector("#next").onclick = () => {
    if (answers[step] === null) return;
    if (step === 6) renderResult();
    else {
      step++;
      renderQuestion();
    }
    moveTop();
  };
}
// 计分只依赖答题数组：每题一票；同分时参考最后出现的相关选择。
function calculate(values) {
  const scores = [0, 0, 0, 0];
  values.forEach((v, i) => {
    if (v !== null) scores[questions[i].map[v]]++;
  });
  const max = Math.max(...scores);
  let tied = scores.map((v, i) => (v === max ? i : -1)).filter((i) => i !== -1);
  let winner = tied[0];
  for (let i = values.length - 1; i >= 0; i--) {
    const p = questions[i].map[values[i]];
    if (tied.includes(p)) {
      winner = p;
      break;
    }
  }
  return { winner, scores, tie: tied.length > 1 };
}
// 显示结果与答题依据，并绑定保存、复制、重测按钮。
function renderResult() {
  lastResult = calculate(answers);
  const p = places[lastResult.winner];
  const evidence = answers
    .map((a, i) => (questions[i].map[a] === lastResult.winner ? i : -1))
    .filter((i) => i >= 0)
    .slice(-2);
  app.innerHTML = `<section class="result fade-in"><div class="result-heading"><p class="eyebrow">YOUR PLACE AFTER HOURS</p><h1>今晚，你留下了这盏灯。</h1></div><div class="result-card"><div class="result-picture" style="background:${p.color}">${scene(lastResult.winner)}</div><div class="result-copy"><p class="eyebrow">未眠街 / 0${lastResult.winner + 1}</p><h2>${p.name}</h2><p class="result-quote">${p.quote}</p><p class="result-detail">${p.desc}</p><p class="result-detail">${p.edge}</p><div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div><div class="receipt"><strong>这盏灯，从你的选择里来</strong><br>${evidence.map((i) => `第 ${i + 1} 个选择：${questions[i].options[answers[i]]}`).join("<br>")}${lastResult.tie ? "<br>你有几种同样明显的倾向，这次以较后出现的选择作为落点。" : ""}</div></div></div><div class="result-actions"><button class="primary" id="save">保存这盏灯 <span>↓</span></button><button class="text-button" id="copy">复制结果 ↗</button><button class="text-button" id="restart">再走一次 ↺</button></div><p class="small-note result-note">这是一段基于选择的娱乐叙事，不是心理诊断。你比任何一种结局都更丰富。</p></section>`;
  document.querySelector("#restart").onclick = () => {
    home();
    moveTop();
  };
  document.querySelector("#copy").onclick = copyResult;
  document.querySelector("#save").onclick = savePoster;
}
function toast(msg) {
  const t = document.querySelector("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 3000);
}
// async/await 用来等待浏览器的异步剪贴板操作。
async function copyResult() {
  const p = places[lastResult.winner];
  const text = `我在未眠街留下了「${p.name}」。\n${p.quote}\n城市打烊之后，你想留住哪一盏灯？\n${location.href.split("#")[0]}`;
  try {
    await navigator.clipboard.writeText(text);
    toast("已复制，可以分享给想一起散步的人。");
  } catch {
    const box = document.createElement("textarea");
    box.value = text;
    document.body.append(box);
    box.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {}
    box.remove();
    toast(ok ? "结果已复制。" : "复制受限，请使用浏览器分享页面。");
  }
}
// 使用 Canvas 在浏览器本地生成 PNG 分享图片，不请求服务器。
async function savePoster() {
  const button = document.querySelector("#save");
  button.disabled = true;
  try {
    const p = places[lastResult.winner];
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1440;
    const c = canvas.getContext("2d");
    c.fillStyle = "#eeece5";
    c.fillRect(0, 0, 1080, 1440);
    c.fillStyle = "#65796a";
    c.font = "22px sans-serif";
    c.fillText("未眠街   /   AFTER HOURS", 80, 85);
    c.strokeStyle = "#cbd0c2";
    c.beginPath();
    c.moveTo(80, 120);
    c.lineTo(1000, 120);
    c.stroke();
    const img = new Image();
    const svg = scene(lastResult.winner).replace(
      "<svg ",
      '<svg width="600" height="540" ',
    );
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    await img.decode();
    c.drawImage(img, 100, 150, 880, 792);
    c.fillStyle = "#65796a";
    c.font = "20px sans-serif";
    c.fillText("今晚，我留下的灯是", 80, 1000);
    c.fillStyle = "#343e39";
    c.font = "52px serif";
    c.fillText(p.name, 80, 1082);
    c.font = "27px serif";
    const text = p.quote;
    let line = "",
      y = 1150;
    for (const char of text) {
      if (c.measureText(line + char).width > 900) {
        c.fillText(line, 80, y);
        y += 45;
        line = "";
      }
      line += char;
    }
    c.fillText(line, 80, y);
    c.fillStyle = "#6c746c";
    c.font = "21px sans-serif";
    c.fillText(p.tags.join("  /  "), 80, 1270);
    c.font = "18px sans-serif";
    c.fillText("城市打烊之后，你想留住哪一盏灯？", 80, 1360);
    const blob = await new Promise((resolve, reject) =>
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("image"))),
        "image/png",
      ),
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `未眠街-${p.name}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    toast("图片已生成。手机上可在下载记录中查看。");
  } catch {
    toast("图片未能保存，你可以先复制结果。");
  } finally {
    button.disabled = false;
  }
}
const dialog = document.querySelector("#about-dialog");
document.querySelector("#about").onclick = () => dialog.showModal();
dialog.querySelector(".close").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
home();
