# Visual direction — warm modular portfolio

Reference: https://sunroomtemplate.framer.website/ (visual inspiration only). Preserve the existing React/Vite application, content, routes, bilingual support, ATS export and printable résumé.

- Warm grey canvas, white rounded modular cards, restrained dark contrast, sans-serif typography.
- Split hero, role and availability, neutral portrait-only card until an approved portrait is supplied. Set VITE_PORTRAIT_URL to an authorized image URL to display the portrait; never use the reference model's photograph.
- Four fact-based metrics, compact client/initiative strip, About before featured cases, diagram covers explicitly labeled conceptual. Existing approved video environment variables still work.
- One navigation dock and one case study catalog. No invented metrics or testimonials.
- Preview first; production merge only after owner review of the new visual direction.

- Contact form: `/contact` uses `/api/contact` (Cloudflare Pages Function). Configure `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, `CONTACT_FROM` (verified sender) and `CONTACT_TO` (owner inbox, e.g. hello@ulisesfrias.com) in Pages runtime variables/secrets. Configure Turnstile for the actual hostnames. Secret keys must never be VITE variables or committed. The form explicitly falls back to opening an email draft until configuration is complete. Verify real delivery with a controlled test after setup.
- Local time uses the America/Ciudad_Juarez timezone, with an approximate daylight trajectory computed using fixed city coordinates. Experience is calendar years since 2017. Systems built counts seven selected projects, not seven production deployments.

- Home is the one-page portfolio, with About, all seven technical cases, complementary client cases and contact form. `/about`, `/contact`, `/work` and `/case-studies` redirect to corresponding anchors. Case detail and résumé routes remain shareable. Dock labels expand on hover or keyboard focus; touch targets remain directly tappable.

- Deployment Strategist positioning: client delivery and commercial scope since 2017, role-specific resume, case priority BOSUR/EVO/Big Media/Cinematic AI before technical R&D, linked capabilities and a five-step deployment approach. No voice-agent project added; no private contract amount, invented results or unverified proficiency claims. Static ATS aligned with the current profile.

- BOSUR content refreshed from private repo main 03ce9fc4d441af517b317271f3dc220f8745e153, CI run 48177474991, documented M3 catalogue and M2 acceptance record. Aggregate engineering metrics only; no customer documents, access details, private endpoint URLs or contract amounts published. Distinguish AI-assisted development from future runtime AI and staging acceptance from production.

- Owner status update (Dec 11): tablet validated and pilot testing underway; supersedes older repository milestone status for public portfolio copy. Custom MCP server for Claude and ChatGPT is planned, not implemented or verified. Detailed CI evidence remains in the private project repository. No production rollout claim.

- Expanded Skills & Tools bento: enterprise strategy, software/API tools, cloud infrastructure, AI models and agents, data, generative AI (Higgsfield, ElevenLabs, Adobe), creative/marketing (DaVinci Resolve, Adobe Creative Cloud apps, Meta Ads, Unreal Engine, Blender), languages and education. No Sora or proficiency percentages. Brand marks use pinned Simple Icons / Devicon assets with text fallbacks where logos are unavailable; official site favicons are best-effort. English described as conversational, not certified fluent.

- Owner added Hospitality & Wellness AI immediately after BOSUR: in-development conversational AI for spas and boutique hotels, with planned calls, bookings, reminders and confirmations. No provider, client identity, live integration or measured results asserted. AI projects metric now includes in-development systems explicitly.
