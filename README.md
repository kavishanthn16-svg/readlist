# ReadList – Offline-first Book Discovery Application

ReadList is a React Native CLI and TypeScript application for discovering books and keeping a personal reading list. Its distinctive feature is an offline-first experience: successful book responses, book details, and useful favourite snapshots are retained locally so previously viewed content remains useful when connectivity is unavailable.

## Documentation status

This repository includes genuine Pixel 6 emulator screenshots captured from the application. The screenshot files are published below; no illustrative or fabricated images are used.

## Features

- Login with DummyJSON and simulated registration.
- Zod validation with React Hook Form.
- Secure access-token storage using React Native Keychain.
- Session restoration and logout.
- Open Library book discovery and book details.
- Redux favourites with MMKV persistence.
- NetInfo connectivity monitoring and an offline banner.
- MMKV list/details cache with offline and request-failure fallbacks.
- Reconnect-triggered refresh through RTK Query listeners.
- Persistent light/dark theme selection.
- Responsive layouts and accessible labels, roles, states, and touch targets.

## Screenshots

The following genuine emulator captures show the principal application states:

### Login

![Login screen](docs/screenshots/login.png)

### Home / book list

![Home book list](docs/screenshots/home.png)

### Book details

![Book details](docs/screenshots/book-details.png)

### Favourites

![Favourites](docs/screenshots/favourites.png)

### Offline-first: cached content and offline banner

![Offline home with cached content and offline banner](docs/screenshots/offline-home.png)

### Dark mode

![Dark mode book list](docs/screenshots/dark-mode.png)

## Technology stack

| Technology | Responsibility |
| --- | --- |
| React Native CLI `0.88.1` | Native Android/iOS application runtime |
| TypeScript `^6.0.3` | Strict application typing |
| Redux Toolkit `^2.16.0` | Auth, favourites, and network state |
| RTK Query | Open Library requests, request lifecycle, cache and reconnect refetch |
| React Navigation | Typed root, auth, stack, and bottom-tab navigation |
| React Hook Form `^7.92.0` | Form state and submission handling |
| Zod `^4.6.7` | Login and registration validation |
| React Native Keychain `^11.0.0` | Secure access-token storage |
| React Native MMKV `^4.3.2` | Favourites, theme preference, and offline snapshots |
| NetInfo `^12.0.1` | Connectivity observation |
| Feather icons `^14.0.0` | Navigation and action icons |
| Jest `^29.6.3` | Deterministic unit and component-adjacent tests |

## Installation and setup

Install Node.js satisfying `>=22.11.0`, JDK 17, Android Studio, Android SDK Platform/Build Tools, and an Android emulator. Follow the official React Native environment setup guide for platform-specific SDK components.

```powershell
git clone https://github.com/kavishanthn16-svg/readlist.git
Set-Location .\readlist
npm.cmd ci
```

Start Metro in one PowerShell window:

```powershell
npm.cmd start -- --port 8081
```

With an emulator running or a USB-debugging device connected:

```powershell
npx.cmd react-native run-android --port 8081
```

Useful checks:

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test -- --runInBand
```

If the Gradle wrapper cannot acquire its distribution lock, check permissions and disk space before taking action. Do not delete Gradle caches or lock files as a first response.

## DummyJSON test credentials

```text
Username: emilys
Password: emilyspass
```

The registration screen calls `POST /users/add` as simulated registration. DummyJSON documents that adding a user does not persist it on the server; it returns a generated response for testing. Therefore, a newly registered account cannot necessarily be used for later login. Use the sample credentials above for successful login.

## Architecture overview

```text
src/
├─ app/                 store, hooks, and typed navigators
├─ theme/               palettes, tokens, provider, and theme preference
├─ components/          reusable buttons, fields, and state views
├─ features/auth/       API, schemas, token storage, auth screens/state
├─ features/books/      API, mappers, cache, fallbacks, list/details UI
├─ features/favourites/ reducer, persistence, selectors, screen
├─ features/network/    NetInfo state and OfflineBanner
├─ services/            shared MMKV instance
└─ utils/               shared utility boundary
```

The UI dispatches actions to Redux slices for local application state. RTK Query owns server-request lifecycles and Open Library data. Successful responses are passed to the explicit MMKV cache, and screen-level fallback selectors choose live data, cached data, or a favourite snapshot according to connectivity and availability.

## State management decision

I use RTK Query for server data because it keeps request state, errors, loading indicators, cache keys, and refetch behavior close to the API definition. That is a better fit for Open Library data than hand-written thunks or Saga workflows in this application. Redux slices hold durable application decisions that are not server-query results: authentication status, favourites, and network state. This separation keeps API concerns and local user state understandable while allowing reconnect listeners to refetch RTK Query data.

## Offline-first architecture

1. NetInfo observes connectivity changes.
2. The network slice stores confirmed online/offline state.
3. `OfflineBanner` communicates offline status globally.
4. RTK Query retrieves Open Library list and details data while online.
5. Successful list and details responses are serialized to MMKV.
6. Screens use cached data when offline or when a request fails after cached data exists.
7. Favourites retain compact book snapshots, allowing a useful details fallback.
8. Reconnection listeners dispatch online actions and enable/refetch RTK Query requests.

The repository contains deterministic unit coverage for these decisions. The Day 4 full-termination persistence test and Day 5 manual offline cycles remain pending manual verification; they are not represented here as passed acceptance tests.

## Key decisions

- I chose RTK Query for server data so loading, errors, cache keys, and reconnect refreshes are defined around the API rather than scattered across screens.
- I keep authentication tokens in Keychain and ordinary application data in MMKV. This avoids treating a fast local cache as a secure credential store.
- I save favourite book snapshots because a favourite should remain meaningful offline even when its full Open Library details response has not been cached.
- I used feature folders and typed navigation parameters so auth, books, favourites, and network behavior can evolve independently without losing compile-time route safety.
- I kept the cache deliberately small and versioned: list entries are keyed by query and details entries by work ID, with validation rejecting malformed or corrupted data.

## APIs and attribution

- [Open Library](https://openlibrary.org/) supplies book search and work details.
- [DummyJSON](https://dummyjson.com/) supplies sample authentication responses and simulated user registration.

## Demo and release links

- Demo video: pending recording; no URL has been invented.
- Release APK: no verified release APK is published. The existing Android artifact is debug-signed and is not presented as a production release.

## Verification snapshot

The latest verified application test result is 11 Jest suites and 42 passing tests from `npm.cmd test -- --runInBand`. ESLint and TypeScript checks were part of the development verification recorded in [`AI_USAGE.md`](AI_USAGE.md). Manual full-termination persistence and offline acceptance cycles remain unverified and are not represented as passed acceptance tests.
