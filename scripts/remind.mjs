// Telegram reminders for the k3they life plan.
// Usage: node scripts/remind.mjs <morning|evening|weekly|weigh> [--expect-offset=+60|+120] [--dry]
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const TZ = "Europe/Bratislava";
const KINDS = ["morning", "evening", "weekly", "weigh"];
const WEEKDAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

const args = process.argv.slice(2);
const kind = args.find((a) => !a.startsWith("--"));
const dry = args.includes("--dry");
const expectArg = args.find((a) => a.startsWith("--expect-offset="));
const expectOffset = expectArg ? Number(expectArg.split("=")[1]) : null;

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

if (!KINDS.includes(kind)) {
  fail(`Использование: node scripts/remind.mjs <${KINDS.join("|")}> [--expect-offset=+60|+120] [--dry]`);
}
if (expectArg && !Number.isFinite(expectOffset)) {
  fail(`Некорректный --expect-offset: ${expectArg}`);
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
    offset,
  };
}

const now = localNow();

if (expectOffset !== null && expectOffset !== now.offset) {
  const shown = now.offset >= 0 ? `+${now.offset}` : String(now.offset);
  console.log(`Пропуск: сейчас другое время года (смещение ${shown})`);
  process.exit(0);
}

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

const url = kind === "weekly" ? `${data.appUrl}-week` : data.appUrl;

const payload = {
  chat_id: dry ? "CHAT_ID" : chatId,
  text: buildText(kind),
  parse_mode: "HTML",
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [[{ text: "Открыть", web_app: { url } }]],
  },
};

if (dry) {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

try {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.ok) {
    fail(`Telegram отклонил сообщение: ${body.description ?? `HTTP ${res.status}`}`);
  }
  console.log(`Отправлено: ${kind}`);
} catch (err) {
  // Never echo the token, which can appear in some error messages.
  const msg = String(err && err.message ? err.message : err).split(token).join("***");
  fail(`Ошибка отправки: ${msg}`);
}
