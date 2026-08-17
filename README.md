# Industrial AI in Oil & Gas — Executive Presentation Website

An interactive, high-fidelity static presentation website crafted for executives, petroleum engineers, and stakeholders. Featuring global industry benchmarks (**Shell, BP, Chevron, ADNOC, Aramco**) and a comprehensive Egyptian chapter focusing on **GUPCO in the Gulf of Suez**.

---

## 🚀 Live Demo & GitHub Pages Hosting

This site is 100% static (pure HTML5, CSS3, and modern Vanilla JavaScript) with **zero build steps** and **zero dependencies**.

### How to Enable GitHub Pages:
1. Push all files to your GitHub repository (`main` or `master` branch).
2. Go to your repository on GitHub: **Settings &rarr; Pages**.
3. Under **Build and deployment &rarr; Branch**, select `main` (or `master`) and folder `/ (root)`, then click **Save**.
4. Your website will be live in seconds at:
   ```text
   https://yassincodes404.github.io/GAPCO_AI_PRESENTATION/
   ```

---

## ⚡ Features & Capabilities

- **Dual Viewing Modes**:
  - **Slide Deck Mode (Default)**: Fullscreen responsive 16:9 presentation slides with fluid animations.
  - **Executive Scroll Mode**: Continuous storytelling experience from raw field data to AI autonomous control.
- **Presenter Mode (Speaker Notes)**:
  - Synchronized Arabic speaking notes derived from `presenation content.md` (`P` key or top button).
- **Interactive Simulators**:
  - **GUPCO Gas Lift Allocation Engine**: Adjust gas injection per well (Morgan, October, Ramadan, Badri) or click *"Auto-Optimize with AI"* to solve for maximum total oil output.
  - **Well Integrity Anomaly Radar**: Real-time multi-variable ML risk scoring (Low / Medium / High).
  - **AI Value & Token ROI Engine**: Interactive economics calculator with 2026 enterprise case studies.
- **Synthesized Audio Tones**: Futuristic UI audio feedback using the browser's Web Audio API (`S` key to toggle).

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `→` / `Space` / `PageDown` | Next Slide |
| `←` / `PageUp` | Previous Slide |
| `P` | Toggle Arabic Presenter Notes Drawer |
| `O` | Toggle Slide Overview Grid |
| `F` | Toggle Fullscreen Mode |
| `M` | Switch between Slide Deck and Scroll View |
| `S` | Mute / Unmute Audio Feedback |
| `H` / `?` | Show Shortcuts Modal |
| `1` – `9` | Jump directly to Slide Number |
| `Esc` | Close all open modals & drawers |

---

## 📁 File Structure

```text
GAPCO_AI_PRESENTATION/
├── index.html        # Main semantic presentation markup
├── style.css         # Industrial dark design system & HUD styling
├── app.js            # Presentation engine, simulators & notes controller
├── README.md         # Documentation and deployment instructions
├── presenation content.md
└── presentation impelmentation and style.md
```
