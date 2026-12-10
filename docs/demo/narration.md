# Voice narration

Use a calm, direct voice and keep the complete recording under three minutes. The script is conditional for the two manual flows that are not currently verified.

“ReadList is an offline-first book discovery application built with React Native CLI and TypeScript.

The login form validates input before calling DummyJSON. The returned access token is kept in secure Keychain storage. After login, the Home screen greets the reader and loads fiction works from Open Library.

Opening a book shows mapped details such as the cover, authors, description, subjects, and publication date. Favouriting a book updates Redux state and persists a compact book snapshot in MMKV.

The Favourites tab reads those saved snapshots. A full restart persistence demonstration is included only if it has been manually verified during this recording; otherwise that claim is omitted. The same rule applies to the airplane-mode offline cycle.

The project is feature-based. App infrastructure contains the store and navigation, while auth, books, favourites, and network each own their API, state, persistence, and screens.

RTK Query manages server request lifecycles. Redux slices manage authentication, favourites, and network state. NetInfo updates the network slice, OfflineBanner communicates the state, and cache plus fallback logic selects live data, saved data, or a favourite snapshot. Reconnection enables fresh requests.

The current verification baseline is 11 Jest suites and 42 passing tests, with ESLint and TypeScript checks passing. ReadList is designed to keep previously discovered books useful when connectivity is unavailable.”
