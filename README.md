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
- 🎤 **Ravi sir ki awaaz** — Scrap ki apni lines (greeting, "Bolo bro, main sun raha hoon", "Ho gaya bro, sab set hai", "It's open bro, check karo", "Safety first bro") Ravi ke cloned voice me bolti hain. Web app me 🎤 Ravi Voice ON/OFF button hai; desktop me band karne ke liye `SCRAP_RAVI_VOICE=off`. Lambe AI jawab abhi browser/system voice me hain — realtime cloned-voice backend next step hai.
- Open websites, search, notes, time, maths, Wikipedia
- **Installable** — "Install App" button adds Scrap to your phone/laptop like a real app (PWA)
- Optional real AI brain: paste your own free Groq API key — it stays only in your browser

> The web app lives inside the browser, so it cannot open desktop apps or click
> your screen. For that, run the Desktop App below.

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
python scrap_jarvis.py --background              # background me chalao
python scrap_jarvis.py --background --wake-listen # + hamesha "Hey Scrap" suno (mic)
python scrap_jarvis.py --status                   # chal raha hai ya nahi
python scrap_jarvis.py --stop                     # band karo
python scrap_jarvis.py --restart
python scrap_jarvis.py --install-autostart        # laptop on/login = Scrap khud start
python scrap_jarvis.py --uninstall-autostart
python scrap_jarvis.py --tray                     # system-tray icon (pip install pystray)
```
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
- 🎙 "Hey Scrap, VS Code kholo" — wake word + voice (Chrome mic)
- 🖥 Open apps: VS Code, Spotify, Chrome, Word, Excel, Terminal…
- 🌐 Websites + search: YouTube, GitHub, LinkedIn, Gmail…
- 📁 Edit project files by voice — *"game.html ka colour red se blue kar do"*
  (asks first, keeps a backup)
- 👀 Screen click: *"Screen par Play button dabao"* — Scrap finds the button,
  shows a red marker, and clicks **only after you say Haan**. Never blind.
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
- [ ] Multi-step agent loop (click → see screen → next step)
- [ ] Phone control
- [ ] Scrap inside AI Study Guide as a voice helper

Comment what you liked and your suggestions — **let's build together.** 🤝

📞 +91 9031303022 · Worldwide Excellence Bridge, Bagalagunte, Bengaluru
