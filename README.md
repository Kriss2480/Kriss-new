# R56 MINI Cooper S OBD2 Diagnostics

A web app for the MINI R56 Cooper S 1.6 turbo (N14 and N18 engines), built for Kriss with Mush.

## What it does

- **Live OBD2 data** via a Bluetooth ELM327 adapter (Web Bluetooth): RPM, speed,
  coolant and intake temperatures, manifold pressure, throttle, engine load,
  fuel trims, MAF, timing, fuel level, module voltage and oil temperature where supported.
- **Fault codes**: read stored DTCs (mode 03) with R56-specific hints for common
  N14/N18 codes, and clear codes (mode 04) after confirmation.
- **Demo mode**: simulated Cooper S data so you can try the app without a car.
- **Module & coding catalogue**: every major control module across the R56 family
  (R55 Clubman, R56 Hatch, R57 Convertible, R58 Coupe, R59 Roadster,
  R60 Countryman, R61 Paceman) with variants, bus, notes and known coding options.

## Important limits

- A generic ELM327 adapter reads engine OBD2 data only. It cannot read BMW-specific
  fault memory in every module, and it cannot code modules.
- Coding needs BimmerCode (with a compatible adapter) or NCS Expert / ISTA with a
  K+DCAN cable. Back up before coding, keep the battery on a charger, and take
  special care with FRM (corruption risk), CAS (immobiliser) and MRS (airbags).
- Web Bluetooth works in Chrome/Edge on Android and desktop. iPhone Safari does not
  support Web Bluetooth; on iPhone use a Wi-Fi ELM327 adapter with a native app,
  or run this app from an Android/desktop browser.

## Files

- `index.html` — the app page
- `app.js` — ELM327 connection, live data polling, DTC read/clear, demo mode
- `data.js` — R56 models, modules, coding options and DTC hints

## Running it

Open `index.html` in Chrome, or enable GitHub Pages for this repository
(Settings → Pages → deploy from `main`) and open the published page.
Web Bluetooth requires a secure context (https or localhost).
