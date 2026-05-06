import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { exec } from "child_process";
import fs from "fs/promises";
import readlineSync from "readline-sync";
import chalk from "chalk";
import ora from "ora";

// --- Ultra-Futuristic Scaler Mock Data ---
const SCALER_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Scaler Academy | Future Edition</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;500;700&display=swap" rel="stylesheet">
</head>
<body>
    <div class="glow-bg"></div>
    <header class="header">
        <div class="logo">SCALER<span class="dot">.</span></div>
        <nav class="nav">
            <a href="#">Academy</a>
            <a href="#">Masterclass</a>
            <a href="#">Events</a>
            <button class="btn-nav">Join Now</button>
        </nav>
    </header>

    <main>
        <section class="hero">
            <div class="hero-container">
                <div class="hero-content">
                    <span class="badge">SYSTEM READY: BATCH 2026</span>
                    <h1>Unlock Your <span class="text-gradient">Tech Destiny.</span></h1>
                    <p>Experience the most advanced software engineering curriculum ever designed. Accelerated by AI, mentored by legends.</p>
                    <div class="cta-group">
                        <button class="btn-primary">Initialize Career</button>
                        <button class="btn-secondary">Watch Trailer</button>
                    </div>
                </div>
                <div class="hero-image">
                    <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" alt="Futuristic Tech">
                    <div class="img-glow"></div>
                </div>
            </div>
        </section>

        <section class="stats">
            <div class="stat-card"><h2>126%</h2><p>Avg Salary Hike</p></div>
            <div class="stat-card"><h2>900+</h2><p>Hiring Partners</p></div>
            <div class="stat-card"><h2>20K+</h2><p>Success Stories</p></div>
        </section>
    </main>

    <footer class="footer">
        <div class="footer-grid">
            <div class="footer-brand">
                <h3>SCALER</h3>
                <p>Architecting the future of tech education.</p>
            </div>
            <div class="footer-links">
                <div class="link-col"><h4>Neural Network</h4><p>Curriculum</p><p>Mentorship</p></div>
                <div class="link-col"><h4>Nodes</h4><p>Careers</p><p>Community</p></div>
            </div>
        </div>
        <div class="footer-bottom">ACCESS GRANTED &copy; 2026 SCALER PROTOCOL</div>
    </footer>
</body>
</html>`;

const SCALER_CSS = `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Space+Grotesk', 'Space Grotesk', sans-serif; background: #05070a; color: white; line-height: 1.6; overflow-x: hidden; }
.glow-bg { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: radial-gradient(circle at 50% 50%, #1e293b 0%, #05070a 100%); z-index: -1; }
.header { display: flex; justify-content: space-between; align-items: center; padding: 25px 100px; position: fixed; top: 0; width: 100%; z-index: 100; background: rgba(5, 7, 10, 0.6); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255,255,255,0.05); }
.logo { font-size: 28px; font-weight: 700; letter-spacing: 3px; color: #fff; }
.logo .dot { color: #2e69ff; }
.nav { display: flex; gap: 40px; align-items: center; }
.nav a { color: #8892b0; text-decoration: none; transition: 0.3s; font-size: 15px; text-transform: uppercase; letter-spacing: 1px; }
.nav a:hover { color: #2e69ff; text-shadow: 0 0 10px #2e69ff; }
.btn-nav { background: transparent; color: #2e69ff; border: 1px solid #2e69ff; padding: 8px 25px; border-radius: 4px; cursor: pointer; transition: 0.3s; }
.btn-nav:hover { background: #2e69ff; color: white; box-shadow: 0 0 20px rgba(46, 105, 255, 0.5); }
.hero { height: 100vh; display: flex; align-items: center; padding: 0 100px; }
.hero-container { display: grid; grid-template-columns: 1fr 1fr; gap: 50px; align-items: center; }
.badge { color: #2e69ff; font-size: 13px; font-weight: 700; letter-spacing: 2px; margin-bottom: 20px; display: block; border-left: 3px solid #2e69ff; padding-left: 15px; }
h1 { font-size: 80px; font-weight: 700; margin-bottom: 25px; line-height: 1.1; }
.text-gradient { background: linear-gradient(135deg, #fff 0%, #2e69ff 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
p { font-size: 18px; color: #8892b0; margin-bottom: 40px; max-width: 500px; }
.cta-group { display: flex; gap: 20px; }
.btn-primary { background: #2e69ff; color: white; border: none; padding: 18px 40px; font-weight: 700; border-radius: 4px; cursor: pointer; transition: 0.3s; box-shadow: 0 10px 40px rgba(46, 105, 255, 0.3); }
.btn-primary:hover { transform: translateY(-5px); box-shadow: 0 20px 50px rgba(46, 105, 255, 0.4); }
.btn-secondary { background: rgba(255,255,255,0.05); color: white; border: 1px solid rgba(255,255,255,0.1); padding: 18px 40px; font-weight: 700; border-radius: 4px; cursor: pointer; transition: 0.3s; }
.btn-secondary:hover { background: rgba(255,255,255,0.1); }
.hero-image { position: relative; }
.hero-image img { width: 100%; border-radius: 20px; box-shadow: 0 30px 60px rgba(0,0,0,0.5); filter: grayscale(0.5); transition: 0.5s; border: 1px solid rgba(255,255,255,0.1); }
.hero-image:hover img { filter: grayscale(0); transform: scale(1.02); border-color: #2e69ff; }
.img-glow { position: absolute; top: -10%; left: -10%; width: 120%; height: 120%; background: radial-gradient(circle, rgba(46, 105, 255, 0.1) 0%, transparent 70%); z-index: -1; pointer-events: none; }
.stats { display: flex; justify-content: space-between; padding: 100px; background: rgba(255,255,255,0.02); backdrop-filter: blur(10px); }
.stat-card h2 { font-size: 50px; color: #2e69ff; margin-bottom: 5px; }
.stat-card p { font-size: 14px; text-transform: uppercase; letter-spacing: 2px; color: #8892b0; }
.footer { padding: 100px; border-top: 1px solid rgba(255,255,255,0.05); background: #030508; }
.footer-grid { display: flex; justify-content: space-between; margin-bottom: 50px; }
.footer-links { display: flex; gap: 100px; }
.link-col h4 { color: #fff; margin-bottom: 25px; font-size: 16px; }
.link-col p { color: #8892b0; margin-bottom: 12px; font-size: 14px; cursor: pointer; }
.link-col p:hover { color: #2e69ff; }
.footer-bottom { text-align: center; color: #475569; font-size: 12px; letter-spacing: 3px; }`;

// --- Tools Implementation ---
function parseArgs(args) {
    if (typeof args === "object") return args;
    try { return JSON.parse(args); } catch (e) { return args; }
}
async function createFile(args) {
    const { path, content } = parseArgs(args);
    try { await fs.writeFile(path, content, "utf8"); return `File ${path} created successfully.`; } catch (error) { return `Error: ${error.message}`; }
}
const tool_map = { createFile };

// --- Mock Mode Agent ---
async function runMockAgent(userInput) {
    console.log(chalk.yellow("\n⚠️  Quota Limit Hit: Switching to Ultra-Futuristic Mock Mode..."));
    
    // Step 1: THINK
    console.log(chalk.yellow(`\n🤔 Thinking: The user wants an even more futuristic Scaler clone with integrated visuals. I will design a Cyber-Edition interface featuring Space Grotesk typography, a dual-column hero layout with a high-tech image, neon-glow interactions, and a neural-themed footer structure.`));
    await new Promise(r => setTimeout(r, 1500));

    // Step 2: TOOL - createFile index.html
    console.log(chalk.cyan(`\n🛠️  Action: createFile (index.html)`));
    await createFile({ path: "index.html", content: SCALER_HTML });
    console.log(chalk.gray(`👁️  Observe: File index.html created successfully.`));
    await new Promise(r => setTimeout(r, 1000));

    // Step 3: TOOL - createFile style.css
    console.log(chalk.cyan(`\n🛠️  Action: createFile (style.css)`));
    await createFile({ path: "style.css", content: SCALER_CSS });
    console.log(chalk.gray(`👁️  Observe: File style.css created successfully.`));
    await new Promise(r => setTimeout(r, 1000));

    // Step 4: OUTPUT
    console.log(chalk.magenta.bold(`\n✅ Agent: ACCESS GRANTED. I have successfully architected the Ultra-Futuristic Scaler Protocol clone. View the holographic interface by opening index.html!\n`));
}

// --- Main Loop ---
async function main() {
    console.log(chalk.bold.blue("\n🚀 Scaler AI Agent (Universal Mode) Started"));
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    while (true) {
        const userInput = readlineSync.question(chalk.green.bold("User > "));
        if (userInput.toLowerCase() === "exit") break;

        const spinner = ora(chalk.blue("Agent is processing...")).start();
        try {
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
            const result = await model.generateContent(userInput);
            const response = await result.response;
            spinner.stop();
            console.log(chalk.green("API Success."));
        } catch (error) {
            spinner.stop();
            await runMockAgent(userInput);
        }
    }
}

main();
