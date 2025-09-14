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

2. **Alternative: Build from source** (if link not available):
   ```powershell
   git clone https://github.com/ungoogled-software/ungoogled-chromium.git
   # Follow the build instructions for Windows
   ```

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
```

## Troubleshooting

### Common Issues

1. **Chrome binary not found:**
   - Verify the path in `setChromeBinaryPath()` is correct
   - Ensure the Chromium executable exists at the specified location

2. **Selenium WebDriver errors:**
   - Check that you have the latest version of selenium-webdriver
   - Ensure Node.js version compatibility

3. **Permission errors:**
   - Run PowerShell as Administrator if needed
   - Check file permissions for the Chromium executable

### Debugging

To enable verbose logging, add these options:
```javascript
options.addArguments("--enable-logging", "--v=1");
```

## Customization

### Adding More Spoofing Flags

You can add additional Chrome flags to further customize the browser fingerprint:

```javascript
options.addArguments(
  "--user-agent=Custom User Agent String",
  "--disable-web-security",
  "--disable-features=VizDisplayCompositor"
);
```

### Testing Different Websites

Modify the target URL in the script:
```javascript
await driver.get("https://your-target-website.com");
```

## Security and Legal Considerations

- Use this tool responsibly and only for legitimate testing purposes
- Ensure compliance with website terms of service
- Be aware of the legal implications of browser fingerprint spoofing in your jurisdiction

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the ISC License - see the package.json file for details.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Create an issue in the repository
3. Contact the project maintainer

---

**Note:** This project requires a custom Chromium build with specific spoofing capabilities. Standard Chrome browsers will not work with all the provided flags.