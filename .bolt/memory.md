# Project memory

## Product intent & audience

- App for uploading/receiving AI feedback on artwork (visual art analysis).
- Users can ask follow-up questions about feedback via a chat flow tied to specific artwork/feedback results.
- Sketching Workspace (canvas with sticky notes), AI mentor/feedback loop, Leaderboard, and a token economy with a Token Shop.
- Workflow goal: quick loop from idea → sketch → AI critique → rewards.
- Critique history (Gallery/Portfolio) shows past analyses as cards with detail view.

## Brand personality & voice

- Art-focused, creative context; tone supports critique and mentorship discussion about artwork.

## Visual design & UX direction

- Chat pattern: input bar + send button, message list, suggested-question chips.
- FollowupChat: input bar and send button always visible (not gated on existing messages).
- Suggested-question chips send immediately rather than only filling the input.
- Workspace: canvas with sketching and sticky notes; toolbar includes "Send to Studio" export button; "Pro Sketching Kit" shop item unlocks expanded colors/brushes.
- Sound effects synthesized live with Web Audio API (no audio files), including medium-specific signature sounds.
- Icons via lucide-react; styling via Tailwind; imports via `@/` alias (per `.bolt/prompt`).
- TokenShop groups items into categories (Tools / Cosmetic) and displays challenge-generator results inline in the shop UI.
- Critique depth selector lives in the header next to the medium picker, offering Fast / Normal / Detailed / Ultra levels; choice persists between visits.
- History cards show a colored depth badge next to token count: blue Fast (bolt), green Normal (gauge), amber Detailed (microscope), rose Ultra (gem); same badge appears in detail modal header.
- Legacy entries without a stored depth show no badge rather than a misleading default.

## Decisions, constraints & rationale

- Backend uses edge functions with a "followup mode" for follow-up chat; AI detection/analysis runs server-side feeding feedback and chat.
- One-click "Send to Studio": Workspace exports sketch (incl. sticky notes) into Studio's upload area.
- Medium selection triggers a signature sound per medium (watercolor bloom, oil glazing, gouache motif, charcoal scratches, digital blips), played in App.tsx.
- Sounds respect sensory/accessibility mode: muted when "minimal"; "No preference" plays nothing.
- Token Shop items are functional, not placeholder — purchases wire into app behavior:
  - Tools: Token Doubler (45, one-time double on next critique), Challenge Generator (30, reusable prompts), Pro Sketching Kit (55, workspace unlock).
  - Cosmetic: Nature (25) & Cosmic (45) Sticker Packs, Neon Frame (50), Confetti Cannon (20).
- Token doubler state lives in App.tsx (armed flag passed down to TokenShop callback) to avoid stale-state bugs.
- Critique depth: four levels adjust the AI prompt, analysis time, and token cost. Depth is sent to the edge function; deeper tiers cost more tokens.
  - Fast: two strengths + one improvement (quick snapshot).
  - Normal: original balanced critique.
  - Detailed: step-by-step corrections, practice exercises, study recommendations.
  - Ultra: 5+ micro-level strengths, 5+ growth items, plus "Microscopic Observations," "Color Temperature Map," and "Edge Analysis" sections dissecting strokes, value shifts, rim lights.
- Depth persistence implemented via CritiqueDepthContext wired through App.tsx alongside RewardContext.
- Critique depth is now saved with each artwork record (schema addition) and threaded through save → history hook → Portfolio cards/modal; ~104 pre-existing entries have no depth recorded and intentionally render without a badge.
- A provider-related crash diagnostic appeared during development; determined to be a stale HMR artifact — build/deploy clean, no code fix needed.

## Open questions & assumptions

- Edge function platform not yet confirmed (likely Supabase).
- Full scope of artwork analysis features beyond follow-up chat unclear.
- Unknown whether multiple artworks/sessions/rewards persist per user across sessions (shop purchases likely session-only currently; depth choice and saved critiques with depth do persist).
- Leaderboard and backgrounds exist but full behavior isn't yet mapped.
- Token economy balance (earn rates vs. prices) not yet tuned; critique-depth token costs not yet balanced.
- Whether legacy depth-less history entries should be backfilled or relabeled is undecided (currently left badge-less).