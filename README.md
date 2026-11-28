# ✈️ Trip Journal

A complete React Native mobile application for documenting and revisiting your travel adventures. Built with Expo and TypeScript.

---

## 📱 App Description

**Trip Journal** is a full-featured travel diary app where you can:
- Log trips with titles, notes, photos, GPS location, mood, and tags
- Browse and search your trip history
- View all trip locations on an interactive map
- Toggle dark mode and manage notification reminders

---

## 🚀 Features

| Category | Feature |
|----------|---------|
| **UI** | 5 screens, dark/light mode, skeleton loading, empty states, form validation |
| **Navigation** | Bottom tabs (Home, Map, Settings) + Stack screens (Detail, Add, Edit, Image Viewer) |
| **Camera/Photos** | Take photos or pick from library (expo-image-picker) |
| **GPS** | Auto-capture and reverse-geocode trip location (expo-location) |
| **Notifications** | Daily trip reminders via local notifications (expo-notifications) |
| **Haptics** | Context-sensitive haptic feedback (expo-haptics) |
| **Persistence** | Full CRUD stored locally in AsyncStorage |
| **State** | Zustand store with filter/sort/search |
| **Platform** | iOS/Android shadow differences, ActionSheetIOS, Platform.select, safe areas |

---

## 🏗️ Project Structure

```
├── app/                        # Expo Router screens
│   ├── _layout.tsx             # Root layout (safe area, status bar)
│   ├── (tabs)/
│   │   ├── _layout.tsx         # Bottom tab navigator
│   │   ├── index.tsx           # Home screen (trip list)
│   │   ├── map.tsx             # Map screen
│   │   └── settings.tsx        # Settings screen
│   ├── trip/
│   │   ├── [id].tsx            # Trip detail screen
│   │   ├── add.tsx             # Add trip screen (modal)
│   │   └── edit.tsx            # Edit trip screen (modal)
│   └── image-viewer.tsx        # Full-screen photo viewer
│
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── TripCard.tsx
│   │   ├── EmptyState.tsx
│   │   ├── LoadingState.tsx
│   │   ├── SearchBar.tsx
│   │   ├── MoodSelector.tsx
│   │   ├── TagInput.tsx
│   │   ├── PhotoPicker.tsx
│   │   ├── PlatformShadow.ios.tsx   ← iOS-specific
│   │   └── PlatformShadow.android.tsx ← Android-specific
│   │
│   ├── store/
│   │   └── tripStore.ts        # Zustand state management
│   │
│   ├── services/
│   │   ├── storage.ts          # AsyncStorage CRUD
│   │   ├── location.ts         # GPS + reverse geocode
│   │   ├── notifications.ts    # Local notifications
│   │   └── imagePicker.ts      # Camera + photo library
│   │
│   ├── hooks/
│   │   ├── useTheme.ts         # Dark/light theme hook
│   │   ├── useHaptics.ts       # Haptic feedback hook
│   │   └── useLocation.ts      # GPS location hook
│   │
│   ├── theme/
│   │   ├── colors.ts           # Light/dark color palettes
│   │   ├── typography.ts       # Font sizes, weights
│   │   └── spacing.ts          # Spacing scale + shadows
│   │
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   │
│   └── utils/
│       ├── dateUtils.ts        # Date formatting helpers
│       └── tripUtils.ts        # Trip validation + mood helpers
│
├── assets/                     # Images and icons
├── app.json                    # Expo config
├── package.json
├── tsconfig.json
└── babel.config.js
```

---

## 🛠️ Setup & Installation

### Prerequisites
- Node.js ≥ 18
- npm or yarn
- [Expo Go](https://expo.dev/client) app on your iOS/Android device, **or** Xcode/Android Studio for simulators

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/rajsinghaditya/mobile-application.git
cd mobile-application

# 2. Install dependencies
npm install

# 3. Start the dev server
npx expo start
```

---

## 📲 How to Run

| Platform | Command |
|----------|---------|
| **iOS Simulator** | `npx expo start --ios` |
| **Android Emulator** | `npx expo start --android` |
| **Expo Go (physical device)** | Scan the QR code shown after `npx expo start` |
| **Web** | `npx expo start --web` |

> ⚠️ **Maps on Android**: `react-native-maps` with `PROVIDER_GOOGLE` requires a Google Maps API key set in `app.json` → `android.config.googleMaps.apiKey`. Without it, the map falls back to the default provider.

---

## 📍 Requirement → Code Mapping

### 1. Mobile UI
| Requirement | Location |
|-------------|----------|
| 5 screens | `app/(tabs)/index.tsx`, `map.tsx`, `settings.tsx`, `trip/[id].tsx`, `trip/add.tsx`, `trip/edit.tsx` |
| Reusable components | `src/components/Button`, `Input`, `TripCard`, `EmptyState`, `SearchBar`, `MoodSelector` |
| Shared theme | `src/theme/colors.ts`, `typography.ts`, `spacing.ts` |
| Loading states | `src/components/LoadingState.tsx` (SkeletonCard) |
| Empty states | `src/components/EmptyState.tsx` |
| Form validation | `app/trip/add.tsx`, `src/utils/tripUtils.ts` |
| Dark mode | `src/hooks/useTheme.ts`, `app/(tabs)/settings.tsx` |

### 2. Navigation
| Requirement | Location |
|-------------|----------|
| Bottom tab navigator | `app/(tabs)/_layout.tsx` |
| Stack navigator | `app/_layout.tsx` (Root Stack) |
| Passing params | `app/trip/[id].tsx` → `useLocalSearchParams`, `app/trip/edit.tsx` |

### 3. Device APIs
| API | Location |
|-----|----------|
| Camera + Image Picker | `src/services/imagePicker.ts`, `src/components/PhotoPicker.tsx` |
| GPS Location | `src/services/location.ts`, `src/hooks/useLocation.ts` |
| Notifications | `src/services/notifications.ts`, `app/(tabs)/settings.tsx` |
| Haptics | `src/hooks/useHaptics.ts` (used throughout all screens) |
| Permissions handling | Each service handles denied state with `Alert` and graceful fallback |

### 4. Platform-Specific
| Requirement | Location |
|-------------|----------|
| Platform-specific files | `src/components/PlatformShadow.ios.tsx` + `.android.tsx` |
| `Platform.select` | `app/(tabs)/map.tsx` (map provider), `app/(tabs)/settings.tsx` (Switch), `src/theme/typography.ts` |
| ActionSheetIOS | `src/components/PhotoPicker.tsx` |
| Safe areas | `useSafeAreaInsets()` in every screen |
| Keyboard handling | `KeyboardAvoidingView` in `app/trip/add.tsx` + `edit.tsx` |

### 5. Data & State
| Requirement | Location |
|-------------|----------|
| AsyncStorage persistence | `src/services/storage.ts` |
| Zustand state management | `src/store/tripStore.ts` |
| Create | `useTripStore().addTrip()` → `app/trip/add.tsx` |
| Read | `useTripStore().getFilteredTrips()` → `app/(tabs)/index.tsx` |
| Update | `useTripStore().updateTrip()` → `app/trip/edit.tsx` |
| Delete | `useTripStore().deleteTrip()` → `app/trip/[id].tsx` |

---

## 🧪 Demo Test Steps

Follow these steps to demonstrate all features to your instructor:

### 1. ✅ App Launch & Dark Mode
1. Launch the app — the **Home** tab opens with an empty state.
2. Navigate to **Settings** tab.
3. Toggle **Dark Mode** → all screens instantly switch to dark theme.
4. Toggle back to light mode.

### 2. ➕ Create a Trip
1. Tap the **＋ FAB** button on the Home screen.
2. Leave the title empty → tap **Save** → see validation error.
3. Fill in a title (e.g., "Weekend in Paris") and notes.
4. Tap **📷 Add Photo** → choose **Take Photo** or **Choose from Library**.
5. Tap **📍 Capture My Location** → accept the permission prompt → see location captured.
6. Select a **mood** (e.g., Amazing 🤩).
7. Add tags by typing and pressing Enter.
8. Tap **Save** → trip appears in the list.

### 3. 🔍 Search & Filter
1. Use the **search bar** on the Home screen to filter trips by title, notes, tags, or city.
2. Tap sort chips (**Newest / Oldest / Title / Favorites**) to reorder.
3. Tap the **❤️ Favorites** sort to show only favorited trips.

### 4. 📖 View Trip Detail
1. Tap any trip card → opens the **Detail** screen.
2. See photo, location card (tap to open Maps app), notes, tags, mood, and timestamps.
3. Tap the ❤️ icon to toggle favorite.
4. Tap the photo to open the **full-screen image viewer**.
5. Tap **↑** to share the photo.

### 5. ✏️ Edit a Trip
1. On the Detail screen, tap the **✏️** button in the header.
2. Edit the title or notes.
3. Change the mood or add a tag.
4. Tap **Update** → see changes reflected on the Detail and Home screens.

### 6. 🗺️ Map Screen
1. Navigate to the **Map** tab.
2. See all trips with locations pinned as markers.
3. Tap a pin to see the trip summary card.
4. Tap **View Trip Details** to navigate to that trip's detail screen.

### 7. 🔔 Notifications
1. Go to **Settings** → toggle **Daily Reminders** on.
2. Accept the permission prompt.
3. A notification is scheduled for 8:00 PM daily.

### 8. 🗑️ Delete a Trip
1. On the Detail screen, tap **🗑️ Delete Trip**.
2. Confirm the alert → trip is removed from list and map.

### 9. 🌙 Platform Differences
- **iOS**: Tap the photo button — ActionSheet appears from the bottom (native iOS).
- **Android**: An Alert dialog appears instead.
- Both platforms render different shadows (iOS: `shadowColor`, Android: `elevation`).

### 10. 💾 Data Persistence
1. Add a trip and close the app completely.
2. Reopen — the trip is still there (stored in AsyncStorage).

---

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| `expo-router` | File-based navigation |
| `expo-image-picker` | Camera & photo library access |
| `expo-location` | GPS + reverse geocoding |
| `expo-notifications` | Local push notifications |
| `expo-haptics` | Tactile feedback |
| `react-native-maps` | Interactive map view |
| `zustand` | Lightweight state management |
| `@react-native-async-storage/async-storage` | Local data persistence |
| `react-native-safe-area-context` | Safe area insets |
| `react-native-gesture-handler` | Gesture support |
