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
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760" role="img" aria-label="${esc(title)} ANVIKA">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${palette[0]}"/><stop offset=".58" stop-color="${palette[1]}"/><stop offset="1" stop-color="${palette[2]}"/></linearGradient><radialGradient id="glow"><stop stop-color="#fff" stop-opacity=".24"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="760" rx="30" fill="url(#bg)"/><circle cx="1050" cy="110" r="320" fill="url(#glow)"/><circle cx="120" cy="700" r="300" fill="url(#glow)"/>
<rect x="28" y="28" width="1144" height="704" rx="24" fill="none" stroke="#f6d99b" stroke-opacity=".85" stroke-width="5"/><rect x="48" y="48" width="1104" height="664" rx="18" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
<g fill="#fff" opacity=".65">${Array.from({length:55},(_,i)=>`<circle cx="${(i*197+43)%1200}" cy="${(i*113+29)%760}" r="${2+i%4}"/>`).join("")}</g>
<text x="600" y="132" text-anchor="middle" fill="#f6d99b" font-family="Arial,sans-serif" font-size="30" font-weight="bold" letter-spacing="5">ANVIKA</text>
<text x="600" y="174" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="20" letter-spacing="3">INTEGRATED FACILITY MANAGEMENT</text>
<text x="600" y="300" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="62" font-weight="bold">${esc(title)}</text>
<g transform="translate(600 405)" stroke="#f6d99b" stroke-width="5" fill="none" opacity=".96">
<circle r="105" stroke-opacity=".9"/><circle r="82" stroke-opacity=".65"/><circle r="58" stroke-opacity=".85"/>
<path d="M 112.0 0.0 L 148.0 0.0" stroke-linecap="round"/><path d="M 103.5 42.9 L 136.7 56.6" stroke-linecap="round"/><path d="M 79.2 79.2 L 104.7 104.7" stroke-linecap="round"/><path d="M 42.9 103.5 L 56.6 136.7" stroke-linecap="round"/><path d="M 0.0 112.0 L 0.0 148.0" stroke-linecap="round"/><path d="M -42.9 103.5 L -56.6 136.7" stroke-linecap="round"/><path d="M -79.2 79.2 L -104.7 104.7" stroke-linecap="round"/><path d="M -103.5 42.9 L -136.7 56.6" stroke-linecap="round"/><path d="M -112.0 0.0 L -148.0 0.0" stroke-linecap="round"/><path d="M -103.5 -42.9 L -136.7 -56.6" stroke-linecap="round"/><path d="M -79.2 -79.2 L -104.7 -104.7" stroke-linecap="round"/><path d="M -42.9 -103.5 L -56.6 -136.7" stroke-linecap="round"/><path d="M -0.0 -112.0 L -0.0 -148.0" stroke-linecap="round"/><path d="M 42.9 -103.5 L 56.6 -136.7" stroke-linecap="round"/><path d="M 79.2 -79.2 L 104.7 -104.7" stroke-linecap="round"/><path d="M 103.5 -42.9 L 136.7 -56.6" stroke-linecap="round"/>
<path d="M0 -72 C-58 -34 -58 34 0 72 C58 34 58 -34 0 -72Z" fill="#f6d99b" fill-opacity=".14"/>
<path d="M0 -48 C-38 -10 -38 10 0 48 C38 10 38 -10 0 -48Z" fill="#fff" fill-opacity=".12"/>
<path d="M-185 -68 Q-145 -130 -105 -68 Q-145 -18 -185 -68Z M185 -68 Q145 -130 105 -68 Q145 -18 185 -68Z" fill="#f6d99b" fill-opacity=".12"/>
<path d="M-205 78 Q-155 22 -105 78 Q-155 132 -205 78Z M205 78 Q155 22 105 78 Q155 132 205 78Z" fill="#fff" fill-opacity=".10"/>
</g>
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
