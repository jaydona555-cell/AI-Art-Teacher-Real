# Project memory

## Product intent & audience

- App for uploading/receiving AI feedback on artwork (visual art analysis).
- Users can ask follow-up questions about feedback via a chat flow tied to specific artwork/feedback results.
- Sketching Workspace (canvas with sticky notes), AI mentor/feedback loop, Leaderboard, and a token economy with a Token Shop.
- Workflow goal: quick loop from idea → sketch → AI critique → rewards.

## Brand personality & voice

- Art-focused, creative context; tone supports critique and mentorship discussion about artwork.

## Visual design & UX direction

- Chat pattern: input bar + send button, message list, suggested-question chips.
- FollowupChat: input bar and send button always visible (not gated on existing messages).
- Suggested-question chips send immediately rather than only filling the input.
- Workspace: canvas with sketching and sticky notes; toolbar includes "Send to Studio" export button; helper text explains the flow. "Pro Sketching Kit" shop item unlocks expanded colors/brushes there.
- Sound effects synthesized live with Web Audio API (no audio files), including medium-specific signature sounds.
- Icons via lucide-react; styling via Tailwind; imports via `@/` alias (per `.bolt/prompt`).
- TokenShop groups items into categories (Tools / Cosmetic) and displays challenge-generator results inline in the shop UI.

## Decisions, constraints & rationale

- Backend uses edge functions with a "followup mode" for follow-up chat; AI detection/analysis runs server-side feeding feedback and chat.
- One-click "Send to Studio": Workspace exports sketch (incl. sticky notes) into Studio's upload area.
- Medium selection triggers a signature sound per medium (watercolor bloom, oil glazing, gouache motif, charcoal scratches, digital blips), played in App.tsx.
- Sounds respect sensory/accessibility mode: muted when "minimal"; "No preference" plays nothing.
- Token Shop diversified across two categories:
  - Tools: Token Doubler (45, arms one-time double tokens on next critique, consumed after use), Challenge Generator (30, reusable; random subject/medium/constraint prompts), Pro Sketching Kit (55, workspace brush/color unlock).
  - Cosmetic: Nature (25) & Cosmic (45) Sticker Packs (decor around critique cards; also activate immediately on purchase), Neon Frame (50, glowing card border), Confetti Cannon (20, on-demand confetti).
- Token doubler state lives in App.tsx (armed flag passed down to TokenShop callback) to avoid stale-state bugs.
- Shop items are functional, not placeholder — purchases wire into app behavior.

## Open questions & assumptions

- Edge function platform not yet confirmed (likely Supabase).
- Full scope of artwork analysis features beyond follow-up chat unclear.
- Unknown whether multiple artworks/sessions/rewards persist per user across sessions (shop purchases likely session-only currently).
- Leaderboard and backgrounds exist but full behavior isn't yet mapped.
- Full behavior of sensory/accessibility settings (other places sounds are gated) not yet mapped.
- Token economy balance (earn rates vs. prices) not yet tuned.