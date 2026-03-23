# TelemetryOS Developer Feedback

## Instructions

**When to fill this out:**
- **Stage 1 (Mockup):** Complete sections as you go.
- **Stage 2 (Final):** Finalize all sections when submitting your production version.

**How to use:**
1. Copy this template to your github repo. `applications/[microsoft-power-bi]/feedback.md`
2. Fill in the YAML fields below progressively during development
3. Finalize before Stage 2 submission (estimated: 5 minutes)

**Privacy:** Your feedback is used internally to improve TelemetryOS. Specific examples may be anonymized and shared with the product team.

---

```yaml
# Application Overview
app_name: "microsoft-power-bi"
developer: "Max"
stage_1_date: "2025-03-05"        # YYYY-MM-DD
stage_1_hours: 3        #(stage 1 only)
stage_2_date: ""        # YYYY-MM-DD
stage_2_hours: 2        #(stage 2 only)
total_hours: 5        #total (stage 1 + stage 2)
complexity: "moderate"          # simple | moderate | complex

# Overall Ratings (1-5, where 1 = Poor, 5 = Excellent)
platform_rating: 4
sdk_rating: 4

# Blocking Issues — list any issues that prevented progress or required workarounds
blocking_issues: []
  # - category: sdk | docs | platform | hardware | other
  #   description: ""

# SDK & API Design
sdk_worked_well: 
  - "createUseInstanceStoreState() for persisted per-instance settings (URL, refresh interval, toggles)" # :contentReference[oaicite:6]{index=6}
  - "Settings UI building blocks (SettingsContainer/Field/InputFrame/SliderFrame/SwitchFrame) enabled fast settings screen assembly" # :contentReference[oaicite:7]{index=7}
  - "useUiScaleToSetRem(1) made render view responsive without custom scaling logic" # :contentReference[oaicite:8]{index=8}
     # Specific SDK methods or patterns that were intuitive
sdk_frustrating: 
  - "No high-level 'safe iframe' / embed helper; had to manually create/destroy iframe, manage hidden pre-load wrapper, and implement load timeout logic in Render.tsx" # :contentReference[oaicite:9]{index=9}
  - "Store hook tuple ordering is non-obvious (e.g., `const [, value] = ...` / `const [, value, setValue] = ...`); easy to misuse without examples" # :contentReference[oaicite:10]{index=10}
     # Confusing or difficult SDK usage
sdk_missing: 
  - "SDK component/util for iframe embedding with: timeout, refresh/reload, sandbox defaults, and 'only swap in after load' behavior"
  - "Validation helpers for common URL patterns + consistent SettingsError patterns (currently custom Power BI validation lives in app code)" # :contentReference[oaicite:11]{index=11}
  - "Guidance or utilities for content-security / embed restrictions when displaying third-party dashboards in signage contexts"
         # Methods/features you needed but weren't available

# Documentation
docs_helpful: 
  - "Examples/patterns for Settings pages using @telemetryos/sdk/react components (mirrored by Settings.tsx structure)" # :contentReference[oaicite:12]{index=12}
  - "Instance store pattern for persisted settings (used throughout store.ts + Settings/Render)" # :contentReference[oaicite:13]{index=13}
        # Docs, sections, or examples that were valuable
docs_missing: 
  - "Best-practice docs for embedding external content (iframe): sandbox flags, fullscreen behavior, load failure UX, and security considerations"
  - "Clear documentation of createUseInstanceStoreState() return tuple semantics (index meanings) and recommended destructuring patterns" # :contentReference[oaicite:14]{index=14}
  - "A cookbook example for 'render app that must be transparent when unconfigured' (Render currently returns null when invalid/unset)" # :contentReference[oaicite:15]{index=15}
        # Documentation gaps or confusing sections

# AI Tools & Workflow
ai_tools: ["cursor"]            # claude-code | copilot | cursor | chatgpt | other
ai_time_savings: "significant"     # minimal | moderate | significant | substantial
ai_helped_with: "Scaffolding the Settings UI and wiring persisted store state into Settings/Render; generating initial iframe refresh/load-timeout patterns."      # Specific tasks where AI was most valuable
ai_hindered: "Occasionally suggested overly complex state management; needed manual refinement to keep render fully transparent when unconfigured and to avoid swapping in broken iframes."         # Situations where AI suggestions were incorrect or unhelpful

# Top 3 Improvements — what would most improve TelemetryOS development?
top_improvements:
  - "Provide a first-party iframe/embed component (with safe defaults: sandbox, timeout, swap-on-load, refresh interval)."
  - "Improve docs and examples for createUseInstanceStoreState() tuple usage + validation patterns in Settings UIs."
  - "Add guidance/docs for external dashboard embedding in signage (CSP, network failures, auth limitations, and recommended UX fallbacks)."


# Additional Comments (optional)
comments: " Solid minimal implementation with clear separation of concerns:
  persisted settings in store.ts, URL building/validation in utils/powerbi.ts, and two-route app structure (/render, /settings).
  Render uses a hidden offscreen wrapper to pre-load and only swaps the iframe into view on load, plus a 20s load timeout;
  however, the render view stays blank/transparent on failure (no user-visible error), and iframe sandbox/security attributes
  are not set (worth adding best-practice defaults for untrusted embeds). :contentReference[oaicite:18]{index=18}"
```
