# Browser Spoofing with Custom Chromium

This project demonstrates browser fingerprint spoofing using a custom Chromium build and Selenium WebDriver. It allows you to modify various browser properties like screen dimensions, touch points, and battery information to avoid detection.

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager
- Windows operating system (for the provided Chromium build path)

## Step-by-Step Setup Instructions

### Step 1: Download ChromeNIE Driver

1. **Download the custom Chromium build** from the provided link:
   - Contact the project maintainer for the ChromeNIE download link
   - The build should be placed at: [link](https://drive.google.com/file/d/16nlrf18S--UjQqgpAh6HOF2p7V6FPM5m/view?usp=sharing)


### Step 2: Clone and Setup the Project

1. **Clone this repository:**
   ```powershell
   git clone <repository-url>
   cd browser-spoofing
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

### Step 3: Configure the Chrome Binary Path

1. Open `test.js` in your preferred editor
2. Update the Chrome binary path if needed:
   ```javascript
   options.setChromeBinaryPath("C:\\Users\\deval\\source\\repos\\uc-build\\src\\out\\default\\chrome.exe");
   ```
   Replace with your actual Chromium build location.

### Step 4: Customize Spoofing Parameters

The script includes several spoofing flags that you can modify:

```javascript
options.addArguments(
  "--disable-blink-features=AutomationControlled",    // Disable automation detection
  "--navigator-max-touch-points=1",                   // Set touch points
  "--screen-info={600x800}",                          // Set screen dimensions
  "--screen-color-depth=24",                          // Set color depth
  "--fingerprint-battery-charging=false",             // Battery charging status
  "--fingerprint-battery-charging-time=10",           // Battery charging time
  "--fingerprint-battery-discharging-time=20",        // Battery discharging time
  "--fingerprint-battery-level=0.56"                  // Battery level (0.0-1.0)
);
```

### Step 5: Run the Test

Execute the spoofing test:

```powershell
node test.js
```

## Expected Output

The script will:
1. Launch the custom Chromium browser
2. Navigate to Google
3. Execute JavaScript to collect fingerprint data
4. Display the spoofed values in the console

Example output:
```
Fingerprint values: {
  maxTouchPoints: 1,
  screen: { width: 600, height: 800, colorDepth: 24 },
  battery: {
    charging: false,
    chargingTime: 10,
    dischargingTime: 20,
    level: 0.56
  }
}
``