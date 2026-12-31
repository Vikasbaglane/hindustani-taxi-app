# Hindustani Taxi App — Expo Starter Project

**एक ॲप – संपूर्ण भारत**

## Included in this starter
- Passenger / Driver / Admin demo screens
- Language selector with 22 scheduled-language entries
- Core interface translations supplied for Marathi, Hindi and English
- Fare calculator: Auto ₹20/km, Car Non-AC ₹22/km, Car AC ₹25/km
- Demo 90% driver / 10% owner calculation
- Demo ₹25 reward after 5 completed rides
- UPI intent link using the owner-provided UPI ID

## Important limitations
This is a runnable frontend demonstration, not a production taxi platform.
- Ride state is stored only in app memory and resets when the app restarts.
- Only Marathi, Hindi and English have initial interface translations. Other language options currently fall back to English; add reviewed translations before public launch.
- UPI opens a payment app but does not verify payment or split funds.
- Driver reward is calculated for demonstration only; no money is transferred.
- No OTP, Firebase backend, real driver accounts, live GPS, Google Maps routing, voice navigation, dispatch, refunds, or admin authentication is implemented.
- Do not use the demo calculations to settle real rides or commissions.

## Run with Expo
1. Install Node.js on a computer or supported terminal environment.
2. Extract this ZIP.
3. In the project folder run `npm install`.
4. Run `npx expo start`.
5. Open Expo Go on your Android phone and scan the QR code.

If using a phone-only setup, use a supported terminal such as Termux and ensure Node.js / Expo CLI compatibility. GitHub's web editor cannot run the app itself.

## Suggested production phases
1. Confirm business rules, fares, cancellation and safety policies.
2. Add Firebase Authentication, Firestore and server-side role permissions.
3. Add Google Maps Platform keys with API restrictions and location consent.
4. Integrate a compliant payment gateway with verified webhooks and settlement.
5. Add server-side ride completion, commission ledger and reward eligibility.
6. Add reviewed translations for all 22 languages and test voice navigation language support.
7. Security, privacy, legal, field and Play Store testing.

## Payment configuration
UPI ID: `7219723004vikas@okhdfcbank`
Payee: `Vikas Baglane`

The UPI ID is included in the demo for the requested payment-intent flow. Do not store secret API keys, service-account files, passwords, or private credentials in a public repository.
