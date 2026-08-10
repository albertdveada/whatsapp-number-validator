<p align="center"><a href="https://github.com/albertdveada/whatsapp-number-validator" target="_blank"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/WhatsApp_logo.svg/250px-WhatsApp_logo.svg.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=thumbnail" width="400" alt="WhatsApp Logo"></a></p>

<p align="center">
  <a href="https://nodejs.org/en/"><img src="https://img.shields.io/badge/Node.js-v18.x-green?logo=node.js&logoColor=white" alt="Node.js Version"></a>
  <a href="https://www.npmjs.com/package/@whiskeysockets/baileys"><img src="https://img.shields.io/badge/Baileys-v1.0-blue" alt="Baileys Package"></a>
  <a href="https://github.com/albertdveada/whatsapp-number-validator/blob/main/LICENSE.txt"><img src="https://img.shields.io/badge/License-MIT-lightgrey" alt="License"></a>
  <a href="https://t.me/albertdevada"><img src="https://img.shields.io/badge/Telegram-Contact-blue?logo=telegram&logoColor=white" alt="Telegram Contact"></a>
</p>

## 🚀 About WhatsApp Number Validator (Version 1.0)

The **WhatsApp Number Validator** is a high-performance Node.js tool designed to **Verify the validity of WhatsApp numbers** efficiently and reliably. It is suitable for developers, marketers, or businesses who need to ensure that their contact lists contain **Active WhatsApp Accounts** before sending messages, notifications, or marketing campaigns.

## ✨ Key Features

- **Node.js Powered**: Built on Node.js for fast, cross-platform execution.
- **Multi-Processing Support**: Configurable workers allow concurrent number validation for improved performance.
- **Interactive Terminal UI**: Friendly, real-time terminal interface for monitoring validation progress.
- **Accurate Validation**: Reliable checks that distinguish valid WhatsApp numbers from inactive or invalid ones.
- **Global Number Support**: Validates numbers from all countries, with customizable country codes.
- **Real-Time Statistics**: Tracks and displays the percentage of valid vs invalid numbers during processing.
- **Bulk Validation**: Efficiently handles thousands of numbers using multi-worker processing, minimizing runtime.

<p align="center"><img src="screenshot_terminal.png" alt="WhatsApp Validator running with multi-worker" width="80%"></p>

> ⚠️ **Important Note:**  
> Users must scan the WhatsApp QR code in the terminal to authenticate their account.  
> This step is essential to perform validation securely via WhatsApp Web.
---

## 🚀 Usage Steps

### 1. Node.js Installation

Before running the WhatsApp Number Validator, make sure Node.js is installed on your system.

- **Download Node.js:**  
  👉 [Download Node.js](https://nodejs.org/)  
- **User Guide & Documentation:**  
  👉 [Node.js Documentation](https://nodejs.org/en/docs/)  
- **For Windows Users:**  
  After installing Node.js, make sure **npm** is available in the terminal by running:
  ```bash
  node -v
  npm -v
---

### 2. Clone Repository & Run the Project

**This repository contains the WhatsApp Number Validator built with Node.js, featuring multi-processing, friendly terminal UI, and global number validation.**

1. **Clone the repository**:
   ```bash
   git clone https://github.com/username/whatsapp-number-validator.git
2. **Enter the project directory**:
   ```bash
   cd whatsapp-number-validator
3. **Install dependencies**:
    Run Docker Compose to start the containers in the background.
   ```bash
   npm install
3. **Run the WhatsApp Number Validator**:
   You have two options:
   - Using npm script (recommended): 
      ```bash
      git npm start
   - Directly with Node.js:
      ```bash
      node run.js
    - 💡 Windows Users:
      If you prefer, you can also use the included `run.bat` file.
---
### ⚙️ Multi-Worker Configuration

You can configure how many workers the validator will use to process numbers concurrently. This helps improve performance, especially when validating large lists.

- **On Start**:  
  When running `run.js`, the terminal UI will prompt you to **enter the number of workers**.  
  Each worker will handle a portion of the number list in parallel, speeding up the validation process.

💡 **Tip:** Increasing the number of workers can make validation faster, but ensure your system has enough resources to handle them.

## 📁 File Structure:
    📦 whatsapp-number-validator/
    ├── result
    ├── list.txt
    ├── package.json
    ├── run.js
    └── README.md 
    
🔎 **Quick Overview:**
- `run.js` : Main script that runs the validator, reads numbers from `list.txt`, and writes results into the `result/` folder.  
- `list.txt` : Contains all WhatsApp numbers to be validated (one per line).  
- `result/` : Folder where the validator outputs the results:
  - `valid.txt` → numbers verified as active WhatsApp accounts  
  - `die.txt` → numbers that are not valid on WhatsApp  
  - `bad.txt` → numbers that failed during validation or encountered errors  
- `package.json` : Manages project dependencies and includes npm scripts.
- `README.md` :   It provides detailed instructions on how to set up and run the WhatsApp Number Validator.

---
## 🙌 Contribution
This project is open for contributions! Feel free to fork and submit a pull request if you'd like to add new features or fix any issues.
Built with passion for learning and growing. Enjoy! 🚀

## 📜 License
Distributed under the MIT License. See ``LICENSE.txt`` for more information.

---

<p align="center">
  <b>© Create by Albert Devada. Built with 💻 and ☕. All rights reserved.</b>
</p>
