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
  "12-25": ["Merry Christmas!", "क्रिसमस की हार्दिक शुभकामनाएँ", "🎄 🎅 🎁 ✨"],
  "12-26": ["Veer Bal Diwas", "वीर बाल दिवस पर साहिबज़ादों के अदम्य साहस, बलिदान और शौर्य को विनम्र नमन।", "🧡 🕯️ 🙏 🇮🇳"]
};
const calendarByYear = {
  "2027": {
    "01-01":["✨ Happy New Year!","नववर्ष की हार्दिक शुभकामनाएँ","🎆 🥳 🎉 ✨"],
    "01-14":["🔥 Happy Lohri!","लोहड़ी की हार्दिक शुभकामनाएँ","🔥 🪘 🌾 🎉"],
    "01-15":["🪁 मकर संक्रांति एवं पोंगल की शुभकामनाएँ","मकर संक्रांति और पोंगल की हार्दिक शुभकामनाएँ","🪁 ☀️ 🌾 🙏"],
    "01-26":["🇮🇳 गणतंत्र दिवस की शुभकामनाएँ","गणतंत्र दिवस की हार्दिक शुभकामनाएँ","🇮🇳 🫡 🎖️ ✨"],
    "02-11":["🌼 बसंत पंचमी की शुभकामनाएँ","माँ सरस्वती की कृपा से आपके जीवन में ज्ञान, विवेक और सफलता का प्रकाश फैले","🌼 📚 🎼 🙏"],
    "03-06":["🔱 महाशिवरात्रि की शुभकामनाएँ","महादेव आप सभी पर अपनी कृपा बनाए रखें","🔱 🕉️ 🌙 🙏"],
    "03-10":["🌙 ईद मुबारक!","ईद की दिली मुबारकबाद। आपके घर में अमन, खुशहाली और बरकत बनी रहे","🌙 🤲 🕌 ✨"],
    "03-21":["🔥 होलिका दहन की शुभकामनाएँ","बुराई पर अच्छाई की जीत का यह पर्व आपके जीवन से सभी नकारात्मकताओं को दूर करे","🔥 🪔 🌺 ✨"],
    "03-22":["🎨 होली की हार्दिक शुभकामनाएँ","रंगों का यह त्योहार आपके जीवन को खुशियों, प्रेम और उमंग के रंगों से भर दे","🎨 🌈 💦 🥳"],
    "03-26":["✝️ Good Friday","प्रेम, करुणा, क्षमा और मानवता का संदेश हमारे जीवन में बना रहे","✝️ 🕊️ 🤍 🙏"],
    "04-07":["🌿 गुड़ी पड़वा एवं उगादी की शुभकामनाएँ","नववर्ष आपके जीवन में नई शुरुआत, स्वास्थ्य और समृद्धि लेकर आए","🌿 🪔 🌼 🎉"],
    "04-14":["🌾 बैसाखी की शुभकामनाएँ","बैसाखी का पर्व आपके जीवन में खुशहाली और समृद्धि लेकर आए","🌾 🥁 🎉 🌞"],
    "04-15":["🏹 राम नवमी की शुभकामनाएँ","प्रभु श्रीराम का आदर्श और आशीर्वाद आपके जीवन में सत्य, साहस और सद्भाव बनाए रखे","🏹 🚩 🙏 🌸"],
    "04-19":["🙏 महावीर जयंती की शुभकामनाएँ","भगवान महावीर के अहिंसा, सत्य और करुणा के संदेश को अपनाएँ","🙏 🕊️ 🌼 🤍"],
    "05-17":["🌙 ईद-अल-अजहा मुबारक!","त्याग, दया और भाईचारे की भावना सभी के जीवन में बनी रहे","🌙 🤲 🕌 💚"],
    "05-20":["☸️ बुद्ध पूर्णिमा की शुभकामनाएँ","भगवान बुद्ध के शांति, करुणा और मध्यम मार्ग के संदेश से जीवन प्रकाशित हो","☸️ 🪷 🕯️ 🙏"],
    "06-16":["🌙 मुहर्रम की शुभकामनाएँ","शांति, धैर्य, इंसाफ और मानवता का संदेश सभी तक पहुँचे","🌙 🕊️ 🤲 🤍"],
    "07-05":["🚩 जगन्नाथ रथ यात्रा की शुभकामनाएँ","महाप्रभु जगन्नाथ की कृपा आप सभी पर बनी रहे। जय जगन्नाथ!","🚩 🛕 🌼 🙏"],
    "08-15":["🇮🇳 स्वतंत्रता दिवस की शुभकामनाएँ","देश की एकता, अखंडता और प्रगति के लिए मिलकर आगे बढ़ें। जय हिंद!","🇮🇳 🫡 🎉 🕊️"],
    "08-17":["❤️ रक्षाबंधन की शुभकामनाएँ","रक्षाबंधन का पावन पर्व रिश्तों में प्रेम, विश्वास और अपनापन मजबूत करे","🧵 🎀 ❤️ 💐"],
    "08-25":["🦚 श्रीकृष्ण जन्माष्टमी की शुभकामनाएँ","नंदलाल की कृपा से आपके जीवन में प्रेम, आनंद और धर्म का प्रकाश बना रहे","🦚 🪈 🦚 🪔"],
    "09-04":["🐘 गणेश चतुर्थी की शुभकामनाएँ","विघ्नहर्ता श्री गणेश आपके सभी कार्यों को सफल करें और सुख-समृद्धि प्रदान करें","🐘 🙏 🪔 🌺"],
    "09-12":["🌼 ओणम की शुभकामनाएँ","ओणम का पर्व आपके परिवार में खुशहाली, एकता और समृद्धि लेकर आए","🌼 🌺 🍃 🎉"],
    "10-02":["🇮🇳 गांधी जयंती की शुभकामनाएँ","सत्य और अहिंसा के आदर्श हमें बेहतर समाज बनाने की प्रेरणा दें","🇮🇳 🕊️ 🤍 🙏"],
    "10-09":["🏹 विजयादशमी की शुभकामनाएँ","दशहरा आपके जीवन में सत्य, साहस और अच्छाई की विजय का संदेश लेकर आए","🏹 🔥 🪔 🎉"],
    "10-18":["🌙 करवा चौथ की शुभकामनाएँ","प्रेम, विश्वास और खुशियों की हार्दिक शुभकामनाएँ","🌙 ❤️ 🌹 ✨"],
    "10-29":["🪔 दीपावली की हार्दिक शुभकामनाएँ","दीपों का यह पावन पर्व आपके घर-परिवार में सुख, शांति, स्वास्थ्य और समृद्धि का उजाला फैलाए","🪔 🪷 🎆 ✨"],
    "10-30":["🌼 गोवर्धन पूजा की शुभकामनाएँ","प्रकृति, सेवा और कृतज्ञता का भाव हमारे जीवन में बना रहे","🐄 🌿 🙏 🌼"],
    "10-31":["💐 भाई दूज की शुभकामनाएँ","भाई दूज का पर्व भाई-बहन के रिश्ते में प्रेम और विश्वास को और गहरा करे","💐 🎁 ❤️ 🌸"],
    "11-04":["☀️ छठ पूजा की हार्दिक शुभकामनाएँ","छठी मैया और सूर्यदेव की कृपा आप सभी पर बनी रहे","☀️ 🙏 🌊 🪔"],
    "11-14":["🙏 गुरु नानक जयंती की शुभकामनाएँ","सेवा, समानता और मानवता के संदेश को अपनाएँ","🙏 🪯 🌼 🕊️"],
    "12-25":["🎄 Merry Christmas!","ANVIKA परिवार की ओर से आपको और आपके परिवार को क्रिसमस की हार्दिक शुभकामनाएँ","🎄 🎅 🎁 ✨"]
  }
};
const [title, hindi, emoji] = (calendarByYear[String(year)]?.[key] ?? calendar[key]) ?? ["A Special Day with ANVIKA", "हर दिन नई उम्मीद, नई शुरुआत और नई उपलब्धियाँ", "✨ 🌸 🤝 🎉"];
const palettes = [["#102344","#315d7e","#c49b54"],["#15233e","#5b426d","#d5ae68"],["#0f3540","#27706a","#d8c47c"],["#30234c","#735080","#e2b56c"]];
const palette = palettes[(day + month) % palettes.length];
const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
const dateLabel = new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",day:"numeric",month:"long",year:"numeric"}).format(now);
const artwork = (() => {
  const wrap = body => `<g transform="translate(1190 465) scale(1.28)">${body}</g>`;
  if (key === "12-26") return wrap(`<path d="M-145 135V-90Q-145 -175 -60 -175Q0 -175 0 -100Q0 -175 60 -175Q145 -175 145 -90V135" fill="none" stroke="#f6d99b" stroke-width="18"/><path d="M-105 135H105" stroke="#f6d99b" stroke-width="14"/><path d="M-60 -60L-15 -15L65 -105" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-110" cy="-190" r="16" fill="#f6d99b"/><circle cx="110" cy="-190" r="16" fill="#f6d99b"/>`);
  if (key === "12-25") return wrap(`<path d="M-175 125 Q-205 -30 -105 -125 Q-70 -205 0 -180 Q70 -205 105 -125 Q205 -30 175 125Z" fill="#17613d" stroke="#f6d99b" stroke-width="8"/><path d="M-145 0 Q0 60 145 0 M-110 -72 Q0 -5 110 -72" fill="none" stroke="#d9b45f" stroke-width="17"/><g fill="#d94141"><circle cx="-112" cy="-82" r="15"/><circle cx="100" cy="-42" r="16"/></g><circle cy="35" r="17" fill="#f7d66c"/><path d="M-30 -188 L0 -235 L30 -188Z" fill="#f5d99b"/><g><path d="M-185 135 H-75 V225 H-185Z M65 135 H185 V225 H65Z" fill="#c83c43" stroke="#fff" stroke-width="7"/><path d="M-130 135 V225 M-185 175 H-75 M125 135 V225 M65 175 H185" stroke="#f5d99b" stroke-width="12"/></g><path d="M-150 -135 Q-175 -190 -130 -210 Q-75 -225 -55 -165 L-78 -112Z" fill="#fff" stroke="#d9e3ee" stroke-width="6"/><circle cx="-108" cy="-151" r="20" fill="#efc19a"/><path d="M-150 -135 Q-108 -105 -65 -135 L-80 -85 Q-110 -60 -140 -88Z" fill="#fff"/><path d="M-150 -184 Q-125 -232 -78 -202 L-55 -170 L-138 -164Z" fill="#c7353d"/><circle cx="-75" cy="-198" r="15" fill="#fff"/><path d="M-168 -170 Q-202 -206 -174 -225" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`);
  if (key === "01-01") return wrap(`<g stroke="#ffe49b" stroke-width="10" fill="none"><path d="M-150 -70V-190 M-210 -130H-90 M-192 -172L-108 -88 M-108 -172L-192 -88 M150 -70V-190 M90 -130H210 M108 -172L192 -88 M192 -172L108 -88"/></g><g fill="#f7d26b"><circle cx="-150" cy="-130" r="22"/><circle cx="150" cy="-130" r="22"/></g><text x="0" y="40" text-anchor="middle" font-size="82" font-weight="bold" fill="#fff">2027</text><path d="M-100 145Q0 45 100 145" fill="none" stroke="#fff" stroke-width="12"/>`);
  if (key === "01-13") return wrap(`<path d="M-10 140 Q-100 50 -20 -55 Q-65 -5 -5 -150 Q65 -20 20 35 Q95 -20 55 -110 Q145 20 65 120Z" fill="#ff8b2d" stroke="#ffd477" stroke-width="9"/><path d="M-150 155Q0 95 150 155" stroke="#e6c477" stroke-width="20" fill="none"/>`);
  if (key === "01-14" || key === "01-15") return wrap(`<path d="M-175 -110L175 -110L0 125Z" fill="#f6d99b" stroke="#fff" stroke-width="8"/><path d="M0 -110V125" stroke="#d84b48" stroke-width="8"/><path d="M-165 -110Q0 -190 165 -110" fill="none" stroke="#fff" stroke-width="8"/><circle cy="-160" r="25" fill="#ffcf54"/>`);
  if (key === "01-26" || key === "08-15") return wrap(`<path d="M-145 -165V175" stroke="#f5d99b" stroke-width="12"/><path d="M-135 -155H155V-75H-135Z" fill="#f28c35"/><path d="M-135 -75H155V5H-135Z" fill="#fff"/><path d="M-135 5H155V85H-135Z" fill="#218b54"/><circle cx="10" cy="-35" r="30" fill="none" stroke="#2351a1" stroke-width="6"/><path d="M-135 175H155" stroke="#f5d99b" stroke-width="12"/>`);
  if (key === "10-02") return wrap(`<circle r="105" fill="#fff" stroke="#d9a94e" stroke-width="8"/><path d="M-100 0H100 M0 -100V100 M-72 -72L72 72 M72 -72L-72 72" stroke="#3c6b55" stroke-width="6"/><path d="M-35 125Q0 70 35 125" fill="none" stroke="#fff" stroke-width="12"/>`);
  if (key === "03-08" || key === "05-01" || key === "09-05" || key === "11-14") return wrap(`<path d="M0 130C-155 35 -115 -95 0 -10C115 -95 155 35 0 130Z" fill="#e98ba9" stroke="#ffe4ad" stroke-width="8"/><path d="M0 120V-90" stroke="#5ba779" stroke-width="10"/><circle cy="-115" r="35" fill="#f5d99b"/>`);
  if (key === "10-20" || key === "10-21" || key === "11-08") return wrap(`<path d="M-150 85Q-160 -85 0 -155Q160 -85 150 85Z" fill="#f5b94c" stroke="#fff1c4" stroke-width="8"/><path d="M-110 80L0 -70L110 80Z" fill="#e65b36"/><g fill="#ffdf80"><circle cx="-95" cy="-105" r="13"/><circle cx="95" cy="-105" r="13"/><circle cy="-175" r="13"/></g>`);
  if (key === "03-10" || key === "05-17" || key === "06-16") return wrap(`<path d="M0 -180A145 145 0 1 0 0 110A110 110 0 0 1 0 -180Z" fill="#f5d78b"/><path d="M-180 145H180V205H-180Z M-130 145V70H-70V145 M-25 145V30H25V145 M70 145V70H130V145" fill="#d7ad59" stroke="#fff0bd" stroke-width="7"/><path d="M-180 145L0 15L180 145" fill="none" stroke="#f5d78b" stroke-width="10"/><g fill="#f5d78b"><circle cx="-180" cy="-125" r="9"/><circle cx="170" cy="-85" r="8"/><circle cx="0" cy="-225" r="8"/></g>`);
  if (key === "03-21" || key === "03-22") return wrap(`<g fill="none" stroke-linecap="round"><path d="M-165 -130L-70 -35 M-160 80L-65 -15 M70 -150L165 -55 M65 70L160 165" stroke="#ffcc4d" stroke-width="38"/><path d="M-170 -30L-65 75 M70 -35L175 70" stroke="#ed4e82" stroke-width="34"/><path d="M-100 -175L-5 -80 M15 90L110 185" stroke="#46c5d8" stroke-width="34"/></g><path d="M0 -150Q-55 -55 0 0Q55 -55 0 -150Z" fill="#f7d88a"/><circle r="28" fill="#fff0b5"/>`);
  if (key === "10-29" || key === "10-30" || key === "10-31") return wrap(`<g fill="#f7d88a" stroke="#fff0bd" stroke-width="7"><path d="M-190 100Q-150 -5 -70 100Z"/><path d="M-65 100Q0 -35 65 100Z"/><path d="M70 100Q150 -5 190 100Z"/></g><g fill="#ff9c38"><path d="M-130 85Q-165 15 -95 15Q-25 15 -60 85Z"/><path d="M0 85Q-45 0 0 -20Q45 0 0 85Z"/><path d="M130 85Q95 15 165 15Q235 15 200 85Z"/></g><g fill="#fff0b5"><circle cx="-130" cy="-110" r="12"/><circle cx="130" cy="-110" r="12"/><circle cy="-190" r="12"/></g>`);
  if (key === "08-17") return wrap(`<path d="M-175 0Q-85 -130 0 0Q85 -130 175 0Q85 130 0 0Q-85 130 -175 0Z" fill="#d94e68" stroke="#ffe4b0" stroke-width="8"/><circle r="36" fill="#f5d88e"/><path d="M-200 -130L-130 -200 M130 130L200 200" stroke="#f5d88e" stroke-width="16" stroke-linecap="round"/>`);
  if (key === "08-25") return wrap(`<path d="M-120 140Q-30 -40 0 -155Q30 -40 120 140Z" fill="#2b8c67" stroke="#f6d99b" stroke-width="8"/><path d="M-100 130Q0 10 100 130" fill="none" stroke="#f6d99b" stroke-width="12"/><path d="M0 -210V-65" stroke="#f6d99b" stroke-width="12"/><circle cy="-220" r="20" fill="#f6d99b"/><path d="M-155 -130Q-80 -215 -15 -130Q-80 -45 -155 -130Z M15 -130Q80 -215 155 -130Q80 -45 15 -130Z" fill="#4c9ac6" stroke="#f6d99b" stroke-width="6"/>`);
  if (key === "09-04") return wrap(`<circle cy="-95" r="80" fill="#e8a96b" stroke="#ffe4b0" stroke-width="8"/><path d="M-115 -125Q-205 -185 -185 -55Q-155 10 -100 -20 M115 -125Q205 -185 185 -55Q155 10 100 -20" fill="#e8a96b" stroke="#ffe4b0" stroke-width="8"/><path d="M-105 -10Q0 65 105 -10L75 155H-75Z" fill="#d65a4c" stroke="#ffe4b0" stroke-width="8"/><path d="M-35 -85Q0 -115 35 -85" fill="none" stroke="#7b3e2d" stroke-width="9"/><circle cy="-45" r="10" fill="#7b3e2d"/>`);
  if (key === "11-04") return wrap(`<circle cy="-110" r="85" fill="#f6d98a"/><path d="M-190 125Q-95 65 0 125Q95 185 190 125V205H-190Z" fill="#368eb4" stroke="#f6d98a" stroke-width="8"/><path d="M-145 80Q-100 5 -55 80Q-10 155 35 80Q80 5 125 80" fill="none" stroke="#fff0bd" stroke-width="10"/><path d="M-90 30L0 -15L90 30" fill="none" stroke="#f6d98a" stroke-width="10"/>`);
  return wrap(`<circle r="125" fill="none" stroke="#f6d99b" stroke-width="10"/><path d="M0 -95L25 -25L95 0L25 25L0 95L-25 25L-95 0L-25 -25Z" fill="#f6d99b"/><circle r="28" fill="#fff"/>`);
})();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" role="img" aria-label="${esc(title)} ANVIKA">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#061a35"/><stop offset=".58" stop-color="#0d3155"/><stop offset="1" stop-color="#173e59"/></linearGradient><linearGradient id="gold"><stop stop-color="#fff0b6"/><stop offset=".5" stop-color="#d5a64e"/><stop offset="1" stop-color="#fff0b6"/></linearGradient><radialGradient id="glow"><stop stop-color="#f6d99b" stop-opacity=".3"/><stop offset="1" stop-color="#f6d99b" stop-opacity="0"/></radialGradient></defs>
<rect width="1600" height="900" rx="34" fill="url(#bg)"/><circle cx="1280" cy="420" r="480" fill="url(#glow)"/>
<g fill="#fff" opacity=".55">${Array.from({length:95},(_,i)=>`<circle cx="${(i*193+41)%1600}" cy="${(i*127+23)%900}" r="${1+i%4}"/>`).join("")}</g>
<rect x="35" y="35" width="1530" height="830" rx="28" fill="none" stroke="url(#gold)" stroke-width="4"/><path d="M875 70V830" stroke="#e8c778" stroke-opacity=".55" stroke-width="2"/>
<g transform="translate(455 110)">
<text x="0" y="0" text-anchor="middle" fill="#f5d68d" font-family="Arial,sans-serif" font-size="42" font-weight="bold" letter-spacing="8">ANVIKA</text>
<text x="0" y="42" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="19" letter-spacing="4">INTEGRATED FACILITY MANAGEMENT</text>
<path d="M-280 65H280" stroke="#dcb765" stroke-width="2"/>
<text x="0" y="142" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="28" font-weight="600">ANVIKA परिवार की ओर से</text>
<text x="0" y="245" text-anchor="middle" fill="#fff" font-family="Georgia,serif" font-size="${title.length>22?52:68}" font-weight="bold">${esc(title)}</text>
<path d="M-220 275H220" stroke="url(#gold)" stroke-width="5" stroke-linecap="round"/>
${(() => { const words = hindi.split(/\\s+/); const lines = []; let line = ""; for (const word of words) { const next = line ? line + " " + word : word; if (line && next.length > 27) { lines.push(line); line = word; } else line = next; } if (line) lines.push(line); return lines.slice(0,4).map((part,i) => `<text x="0" y="${350+i*39}" text-anchor="middle" fill="#f6d99b" font-family="Noto Sans Devanagari, Mangal, Arial, sans-serif" font-size="27" font-weight="bold">${esc(part)}</text>`).join(""); })()}
<text x="0" y="525" text-anchor="middle" fill="#eef4fb" font-family="Arial,sans-serif" font-size="23">आपके जीवन में खुशियाँ, शांति और</text><text x="0" y="560" text-anchor="middle" fill="#eef4fb" font-family="Arial,sans-serif" font-size="23">समृद्धि बनी रहे।</text>
<g transform="translate(0 555)" fill="#f6d99b" font-family="Arial,sans-serif" font-size="17" font-weight="bold" text-anchor="middle"><text x="-210" y="0">✦ FACILITY MANAGEMENT</text><text x="0" y="0">✦ HOUSEKEEPING</text><text x="210" y="0">✦ SECURITY &amp; CARE</text></g>
<text x="0" y="625" text-anchor="middle" fill="#f6d99b" font-family="Arial,sans-serif" font-size="19">WISHING YOU JOY, GOOD HEALTH &amp; SUCCESS</text><text x="0" y="675" text-anchor="middle" fill="#fff" fill-opacity=".8" font-family="Arial,sans-serif" font-size="18">${esc(dateLabel)}</text></g>
<rect x="920" y="92" width="620" height="716" rx="38" fill="#fff" fill-opacity=".045" stroke="#f6d99b" stroke-width="4"/>${artwork}<path d="M950 820H1510" stroke="url(#gold)" stroke-width="3"/></svg>`;

const fs = await import("node:fs/promises");
await fs.mkdir("public", { recursive: true });
await Promise.all([
  fs.writeFile("daily-poster.svg", svg, "utf8"),
  fs.writeFile("public/daily-poster.svg", svg, "utf8")
]);
console.log(`Generated ANVIKA daily poster for ${date}: ${title}`);
