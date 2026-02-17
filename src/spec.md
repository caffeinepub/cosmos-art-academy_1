# Specification

## Summary
**Goal:** Build a single-page promotional landing page for Cosmos Art Academy’s online kids art class with clear sections, navigation, a demo-class booking flow, and a consistent kid-friendly theme.

**Planned changes:**
- Create a single-page layout with header navigation/anchors and sections: Hero/CTA, Benefits, Testimonials, Student Works (gallery + lightbox), Teacher Qualifications, Existing Students Locations, Contact, plus a lower-page CTA.
- Add the Benefits section with the exact 8 requested bullet points in English.
- Add a Testimonials section with multiple parent and student testimonial cards (name, role label, short quote).
- Add a Student Works gallery (≥6 images) as static assets with a larger-view dialog/lightbox.
- Add “Book now for a free demo class” CTA in the hero and near the bottom; implement a booking form with basic validation and success state.
- Implement backend (single Motoko actor) storage for booking requests: create/update method with timestamp and a query method to list submissions for verification/testing.
- Add a Teacher Qualifications section including all provided credentials, mediums/techniques list, awards, education, experience, and teaching approach (English).
- Add an Existing Students section stating reach: “Across India and abroad (USA, UK, Sweden, Australia)”.
- Add a Contact section with clickable mailto for cosmos.artacademy@gmail.com, clickable WhatsApp link for +91 9434979784, and Instagram link for cosmos.artacademy.
- Apply a coherent, distinctive visual theme suitable for a kids online art class (not primarily blue/purple) with consistent typography, spacing, and component styling.
- Add generated static images (hero + student gallery) under `frontend/public/assets/generated` and render them in the Hero and Student Works sections.

**User-visible outcome:** Visitors can scroll and navigate through a complete landing page, view student artwork in a larger modal, read benefits/testimonials/teacher info, see student locations, contact via email/WhatsApp/Instagram, and submit a “free demo class” booking request that is saved and can be listed for verification.
