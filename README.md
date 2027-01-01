# Scrap Robot 🤖 — Voice Agent

**Bolo. Ho jayega.**

Scrap started in **2022** as my personal Python voice assistant. Now he has grown
into a voice-controlled AI agent — you speak naturally, Scrap does the work.

Built by **Rabikant Chaudhary**, Founder of
[Worldwide Excellence Bridge](https://www.worldwideexcellencebridge.me/courses),
Bengaluru.

## 🌐 Web App (try it now)
Open the live page, tap **Talk**, and say *"YouTube kholo"*.
- Voice + text, Hinglish / English
- 🔊 **Neutral assistant voice** — Scrap browser/system voice me bolta hai, kisi ki cloned voice me nahi. Web app me 🔊 Voice ON/OFF button hai. Tone calm aur professional hai.
- Open websites, search, notes, time, maths, Wikipedia
- **Installable** — "Install App" button adds Scrap to your phone/laptop like a real app (PWA)
- Optional real AI brain: paste your own free Groq API key — it stays only in your browser

> The web app lives inside the browser, so it cannot open desktop apps or click
> your screen. For that, run the Desktop App below.

## 🎙 Any work by command — bolo, ho jayega
Bina AI key ke bhi: *"YouTube par Python tutorial chalao"*, *"Spotify par
gaana bajao"*, *"Mausam kaisa hai"*, *"2 minute ka timer lagao"*, *"Task
add karo…" / "Mere task dikhao"*, *"Maps me Bengaluru dikhao"*, *"100
dollar rupees me kitne"*, *"500 ka 20 percent"*, *"Amazon par
headphones"*, *"Email likho…"*, news, translate, joke, motivation, aur
30+ websites (LeetCode, ChatGPT, Gemini, Drive, Notion…). Desktop par
isiliye apps (VS Code, Zoom, Teams, VLC…), file edit, screen click aur
multi-step agent bhi. Poori list: bolo **"Help, kya kar sakte ho"**.
Safety wahi: delete/payment/password/OTP mana, confirm-wale kaam Haan
ke bina nahi.

## 📲 Download / Install — chaar tareeke
1. **App install (PWA):** live page par **Install App** button, ya Chrome
   menu (⋮) → *Install app / Add to Home screen*. Phone/laptop par real
   app ki tarah chalega.
2. **Chrome Extension:** [`downloads/scrap-robot-extension.zip`](downloads/scrap-robot-extension.zip)
   download karke extract karo → `chrome://extensions` → **Developer mode**
   ON → **Load unpacked** → `extension` folder chuno. Scrap Chrome ke
   **side panel** me rahega (toolbar icon ya **Alt+S**); tab badalne par
   bhi "Scrap" sunega, right-click → *"Scrap se poochho"*, aur
   "📄 Yeh page samjhao" bhi hai. (Web Store par abhi nahi hai.)
3. **Desktop App:** [`downloads/scrap-robot-desktop.zip`](downloads/scrap-robot-desktop.zip)
   — asli Jarvis mode + Always-ON background (neeche dekho).
4. **Software install (laptop):** [`downloads/scrap-robot-software.zip`](downloads/scrap-robot-software.zip)
   — extract karke Windows par `INSTALL-WINDOWS.bat` double-click karo;
   Desktop par Scrap Robot icon + Always-ON background + uninstaller lag
   jayega. Mac `install-mac.command`, Linux `./install-linux.sh`.
   Ek-file `ScrapRobot-Setup.exe` GitHub Actions workflow
   (`.github/workflows/build-software.yml`) se banti hai aur tag release
   par Releases page me jud jati hai. Detail: [`software/README.md`](software/README.md)

## 🖥 Desktop App (real Jarvis mode)
This is the real computer-control version. It runs **on your own laptop**:

```bash
cd desktop
python scrap_jarvis.py --dry-run   # safe demo first — touches nothing
python scrap_jarvis.py             # real mode -> http://127.0.0.1:8790
```
Windows: double-click `START-SCRAP.bat` · Mac/Linux: `./start-scrap.sh`

### 🌙 Background mode — terminal band, Scrap chalta rahega
```bash
python scrap_jarvis.py --always-on   # EK BAAR ON = hamesha ON (neeche dekho)
python scrap_jarvis.py --background              # sirf background me chalao
python scrap_jarvis.py --background --wake-listen # + hamesha "Scrap" suno (mic)
python scrap_jarvis.py --status                   # chal raha hai ya nahi
python scrap_jarvis.py --stop                     # band karo
python scrap_jarvis.py --restart
python scrap_jarvis.py --install-autostart        # laptop on/login = Scrap khud start
python scrap_jarvis.py --uninstall-autostart
python scrap_jarvis.py --tray                     # system-tray icon (pip install pystray)
```
### Always-ON mode (ek baar ON, phir hamesha ON)
`--always-on` chalate hi Scrap: background me chalega, "Scrap" sunega, **crash ya band ho jaye toh supervisor khud restart karega**, aur **laptop on/login par khud start** hoga. Terminal/tab band karne se kuch nahi hoga.
Band sirf tab hoga jab tum band karoge: `python scrap_jarvis.py --stop` ya `STOP-SCRAP.bat` / `./stop-scrap.sh` (login autostart bhi hat jayega). Status: `--status` me `always-on: True` dikhega.
**"Scrap" kabhi bhi, Siri ki tarah:** Talk ek baar dabate hi wake ON ho jata hai aur ON rehta hai. YouTube khulne ke baad bhi Scrap sunta rahega — web app me site alag popup window me khulti hai, extension panel tab badalne par bhi saath rehta hai, **Scrap sirf "Scrap" par jagega** — har command se pehle bolo "Scrap, …" (khaali "Scrap" ke baad ek command bina wake word chalega). YouTube tab par hi rehna hai toh web app me **🪟 Mini Scrap** dabao (hamesha-upar chhoti window). Browser mic rule: web tab bilkul band = mic band, isliye sach-much background Desktop Always-ON hi hai.

Windows: `START-SCRAP-BACKGROUND.bat` / `STOP-SCRAP.bat` · Mac/Linux: `./start-background.sh` / `./stop-scrap.sh`
PID + log: `~/.scrap-robot/` · Ek hi Scrap chalega — dusra start nahi hoga.
Confirm-wale (yellow) kaam background voice se auto nahi hote; page khol ke Haan dabana hoga.
> Web app browser tab ke andar rehta hai — tab band = mic band (browser ka rule hai).
> Sach-much ka background chahiye toh Desktop App ka background mode hi hai.

**Make a real installable app (.exe):**
```bat
desktop\build-app.bat      :: creates dist\ScrapRobot.exe
```

### What desktop Scrap can do
- 🎙 "Scrap, VS Code kholo" — wake word + voice (Chrome mic)
- 🖥 Open apps: VS Code, Spotify, Chrome, Word, Excel, Terminal…
- 🌐 Websites + search: YouTube, GitHub, LinkedIn, Gmail…
- 📁 Edit project files by voice — *"game.html ka colour red se blue kar do"*
  (asks first, keeps a backup)
- 👀 Screen click: *"Screen par Play button dabao"* — Scrap finds the button,
  shows a red marker, and clicks **only after you say Haan**. Never blind.
- 🤖 **Multi-step agent loop:** *"Agent: YouTube kholo, search box par click
  karke Python tutorial type karo, phir Enter dabao"* — Scrap screen dekhta
  hai, **ek step** decide karta hai, marker ke saath confirm maangta hai,
  step karta hai, phir **screen dobara dekh ke agla step** khud decide
  karta hai — jab tak kaam poora na ho, step limit (default 8, max 12)
  na aa jaye, ya tum **Rok do** na dabao. Har step ka history page par
  dikhta hai. Chaaho toh *"Is task ke sab steps approve"* tick karke ek
  task ke liye bina ruke chalwa sakte ho (safety refusal phir bhi rahega).
  CLI: `python scrap_jarvis.py --agent "goal"` (`--approve-all`,
  `--max-steps` bhi hain). Iske liye `GROQ_API_KEY` + `pyautogui` chahiye.
- 🖱 Scroll, keys, drag · 📸 screenshot · 📝 notes · 🧠 Groq AI brain for complex commands

### Safety (Jarvis with brakes)
- 🟢 Auto: open apps/sites, search, read files, screenshot, notes
- 🟡 Confirm first: file edits, commands, typing, mouse clicks
- 🔴 Refused: delete, shutdown, payments, passwords/OTP, arbitrary shell
- File access only inside your chosen workspace folder
- Server only on `127.0.0.1` (your laptop). API key only in an environment
  variable — never in code.

Full brain (free Groq key):
```powershell
$env:GROQ_API_KEY = "<your-free-groq-key>"
python scrap_jarvis.py --workspace "D:\MyProject"
```

## Test
```bash
cd desktop && python test_scrap_jarvis.py
```

## Roadmap
- [x] Background mode (daemon + autostart + tray + wake-listen)
- [x] Multi-step agent loop (see screen → one step → confirm → see screen → next step)
- [ ] Phone control
- [ ] Scrap inside AI Study Guide as a voice helper

Comment what you liked and your suggestions — **let's build together.** 🤝

📞 +91 9031303022 · Worldwide Excellence Bridge, Bagalagunte, Bengaluru

## 🎤 Mic permission nahi mil rahi?

1. Scrap ko **seedha Google Chrome** me kholo — kisi app ke andar (in-app browser/frame) mic block hota hai, site setting ON hone par bhi.
2. Page par **🎤 Mic Permission / Test** dabao — yahi button sach me permission maangta hai. Site setting me pehle se Allow hai toh prompt nahi aayega, seedha "Mic mil gaya" dikhega.
3. Phir bhi nahi ho toh laptop ki **system mic setting** me Chrome ON karo — Windows: Settings → Privacy → Microphone; Mac: System Settings → Privacy & Security → Microphone.
4. Brave/Firefox/in-app browser me voice recognition band hota hai — Chrome use karo. Type karke command har jagah chalega.


## Mic nahi chal raha? (v16)

1. Scrap ko seedha **Google Chrome** me kholo (kisi app ke andar nahi).
2. **🎤 Mic Permission / Test** dabao — 3 second mic level bar hilna chahiye. Site setting me mic pehle se Allow hai toh prompt nahi aayega, seedha test chalega.
3. **🎙 Talk** dabao. Screen par `👂 Mic ON hai` aur bolte hi `Sun raha: "..."` dikhna chahiye — jo suna, woh screen par dikhega.
4. Har command se pehle bolo sirf **"Scrap"** — jaise `Scrap, YouTube kholo`.
