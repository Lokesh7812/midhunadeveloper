# Running the Midhuna Frontend Website

This guide provides step-by-step instructions on how to install dependencies, build, and run the standalone **Midhuna** React frontend website.

---

## 📋 Prerequisites

Before running the project, ensure you have the following installed:
- **Node.js** (v20+ recommended)
- **pnpm** (v10+ recommended)

---

## 🛠️ Step 1: Install Dependencies

To install all npm packages, run the following command in the project root:

```bash
pnpm install
```

---

## 🏗️ Step 2: Build & Typecheck the Website

To verify types and compile the website for production deployment:

### Typecheck code:
```bash
pnpm run typecheck
```

### Build static website (produces `dist/` folder):
```bash
pnpm run build
```

The production-ready HTML, JS, and CSS files will be output to the **`dist/`** directory.

---

## 🚀 Step 3: Run the Development Server

To boot the hot-reloading development server locally:

* **Windows (PowerShell):**
  ```powershell
  $env:PORT=3000; $env:BASE_PATH="/"
  pnpm run dev
  ```

* **macOS / Linux / Git Bash:**
  ```bash
  PORT=3000 BASE_PATH="/" pnpm run dev
  ```

Once booted, open your browser and navigate to: **[http://localhost:3000](http://localhost:3000)**.

---

## 🌐 Serving the Production Build

To preview the built static site locally on port 3000:

* **Windows (PowerShell):**
  ```powershell
  $env:PORT=3000; $env:BASE_PATH="/"
  pnpm run serve
  ```

* **macOS / Linux / Git Bash:**
  ```bash
  PORT=3000 BASE_PATH="/" pnpm run serve
  ```
