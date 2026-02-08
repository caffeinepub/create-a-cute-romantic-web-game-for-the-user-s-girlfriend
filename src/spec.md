# Specification

## Summary
**Goal:** Replace the Home screen personalization inputs with a fixed welcome and message for Simran, and ensure the same fixed values are used throughout gameplay and the victory dialog.

**Planned changes:**
- Remove the “Her Name” and “Your Dedication” input fields from the Home screen UI.
- Display static, non-editable text “WELCOME SIMRAN” and “I LOVE YOU” on the Home screen while keeping difficulty selection and Start Game flow intact.
- Use fixed in-game personalization values: show “For Simran” in the gameplay header and show “I LOVE YOU” as the dedication/message during gameplay.
- Update the end-of-round/victory dialog to always display exactly “I LOVE YOU” and remove any randomized/name-referencing messages.

**User-visible outcome:** The app no longer asks for a name or dedication; it shows “WELCOME SIMRAN” and “I LOVE YOU” on the Home screen, and the game/victory message consistently displays “For Simran” and “I LOVE YOU” while difficulty selection and starting the game still work.
