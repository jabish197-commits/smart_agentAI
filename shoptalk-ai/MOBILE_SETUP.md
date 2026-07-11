# SmartBuy AI Mobile Setup

## Test on Phone Browser

Start frontend on your Wi-Fi network:

```cmd
npm run dev:host
```

Open this on your phone:

```text
http://YOUR_COMPUTER_IP:5173
```

## Android App With Capacitor

Install mobile dependencies:

```cmd
npm install
```

Create Android project:

```cmd
npm run android:add
```

Build and sync:

```cmd
npm run mobile:build
```

Open Android Studio:

```cmd
npm run android:open
```

## Backend URL

For Android phone testing, `localhost` points to the phone, not your computer.

Use one of these:

```env
VITE_API_URL=http://YOUR_COMPUTER_IP:5000/api
```

or deploy backend and use the deployed API URL.
