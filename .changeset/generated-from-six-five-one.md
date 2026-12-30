---
'@americasm-sdk/tstl-types': patch
---

Update the types to AmericasM 6.5.1, from its [published `sdk.json`](https://americasm.tech/api/v1/6.5.1.json). The corrected types of [AmericasM#237](https://git.gtahub.st/Vonsek/AmericasM/issues/237) stay, because 6.5.1 does not have them yet.

- New on the client: `EntityNumberOf`. On both sides: `GetVehicleField`, which gives one field of `GetVehicleState`.
- `lib` has `lib.dui`, a web page to draw as a texture, and `lib.marker.new`, a marker to draw every frame. Both only work on the client.
- New exports: `GetBridge` of `americasm-lib`, `SendBusinessBill` of `asx-billing` and `PayInvoice` of `asx-businesses`. `AddAlcohol` of `asx-consumables` no longer needs its `amount`.
