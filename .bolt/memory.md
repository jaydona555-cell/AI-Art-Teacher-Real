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

- Chat pattern: input bar + send button, message list, suggested-question chips; chips send immediately.
- FollowupChat input bar/send always visible (not gated on existing messages).
- Workspace: sketching canvas + sticky notes; toolbar has "Send to Studio" export; "Pro Sketching Kit" unlocks expanded colors/brushes.
- Synthesized Web Audio sound effects, including medium-specific signature sounds; muted in "minimal" sensory mode; "No preference" plays nothing.
- TokenShop groups items into Tools / Cosmetic categories; challenge-generator results render inline in the shop UI.
- Critique depth selector in header next to medium picker (Fast / Normal / Detailed / Ultra); persists via CritiqueDepthContext.
- History cards show colored depth badge next to token count: blue Fast (bolt), green Normal (gauge), amber Detailed (microscope), rose Ultra (gem); same badge in detail modal. Legacy entries without stored depth render no badge.
- Token earnings display transparently: breakdown lines like "Ultra critique fee −15" or "Fast critique (0.6x)".

## Decisions, constraints & rationale

- Backend uses edge functions with a "followup mode" for follow-up chat; AI analysis runs server-side feeding feedback and chat.
- One-click "Send to Studio" exports sketch (incl. sticky notes) into Studio's upload area.
- Medium selection triggers a signature sound per medium (watercolor bloom, oil glazing, gouache motif, charcoal scratches, digital blips), played in App.tsx.
- Token Shop items are functional: Tools — Token Doubler (45), Challenge Generator (30), Pro Sketching Kit (55); Cosmetic — Nature (25) & Cosmic (45) Sticker Packs, Neon Frame (50), Confetti Cannon (20).
- Token doubler state lives in App.tsx (armed flag passed down to TokenShop callback) to avoid stale-state bugs.
- Critique depth: four levels adjust the AI prompt, analysis time, and token cost; depth sent to edge function.
  - Fast: two strengths + one improvement. Normal: balanced critique. Detailed: step-by-step corrections, exercises, study recs. Ultra: 5+ micro-strengths, 5+ growth items, plus "Microscopic Observations," "Color Temperature Map," "Edge Analysis" sections.
- Depth saved with each artwork record, threaded through save → history hook → Portfolio cards/modal; ~104 legacy entries lack depth and intentionally render badge-less.
- Depth-based token economy: Fast earns 60% of normal tokens, Normal 100%, Detailed 85%, Ultra costs 15 tokens to run. Token doubler applies to final amount; streak bonuses stack. Earlier timeout issue fixed.
- **Latency optimization pass (shipped to edge function)**: AI-detection pre-check now runs in parallel with the main critique (was sequential, adding full duration to every analysis); per-model attempt timeout reduced 55s → 25s; retry backoff capped at 3s (was up to 8s); output length capped per critique depth so Fast/Normal/Detailed generate proportionally less than Ultra. Ultra remains slowest by design.
- Earlier provider-related crash diagnostic was a stale HMR artifact; build/deploy clean.

## Open questions & assumptions

- Edge function platform not yet confirmed (likely Supabase).
- Full scope of artwork analysis features beyond follow-up chat unclear.
- Multiple artworks/sessions/rewards persistence per user unknown (shop purchases likely session-only; depth choice and saved critiques with depth persist).
- Leaderboard and backgrounds exist but full behavior isn't yet mapped.
- Token economy balance (earn rates vs. prices, depth multipliers, Ultra fee) not yet playtested/tuned.
- Whether legacy depth-less history entries should be backfilled or relabeled is undecided (currently left badge-less).
- Whether the parallel detection + reduced timeouts changed detection accuracy or error-handling behavior in practice is unverified; may need user feedback.