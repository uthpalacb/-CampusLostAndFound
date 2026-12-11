# CampusLostAndFound

Practical Tutorial 09 – Cloud Databases in React Native (Mobile Application Development, University of Kelaniya).

A campus lost & found notice board built with **Expo (React Native)**, **Expo Router** and **Firebase Cloud Firestore**. Notices are stored in the cloud, so every device sees the same live feed.

## What we built

- **Firebase setup:** a Firebase project with a Cloud Firestore database (`lost_items` collection) and a registered Web App, connected through the Firebase modular JS SDK (works in Expo Go).
- **Service layer (`src/services/itemService.ts`):** all Firestore CRUD in one place
  - Create – `addItem` (`addDoc` + `serverTimestamp`)
  - Read (real-time) – `subscribeToItems` (`onSnapshot` + `orderBy`)
  - Update – `updateItem`, `toggleItemStatus` (`updateDoc`)
  - Delete – `deleteItem` (`deleteDoc`)
- **UI (`src/app/index.tsx`):** fixed header with live Lost/Found counters and All/Lost/Found filter chips, a scrollable real-time `FlatList`, one-tap status toggle, edit and delete (with confirmation showing the item name), and a slide-up modal used for both *Post New Notice* and *Edit Notice*.
- **Config (`src/config/firebaseConfig.ts`):** Firebase initialisation and the exported `db` instance.

## Project structure

```
src/
├── app/
│   ├── _layout.tsx        # Root Stack layout (header hidden)
│   └── index.tsx          # Main screen (list, filters, add/edit modal)
├── config/
│   └── firebaseConfig.ts  # Firebase init & Firestore export
└── services/
    └── itemService.ts     # Firestore CRUD functions
Output_Screens/            # Screenshots of the running app and Firestore console
```

`config/` and `services/` live in `src/` (not `src/app/`) because every file inside `src/app/` is treated as a route by Expo Router.

## Run it

```bash
npm install
npx expo start
```

Open in Expo Go (Android/iOS) or an emulator.

## Notes

Firestore is in **test mode** (open read/write for 30 days) for the lab. A production app needs Firebase Authentication and proper Firestore security rules.
