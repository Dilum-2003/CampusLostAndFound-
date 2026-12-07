# CampusLostAndFound

A React Native (Expo) mobile app built for **Practical Tutorial 09: Cloud Databases in React Native** using **Firebase Cloud Firestore**.

## What We Built
- Connected an Expo React Native app to **Firebase Cloud Firestore** using the Firebase JS Web SDK.
- Implemented full **CRUD** operations (`addDoc`, `onSnapshot`, `updateDoc`, `deleteDoc`) in `services/itemService.ts`.
- Added **real-time synchronization** so any added, edited, or deleted Lost & Found notices update immediately across devices.
- Built a clean UI with live Lost/Found counts, filter tabs (**All**, **Lost**, **Found**), one-tap status toggling, a slide-up modal for creating/editing items, and delete confirmation alerts.
