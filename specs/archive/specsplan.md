# Passy Implementation Orchestration Plan

This plan follows the specifications defined in the `specs/` directory to build the Passy AI Baby Shower Planning ecosystem.

## Specialized Roles
- **Backend Engineer (`backend`):** Handles Supabase setup, database schema, and Edge Functions.
- **Frontend Engineer (`frontend`):** Implements the Glassmorphism design system and UI components.
- **Mobile Engineer (`mobile`):** Configures Capacitor and native mobile features.
- **AI Specialist (`ai`):** Implements Gemini integration and prompt engineering.
- **Fullstack Developer (`dev`):** Builds the core business logic and feature modules.
- **Growth Engineer (`growth`):** Handles monetization and referral logic.

## Task Breakdown & Dependencies

### Phase 1: Foundation (Implementation)
1. **supabase_impl**: Implement PostgreSQL schema and RLS in Supabase.
   - Assigned to: `backend`
   - Depends on: (None - using `specs/supabase_schema.sql`)
2. **ui_impl**: Configure Tailwind CSS and create Glassmorphism component library.
   - Assigned to: `frontend`
   - Depends on: (None - using `specs/ui_design_system.md`)
3. **mobile_impl**: Set up Capacitor wrapper for the Next.js application.
   - Assigned to: `mobile`
   - Depends on: (None - using `specs/mobile_strategy.md`)

### Phase 2: Core & AI (Implementation)
4. **ai_impl**: Develop Supabase Edge Functions for Gemini and Imagen.
   - Assigned to: `ai`
   - Depends on: `supabase_impl`
5. **core_modules_impl**: Build Budget, RSVP, and Task Management modules.
   - Assigned to: `dev`
   - Depends on: `supabase_impl`, `ui_impl`
6. **theme_assistant_impl**: Implement chat-driven theme generation and mood boards.
   - Assigned to: `ai`, `frontend`
   - Depends on: `ui_impl`, `ai_impl`
7. **monetization_impl**: Stripe integration and referral engine logic.
   - Assigned to: `growth`
   - Depends on: `supabase_impl`
