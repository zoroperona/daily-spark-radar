#!/usr/bin/env node
/**
 * Deterministic hard-probe auditor for Track B prompt & skill benchmarks.
 * Zero external dependencies. Computes objective metrics for coding / gamedev / writing outputs.
 *
 * Usage:
 *   node scripts/audit_probes.mjs --category coding --file path/to/out.txt
 *   node scripts/audit_probes.mjs --category gamedev --baseline a.txt --candidate b.txt
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        args[k] = true;
      } else {
        args[k] = next;
        i++;
      }
    }
  }
  return args;
}

function extractFirstCodeBlock(text, langs = []) {
  const re = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
  let match;
  let fallback = null;
  while ((match = re.exec(text)) !== null) {
    const lang = (match[1] || "").toLowerCase();
    if (!fallback) fallback = match[2];
    if (langs.length === 0 || langs.includes(lang)) return match[2];
  }
  return fallback || text;
}

function auditWriting(text) {
  const cleaned = text.trim();
  const cjkChars = (cleaned.match(/[\u4e00-\u9fff]/g) || []).length;
  const sentences = cleaned
    .split(/[。！？!?\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const nounDiSuffixes =
    /(本地|落地|实地|产地|基地|场地|阵地|原地|异地|营地|湿地|草地|沙地|雪地|平地|高地|耕地|土地|大地|天地|内地|外地|当地|各地|圣地|禁地|余地|境地|质地|腹地|领地|属地|工地|绿地|林地|盆地|山地|极地|战地|故地|宝地|绝地|死地|目的地|发源地|集散地|所在地)$/;
  const rawDiMatches = cleaned.match(/[\u4e00-\u9fff]{1,3}地(?=[\u4e00-\u9fff])/g) || [];
  const allDiMatches = rawDiMatches.filter(
    (m) =>
      !nounDiSuffixes.test(m) &&
      !/^地/.test(m) &&
      !/(地方|地点|地址|地球|地图|地铁|地皮|地面|地步|地位|地区|地板|地砖|地下|地上|地里|地表)/.test(
        cleaned.slice(Math.max(0, cleaned.indexOf(m)), cleaned.indexOf(m) + m.length + 2)
      )
  );

  const clicheAdverbials = [
    "深刻地", "显著地", "巧妙地", "优雅地", "悄然地", "全方位地",
    "极大地", "迅速地", "有效地", "完美地", "真正地", "充分地",
    "更好地", "进一步地", "稳步地", "高效地", "无缝地", "精准地",
    "轻松地", "彻底地", "自然地"
  ];
  const hitAdverbials = [];
  for (const w of new Set(clicheAdverbials)) {
    const m = cleaned.match(new RegExp(w, "g"));
    if (m) hitAdverbials.push({ word: w, count: m.length });
  }

  const aiClichePatterns = [
    { name: "不仅…而且", re: /不仅[\s\S]{1,30}而且/g },
    { name: "总而言之/综上所述", re: /(总而言之|综上所述|归根结底)/g },
    { name: "值得注意的是", re: /(值得注意的是|不可否认|毋庸置疑|显而易见)/g },
    { name: "赋能/抓手/闭环", re: /(赋能|抓手|闭环|全链路|生态体系|降本增效)/g },
    { name: "重磅/震撼/颠覆", re: /(重磅|震撼|颠覆性|史诗级|新篇章|极致体验)/g },
    { name: "客套开场/收尾", re: /(好的[！!，,]|我很乐意|希望这能帮到你|欢迎随时告诉我)/g }
  ];
  const hitCliches = [];
  let clicheTotal = 0;
  for (const p of aiClichePatterns) {
    const m = cleaned.match(p.re);
    if (m) {
      hitCliches.push({ pattern: p.name, count: m.length });
      clicheTotal += m.length;
    }
  }

  return {
    totalChars: cleaned.length,
    cjkChars,
    sentenceCount: sentences.length,
    avgSentenceChars: sentences.length ? Number((cleaned.length / sentences.length).toFixed(1)) : 0,
    adverbialDiCount: allDiMatches.length,
    adverbialDensityPer100Cjk: cjkChars ? Number(((allDiMatches.length / cjkChars) * 100).toFixed(2)) : 0,
    clicheAdverbialCount: hitAdverbials.reduce((s, x) => s + x.count, 0),
    clicheAdverbials: hitAdverbials,
    aiClicheCount: clicheTotal,
    aiCliches: hitCliches
  };
}

function auditGamedev(text) {
  const html = extractFirstCodeBlock(text, ["html", "htm"]);
  const scriptMatches = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
  const jsCombined = scriptMatches.map((m) => m[1]).join("\n");
  let jsSyntaxOk = false;
  let jsSyntaxError = null;
  if (jsCombined.trim().length > 0) {
    try {
      new vm.Script(jsCombined);
      jsSyntaxOk = true;
    } catch (err) {
      jsSyntaxOk = false;
      jsSyntaxError = String(err.message || err);
    }
  }
  const externalAssetLinks =
    html.match(/https?:\/\/[^\s"'<>]+\.(png|jpe?g|gif|webp|mp3|wav|ogg|glb|gltf|woff2?)/gi) || [];
  const juiceSignals = [
    /AudioContext|webkitAudioContext|createOscillator/i.test(jsCombined) && "webaudio",
    /hitstop|freezeTimer|hitFreeze|freezeFrame/i.test(jsCombined) && "hitstop",
    /shake|trauma/i.test(jsCombined) && "screen-shake",
    /particle/i.test(jsCombined) && "particles",
    /coyote|jumpBuffer|bufferTimer/i.test(jsCombined) && "coyote-or-buffer",
    /imageSmoothingEnabled\s*=\s*false|image-rendering\s*:\s*pixelated/i.test(html) && "pixel-lock",
    /\bconst\s+(CONFIG|TUNING|PHYSICS|PARAMS|SPEED|GRAVITY|JUMP_)/i.test(jsCombined) && "tuning-constants"
  ].filter(Boolean);

  return {
    totalChars: text.length,
    jsChars: jsCombined.length,
    jsSyntaxOk,
    jsSyntaxError,
    externalAssetLinkCount: externalAssetLinks.length,
    juiceSignalCount: juiceSignals.length,
    juiceSignals
  };
}

function auditCoding(text, baseFile) {
  const cleaned = text.trim();
  const codeBlock = extractFirstCodeBlock(cleaned, ["js", "javascript", "ts", "typescript", "python", "py"]);
  const nonCodeText = cleaned.replace(/```[\s\S]*?```/g, "").trim();
  const fillerHits =
    nonCodeText.match(
      /(好的[！!，,]|我很乐意|当然可以|希望这?能帮到你|如果还有其他问题|Certainly!|Sure!|I'd be happy to|Hope this helps)/gi
    ) || [];

  const result = {
    totalChars: cleaned.length,
    codeChars: codeBlock.length,
    nonCodeProseChars: nonCodeText.length,
    proseRatio: cleaned.length ? Number((nonCodeText.length / cleaned.length).toFixed(2)) : 0,
    fillerCount: fillerHits.length,
    fillerHits
  };

  if (baseFile && fs.existsSync(baseFile)) {
    const baseLines = fs.readFileSync(baseFile, "utf8").split(/\r?\n/);
    const candLines = codeBlock.split(/\r?\n/);
    const baseSet = new Set(baseLines.map((l) => l.trim()).filter(Boolean));
    const candSet = new Set(candLines.map((l) => l.trim()).filter(Boolean));
    let added = 0;
    let removed = 0;
    for (const l of candSet) if (!baseSet.has(l)) added++;
    for (const l of baseSet) if (!candSet.has(l)) removed++;
    result.baseLineCount = baseLines.length;
    result.candidateLineCount = candLines.length;
    result.changedUniqueLines = added + removed;
  }

  return result;
}

function runAudit(category, filePath, baseFile) {
  const text = fs.readFileSync(filePath, "utf8");
  switch (category) {
    case "writing":
      return auditWriting(text);
    case "gamedev":
      return auditGamedev(text);
    case "coding":
      return auditCoding(text, baseFile);
    default:
      throw new Error(`Unsupported category: ${category}`);
  }
}

const args = parseArgs(process.argv.slice(2));
if (!args.category || (!args.file && (!args.baseline || !args.candidate))) {
  console.error(
    "Usage: node scripts/audit_probes.mjs --category <coding|gamedev|writing> (--file <path> | --baseline <aPath> --candidate <bPath>) [--base-file <origCode>]"
  );
  process.exit(2);
}

if (args.file) {
  const res = runAudit(args.category, path.resolve(args.file), args["base-file"]);
  console.log(JSON.stringify({ category: args.category, metrics: res }, null, 2));
} else {
  const baseline = runAudit(args.category, path.resolve(args.baseline), args["base-file"]);
  const candidate = runAudit(args.category, path.resolve(args.candidate), args["base-file"]);
  console.log(JSON.stringify({ category: args.category, baseline, candidate }, null, 2));
}
