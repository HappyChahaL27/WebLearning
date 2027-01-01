# Jugaad Cart (frontend demo)
Run: open `index.html`, or `python3 -m http.server` in this folder and visit http://localhost:8000.

## Assumptions
- The Stitch ZIP was not received, only the design system file. Screen layouts (sign in, orders, create, details, my orders, profile) are assumed, not copied.
- The logo is cropped from your supplied image, with the white background removed. Component HTML files referenced by the design system were not available.
- The nav uses text labels only. "Closing soon" means under 30 minutes.
- Fees split in paise; any leftover paisa goes to the first participants.

## Simulated (needs a backend)
Sign-in, shared orders across users or devices, payments, notifications. Data lives in this browser's localStorage. Names are the identity, so two people with the same name count as one.
