# ReadList demo script

Target duration: 2:55 maximum. Record the emulator and code editor at readable zoom, use real voice narration, and do not include personal data, tokens, or passwords.

## 0:00–1:00 — application flow

| Time | Action | Narration |
| --- | --- | --- |
| 0:00 | Show Login and submit an empty form | “ReadList validates credentials before making a request.” |
| 0:08 | Enter the documented DummyJSON sample credentials and sign in | “The app uses DummyJSON for sample authentication and stores the returned token in Keychain.” |
| 0:15 | Show Home greeting and scroll the list | “The Home screen retrieves fiction works from Open Library through RTK Query.” |
| 0:25 | Open a book and favourite it | “Book details are mapped into a stable app model, and the heart action stores a compact favourite snapshot.” |
| 0:35 | Open Favourites | “Favourites are local Redux state backed by MMKV persistence.” |
| 0:40 | Only if manually verified: fully terminate and reopen | “The persisted session and favourite are restored after a complete restart.” Otherwise omit this shot. |
| 0:45 | Only if genuinely verified: enable airplane mode and show the banner/cache | “NetInfo drives the offline banner, while cached data keeps previously viewed content available.” Otherwise omit this shot. |
| 0:55 | Only if genuinely verified: restore connectivity | “Reconnect handling enables fresh RTK Query requests.” Otherwise transition to code walkthrough. |

## 1:00–2:55 — code walkthrough

| Time | Screen | Narration |
| --- | --- | --- |
| 1:00 | `src/` tree | “The code is organized by app infrastructure, theme, reusable components, and domain features.” |
| 1:15 | navigation types and navigators | “Route parameters are typed across the root, auth, home, and tab navigators.” |
| 1:30 | `authApi.ts`, `schemas.ts`, `tokenStorage.ts` | “Forms use Zod and React Hook Form; tokens use Keychain rather than the general cache.” |
| 1:50 | `booksApi.ts`, `mappers.ts` | “RTK Query owns Open Library requests, while mappers protect the UI from inconsistent API shapes.” |
| 2:05 | favourites slice/storage | “The favourites slice handles add, remove, toggle, and duplicate prevention; MMKV stores serialized snapshots.” |
| 2:20 | network, banner, cache, fallback files | “Connectivity flows from NetInfo to Redux and OfflineBanner, then cache and fallback logic choose the best available data.” |
| 2:45 | terminal | “The current baseline is 11 Jest suites and 42 passing tests, with lint and TypeScript checks passing.” |
| 2:55 | final title card | “ReadList makes book discovery useful even when the network is not.” |

Do not state that restart or offline shots passed unless they are recorded during the same verified session.
