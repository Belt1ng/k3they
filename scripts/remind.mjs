// Telegram reminders for the k3they life plan.
// Usage: node scripts/remind.mjs <auto|morning|evening|weekly|weigh> [--dry] [--state=.sent/sent.json]
// auto: picks what is due by Bratislava local time and skips what was already sent today (state file kept in Actions cache).
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const TZ = "Europe/Bratislava";
const KINDS = ["morning", "evening", "weekly", "weigh"];
import { writeFile, mkdir } from "node:fs/promises";
const WEEKDAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

const args = process.argv.slice(2);
const kind = args.find((a) => !a.startsWith("--"));
const dry = args.includes("--dry");
const stateArg = args.find((a) => a.startsWith("--state="));
const statePath = stateArg ? stateArg.split("=")[1] : ".sent/sent.json";

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

if (kind !== "auto" && !KINDS.includes(kind)) {
  fail(`Использование: node scripts/remind.mjs <auto|${KINDS.join("|")}> [--dry]`);
}

const token = process.env.BOT_TOKEN;
const chatId = process.env.CHAT_ID;
if (!dry && (!token || !chatId)) {
  fail("Нет BOT_TOKEN/CHAT_ID: добавь их в Settings → Secrets and variables → Actions");
}

// Local date/time and UTC offset (minutes) in Europe/Bratislava.
function localNow(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: TZ,
      weekday: "short",
      day: "numeric",
      month: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  const offPart = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    timeZoneName: "longOffset",
  })
    .formatToParts(date)
    .find((p) => p.type === "timeZoneName").value;
  const m = offPart.match(/GMT([+-])(\d{2}):(\d{2})/);
  const offset = m ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : 0;
  return {
    weekday: WEEKDAYS[parts.weekday],
    day: Number(parts.day),
    month: Number(parts.month),
    year: Number(parts.year),
    mins: Number(parts.hour) * 60 + Number(parts.minute),
    offset,
  };
}

const now = localNow();

const today = `${now.year}-${String(now.month).padStart(2, "0")}-${String(now.day).padStart(2, "0")}`;
const hm = (h, m) => h * 60 + m;
// Windows in local time. GitHub cron runs every ~15 min inside them (and is sometimes late or skipped),
// so a message goes out at the first run in its window and never twice a day.
const WINDOWS = {
  morning: { days: [0, 1, 2, 3, 4, 5, 6], from: hm(7, 40), to: hm(9, 30) },
  evening: { days: [0, 1, 2, 3, 4, 5, 6], from: hm(22, 25), to: hm(23, 59) },
  weekly: { days: [0], from: hm(19, 55), to: hm(21, 30) },
};

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(await readFile(join(here, "..", "data", "life.json"), "utf8"));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function buildText(k) {
  if (k === "morning") {
    const day = data.week[String(now.weekday)];
    const lines = [`<b>${esc(day.title)}, ${now.day}.${now.month}</b>`];
    if (day.fixed.length) {
      for (const [time, label] of day.fixed) lines.push(`• ${esc(time)} — ${esc(label)}`);
    }
    lines.push("", "План:");
    for (const item of day.plan) lines.push(`• ${esc(item)}`);
    lines.push("", "Если сегодня смена — включи её в приложении, план поменяется.");
    return lines.join("\n");
  }
  if (k === "evening") {
    return "Как прошёл день? Отметь за минуту: диплом, деньги, движение, еда, японский.";
  }
  if (k === "weekly") {
    return "Итог недели готов. Посмотри, что получилось, и выбери 3 главные задачи на следующую неделю.";
  }
  return "Понедельник — взвешивание. Запиши вес в приложении, смотрим тренд за месяц, а не один день.";
}

async function loadState() {
  try {
    const st = JSON.parse(await readFile(statePath, "utf8"));
    return st.date === today ? st : { date: today, sent: [] };
  } catch {
    return { date: today, sent: [] };
  }
}
async function saveState(st) {
  await mkdir(dirname(statePath), { recursive: true });
  await writeFile(statePath, JSON.stringify(st));
}

function payloadFor(k) {
  let text = buildText(k);
  if (k === "morning" && now.weekday === 1) text += "\n\n" + buildText("weigh");
  const url = k === "weekly" ? `${data.appUrl}-week` : data.appUrl;
  return {
    chat_id: dry ? "CHAT_ID" : chatId,
    text,
    parse_mode: "HTML",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: [[{ text: "Открыть", web_app: { url } }]] },
  };
}

async function send(k) {
  const payload = payloadFor(k);
  if (dry) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.ok) fail(`Telegram отклонил сообщение: ${body.description ?? `HTTP ${res.status}`}`);
    console.log(`Отправлено: ${k}`);
  } catch (err) {
    // Never echo the token, which can appear in some error messages.
    const msg = String(err && err.message ? err.message : err).split(token).join("***");
    fail(`Ошибка отправки: ${msg}`);
  }
}

const st = await loadState();
let due;
if (kind === "auto") {
  due = Object.entries(WINDOWS)
    .filter(([k, w]) => w.days.includes(now.weekday) && now.mins >= w.from && now.mins < w.to && !st.sent.includes(k))
    .map(([k]) => k);
  console.log(`Сейчас ${today} ${Math.floor(now.mins / 60)}:${String(now.mins % 60).padStart(2, "0")} (Братислава). Уже отправлено: ${st.sent.join(", ") || "—"}. К отправке: ${due.join(", ") || "ничего"}.`);
} else {
  due = [kind];
}
for (const k of due) {
  await send(k);
  if (!st.sent.includes(k)) st.sent.push(k);
  if (!dry) await saveState(st);
}
