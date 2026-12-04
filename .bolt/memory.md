# Project memory

## Product intent & audience

- App for uploading/receiving AI feedback on artwork (visual art analysis).
- Users can ask follow-up questions about feedback via a chat flow tied to specific artwork/feedback results.
- Includes a sketching Workspace (canvas with sticky notes) and an AI mentor/feedback loop; Leaderboard feature exists.
- Workflow goal: quick loop from idea → sketch → AI critique.

## Brand personality & voice

- Art-focused, creative context; tone supports critique and mentorship discussion about artwork.

## Visual design & UX direction

- Chat pattern: input bar + send button, message list, suggested-question chips.
- FollowupChat: input bar and send button always visible (not gated on existing messages).
- Suggested-question chips send immediately rather than only filling the input.
- Workspace: canvas with sketching and sticky notes; toolbar includes "Send to Studio" export button; helper text under canvas explains the flow.
- Sound effects are synthesized live with Web Audio API (no audio files), including medium-specific signature sounds.
- Icons via lucide-react; styling via Tailwind; imports via `@/` alias (per `.bolt/prompt`).

## Decisions, constraints & rationale

- Backend uses edge functions with a "followup mode" for follow-up chat; AI detection/analysis runs server-side feeding feedback and chat.
- Added one-click "Send to Studio": Workspace exports sketch (including sticky notes) into Studio's upload area — avoids manual download/re-upload.
- Bug fixed: follow-up input only rendered after a message existed; now always rendered.
- Suggested questions changed from fill-input to immediate-send.
- Medium selection triggers a signature sound per medium (watercolor bloom, oil glazing, gouache motif, charcoal scratches, digital blips), played in App.tsx on medium change.
- Sounds respect an accessibility/sensory mode: muted when set to "minimal"; "No preference" plays nothing.

## Open questions & assumptions

- Edge function platform not yet confirmed (likely Supabase).
- Full scope of artwork analysis features beyond follow-up chat unclear.
- Unknown whether multiple artworks/sessions are persisted per user.
- Leaderboard and backgrounds exist but their full behavior isn't yet mapped.
- Full behavior of the sensory/accessibility settings (other places sounds are gated) not yet mapped.