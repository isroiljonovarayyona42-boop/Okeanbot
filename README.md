# OkeanMarket Bot 🌊

A minimal and reliable Telegram Bot designed to serve as the entry point for the **OkeanMarket** Web App.

## 🚀 Quick Start

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configuration**:
   Copy `.env.example` to `.env` and fill in your details:
   - `BOT_TOKEN`: Get this from [@BotFather](https://t.me/botfather).
   - `WEBAPP_URL`: The URL of your Telegram Web App.

3. **Run the Bot**:
   ```bash
   # Development (with auto-reload)
   npm run dev

   # Production
   npm start
   ```

## 🧠 Bot Logic Explanation

The bot is built using **Telegraf**, focusing on speed and simplicity:

- **Menu Button**: We use `bot.telegram.setChatMenuButton` to configure the persistent button next to the user's text input. This ensures the Web App is always one click away, even if the user has many messages in the chat.
- **Welcome Flow**: When a user sends `/start`, the bot sends a formatted message with a description of OkeanMarket and a prominent **Launch** button.
- **Inline Buttons**: We use `Markup.button.webApp` which opens the Web App directly within Telegram, providing a seamless "app-like" experience.

## ✨ Best Practices for Web App Bots

### 1. Seamless Navigation
Always set a **Menu Button**. It replaces the default keyboard button with a direct link to your app, making navigation intuitive.

### 2. Premium Visuals
Use Telegram's support for **MarkdownV2** or **HTML** to style your messages. Emojis and bullet points make the bot feel professional and modern.

### 3. Data Validation
On your Web App's backend, always validate the `initData` sent by Telegram to ensure requests are authentic and haven't been tampered with.

### 4. Optimize for Speed
Keep the bot logic minimal. Since the core experience is in the Web App, the bot should focus on high availability and fast response times.

### 5. Error Handling
The bot includes basic error handling and graceful shutdown listeners (`SIGINT`, `SIGTERM`) to ensure it doesn't leave stray processes.
