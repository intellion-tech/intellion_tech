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

Phase 15 is complete. The homepage contains only the robot hero, About introduction, program explorer, institutional partnership overview, final demonstration CTA and footer. The original robot moves from the activation chamber into About on desktop. The lab transformation and its exclusive code were removed.

The homepage program explorer has a separate compact layout and shares the four models with the curriculum page. The hero supports manual replay and a brief return greeting. Keep the local activation render for browsers without WebGL and the short greeting for phones. Do not autoplay motion when reduced motion is enabled.

The six live viewers share [useWebGLScene](src/components/three/use-webgl-scene.ts) and [SceneCanvas](src/components/three/scene-canvas.tsx). Keep viewer controls outside the scene so they survive WebGL recovery. Next.js retains hidden routes, so release the canvas when the page is hidden by React Activity. Use Next.js Link for in-page navigation to preserve browser history when switching routes.

The dedicated `/about` page now covers the company story, mission, vision, values, educational philosophy and leadership. Its interactive AI processor is separate from the homepage robot. The About hero and mission use the school-specific wording supplied in Phase 11, while the story reflects the wider institutional audience. Leadership roles come from the user. Use only supplied profile details and portraits. The homepage keeps its short introduction and robot transition. The detailed curriculum and interactive learning journey are on `/programs` and `/programs#learning-journey`. Responsibilities, six steps and partnership questions are on `/for-institutions`. The dedicated school partnership page is at `/for-schools`. It replaces the old 308 redirect. Both pages use the shared animated diagram and have a `#questions` anchor.

The [school partnership content](src/data/school-partnership.ts) describes weekly training on an agreed timetable. Fee collection is mentioned only as a school responsibility under agreement. Keep amounts, percentages and agreement details private. The school demonstration CTA opens `/contact?request=school-demonstration` with Both AI and Robotics and an editable demonstration message selected. The consultation CTA opens `/contact` with those fields blank. Both start with School and allow other institution types.

The [contact page](src/app/contact/page.tsx) collects institution details and approximate student count, a staff contact, training preferences and permission to follow up. The date and additional requirements are optional. Dates are preferences, never confirmed appointments. Avoid individual student details. Keep public contact and social details empty until verified.

The [Server Action](src/app/contact/actions.ts) shares validation with the form. The linked app uses Neon PostgreSQL when `INTELLION_ENQUIRY_MODE=neon`. Keep `DATABASE_URL` server-only and apply [the enquiry migration](db/migrations/001_school_enquiries.sql) to any branch the app uses. The database constraint handles duplicate submissions across app processes. Rate limiting remains per process. Local and synthetic modes still use the [private JSON inbox](src/app/contact/storage.ts), and previous records remain there. Keep `.enquiries/` outside public assets and version control. Review records manually as there is no automated notification or deletion job.

The program overview at `/programs` combines a three-model viewer, classroom examples, the original five-stage learning journey and suggested learning levels. The overview description uses the requested school-specific wording. The subject guides at `/programs/ai`, `/programs/robotics` and `/programs/stem` link to institutional enquiries. Keep curriculum examples and suggested levels editable in [curriculum.ts](src/data/curriculum.ts). Treat them as illustrative and avoid claims about confirmed grade levels, fees, course lengths or certifications.

The [Innovation exhibition](src/app/innovation/page.tsx) at `/innovation` presents three illustrative educational examples, a robot car, a robotic arm and an automated traffic light system. The hero uses a local one-shot assembly render. The interactive viewer loads one WebGL canvas on demand and falls back to assembled and exploded renders when needed. The car shares its wheels and ultrasonic transducers with the Phase 9 rover. Keep verified company work separate from the demos. Only add verified entries and approved imagery to `verifiedProjects` in [exhibition.ts](src/data/exhibition.ts).

The [privacy page](src/app/privacy/page.tsx) describes the current enquiry flow, session storage and outstanding company confirmations. Keep it aligned with storage and delivery changes. See [PROGRESS.md](PROGRESS.md) for the current checkpoint.
