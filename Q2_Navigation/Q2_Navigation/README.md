# Q2 — Navigation Drawer (React Native + TypeScript)

Includes the login screen too, since the drawer can't be demoed without an
authenticated session — it's the same login you already prepared for Q1.

## Setup
```
npx @react-native-community/cli init PharmacyApp
cd PharmacyApp
npm install @react-navigation/native
npm install @react-navigation/native-stack
npm install @react-navigation/drawer
npm install react-native-screens
npm install react-native-safe-area-context
npm install react-native-gesture-handler
npm install react-native-reanimated
npm install @react-native-async-storage/async-storage
```

### babel.config.js — add reanimated plugin (must be last)
```js
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: ['react-native-reanimated/plugin'],
};
```

### index.js — first line, before anything else
```js
import 'react-native-gesture-handler';
```

(iOS only) `cd ios && pod install && cd ..`

Delete the generated `App.tsx`, copy in this bundle's `App.tsx` + `src/`.

## Run
```
npx react-native run-android
```
If it red-screens after setup, it's almost always the two steps above —
fix them and run `npx react-native start --reset-cache`.

## Demo login
```
Company Code: CMP001
Username:     gov@gmail.com
Password:     123456
```

## Requirements covered
- Drawer opens via hamburger icon AND left-edge swipe (swipeEdgeWidth)
- Items: Home, Medicine Catalog, My Orders, Profile, Settings, Logout
- Custom drawer header: rep name, Company Code, avatar — pulled from session
- Active screen highlighted (drawerActiveTintColor/Background)
- Drawer closes automatically on item tap (default react-navigation behavior)
- Medicine Catalog uses a nested stack: list → detail keeps hamburger on list,
  back button on detail
- Logout shows a confirmation dialog before clearing session

## Files (9 total)
```
App.tsx
src/context/AuthContext.tsx           — session state (shared w/ Q1)
src/services/authService.ts           — mock login API (shared w/ Q1)
src/data/medicines.ts                 — sample catalog data
src/screens/LoginScreen.tsx           — shared w/ Q1
src/screens/HomeScreen.tsx
src/screens/PlaceholderScreens.tsx    — Orders + Profile + Settings (one file)
src/screens/MedicineScreens.tsx       — list + detail (one file)
src/navigation/MedicineStack.tsx      — nested stack for Medicine Catalog
src/navigation/DrawerNavigator.tsx    — drawer + custom header + logout confirm
```
