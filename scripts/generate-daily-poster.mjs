const now = new Date();
const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
const [year, month, day] = date.split("-").map(Number);
const key = date.slice(5);
const calendar = {
  "01-01": ["Happy New Year!", "नववर्ष की हार्दिक शुभकामनाएँ", "🎆 🥳 🎉 ✨"],
  "01-13": ["Happy Lohri!", "लोहड़ी की हार्दिक शुभकामनाएँ", "🔥 🪘 🌾 🎉"],
  "01-14": ["Happy Makar Sankranti!", "मकर संक्रांति की शुभकामनाएँ", "🪁 ☀️ 🌾 🙏"],
  "01-15": ["Happy Pongal!", "पोंगल की हार्दिक शुभकामनाएँ", "🌸 🍚 🌞 🌾"],
  "01-26": ["Happy Republic Day!", "गणतंत्र दिवस की हार्दिक शुभकामनाएँ", "🇮🇳 🫡 🎖️ ✨"],
  "03-08": ["International Women's Day", "नारी शक्ति को सलाम", "🌷 💐 ✨"],
  "03-22": ["World Water Day", "जल है तो कल है — पानी बचाएँ", "💧 🌍 🌱"],
  "04-07": ["World Health Day", "स्वस्थ जीवन, बेहतर कल", "🩺 ❤️ 🌿"],
  "04-22": ["Earth Day", "पृथ्वी की रक्षा, हम सबकी जिम्मेदारी", "🌍 🌱 🌳"],
  "05-01": ["Labour Day", "मेहनत और समर्पण को सलाम", "👷 🛠️ 🤝"],
  "06-05": ["World Environment Day", "स्वच्छ पर्यावरण, सुरक्षित भविष्य", "🌳 🌎 🌿"],
  "08-15": ["Happy Independence Day!", "स्वतंत्रता दिवस की हार्दिक शुभकामनाएँ", "🇮🇳 🫡 🎉"],
  "09-05": ["Teachers' Day", "गुरुओं को सादर नमन", "📚 🌼 🙏"],
  "10-02": ["Gandhi Jayanti", "सत्य और अहिंसा का संदेश", "🕊️ 🇮🇳 🙏"],
  "11-14": ["Children's Day", "बच्चों की मुस्कान, देश की पहचान", "🎈 🌈 😊"],
  "12-25": ["Merry Christmas!", "क्रिसमस की हार्दिक शुभकामनाएँ", "🎄 🎅 🎁 ✨"]
};
const [title, hindi, emoji] = calendar[key] ?? ["A Special Day with ANVIKA", "हर दिन नई उम्मीद, नई शुरुआत और नई उपलब्धियाँ", "✨ 🌸 🤝 🎉"];
const palettes = [["#102344","#315d7e","#c49b54"],["#15233e","#5b426d","#d5ae68"],["#0f3540","#27706a","#d8c47c"],["#30234c","#735080","#e2b56c"]];
const palette = palettes[(day + month) % palettes.length];
const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
const dateLabel = new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",day:"numeric",month:"long",year:"numeric"}).format(now);
const artwork = (() => {
  const wrap = body => `<g transform="translate(600 405)">${body}</g>`;
  if (key === "12-25") return wrap(`<path d="M-175 125 Q-205 -30 -105 -125 Q-70 -205 0 -180 Q70 -205 105 -125 Q205 -30 175 125Z" fill="#17613d" stroke="#f6d99b" stroke-width="8"/><path d="M-145 0 Q0 60 145 0 M-110 -72 Q0 -5 110 -72" fill="none" stroke="#d9b45f" stroke-width="17"/><g fill="#d94141"><circle cx="-112" cy="-82" r="15"/><circle cx="100" cy="-42" r="16"/></g><circle cy="35" r="17" fill="#f7d66c"/><path d="M-30 -188 L0 -235 L30 -188Z" fill="#f5d99b"/><g><path d="M-185 135 H-75 V225 H-185Z M65 135 H185 V225 H65Z" fill="#c83c43" stroke="#fff" stroke-width="7"/><path d="M-130 135 V225 M-185 175 H-75 M125 135 V225 M65 175 H185" stroke="#f5d99b" stroke-width="12"/></g><path d="M-150 -135 Q-175 -190 -130 -210 Q-75 -225 -55 -165 L-78 -112Z" fill="#fff" stroke="#d9e3ee" stroke-width="6"/><circle cx="-108" cy="-151" r="20" fill="#efc19a"/><path d="M-150 -135 Q-108 -105 -65 -135 L-80 -85 Q-110 -60 -140 -88Z" fill="#fff"/><path d="M-150 -184 Q-125 -232 -78 -202 L-55 -170 L-138 -164Z" fill="#c7353d"/><circle cx="-75" cy="-198" r="15" fill="#fff"/><path d="M-168 -170 Q-202 -206 -174 -225" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`);
  if (key === "01-01") return wrap(`<g stroke="#ffe49b" stroke-width="10" fill="none"><path d="M-150 -70V-190 M-210 -130H-90 M-192 -172L-108 -88 M-108 -172L-192 -88 M150 -70V-190 M90 -130H210 M108 -172L192 -88 M192 -172L108 -88"/></g><g fill="#f7d26b"><circle cx="-150" cy="-130" r="22"/><circle cx="150" cy="-130" r="22"/></g><text x="0" y="40" text-anchor="middle" font-size="82" font-weight="bold" fill="#fff">2027</text><path d="M-100 145Q0 45 100 145" fill="none" stroke="#fff" stroke-width="12"/>`);
  if (key === "01-13") return wrap(`<path d="M-10 140 Q-100 50 -20 -55 Q-65 -5 -5 -150 Q65 -20 20 35 Q95 -20 55 -110 Q145 20 65 120Z" fill="#ff8b2d" stroke="#ffd477" stroke-width="9"/><path d="M-150 155Q0 95 150 155" stroke="#e6c477" stroke-width="20" fill="none"/>`);
  if (key === "01-14" || key === "01-15") return wrap(`<path d="M-175 -110L175 -110L0 125Z" fill="#f6d99b" stroke="#fff" stroke-width="8"/><path d="M0 -110V125" stroke="#d84b48" stroke-width="8"/><path d="M-165 -110Q0 -190 165 -110" fill="none" stroke="#fff" stroke-width="8"/><circle cy="-160" r="25" fill="#ffcf54"/>`);
  if (key === "01-26" || key === "08-15") return wrap(`<path d="M-145 -165V175" stroke="#f5d99b" stroke-width="12"/><path d="M-135 -155H155V-75H-135Z" fill="#f28c35"/><path d="M-135 -75H155V5H-135Z" fill="#fff"/><path d="M-135 5H155V85H-135Z" fill="#218b54"/><circle cx="10" cy="-35" r="30" fill="none" stroke="#2351a1" stroke-width="6"/><path d="M-135 175H155" stroke="#f5d99b" stroke-width="12"/>`);
  if (key === "10-02") return wrap(`<circle r="105" fill="#fff" stroke="#d9a94e" stroke-width="8"/><path d="M-100 0H100 M0 -100V100 M-72 -72L72 72 M72 -72L-72 72" stroke="#3c6b55" stroke-width="6"/><path d="M-35 125Q0 70 35 125" fill="none" stroke="#fff" stroke-width="12"/>`);
  if (key === "03-08" || key === "05-01" || key === "09-05" || key === "11-14") return wrap(`<path d="M0 130C-155 35 -115 -95 0 -10C115 -95 155 35 0 130Z" fill="#e98ba9" stroke="#ffe4ad" stroke-width="8"/><path d="M0 120V-90" stroke="#5ba779" stroke-width="10"/><circle cy="-115" r="35" fill="#f5d99b"/>`);
  if (key === "10-20" || key === "10-21" || key === "11-08") return wrap(`<path d="M-150 85Q-160 -85 0 -155Q160 -85 150 85Z" fill="#f5b94c" stroke="#fff1c4" stroke-width="8"/><path d="M-110 80L0 -70L110 80Z" fill="#e65b36"/><g fill="#ffdf80"><circle cx="-95" cy="-105" r="13"/><circle cx="95" cy="-105" r="13"/><circle cy="-175" r="13"/></g>`);
  return wrap(`<circle r="125" fill="none" stroke="#f6d99b" stroke-width="10"/><path d="M0 -95L25 -25L95 0L25 25L0 95L-25 25L-95 0L-25 -25Z" fill="#f6d99b"/><circle r="28" fill="#fff"/>`);
})();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760" role="img" aria-label="${esc(title)} ANVIKA">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${palette[0]}"/><stop offset=".58" stop-color="${palette[1]}"/><stop offset="1" stop-color="${palette[2]}"/></linearGradient><radialGradient id="glow"><stop stop-color="#fff" stop-opacity=".24"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="760" rx="30" fill="url(#bg)"/><circle cx="1050" cy="110" r="320" fill="url(#glow)"/><circle cx="120" cy="700" r="300" fill="url(#glow)"/>
<rect x="28" y="28" width="1144" height="704" rx="24" fill="none" stroke="#f6d99b" stroke-opacity=".85" stroke-width="5"/><rect x="48" y="48" width="1104" height="664" rx="18" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
<g fill="#fff" opacity=".65">${Array.from({length:55},(_,i)=>`<circle cx="${(i*197+43)%1200}" cy="${(i*113+29)%760}" r="${2+i%4}"/>`).join("")}</g>
<text x="600" y="132" text-anchor="middle" fill="#f6d99b" font-family="Arial,sans-serif" font-size="30" font-weight="bold" letter-spacing="5">ANVIKA</text>
<text x="600" y="174" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="20" letter-spacing="3">INTEGRATED FACILITY MANAGEMENT</text>
<text x="600" y="300" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="62" font-weight="bold">${esc(title)}</text>
${artwork}

<text x="600" y="520" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="34" font-weight="bold">${esc(hindi)}</text>
<text x="600" y="615" text-anchor="middle" fill="#f6d99b" font-family="Arial,sans-serif" font-size="24">WISHING YOU JOY, GOOD HEALTH &amp; SUCCESS</text>
<text x="600" y="680" text-anchor="middle" fill="#fff" fill-opacity=".8" font-family="Arial,sans-serif" font-size="20">${esc(dateLabel)} · ANVIKA</text></svg>`;
const fs = await import("node:fs/promises");
await fs.mkdir("public", { recursive: true });
await Promise.all([
  fs.writeFile("daily-poster.svg", svg, "utf8"),
  fs.writeFile("public/daily-poster.svg", svg, "utf8")
]);
console.log(`Generated ANVIKA daily poster for ${date}: ${title}`);
