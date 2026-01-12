# React Native Expo-Routes Navigation Starter

A quick starter project for **Expo Router 6.0** (with **React Native's New Architecture** enabled). 

## Idea - an Opinioned Folder structure

> Idea or the opinion behind the folder sturcture follwed in this repo is - instead of the subfolders for various code entities (folder like app, components, hooks, assets etc. ) created directly under the initialized project's root folder by `create-expo-app` command, - move and maintain all code  subfolders and files under a single root `src` folder, as generally followed by devs. 
 
 

## Preconfigured Routing w/ Stack, Tabs and Drawer
> The Repo provides a preconfigured routing that makes sense with all three possible routers implemented - **Stack, Tabs and Drawer(slider)** - based on Expo-routers file-system based routing. This can be changed as per your requirments as needed.

## Recommended approach to use this repo

To use the Routes and Folder structure used in this repo, along with the latest from Expo, the recommended approach is:

- Clone this Repository in a temporary local folder on your system (**folder#1**).

- Initialize your Expo RN project using expo's `create-expo-app` command and cd to the new project folder (**folder#2**).

- In the new project folder(**folder#2**), remove the scaffolded/initialized source files (apps, components, hooks etc) by running `reset-project` npm command provided by Expo in package.json.

- Copy the `src` folder from the cloned local folder - from **(**folder#1**)**  to the (**folder#2**). This `src` folder has `assets` folder

- Move the assets folder created by Expo directly under project's root folder to `src/assets` (replacing the existing `assets` folder under `src`).

- Update the assets path used in `app.json` from `./assets/...` to `./src/assets/...`

- `npm install` 

- Install additional npm dependencies used in this repo

```bash
 
npm install @react-navigation/drawer@^7.7.10  react-native-gesture-handler@~2.28.0  react-native-safe-area-context@~5.6.0 react-native-easy-grid@^0.2.2 react-native-worklets@0.5.1

```

- Run the project with usual expo provided `npm` or `npx expo` commands

- Continue your develop with this clean source and folder structure.

- Change the provided routing in `src` folder as per your requirements.

## Features

- **Expo-Router's'**  file-based routing
- **React Native New Architecture** enabled
- **Nested Tab Navigation** with complex layouts
- **Drawer Navigation** integration
- **Custom Components** (Header, Footer, Drawer)
- **TypeScript** support with typed routes
- **React Compiler** experimental support
- Pre-configured with **gesture handling** and **animations**

## Structure of `src` folder and expo-routes

```
src/
├── app/                         # Expo Router file-based routing
│   ├── _layout.tsx              # Root layout
│   ├── index.tsx                # Home screen
│   ├── (sliderItems)/           # Route groups
│   └── (tabs)/                  # Tab navigation structure
│       ├── (HomeTab)/           # Home tab with nested screens
│       ├── (OrdersTab)/         # Orders tab
│       └── (sliderScreens)/     # Drawer screens
├── AppNavigation/               # Root Navigation definition
├── components/                  # Reusable UI components
├── assets/                      # Images and static assets
└── constants/                   # App constants and configurations
```

## Detailed steps


### 1. Clone and Setup Starter Structure

```bash
# Clone this Repository in a temporary local folder on your system (**folder#1**).

```

### 2. Create New Expo Project
First, create a new Expo project using the latest version:

```bash
npx create-expo-app@latest YourProjectName
cd YourProjectName
```


### 3. Reset and Clean Project

Run the reset script to remove default Expo scaffolded code:

```bash
npm run reset-project
```

### 4. Configure Assets Path

**Important**: Move the `assets` folder created by Expo to `src/assets` and update the paths in `app.json`:

```bash
# Move expo's assets folder to src
mv assets/* src/assets/ # replace existing src/assets
rmdir assets
```

Update [app.json](app.json) to use the correct assets path:

```json
{
  "expo": {
    "icon": "./src/assets/images/icon.png",
    "splash": {
      "image": "./src/assets/images/splash-icon.png"
    },
    "web": {
      "favicon": "./src/assets/images/favicon.png"
    }
    // ...update any other assets path in this file from `./assets` to `./src/assets`
  }
}
```

### 5. Install Additional Dependencies

This starter includes navigation and UI libraries:

```bash
 
npm install @react-navigation/drawer@^7.7.10  react-native-gesture-handler@~2.28.0  react-native-safe-area-context@~5.6.0 react-native-easy-grid@^0.2.2 react-native-worklets@0.5.1

```

### 6. Development

Start the development server:

```bash
npx expo start
```

Choose your platform:
- **i** - iOS simulator
- **a** - Android emulator  
- **w** - Web browser
- **r** - Reload app

## Navigation Structure

### Current Navigation Setup

- **Root Layout** (`_layout.tsx`): Main app wrapper with SafeAreaProvider
- **AppRootNavigation component** - defines the root stack
- **Tab Navigation**: Bottom tabs with nested stack navigators
- **Drawer Navigation**: Side drawer with custom component
- **Route Groups**: Organized using Expo Router's `()` syntax
- **Typed Routes**: Full TypeScript support for navigation
- **Gesture Handling**: Root Router wrapped inside <GestureHandlerRootView>
- **Custom Headers**: Using `AppHeader` component
- **Custom Drawer**: Fully customizable drawer component






