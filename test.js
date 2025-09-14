import { Builder } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";

// 1. Create Chrome options
const options = new chrome.Options();

// 2. Point to your custom Chromium build
options.setChromeBinaryPath("C:\\Users\\deval\\source\\repos\\uc-build\\src\\out\\default\\chrome.exe"); // or .exe on Windows

// 3. Add your spoofing flags
options.addArguments(
  "--disable-blink-features=AutomationControlled",
  "--navigator-max-touch-points=1",
  "--screen-info={600x800}",
  "--screen-color-depth=24",
  "--fingerprint-battery-charging=false",
  "--fingerprint-battery-charging-time=10",
  "--fingerprint-battery-discharging-time=20",
  "--fingerprint-battery-level=0.56"
);

// 4. Build the driver
const driver = await new Builder()
  .forBrowser("chrome")
  .setChromeOptions(options)
  .build();

try {
  // 5. Navigate to a test page
  await driver.get("https://google.com");

  // 6. Run JS in the browser to check spoofed values
  const results = await driver.executeScript(`
    return (async () => {
      const b = await navigator.getBattery();
      return {
        maxTouchPoints: navigator.maxTouchPoints,
        screen: {
          width: screen.width,
          height: screen.height,
          colorDepth: screen.colorDepth
        },
        battery: {
          charging: b.charging,
          chargingTime: b.chargingTime,
          dischargingTime: b.dischargingTime,
          level: b.level
        }
      };
    })();
  `);

  console.log("Fingerprint values:", results);
} finally {
  await driver.quit();
}
