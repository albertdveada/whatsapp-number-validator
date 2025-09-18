import fs from "fs";
import path from "path";
import dayjs from "dayjs";
import figlet from "figlet";
import readline from "readline";
import pLimit from "p-limit";
import pino from "pino";
import makeWASocket, { useMultiFileAuthState, DisconnectReason } from "@whiskeysockets/baileys";
import { Boom } from "@hapi/boom";
import qrcode from "qrcode-terminal";

const RAINBOW_COLORS = 
[
    "\x1b[31m",
    "\x1b[33m",
    "\x1b[32m",
    "\x1b[36m",
    "\x1b[34m",
    "\x1b[35m",
];
const RESET_COLOR = "\x1b[0m";

function applyRainbowColor(text) 
{
    let coloredText = "";
    let colorIndex = 0;
    for (let char of text) {
        if (char === "\n") {
            coloredText += "\n";
            continue;
        }
        let color = RAINBOW_COLORS[colorIndex % RAINBOW_COLORS.length];
        coloredText += `${color}${char}${RESET_COLOR}`;
        colorIndex++;
    }
    return coloredText;
}

function validPhone(phone) 
{
    const cleaned = phone.replace(/\D/g, "");
    const regex = /^\d{8,15}$/;
    return regex.test(cleaned);
}

async function loadFile(fileName, typeFile = "txt") 
{
    let filePaths = [];
    try {
        const content = await fs.promises.readFile(fileName, "utf-8");
        const lines = content.split(/\r?\n/);
        for (let line of lines) {
            let item = line.trim();
            if (!item) continue;
            if (typeFile === "phone" && !validPhone(item)) continue;
            filePaths.push(item);
        }
        if (filePaths.length === 0) {
            console.log(`\x1b[31m[!] File '${fileName}' is empty or contains no valid ${typeFile}.\x1b[0m`);
            return false;
        } else {
            console.log(`\x1b[32m[*] Successfully loaded ${filePaths.length} valid ${typeFile} from '${fileName}'.\x1b[0m`);
            return filePaths;
        }
    } catch (error) {
        if (error.code === "ENOENT") {
            console.log(`\x1b[31m[!] File '${fileName}' not found. Please try again!\x1b[0m`);
        } else {
            console.log(`\x1b[31m[!] A file error occurred '${fileName}': ${error.message}\x1b[0m`);
        }
        return false;
    }
}

async function saveFile(filename, data, folder = "result") 
{
    try {
        await fs.promises.mkdir(folder, { recursive: true });
        const filePath = path.join(folder, filename);
        const cleanData = data.includes("@") ? data.split("@")[0] : data;
        await fs.promises.appendFile(filePath, cleanData + "\n", "utf-8");
    } catch (error) {
        console.log(`\x1b[31m[!] Error saving file '${filename}': ${error.message}\x1b[0m`);
    }
}

function formatPhone(num, countryCode) 
{
    let cleaned = num.replace(/\D/g, "");
    if (cleaned.startsWith("0")) {
        cleaned = countryCode + cleaned.slice(1);
    }

    else if (!cleaned.startsWith(countryCode)) {
        cleaned = countryCode + cleaned;
    }

    return cleaned;
}

function askQuestion(query) 
{
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    return new Promise(resolve => rl.question(query, ans => {
        rl.close();
        resolve(ans);
    }));
}

async function connectToWhatsApp() 
{
    const hasSession = fs.existsSync("session");
    if (!hasSession) {
        console.log("\x1b[31m[!] WhatsApp session not found. Please scan the WhatsApp QR code to log in.\x1b[0m");
    } else {
        const relogin = await askQuestion(
            "\x1b[36m[*] Session WhatsApp found. Do you want to log in with a new WhatsApp session? (y/n): \x1b[0m"
        );

        if (relogin.toLowerCase() === "y") {
            fs.rmSync("session", { recursive: true, force: true });
            console.log("\x1b[31m[!] Old session deleted. Please scan a new WhatsApp QR code.\x1b[0m");
        } else {
            console.log("\x1b[33m[+] Using saved WhatsApp session.\x1b[0m");
        }
    }

    const { state, saveCreds } = await useMultiFileAuthState("session");
    const sock = makeWASocket({auth: state, printQRInTerminal: false,  logger: pino({ level: "silent" })});
    sock.ev.on("creds.update", saveCreds);
    
    const waitForConnection = new Promise((resolve, reject) => {
        sock.ev.on("connection.update", (update) => {
            const { connection, lastDisconnect, qr } = update;

            if (qr) qrcode.generate(qr, { small: true });

            if (connection === "close") {
                const statusCode = lastDisconnect?.error instanceof Boom ? lastDisconnect.error.output?.statusCode : undefined;
                if (statusCode === DisconnectReason.loggedOut) {
                    console.log("\x1b[31m[!] Session expired or logged out. Please scan QR again.\x1b[0m");
                    fs.rmSync("session", { recursive: true, force: true });
                    connectToWhatsApp().then(resolve).catch(reject);
                } else {
                    console.log("\x1b[33m[!] Connection closed. Reconnecting...\x1b[0m");
                    connectToWhatsApp().then(resolve).catch(reject);
                }
            } else if (connection === "open") {
                console.log("✅ WhatsApp Connected Now!");
                resolve(sock);
            }
        });
    });
    return waitForConnection;
}

async function main() 
{
    console.log("\n");
    const figletText = figlet.textSync("*99CODE*", { font: "Doom" });
    console.log(applyRainbowColor(figletText));

    const width = 50;
    const line = "+" + "-".repeat(width - 2) + "+";

    function colorCenterFixed(text, totalWidth) {
        const textLength = text.length;
        if (textLength >= totalWidth) return `\x1b[31m${text}\x1b[0m`;

        const pad = Math.floor((totalWidth - textLength) / 2);
        const leftPad = " ".repeat(pad);
        const rightPad = " ".repeat(totalWidth - textLength - pad);

        return `\x1b[31m${leftPad}${text}${rightPad}\x1b[0m`;
    }

    const message1 = "WHATSAPP VALIDATOR V.1";
    const message2 = "© Create Designed Albert Devada";
    const message3 = "GitHub: https://github.com/albertdveada";
    const message4 = "Built with 💻 and ☕. All rights reserved.";

    console.log(applyRainbowColor(line));
    console.log(colorCenterFixed("|") + colorCenterFixed(message1, width - 2) + colorCenterFixed("|"));
    console.log(colorCenterFixed("|") + colorCenterFixed(message2, width - 2) + colorCenterFixed("|"));
    console.log(colorCenterFixed("|") + colorCenterFixed(message3, width - 2) + colorCenterFixed("|"));
    console.log(colorCenterFixed("|") + colorCenterFixed(message4, width - 3) + colorCenterFixed("|"));
    console.log(applyRainbowColor(line));
    console.log("\n");

    let phoneList = false;
    while (!phoneList) {
        const filePath = await askQuestion("\x1b[36m[*] Enter phone list file (e.g., list.txt): \x1b[0m");
        phoneList = await loadFile(filePath, "phone");
    }

    const countryCode = await askQuestion("\x1b[36m[*] Enter country code (e.g., 62 for Indonesia, 1 for USA): \x1b[0m");

    let maxWorkers = 0;
    while (true) {
        const ratioInput = await askQuestion("\x1b[36m[*] Ratio checks per second (Min: 2 / Max: 8): \x1b[0m");
        maxWorkers = parseInt(ratioInput, 10);
        if (isNaN(maxWorkers)) {
            console.log("\x1b[31m[!] Invalid input. Please enter a number.\x1b[0m");
            continue;
        }
        if (maxWorkers < 2) {
            console.log("\x1b[31m[!] Minimum 2 required. Try again.\x1b[0m");
        } else if (maxWorkers > 8) {
            console.log("\x1b[31m[!] Maximum 8 allowed for stability. Try again.\x1b[0m");
        } else break;
    }
    const limit = pLimit(maxWorkers);

    const outputFolder = "result";
    for (let f of ["live.txt", "die.txt", "unknown.txt"]) {
        const fileToClean = path.join(outputFolder, f);
        if (fs.existsSync(fileToClean)) fs.unlinkSync(fileToClean);
    }

    const sock = await connectToWhatsApp();
    console.log("\x1b[1m[*] PROCESSING...\n\x1b[0m");
    let no = 0, live = 0, dead = 0, unknown = 0;
    const total = phoneList.length;
    const chunkSize = 20000;

    for (let i = 0; i < phoneList.length; i += chunkSize) {
        const chunk = phoneList.slice(i, i + chunkSize);

        await Promise.all(chunk.map(num =>
            limit(async () => {
                let status = "";
                no++;
                const formatted = formatPhone(num, countryCode);
                try {
                    const result = await sock.onWhatsApp(formatted);
                    if (result?.[0]?.exists) {
                        live++;
                        status = "\x1b[0;32mLIVE";
                        await saveFile("live.txt", formatted);
                    } else {
                        dead++;
                        status = "\x1b[0;31mDEAD";
                        await saveFile("die.txt", formatted);
                    }
                } catch {
                    unknown++;
                    status = "\x1b[0;34mBAD";
                    await saveFile("unknown.txt", formatted);
                } finally {
                    const now = dayjs().format("HH:mm:ss");
                    console.log(
                        `[${now}] - ` +
                        `\x1b[0;32m[LIVE:${live}]\x1b[0m - ` +
                        `\x1b[0;31m[DEAD:${dead}]\x1b[0m - ` +
                        `\x1b[0;34m[BAD:${unknown}]\x1b[0m - ` +
                        `\x1b[0;36m[${no}/${total}]\x1b[0m - ${status}: ${num}\x1b[0m`
                    );
                }
            })
        ));
    }

    console.log(applyRainbowColor(line));
    if (no > 0) {
        const livePct = (live / no) * 100;
        const deadPct = (dead / no) * 100;
        const unknownPct = (unknown / no) * 100;

        console.log("\nSUMMARY PERCENTAGE");
        console.log(`\x1b[32m[+] TOTAL LIVE : ${live} (${livePct.toFixed(2)}%)\x1b[0m`);
        console.log(`\x1b[31m[+] TOTAL DEAD : ${dead} (${deadPct.toFixed(2)}%)\x1b[0m`);
        console.log(`\x1b[34m[+] TOTAL BAD  : ${unknown} (${unknownPct.toFixed(2)}%)\x1b[0m`);
        console.log(`\n\x1b[36m[+] TOTAL ALL     : ${no}\x1b[0m`);
    } else {
        console.log("\x1b[33mThere are no numbers to process to calculate the percentage.\x1b[0m");
    }

    console.log("\x1b[36m[+] PROCESSING COMPLETED...!\x1b[0m");
    process.exit(0);
}

main();