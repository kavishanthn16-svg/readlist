# AI_USAGE.md

## AI tools and usage

Codex was used as an engineering assistant during ReadList development and documentation. It helped with repository inspection, branch history, package review, React Native/TypeScript drafting, test-gap analysis, deterministic Jest test drafting, Gradle/emulator/Metro diagnosis, code review, and documentation preparation.

The final code, branch decisions, commands, and acceptance claims were checked against the repository and the available development-session evidence.

## Real correction case

One verified correction occurred while adding the Day 6 theme tests. An initial React 19 test-renderer draft rendered `ThemeToggle` outside a complete `act(...)` boundary. The suite failed with an unmounted renderer and asynchronous React warnings. The test was corrected to initialize and update the provider inside `ReactTestRenderer.act`; the complete suite then passed with 11 suites and 42 tests.

I am not claiming a separate Zod/Babel correction because the available repository history does not contain enough evidence to attribute a specific historical fix to AI output.

## Human decisions

I decided to use React Native CLI instead of Expo, organize the code by features, keep navigation strongly typed, store authentication tokens only in Keychain, use MMKV for ordinary persistence and versioned offline snapshots, make offline behavior a first-class requirement, and preserve favourite snapshots for offline details access.

I also decided not to claim manual persistence/offline acceptance, screenshots, video, or APK results without direct evidence.

## Verification

Generated or suggested output was checked through repository inspection, package/version review, official React Native and DummyJSON documentation, ESLint, TypeScript strict checking, Jest with `--runInBand`, an Android debug build using the already extracted Gradle 9.4.1 distribution, emulator inspection, and screenshot inspection attempts.

The Day 4 favourite persistence test after full termination and Day 5 offline acceptance cycles 1 and 2 remain unverified. The Pixel 6 emulator currently stalls during session restoration, so no genuine application screenshot is claimed. No access token or secret was generated or committed.
