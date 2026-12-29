# Intellion Tech — Project Context

## Project

Intellion Tech is an educational technology company that partners with educational institutions to deliver practical artificial intelligence and robotics training through dedicated trainers, structured curricula and hands-on learning experiences.

## Company and Business Model

- The B2B audience includes schools, colleges, universities, educational academies and other educational institutions.
- Institutions provide existing learning facilities, including suitable computer laboratories, and coordinate participating students.
- Intellion Tech provides trainers, structured curricula, robotics equipment and training management. It monitors student progress and manages the LMS internally.
- Each institution agrees on scheduling, session frequency and commercial arrangements individually. Keep commercial details private.
- Address institutional leaders, administrators and academic teams. Do not imply that specific institutions are clients.

## Mission

Prepare students for a better future through practical technology education.

## Creative Direction

**Approved theme: Future Horizon.** Phase 10 refined the palette and kept the original font families and procedural robot.

Create a distinctive, premium, futuristic and informative website with cinematic 3D experiences and an original visual identity. Take inspiration from Apple's product storytelling, NVIDIA's technological sophistication and award-winning interactive websites without copying their designs.

3D must serve the story and user understanding through purposeful interactions.

## Colour Palette

| Colour | Hex |
| --- | --- |
| Midnight Ocean | `#071528` |
| Electric Blue | `#2962FF` |
| Digital Cyan | `#22D3EE` |
| Sunrise Orange | `#FF8533` |
| Warm Amber | `#FFB547` |
| Polar White | `#F8FAFC` |
| Mist Blue | `#EAF3FF` |
| Secondary Text | `#475569` |

## Typography

- **Sora** for headings.
- **Inter** for body text.
- **IBM Plex Mono** for technical labels.

The layout preloads [three local WOFF2 subsets](src/app/fonts/README.md) with the original weight ranges. Check character coverage when adding languages or symbols.

## Design Rules

- Maintain visual consistency across every page.
- Give each section a distinctive composition.
- Use Midnight Ocean for the robot story, invitation and footer, Polar White for programs, and Mist Blue for institutional partnerships. Keep the floating navigation white.
- Avoid generic AI-generated website layouts.
- Avoid repetitive card grids.
- Avoid excessive gradients and glassmorphism.
- Avoid unnecessary glowing borders.
- Do not use green as a theme colour.
- Maintain generous whitespace and readable typography.
- Prioritize informative content.
- Use purposeful 3D interactions.
- Use original, professional website content.
- Do not use emojis as website icons.
- Maintain a responsive and accessible design.

## Content and Commercial Boundaries

- Do not fabricate achievements, partnerships, statistics, testimonials or certifications.
- Do not display confidential commercial arrangements.
- Do not include direct student purchasing.
- Keep messaging focused on institutional partnerships and practical learning.
- Use only approved company media in the Gallery. Confirm both institutional and appropriate guardian permission before adding any photograph of an identifiable student. Omit names and personal details. Only include dates, locations and activity categories when confirmed.

## Available Integrations

Use these wherever available and relevant:

- Context7 MCP
- 21st.dev Magic MCP
- shadcn MCP
- Playwright MCP
- Chrome DevTools MCP

Use free resources only.

## Permanent Development Rules

1. Read `PROJECT_CONTEXT.md` and `PROGRESS.md` before starting every phase.
2. Work in controlled phases and complete only the requested phase.
3. Preserve previous approved work.
4. Never push anything to GitHub.
5. Never deploy without explicit approval.
6. Never expose API keys.
7. Do not introduce paid dependencies.
8. Do not delete unrelated existing files.
9. Do not replace working functionality unnecessarily.
10. Maintain responsive and accessible design.
11. Test every completed phase and fix errors introduced during development.
12. Update `PROGRESS.md` with completed work, verification and the current checkpoint.
13. Stop after each checkpoint and wait for the next instruction.

## Current Status

The [Gallery](src/app/gallery/page.tsx) at `/gallery` sits between For Institutions and Innovation in the shared navigation and footer. Edit [the photo catalogue](src/data/gallery.ts) to update the featured photo, captions, alternative text, filters and optional location and date fields. Approved originals live in [public/images/gallery](public/images/gallery). The initial set contains 13 supplied exhibition photos. Permission was confirmed for all five images showing identifiable students. Training and AI show empty states until relevant photos are available. The social preview uses the existing company mascot.

Phase 18 covers local performance, defensive security and enquiry reliability. See [PERFORMANCE_SECURITY_REPORT.md](PERFORMANCE_SECURITY_REPORT.md) for measurements, the restricted writer configuration tested locally and the outstanding hosted database checks. No hosted database change was made during this audit.

For mobile performance, keep [partnership styles](src/app/for-institutions/partnership.css) scoped to that route, classroom photos near the viewport and journey posters lazy. The mobile menu uses a native modal dialog. [Next configuration](next.config.ts) generates Brotli copies of production JS and CSS chunks for self-hosting. Preserve the original files and the adjacent `.br` files together when packaging an existing build. Development and Vercel builds use the platform defaults for compression. Recheck mobile Lighthouse results after changing chunk boundaries, fonts or image sizes.

Phase 17 adds technical SEO and a Search Console handoff. See [SEO_REPORT.md](SEO_REPORT.md) for canonical origin and indexing configuration. The homepage contains only the robot hero, About introduction, program explorer, institutional partnership overview, final demonstration CTA and footer. The original robot moves from the activation chamber into About on desktop. The lab transformation and its exclusive code were removed.

CSS starts the page entrances. [EditorialMotion](src/components/layout/editorial-motion.tsx) coordinates scroll reveals and optional view transitions. Desktop motion loads GSAP on demand. Phones use a responsive robot poster and a shorter entrance. Keep native navigation history and anchor targets intact. Use CSS layout to centre the hero independently of animation transforms so resizing across breakpoints resets cleanly.

The homepage program explorer has a separate compact layout and shares the four models with the curriculum page. The hero supports manual replay and a brief return greeting. Keep the local activation render for browsers without WebGL and the short greeting for phones. Do not autoplay motion when reduced motion is enabled.

Devices reporting Save-Data or at most 2 GB of memory get illustrated alternatives. The six live viewers share [useWebGLScene](src/components/three/use-webgl-scene.ts) and [SceneCanvas](src/components/three/scene-canvas.tsx). Keep viewer controls outside the scene so they survive WebGL recovery. Next.js retains hidden routes, so release the canvas when the page is hidden by React Activity. Use Next.js Link for in-page navigation to preserve browser history when switching routes.

The dedicated `/about` page now covers the company story, mission, vision, values, educational philosophy and leadership. Its interactive AI processor is separate from the homepage robot. The About introduction describes the institutional audience in Pakistan. Leadership roles come from the user. Use only supplied profile details and portraits. The homepage keeps its short introduction and robot transition. The detailed curriculum and interactive learning journey are on `/programs` and `/programs#learning-journey`. Responsibilities, six steps and partnership questions are on `/for-institutions`. The former `/for-schools` route permanently redirects to `/for-institutions`. The destination retains the `#partnership-model` and `#questions` anchors.

The [school partnership content](src/data/school-partnership.ts) describes weekly training on an agreed timetable. Fee collection is mentioned only as a school responsibility under agreement. Keep amounts, percentages and agreement details private. The school demonstration CTA opens `/contact?request=school-demonstration` with Both AI and Robotics and an editable demonstration message selected. The consultation CTA opens `/contact` with those fields blank. Both start with School and allow other institution types.

The [contact page](src/app/contact/page.tsx) collects institution details and approximate student count, a staff contact, training preferences and permission to follow up. The date and additional requirements are optional. Dates are preferences, never confirmed appointments. Avoid individual student details. Keep public contact and social details empty until verified.

The [Server Action](src/app/contact/actions.ts) shares validation with the form. The linked app uses Neon PostgreSQL when `INTELLION_ENQUIRY_MODE=neon`. Production requires an explicit storage mode. Keep `DATABASE_URL` server-only. The [initial migration](db/migrations/001_school_enquiries.sql) defines `public.intellion_school_enquiries` and its daily duplicate constraint. The [second migration](db/migrations/002_enquiry_limits.sql) adds shared write limits to that table. Until it is applied on a given branch, request throttling there remains per process. Test migrations in order on an isolated development database before any approved rollout. Local and synthetic modes still use the [private JSON inbox](src/app/contact/storage.ts), and previous records remain there. Keep `.enquiries/` outside public assets and version control. Review records manually as there is no automated notification or deletion job.

The program overview at `/programs` combines a three-model viewer, classroom examples, the original five-stage learning journey and suggested learning levels. The overview introduces the program areas for educational institutions in Pakistan. The subject guides at `/programs/ai`, `/programs/robotics` and `/programs/electronics` link to institutional enquiries. The previous `/programs/stem` URL permanently redirects to the Coding and Electronics guide. Keep curriculum examples and suggested levels editable in [curriculum.ts](src/data/curriculum.ts). Treat them as illustrative and avoid claims about confirmed grade levels, fees, course lengths or certifications.

Artificial Intelligence and Robotics are the two core programs. The Other Trainings section follows them on `/programs` and links to the Coding and Electronics guide and the dedicated [Other Trainings page](src/app/programs/other-trainings/page.tsx). Coding and Electronics and Other Trainings are separate entries in both Programs menus. FPGA and Digital Logic and Computer Vision appear as illustrative topics with classroom examples on `/programs/other-trainings`. Update their availability only when the company confirms an offering.

The [Innovation exhibition](src/app/innovation/page.tsx) at `/innovation` presents three illustrative educational examples, a robot car, a robotic arm and an automated traffic light system. The hero uses a local one-shot assembly render on larger displays and a lightweight rover image on phones and for reduced motion. The interactive viewer loads one WebGL canvas on demand and falls back to assembled and exploded renders when needed. The car shares its wheels and ultrasonic transducers with the Phase 9 rover. Keep verified company work separate from the demos. Only add verified entries and approved imagery to `verifiedProjects` in [exhibition.ts](src/data/exhibition.ts).

The [privacy page](src/app/privacy/page.tsx) describes the enquiry flow, session storage, manual retention and the approved contact address for privacy requests. Keep it aligned with storage and delivery changes. See [PROGRESS.md](PROGRESS.md) for the current checkpoint.
