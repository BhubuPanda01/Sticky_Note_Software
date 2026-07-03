# 🪻 LavenderNotes

A lightweight, always-on-top desktop sticky note application that automatically organizes your daily workflow.

![Platform](https://img.shields.io/badge/platform-Windows-blue)
![Electron](https://img.shields.io/badge/Electron-Desktop_App-47848F)
![React](https://img.shields.io/badge/React-19-61DAFB)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Overview

LavenderNotes is designed for people who constantly manage daily tasks, reminders, and quick notes. Instead of acting like a static sticky note, LavenderNotes understands your workflow and automatically organizes tasks as your day changes.

The application stays pinned to your screen, giving you instant access to your notes without interrupting your work.

---

## 🚀 Features

### 📌 Always-on-Top Window

* Frameless and borderless design
* Stays above other applications
* Compact and distraction-free

### 📝 Smart 4-Tab Workflow

* **Today** – Manage today's tasks and checklist.
* **Scratchpad** – Quickly jot down ideas, links, and temporary notes.
* **Tomorrow** – Plan tasks for the next day.
* **Pending Work** – Automatically stores unfinished tasks.

### 🌙 Automatic Midnight Task Rotation

At 12:00 AM:

* Tomorrow's tasks become Today's tasks.
* Unfinished tasks move to Pending Work automatically.

### 🔔 Smart Reminders

* Gentle notifications for unfinished tasks.
* Respects Do Not Disturb mode.
* Pauses during full-screen activities.

### 🖥️ System Tray Support

* Hide or restore the app instantly.
* Runs quietly in the background.

### 🔒 Privacy First

* 100% local storage
* No cloud sync
* No accounts or logins
* Your data stays on your device

---

## 🛠️ Tech Stack

* Electron
* React
* Tailwind CSS
* Electron Builder
* Local Storage

---

## 📥 Installation

### Download Installer

Download the latest installer from the Releases page:

```text
Releases → lavender-notes-x.x.x-setup.exe
```

### Install

1. Download the `.exe` installer.
2. Run the installer.
3. If Windows SmartScreen appears:

   * Click **More Info**
   * Click **Run Anyway**
4. Complete the installation wizard.
5. Launch LavenderNotes.

---

## 🧑‍💻 Running Locally

### Clone the Repository

```bash
git clone https://github.com/BhubuPanda01/Sticky_Note_Software.git
cd Sticky_Note_Software
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Build the Application

```bash
npm run build
```

### Build Windows Installer

```bash
npm run build:win
```

---

## 📂 Project Structure

```text
src/
├── components/
├── pages/
├── hooks/
├── assets/
├── styles/

electron/
├── main/
├── preload/

build/
dist/
```

---

## 🎯 Future Roadmap

* [ ] Dark and Light themes
* [ ] Data backup and restore
* [ ] Import and export notes
* [ ] Rich text support
* [ ] Keyboard shortcuts
* [ ] Search and filtering
* [ ] Auto-update support
* [ ] Cross-platform releases (macOS and Linux)

---

## 🤝 Contributing

Contributions, suggestions, and feature requests are always welcome.

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Open a Pull Request

---

## 🐛 Bug Reports

If you encounter a bug, please open an issue with:

* Steps to reproduce
* Expected behavior
* Screenshots (if applicable)
* System information

---

## 📄 License

This project is licensed under the MIT License.

---

## 💜 About

LavenderNotes was built to make daily task management simple, beautiful, and automatic.

If you find it useful, please consider giving the repository a ⭐.
