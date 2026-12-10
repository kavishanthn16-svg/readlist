# ReadList demo shot list

## Recording setup

1. Start Metro on port 8081.
2. Start the Pixel 6 AVD and wait for `adb devices` to show `device`, not `offline`.
3. Use `adb reverse tcp:8081 tcp:8081` for the debug build.
4. Confirm the app reaches Login before recording.
5. Hide terminal paths containing personal usernames and never show tokens or entered passwords.

## Required shots

| Shot | Capture | Evidence rule |
| --- | --- | --- |
| 1 | Login validation error | Capture the real validation message. |
| 2 | Successful Home | Use the genuine logged-in Home screen. |
| 3 | Book details | Open a real list item and show its mapped details. |
| 4 | Favourites | Favourite a real item, then open Favourites. |
| 5 | Restart persistence | Include only after a complete kill/reopen has been observed successfully. |
| 6 | Offline banner/cache | Include only after connectivity is disabled and cached content is visibly served. |
| 7 | Reconnect | Include only after the banner disappears and refresh behavior is observed. |
| 8 | Code walkthrough | Show the listed files at readable zoom. |
| 9 | Verification terminal | Show lint, typecheck, and Jest passing. |

## Screenshot capture commands

After each real state is visible:

```powershell
New-Item -ItemType Directory -Force docs\screenshots | Out-Null
adb exec-out screencap -p > docs\screenshots\login.png
```

Repeat with the required filenames only after visually inspecting each file. Do not create placeholder PNGs. For the offline image, disable emulator network genuinely, wait for the banner, capture, then restore connectivity and verify the banner behavior.
