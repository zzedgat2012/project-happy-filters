# happy_filters

Tauri + React workspace for the Lux Aurea chroma filter tooling.

## Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)

## Windows build prerequisites

Because the app needs to run with access to native Windows media APIs, builds must happen from a Windows toolchain (the MSVC linker). When developing from WSL, open the folder from Windows (for example `C:\\dev\\happy_filters`) or via the `\\wsl$` network path so the Windows toolchain can reach the sources.

1. Install the **Desktop development with C++** workload through Visual Studio Installer (includes `cl.exe` and the Windows SDK).
2. Install Rust on Windows if you have not already: [rustup.rs](https://rustup.rs/).
3. From a Visual Studio Developer Command Prompt run:

      ```bash
      rustup target add x86_64-pc-windows-msvc
      ```

4. Install Node.js 18+ on Windows and run `npm install` in the project root.

## VS Code terminal profile

When the workspace is opened on Windows, the integrated terminal exposes a **VsDevCmd (x64)** profile (configured in `.vscode/settings.json`) that automatically loads the Visual Studio environment, making `cl.exe` and the MSVC libraries available on the `PATH`.

## Helpful scripts

The `scripts/` directory contains wrappers that activate the Visual Studio Developer Command Prompt and execute the desired Tauri command:

- `scripts/windows-tauri-dev.cmd` — launches `npm run tauri -- dev --target x86_64-pc-windows-msvc`
- `scripts/windows-tauri-build.cmd` — runs the bundle build for the Windows target

Both scripts assume Visual Studio 2022 Community installed under `C:\\Program Files\\Microsoft Visual Studio\\18\\Community\\`. Adjust the paths if you installed a different edition or version.

## Running the project

1. Open a **VsDevCmd (x64)** terminal in VS Code (or run one of the scripts above).
2. Start the dev environment:

      ```bash
      npm run tauri -- dev --target x86_64-pc-windows-msvc
      ```

3. Build a distributable bundle:

      ```bash
      npm run tauri -- build --target x86_64-pc-windows-msvc
      ```

Linux development via WSL can continue to use `npm run tauri -- dev`, but Windows binaries require the MSVC environment described above.
