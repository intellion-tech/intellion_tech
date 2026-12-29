# Intellion Tech — Development Progress

## Current Checkpoint

**Other Trainings page and Programs dropdown complete.**

- The desktop and mobile Programs menus list Coding and Electronics and Other Trainings as separate items. Coding and Electronics matches the title of the guide at `/programs/electronics`.
- Added `/programs/other-trainings` with illustrative examples for FPGA and Digital Logic and Computer Vision. The Programs overview links to the new page and retains its supporting topic summaries.
- Verified the five menu items in order, keyboard navigation, topic content and responsive layout at 320, 390, 1024 and 1440 pixels. Axe reported no violations in the tested WCAG A and AA checks. Checked the canonical URL and sitemap entry.
- TypeScript, ESLint, production build and all eight enquiry tests passed.

## Program terminology update

**Removed STEM wording from the website.**

- The Programs overview and homepage describe Electronics as a supporting topic. The Coding and Electronics guide moved to `/programs/electronics`, with a permanent redirect from its old URL.
- Updated navigation, model labels, internal links, search metadata and the sitemap. The Programs overview and Electronics guide use the existing brand preview image in place of the two outdated share images.
- Verified the redirect, sitemap, links, and absence of STEM wording on all 11 public pages. Checked the Electronics selector and guide layout in Chrome at 320, 390, 1024 and 1440 pixels. TypeScript, ESLint and the production build passed locally.

## Other Trainings update

**Other Trainings added to Programs.**

- Added Programming, Electronics and STEM, FPGA and Digital Logic, and Computer Vision under Other Trainings, immediately after the two core programs. Programming and Electronics and STEM remain supporting areas. FPGA and Digital Logic and Computer Vision are labelled as illustrative topics pending confirmation of availability.
- Preserved the AI and Robotics classroom demos, the Coding and STEM guide link, and the rest of the Programs page. Verified the section order, topic labels, guide links and keyboard controls in Chrome at 320, 390, 768 and 1440 pixels. Axe reported no violations in the tested WCAG A and AA checks.
- The production build, TypeScript, ESLint and all eight enquiry tests passed locally. No push or deployment.

## Website audit fixes

- Removed the on-page classroom photo credits from Home and About. The photo source and license are recorded in the asset table below.
- Simplified section labels across the site. Topic labels use sentence case and a short orange accent. Removed decorative section numbers and labels that repeated their headings.
- Updated Contact and About to address all institution types. The contact form asks visitors to choose their institution type and preserves the preselected school for old school demonstration links.
- Published the approved company email on Contact, in the footer and in the Privacy Policy. The policy explains how to request access, correction or deletion and reflects the current manual retention practice.
- The Gallery shows categories with photos, and the homepage shows the robot poster while the 3D scene loads. A slow scene releases the homepage intro after 1.2 seconds.
- Enabled the production Vercel indexing setting. Preview and development builds keep their existing indexing restrictions.
- Added optional enquiry alerts through Resend. Set a production `RESEND_API_KEY` and `ENQUIRY_ALERT_FROM` with a verified sender. The alert goes to the company email after a new enquiry is stored and contains no submission details. Delivery failures are recorded in Vercel logs, and the enquiry remains in Neon for review.
- Verified the updated form and saved synthetic enquiries in desktop and mobile Chrome. Checked the legacy school link, gallery filters, public email and robot poster while scripts were delayed. The production build, ESLint and eight enquiry tests passed. The email request was checked against a simulated provider.

## Gallery — Exhibition photography

- Added Gallery between For Institutions and Innovation in the desktop menu, mobile menu and footer. Included page metadata, breadcrumbs and a sitemap entry.
- Added the 13 supplied exhibition photos. The user confirmed the event setting and both institutional and guardian permissions for all five photos with identifiable students. Captions and descriptions omit names, dates and locations. The page includes a permission note.
- Added responsive thumbnails and a full-screen viewer with previous, next and close controls. Arrow keys, Home, End and Escape work within the selected collection. Focus returns to the opener. All and Events show 13 photos, Projects shows eight and Robotics shows four. Training and AI have empty states.
- Verified in local Chrome with Playwright at ten widths from 320 to 1920 px. Checked navigation order, responsive layout, filters, image decoding, keyboard and emulated touch controls, reduced motion and the sitemap. Axe reported no violations for the gallery, empty state or viewer on desktop or emulated mobile.
- TypeScript, ESLint, all eight enquiry tests and the production build passed. The previous Lighthouse results cover only the ten routes measured before this addition.

## Phase 18 follow-up — Mobile loading performance

- Reduced initial font, script and image transfers. The two homepage robots share responsive AVIF stills. The interactive 3D models, animation timelines and WebP gestures are unchanged. Self-hosted production builds now include Brotli-compressed JS and CSS alongside their original files.
- Three local Lighthouse runs per page measured median LCP from 1.969 to 2.441 seconds. Home improved from 3.30 to 2.392 seconds. The first homepage run took 2.592 seconds, the only miss among 30 visits. Median performance scores were 98–99. Accessibility, best practices and SEO scored 100 on every run.
- Verified phone, tablet and desktop entrances, six live 3D scenes, motion and navigation controls, classroom photos with JavaScript disabled, all five mobile journey stages, reduced motion and image failure recovery. The production build, TypeScript, ESLint, eight enquiry tests, compression checks and desktop/mobile axe checks passed.
- See the [performance report](PERFORMANCE_SECURITY_REPORT.md#mobile-retest) and [30 Lighthouse results](docs/mobile-lighthouse.csv). These are local lab measurements. Real-device and field performance remain unverified. No push or deployment.

## Phase 18 — Performance, defensive security and database quality

- Optimized robot geometry and shared finishes, program shadows, chip textures, scene visibility, mobile entrances, image formats, font loading and the desktop Programs menu. Removed three unused dependencies. Chrome verified all six WebGL scenes, manual pause and resume, route cleanup, context restoration and illustrated fallbacks.
- Added explicit production storage configuration, stronger validation and focus handling, a 32 KiB action limit, security headers, bounded Neon requests and insert confirmation without inbox read access. [Migration 002](db/migrations/002_enquiry_limits.sql) adds rate limits across workers to the existing `public.intellion_school_enquiries` table.
- Tested the Server Action and Neon driver with a local transport to isolated PostgreSQL 19. All 133 synthetic rows had distinct fingerprints and consent. Concurrent retries produced one row. Tested unavailable storage, interrupted requests, oversized bodies, reused contact details and restricted writer permissions. No hosted branch or real enquiry was accessed. Review the runtime role and migration on a development branch before any approved rollout.
- The initial mobile Lighthouse audit measured 91–98 performance and 100 accessibility, best practices and SEO across all ten public pages. Homepage transfer fell about 60% and median LCP improved from the 7.18 s baseline to 3.30 s. Nine pages exceeded 2.5 s before the mobile follow-up. Separate scripted sessions measured 80 ms INP on Home and Contact. These results are local lab measurements.
- TypeScript, ESLint, eight enquiry tests, production build, dependency audit and desktop/mobile axe checks passed. See [PERFORMANCE_SECURITY_REPORT.md](PERFORMANCE_SECURITY_REPORT.md) for route measurements, test scope, limitations and follow-up. No push or deployment.

## Phase 17 — Technical SEO and search optimization

- Added unique metadata, canonical URLs and branded sharing cards across ten public routes, with Organization, WebSite, BreadcrumbList and Service structured data. Updated on-page descriptions to reflect practical AI, robotics and STEM education for educational institutions in Pakistan.
- Centralized indexing policy, added a generated sitemap and robots.txt, and created a branded 404. The former school partnership URL now returns a 308 to the institutional partnership page. Moved useful school partnership FAQ material to the destination and updated internal links.
- Chrome verified all ten routes with JavaScript and WebGL disabled, including metadata, JSON-LD syntax, 29 unique internal links, social assets, the legacy redirect and the 404. Verified indexable and Vercel preview build settings and the development noindex header.
- Production build, TypeScript, ESLint and all five isolated enquiry tests passed. Configuration and Search Console steps are in [SEO_REPORT.md](SEO_REPORT.md).

## Phase 16 — Creative refinement and motion

- Reviewed the existing pages and studied the reference on desktop and phone. Retained the original robot geometry, the six homepage sections and the Future Horizon palette. The program journey, partnership FAQs and exhibition remain on dedicated routes.
- Refined typography, section spacing, classroom photography, buttons and the institutional FAQ. The floating header has a sliding current-page indicator and an updated touch menu. Leadership groups now follow a consistent heading hierarchy.
- The robot uses a local frame clock for blinking and breathing, follows the cursor across the hero, and settles after waving. Adjusted reflections, contact shadows and portal lighting. Fixed a breakpoint change that could leave desktop animation offsets on the phone layout.
- Shared GSAP motion covers title entrances, image masks, staggered content and desktop parallax. Production navigation uses Next.js links and progressive view transitions in supporting browsers. The existing development-only document navigation workaround remains. Native scrolling, history restoration, reduced motion and lighter phone and WebGL fallback presentations are preserved.
- Captured before and after full pages for all 11 public routes at 1440 × 900, 768 × 1024 and 390 × 844 with reduced motion. All 33 production views returned HTTP 200 without horizontal overflow. Baselines came from the development server and can include its debug indicator. Separate WebGL frames show activation, assembly, greeting, headline reveal and the scroll into About.
- Chrome and Playwright checks covered replay, skipping, pause and resume, reverse scrolling, model selection, the journey controls, the exhibition, FAQ and keyboard and touch navigation. Verified production transitions within one document and Back returning to the previous scroll position. Axe reported no WCAG 2.0/2.1 A or AA violations in the tested desktop and narrow layouts. These checks used browser emulation and software WebGL, not physical-device performance measurements.
- TypeScript, ESLint, production build and five isolated enquiry tests passed. Neon integration and configuration were preserved. No live enquiry was submitted during this phase.

## Earlier project setup

- Local Git repository initialized on `main` and linked to `origin` at `https://github.com/intellion-tech/intellion_tech.git`. The remote had no branches at connection time. No commits or pushes were performed.
- Environment files, private enquiry records, Neon local configuration, build output and dependencies are excluded by `.gitignore`.
- Local preview currently responds with HTTP 200 at `http://localhost:3000`.

## Vercel production deployment

- Deployed commit `020185b` to the existing Vercel Hobby project `intellion-tech/intellion-tech`. Production URL: `https://www.intellion.tech`; deployment URL: `https://intellion-tech-2650yh23f-intellion-tech.vercel.app`.
- Production uses `INTELLION_ENQUIRY_MODE=neon` and a sensitive `DATABASE_URL` from the pooled connection of Neon project `super-leaf-09807798`, branch `production`. Direct Neon connectivity and the enquiry table were verified; no synthetic enquiry was added to the live database.
- All 11 public routes returned HTTP 200 on `https://www.intellion.tech`. HTTP redirects to HTTPS, HTTPS returns 200, the homepage rendered correctly in Chrome, and no console warnings or errors were reported.
- Hostinger DNS now has both required apex A records (`216.198.79.1` and `64.29.17.1`) and `www` CNAME `9a5b194149937c53.vercel-dns-017.com`; the old `2.57.91.91` and `www → intellion.tech` records were removed. Nameservers were left unchanged. Vercel domain verification passed, `https://intellion.tech` redirects to `https://www.intellion.tech/` with HTTP 200, and both HTTPS endpoints work.
- Vercel's GitHub App does not yet have access to `intellion-tech/intellion_tech`, so the project currently has no Git repository connection. Install the app for that repository and run `vercel git connect` to enable automatic deployments on pushes. The initial production deployment was made with Vercel CLI.
- The local directory is linked to the Vercel project through ignored `.vercel` configuration. Environment secrets were not printed or committed.

## Leadership portraits — deployed

- Added the user-supplied avatar to Muhammad Abdullah's `CEO and Founder` entry using `public/images/team/muhammad-abdullah-ceo.png`. Added a separate copy at `public/images/team/muhammad-tayyab-director.png` for Muhammad Tayyab's `Director and Founder` entry; the Director uses the same supplied avatar temporarily because no separate Director photo was provided.
- Replaced the small text-only leadership list with full-width portrait cards matching the Advisor & Legal Team card grid, dimensions and responsive rules. Images use `object-fit: contain` on a white background so the complete avatar remains visible.
- Browser verification confirmed CEO, Director and Advisor portrait containers matched exactly: `397.05 × 283.59px` at 1440px and `440 × 309.84px` in the narrow check, with zero horizontal overflow and no browser errors.
- TypeScript, ESLint, all five enquiry tests and the production build passed. The changes were pushed in commit `1376082` and deployed in production deployment `https://intellion-tech-k53ivvr3q-intellion-tech.vercel.app`. Vercel's authenticated deployment check confirmed `/about` and both portrait files return HTTP 200. Public-domain browser verification on `https://www.intellion.tech/about` confirmed both executive images load, portrait dimensions match the Advisor cards (`397.05 × 283.59px`), horizontal overflow is zero and there are no console errors.

## Neon enquiry storage

- The workspace is linked to the `production` branch of Neon project `super-leaf-09807798`. The local app uses `INTELLION_ENQUIRY_MODE=neon` and the private `DATABASE_URL` in `.env.local`.
- Applied [the database migration](db/migrations/001_school_enquiries.sql). The [Neon storage adapter](src/app/contact/neon-storage.ts) saves new enquiries with parameterized SQL and uses a database constraint to handle same-day duplicates.
- Submitted one labeled synthetic school enquiry through `/contact` and independently verified exactly one matching row, including program choice and consent. The synthetic record remains in the database. Existing local records were left in the private file inbox.
- TypeScript, ESLint and all five enquiry regression tests passed. The app was tested locally using the linked Neon database.

## Phase 15 — Contact and school enquiries

- [Contact](src/app/contact/page.tsx) now includes the original mascot’s short wave, a reduced-motion greeting and a responsive three-step form. The school demonstration link preselects both programs and an editable message. The institutional dropdown still supports schools, colleges, universities, academies and other institutions.
- [Shared validation](src/app/contact/enquiry.ts) checks contact and institution details, a total student count, program choice, optional date and message, and mandatory consent. The UI focuses invalid fields, preserves entries through Back and errors, locks while saving and announces the receipt only after storage. No student-level fields or real bookings.
- [The Server Action](src/app/contact/actions.ts) uses a honeypot, 120 requests per minute per process, and five valid attempts per email or phone per 15 minutes. Contact counters use hashed keys and reset with the process. [Private JSON storage](src/app/contact/storage.ts) rejects identical normalized enquiries on the same UTC day, including concurrent retries.
- The server-only `INTELLION_ENQUIRY_MODE` defaults to `local` and saves to `.enquiries/`. Invalid settings fail closed. Run `INTELLION_ENQUIRY_MODE=synthetic npm run dev` locally to accept only test addresses ending in `.test` and write to `.enquiries/synthetic/`. Use synthetic details for every field. No external credentials, new packages, database or outgoing delivery are involved. Real operation requires a persistent writable filesystem with hard-link support and manual review of records.
- [Privacy](src/app/privacy/page.tsx) now covers the data flow and homepage session flag. Confirm company and privacy contact details, retention, requests to access or remove data, hosting and backups. No unverified contact details were published.
- All five `npm run test:enquiry` checks passed with synthetic fixtures in isolated directories, including invalid inputs, consent, spam, configuration and write failures, private file permissions, simultaneous duplicate requests and rate limits. TypeScript, ESLint and production build passed. The mode variable was absent from the production browser bundle.
- Tested the local production build in the in-app browser at desktop, tablet and phone sizes including 1440, 1366, 768, 390 and 320 pixels wide. Fixed a small-screen mascot overlap. Verified a synthetic mobile submission, validation and focus, the school CTA defaults, alternate institution labels, the greeting, privacy navigation and the busy state. A non-test address using the reserved `.invalid` domain produced an alert. Back preserved entries and a corrected synthetic retry saved successfully. No real external messages were sent.

## Phase 14 follow-up — Chrome rendering and navigation

- Subsequent diagnostics from the affected Chrome session showed live drawing beyond 30 seconds and navigation to About. Removed temporary browser reporting. Development uses full document links between pages to avoid interrupted hot updates. Production retains Next.js navigation. The fallback supports another attempt to start 3D.


- Chrome reproduced a permanent fallback after a simulated WebGL loss. Six viewers now share [scene lifecycle handling](src/components/three/use-webgl-scene.ts) and [a canvas wrapper](src/components/three/scene-canvas.tsx). They keep the canvas through context loss, release the scene while the context is unavailable and rebuild its contents on restoration. Existing illustrations remain available when WebGL cannot run.
- React Three Fiber owns the draw loop and renderer disposal. Hidden tabs suspend drawing, and leaving a cached Next.js route removes its canvas. A successful WebGL check is shared across viewers. The robot uses smaller reflection and shadow maps and a maximum pixel ratio of 1.25. Its model and animation sequence are unchanged.
- Fixed stale Programs menus on desktop and mobile. Replaced native in-page links with Next.js links after reproducing Chrome Back restoring the address but leaving Contact visible. Checked the correct page and section after Back from Contact on Home, Programs, About and Innovation. The header now queues at most one scroll update per frame. Hit testing showed the Programs popup was closing when the canvas received clicks. No CSS layer changes were needed.
- Chrome checks covered forced context loss and restoration in all six viewers, pause and resume, three tab switches, reduced motion, mobile navigation, and desktop navigation without WebGL. The robot kept drawing over a 30-second sample with stable counts of buffers, programs, textures, framebuffers, renderbuffers and vertex arrays. This sample does not rule out driver-specific failures. The original spontaneous freeze did not occur in the clean test profile.
- All 11 public routes returned HTTP 200. TypeScript, ESLint and the production build passed. No new dependencies.

## Phase 14 — Interactive 3D Innovation Exhibition

- [Innovation](src/app/innovation/page.tsx) now includes the cinematic rover assembly, interactive exhibition, project-specific learning challenges, gallery and a school robotics CTA to `/contact`. The gallery links back to the viewer. All three projects are expressly illustrative. The separate verified collection in [exhibition.ts](src/data/exhibition.ts) is empty.
- [Procedural models](src/app/innovation/models.tsx) cover an autonomous car with a moving ultrasonic sensor, an articulated arm with a moving gripper, and a classroom intersection with timed signals. The rover shares the wheel and ultrasonic lens geometry from [Phase 9](src/components/three/journey-scene.tsx). The demonstration cycles through green, amber and all-red signal states. Green is used only for the functional traffic signal.
- The hero plays a one-shot, 50-frame local WebP rendered from the 3D car, lasting about 2.8 seconds. Reduced motion uses a still. [The live viewer](src/app/innovation/viewer.tsx) lazy-loads a single React Three Fiber canvas, limits pixel ratio to 1.5 and reuses it across projects. Local renders for all six assembled and exploded states support component exploration without WebGL. All artwork is original. No dependencies or external models were added.
- Chrome exercised all 15 numbered hotspots, the component lists, exploded views and reassembly, camera reset, mouse and touch rotation, keyboard controls, zoom, project switching, pause and resume, gallery links, the contact CTA, runtime reduced motion, unavailable WebGL and context loss. Confirmed the original Phase 9 sensor action and reset on `/programs`. Screenshot review led to changes to the initial sensor selection, dashed lines for concealed components and automatic separation for hidden electronics.
- Checked 1920 × 1080, 1440 × 900, 1366 × 768, 1024 × 768, 768 × 1024, 390 × 844 and 320 × 640 layouts. No page overflow. Selected axe-core WCAG checks found no violations at 1440, 768, 390 and 320 pixels. Device and touch checks used Chrome emulation, not physical phones.
- Local WebGL measurements showed no mounted canvas before the viewer approached the viewport and zero additional draw calls in paused and offscreen samples after settling. TypeScript, ESLint and the production build passed.

## Phase 13 — Dedicated school partnership page

- The new [For Schools page](src/app/for-schools/page.tsx) replaces the old redirect. The broader `/for-institutions` page stays available and links to the school page. The shared footer includes For Schools.
- The page includes an original [animated school and processor illustration](src/app/for-schools/campus.tsx), four interactive benefits, the [shared responsibility diagram](src/components/sections/institutional-partnership.tsx), a six-step timeline, six student skills illustrated through a rover project, ten native FAQ disclosures and the consultation CTA. The classroom photo is the existing credited illustration by Vanessa Loring. The removed lab transformation remains absent.
- [School partnership data](src/data/school-partnership.ts) follows the supplied business model. Weekly sessions are coordinated with the school. The school handles fee collection as agreed. No public pricing, percentages, confidential terms or guaranteed outcomes.
- The demonstration button opens the existing contact form with School and an editable demonstration request preselected. Schedule a Consultation opens the standard `/contact` route. The storage and delivery behaviour is unchanged. Testing did not submit an enquiry.
- Chrome checked widths of 320, 390, 768, 920, 1024, 1366, 1440 and 1920 pixels. Screenshots informed adjustments to the school illustration and the vertical timeline connector. No horizontal page overflow. Phone and tablet tests used emulation.
- Checked the four benefits, the diagram jump, all six steps forward and backward, desktop keyboard and previous/next controls, the mobile timeline, reduced motion, both contact paths and browser history. Switched the diagram jump to Next.js Link so Back restores the school page after a demonstration request. Chrome verified both partnership routes and the new local development URL.
- All ten FAQs opened and closed with keyboard and pointer input. Selected axe-core WCAG checks reported no violations with all FAQs closed or open at 320, 390, 768 and 1440 pixels. TypeScript, ESLint and production build passed. No new packages.


## Phase 12 — Training programs and curriculum

- [Programs](src/app/programs/page.tsx) now introduces both core programs, two supporting disciplines, the existing Phase 9 journey and three suggested learning levels. The hero uses a single [on-demand Three.js scene](src/app/programs/studio-scene.tsx) with the existing robot, network and microcontroller models. Visitors can focus on each object or see them together. The two interactive examples use fictional fruit measurements and a simulated rover stopping distance.
- [Artificial Intelligence](src/app/programs/ai/page.tsx), [Robotics](src/app/programs/robotics/page.tsx) and [Coding and STEM](src/app/programs/stem/page.tsx) replace the three placeholders. They feature rotating models, distinct curriculum layouts, activities, projects, skills, links between programs and partnership links to `/contact`. These pages share the editorial motion and footer used on About.
- Edit objectives, examples, projects, supporting areas, learning levels and demo data in [curriculum.ts](src/data/curriculum.ts). The suggested progression follows one sorting project from observation to a working machine. No grade bands, durations, prices or certification promises were added.
- The five-stage journey remains only at [the learning journey](src/components/sections/learning-journey.tsx) on `/programs#learning-journey`. The chapter number now reflects its position. The homepage composition and robot were preserved.
- Production Chrome checks covered the four routes at widths of 320, 390, 768, 920, 1024, 1366, 1440 and 1920 pixels. All routes returned HTTP 200. Screenshot review led to refinements to the mobile headline spacing and placement of the code symbol above the board. No horizontal page overflow. Selected axe-core WCAG checks found no violations across all four pages at 320, 390 and 1440 pixels.
- Tested pointer tilt, focus controls, subject rotation, reduced motion, blocked WebGL fallback, both sliders, curriculum navigation, all five journey actions in both directions, mobile menu links, inter-program links and the contact CTA. Rechecked Home and About. The hero registered zero additional WebGL draws over 600 ms after settling on desktop and mobile. A separate mobile run with 4× CPU throttling recorded no initial layout shift. These are local Chrome emulation checks, not measurements from physical devices.
- TypeScript, ESLint and the production build passed. No dependencies were added.

## Phase 11 — Dedicated About Us page

- [About Us](src/app/about/page.tsx) now uses the existing floating navigation, footer, fonts and Future Horizon palette. The homepage composition and robot experience remain unchanged.
- The About hero features an original [Three.js processor](src/app/about/chip-scene.tsx) with pointer tilt, assembly controls and animated circuit paths. On-demand rendering stops when the model settles. The two local WebP views were rendered from the same model and can be switched when WebGL is unavailable. Reduced motion skips entrance and tilt animations and makes state changes immediate.
- The story reuses the credited illustrative classroom photograph by Vanessa Loring. The hero and mission use the requested wording about schools. The story also addresses colleges, universities and academies. No dates, achievements or client names were added.
- The mission and vision split has expandable examples. Five illustrated values expand individually. The interactive rover example connects knowledge, experimentation and creation. The final partnership link opens `/contact`.
- The [leadership component](src/components/sections/leadership.tsx) lists Muhammad Abdullah as “CEO and Founder” and Muhammad Tayyab as “Director and Founder”. The user supplied both titles. No founder portraits or biographies were supplied.
- The user assigned the advisor and legal team roles. The three portraits, full names and professional details came from the supplied `Lawyers Description.docx`. Bilal Hassan Gondal and Muhammad Huzaifa Bashir have short biographies. Zain Ul Abideen Gondal’s entry provides only his professional titles. The source document, unrelated profiles and personal contact details are excluded from the website.
- Verified the production page in Chrome at 1920 × 1080, 1440 × 900, 1024 × 768, 768 × 1024, 390 × 844 and 320 × 640. Inspected the captures and refined portrait positions and small-screen hero spacing. No horizontal page overflow. Selected axe-core WCAG checks found no violations at 1440, 768, 390 and 320 pixels. Tested interactive controls, keyboard operation, navigation, the footer FAQ link and the contact CTA. The mobile and tablet checks used browser emulation.
- TypeScript, ESLint and the production build passed. No new packages were added.

## Institutional positioning update

- The company description, navigation, homepage, partnership page, footer, institutional demonstration CTA, accessibility labels, metadata and Organization / Service JSON-LD now address educational institutions. The audience includes schools, colleges, universities, educational academies and other educational institutions.
- [For Institutions](src/app/for-institutions/page.tsx) replaces the previous partnership URL. The [permanent redirect](next.config.ts) sends `/for-schools` to `/for-institutions` with HTTP 308. The six-step process and FAQ remain available.
- Institutions provide learning facilities and coordinate students. Intellion Tech supplies trainers, curricula, robotics equipment and training management. Scheduling and commercial arrangements are agreed individually.
- Replaced the Contact placeholder with an [institutional enquiry form](src/app/contact/enquiry-form.tsx). The [server action](src/app/contact/actions.ts) validates the five institution types and the contact fields. It saves private JSON records in the local server’s Git-ignored `.enquiries/` directory. No email recipient, external delivery or public contact information was added.
- Verified all ten page routes, the 308 redirect with query parameters and FAQ fragment, desktop and mobile navigation, six steps and form validation. Chrome tested 1920, 1440, 1366, 1024, 768, 390 and 320 pixel widths. Desktop and mobile test records were checked and removed from the inbox. Selected axe-core WCAG checks reported no violations on the partnership and contact pages at 1440 and 390 pixels. TypeScript, ESLint and the production build passed.
- The route and terminology audit covered application code, configuration, assets and documentation. Earlier checkpoints record previous versions and do not define current business terms. No push or deployment.

### Previous local updates

After Phase 10, the dedicated About Us page was cleared at the user's request. The homepage retains its short introduction and robot transition without the Learn More button. The navigation links and accessible page heading remain.

### Training programs and Chrome animation follow-up

- The homepage pairs four illustrated program selectors with a blue model viewer, a practical activity, and previous and next controls. Keyboard navigation and the separate detailed curriculum remain available. Homepage tab IDs are distinct from the ones on the cached programs route.
- The desktop viewer uses a pointer-responsive 3D model and instanced connections between neural network nodes. The mobile and reduced-motion layouts retain the lightweight illustrations.
- The first desktop visit plays the full robot introduction once per tab. Return visits include a brief wave. Replay intro uses the same WebGL canvas. Desktop browsers without WebGL can play a local recording rendered from the procedural robot in Chrome. Mobile uses the shorter wave. Reduced motion keeps the robot still until the visitor chooses Play animation.
- Verified the live scene and replay, pause and resume, skipping, blocked WebGL, reduced motion, keyboard selection and both program controls in local Chrome. Selected axe-core WCAG checks found no violations in the revised section. TypeScript, lint and the production build passed. These checks do not establish the graphics settings in the visitor's Chrome profile.

## Phase 10 — Complete homepage creative redesign

The [homepage](src/app/page.tsx) now contains the cinematic hero, short About story, interactive programs, institutional partnership illustration, demonstration invitation and footer. The existing App Router, fonts, robot model, portal geometry, program models, keyboard controls and learning journey were retained. No purchases, packages, backend changes, pushes or deployments.

### Design and interaction

- Inspected [Ingrobo](https://ingrobo.com/) in Chrome at 1440 × 900 and 390 × 844. Captured the opening and eight scroll positions per viewport for local reference. The floating silhouette, staged type, changes of scale and contrast between sections informed the direction. Intellion uses original artwork, code, wording and 3D assets.
- The [shared palette](src/config/horizon.ts) and [responsive styles](src/app/horizon.css) implement the refined Future Horizon identity. The white [navigation island](src/components/layout/site-header.tsx) compacts on scroll and keeps the existing accessible Programs disclosure and mobile drawer. The refreshed wordmark uses an original geometric mark.
- [The introduction](src/components/three/use-robot-intro.ts) coordinates atmosphere, platform, portal, assembly, illuminated eyes, smile, hand wave, angled label, masked outline and supporting copy over 3.7 seconds. A small transparent frame of the actual chamber covers shader preparation. Slow startup can extend elapsed time. A pending timeout at 2.5 seconds, skip button, scroll, keyboard, motion preference, repeat visit and WebGL failure paths keep the page usable.
- On wide screens GSAP ScrollTrigger translates the existing robot canvas into About. The portal retracts as the guide turns, the lighting changes and the text enters. The movement reverses on native scroll. There are no pinned sections or scroll locks. Smaller and reduced-motion layouts use the licensed classroom photo with credit. Phones use a shortened greeting. The closing invitation plays a one-shot render of the original robot's wave, avoiding a second live robot canvas.
- [Programs](src/components/sections/program-explorer.tsx) use short introductions on the homepage and the detailed curriculum on the program page. The model transition caps its first time step after idle. Scene errors and lost contexts return to the existing illustrations. [Partnerships](src/components/sections/home-story.tsx) use original computer and microcontroller illustrations with animated connectors.

### Content changes

| Route | Result |
| --- | --- |
| `/about` | Company story, teaching approach, classroom photo, mission and vision. |
| `/programs` | Full program explorer, curriculum examples and the original five interactive stages at `/programs#learning-journey`. |
| `/for-institutions` | Institution and Intellion Tech responsibilities, the six-step journey, and four expandable questions at `#questions`. The previous project had no FAQ to move. Answers use documented operating facts. Financial arrangements are excluded. |
| Removed | Deleted the lab transformation section, scene, illustration, experience, stage data, controls, lab triggers and exclusive styles. The use of existing computer laboratories remains explicit. |

### Verification and limitations

- Saved before and after captures at 1920 × 1080, 1440 × 900, 1366 × 768, 1024 × 768, 768 × 1024, 390 × 844 and 320 × 640. Inspected staged and live renders. Refined the outline spacing, portal startup, narrow-screen actions, tablet content order, motion control and journey label contrast. No document overflow at these widths. Recorded a silent local Chrome tour in H.264 at 1280 × 800.
- Playwright verified skip, keyboard reveal, wheel scrolling, reverse motion with the same canvas, pause and resume, session reload, all four program choices, the mobile menu, all five journey stages, context loss, disabled WebGL, reduced motion, no JavaScript, the FAQ disclosure and CTA destinations. At that checkpoint the contact destination was still a placeholder.
- axe-core returned zero violations in selected WCAG A/AA checks across the seven reduced-motion homepage sizes, open desktop and mobile navigation, the three relocated pages at 1440px and 390px, and a normal-motion desktop homepage check. Automated checks and touch emulation do not cover all assistive technology, browser engines or physical devices.
- Chrome delivered 91 animation callbacks in 1.51 seconds in a local 1366 × 768 sample. The hero used 139 draws per frame in that sample. Separate 1.5-second samples showed zero draw calls while paused, after programs settled with the hero offscreen, and at the footer. These figures are local observations. The upstream Three.js Clock deprecation remains.
- `npm run typecheck`, `npm run lint` and `npm run build` passed. Next.js emitted 13 static pages. Local review files are outside the application.
- No verified contact details were supplied. The footer includes a Contact link and no contact details or social handles. At that checkpoint, Contact, Innovation, Privacy and the three individual program subpages were placeholders.

## Phase 9 — Interactive Student Learning Journey

The [homepage](src/app/page.tsx) now continues from the partnership model to [From Curious Minds to Confident Creators](src/components/sections/learning-journey.tsx) at `/#learning-journey`. The supplied label, headline, introduction and five descriptions are preserved. A student's questions about a rover connect the [five stages](src/data/learning-journey.ts). The actions illustrate how a project could work.

| Stage | Interaction |
| --- | --- |
| 01 Discover | Open the illuminated core |
| 02 Understand | Trace a signal through the neural network |
| 03 Experiment | Seat the chip on the microcontroller board and lift it again |
| 04 Build | Assemble the educational robot and inspect its parts |
| 05 Innovate | Turn the rover's sensor to scan for obstacles |

- The [section styles](src/components/sections/learning-journey.module.css) use Ice Blue, Deep Ocean Blue, Royal Blue progress and a Sunrise Orange active marker. At 60rem and above the stages follow a continuous curve. Select a model or its name, use Previous and Next, or use Left, Right, Home and End on stage buttons.
- Smaller screens use a vertical timeline with all descriptions visible. Its progress follows native scrolling in both directions. No wheel or touch gestures are intercepted. All five stages are readable in server HTML without JavaScript.
- The [3D scene](src/components/three/journey-scene.tsx) uses one lazy, demand-rendered orthographic canvas for the five objects. It reuses the program scene's rounded block and network coordinates. Exposing these two exports was the only change to existing scene files. The hero, portal, introduction and earlier sections remain intact.
- The [experience](src/components/three/journey-experience.tsx) uses [local WebP renders](public/images/journey) of both states of each model for small screens, reduced motion and WebGL fallback. Actions still change the illustration and show a short explanation. No external assets or dependencies were added.

### Phase 9 verification

- Chrome and Playwright exercised all five actions and resets, forward and reverse navigation, direct selection, keyboard focus, vertical scroll progression and responsive layouts from 320 to 1846 CSS pixels. The automated checks found no horizontal overflow. Reviewed screenshots of all five desktop stages, tablets and phones. Adjusted the progress line, robot antenna clearance, narrow heading and tablet scroll thresholds.
- Reduced motion at 390 and 1440 pixels used no journey canvas or active animations. Tested switching the preference at runtime, unavailable WebGL, context loss and reading all five descriptions with JavaScript disabled. Selected axe WCAG A and AA checks on the section reported no violations at 390, 960 and 1440 pixels.
- In one 1440px production sample, Chrome delivered 70 animation callbacks over approximately 1.15 seconds. The largest interval was about 17ms. The same canvas remained mounted and issued no indexed draw calls over the following 350ms at rest. These are local measurements. Physical devices and other browser engines remain unverified.
- The production homepage also passed the cinematic intro, skip, repeat visit, pause and resume checks, and all four existing program selections. The pre-existing Three.js Clock deprecation remains.
- TypeScript, ESLint and the production build passed with 13 static pages. The build ran with a fresh production cache and local worker port access after the sandbox blocked Turbopack's CSS worker. No push or deployment.

## Phase 8.6 follow-up — Energy portal and platform

Only the environment behind and beneath the homepage robot changed. The earlier SVG orbit and scattered points have been removed. The [robot source](src/components/three/educational-robot.tsx) matched the pre-change file byte for byte. The headline, copy, links, page layout and other sections are unchanged.

- [Procedural geometry](src/components/three/portal-geometry.ts) builds three concentric rings with bevels, closed metal segments, inset tracks, machined slots and indicators. Each ring batches its metal and lights into two indexed meshes. The base uses the same construction with a horizontal deck.
- [EnergyPortal](src/components/three/energy-portal.tsx) runs on the existing WebGL canvas. The outer and inner rings turn slowly in opposite directions. Pointer movement tilts the assembly. Local shaders create travelling blue pulses, orange indicators, a translucent blue atmosphere, and soft shadows and reflections under the feet. The glow stays close to each strip. The deck approximates reflections without an extra scene render.
- The [scene](src/components/three/robot-scene.tsx) and [GSAP timeline](src/components/three/use-robot-intro.ts) activate the deck and seat the rings ahead of the robot reveal. The first blue sweep finishes as the original eye activation begins. The robot keeps its assembly, wave, idle pose, tracking and controls. The once-per-tab rule remains in place.
- Phones and browsers without WebGL use a refreshed [short greeting](public/images/intellion-greeting.webp) and [resting image](public/images/intellion-robot.webp) rendered from the same scene. Reduced motion uses the still. Continuous rotation and pointer response require WebGL.

### Portal verification

- Captured before and after views at 1846 × 965, 1366 × 768, 1024 × 768, 768 × 1024, 390 × 844 and 320 × 640. Reviewed staged frames and refined the timing of the lights, ring clearance, contact shadows and initial platform position. A separate 12-width test found no horizontal overflow or additional headline wraps.
- Chrome and Playwright verified pointer response, pause, resume and canvas identity through a resize. The WebGL draw count was unchanged during pause and two paused screenshots matched exactly. One local 1366 × 768 sample recorded 97 browser animation frames in 1.605 seconds. This is a short desktop measurement, not a physical-device benchmark.
- Skip before hydration and during playback, keyboard, scrolling, repeat visits, reduced motion, context loss, missing WebGL, delayed scripts, disabled JavaScript and denied storage passed. TypeScript, ESLint and the production build passed with 13 static pages. The pre-existing Three.js Clock deprecation remains.
- No dependencies were installed. No GitHub push or deployment.

## Phase 8.6 follow-up — Centered robot greeting

This revision supersedes the earlier right-aligned landing position and mobile artwork described below.

- The [hero](src/components/sections/home-hero.tsx) keeps the original headline and links. The orange first line and Sky Blue headline now sit above the robot. On desktop the supporting text and buttons enter on the right. On smaller screens they sit below the robot.
- The [procedural robot](src/components/three/educational-robot.tsx) has a rounded helmet, blinking illuminated eyes, orange cheek lights, a curved smile and articulated shoulders and elbows. The [timeline](src/components/three/use-robot-intro.ts) seats the parts, activates the face and coordinates a small head tilt and wave. The camera pulls back as the headline appears. The robot settles in the center with its arms open. The revised intro plays once per tab, including tabs that saw the earlier version.
- The supplied Chrome screenshot showed the SVG fallback. [RobotExperience](src/components/three/robot-experience.tsx) now checks standard WebGL2 availability without requiring the optional performance flag. The exact reason for the original fallback in that Chrome profile is unknown.
- [The resting pose](public/images/intellion-robot.webp) and [one-shot wave](public/images/intellion-greeting.webp) were rendered from the local 3D scene. They keep the same face on phones and when WebGL is unavailable. No WebGL means immediate page access and no live pointer tracking. Reduced motion uses the still. The updated SVG is a backup if the rendered image fails.
- Tested in Google Chrome with Playwright on localhost, including 1846 × 965, the browser content size of 1829 × 960, tablet and phone layouts. Verified the live scene, an ordinary context with the stricter probe rejected, WebGL disabled, reduced motion, context loss, keyboard, scrolling, skip, reload, no JavaScript, denied storage and delayed hydration. The hero kept both headline lines without horizontal overflow at 12 tested widths from 320 to 1920 pixels.
- TypeScript, ESLint and the production build passed. The existing Three.js Clock deprecation remains. No dependency additions, deployment, GitHub push or Phase 9 work.

## Phase 8.6 — Cinematic 3D robot introduction

The existing Future Horizon hero now introduces the procedural robot before the two-line headline. The headline, supporting copy and both links remain in the server HTML. No dependency, model, route or commercial content changes were needed.

### Experience

- [HomeHero](src/components/sections/home-hero.tsx) and [global styles](src/app/globals.css) prepare the Deep Ocean Blue stage before hydration. The navigation stays available. Skip Intro, a key press or scrolling reveals the complete hero without cancelling the input.
- [The GSAP timeline](src/components/three/use-robot-intro.ts) coordinates [the scene](src/components/three/robot-scene.tsx) and [robot](src/components/three/educational-robot.tsx) through a shared pose. Fiber reads the pose each frame. The same canvas moves into its final grid position. Cleanup reverts the animation and releases its listeners.
- The 3.3-second sequence begins with 0.4 seconds of atmospheric light. The torso, legs, arms, neck and head seat by 1.4 seconds. The eyes, accents and head activate before the camera and robot move from 1.8 to 2.5 seconds. The headline rises line by line from 2.2 to 2.9 seconds. Supporting text and actions follow by 3.3 seconds. Pointer tracking, idle movement and pause controls then take over.
- Portrait tablets move the 3D robot down into its own row. Below 768 CSS pixels, the existing SVG has a 1.15-second entrance. The skip control fades before the label appears on stacked layouts.
- [RobotExperience](src/components/three/robot-experience.tsx) uses the static illustration when WebGL is unavailable or lost. Reduced motion, denied session storage, repeat visits in the same tab and direct links to page anchors bypass the introduction. With JavaScript disabled the hero is visible by default.
- A slow first WebGL frame can extend the time from navigation to completion. A 2.5-second startup timeout reveals the content if playback has not begun. A six-second safety timeout covers stalled playback. Opening a fresh browser session allows another first-visit review.

### Verification

- Chrome and Playwright captured the live sequence at 1366 × 768 and stepped through the animation at 1280 × 800, 820 × 1180, 390 × 844 and 320 × 640. The staged desktop captures show the robot centered at x = 640 before activation and settling at x = 952. At 2.27 seconds the first line was appearing while the second was hidden. The actions remained hidden at 2.89 seconds.
- The final layout held two headline lines with separate copy and robot areas and no horizontal overflow at widths of 320, 375, 390, 430, 767, 768, 960, 961, 1024, 1366, 1440 and 1920 CSS pixels.
- Checked skip before hydration and during assembly, Tab, wheel scrolling, reload, pointer tracking, pause and resume, canvas identity, reduced motion at startup and during playback, context loss, WebGL failure, blocked scripts, disabled JavaScript and denied storage. The development route also completed the mobile sequence.
- TypeScript, ESLint and the production build passed. Next.js generated all 13 static pages. Chrome still reports the existing upstream Three.js Clock deprecation. Forced software WebGL dropped frames on slower runs, so controlled Playwright clock captures supplement the live review. These checks do not establish frame rates on physical devices.
- The review package includes 68 screenshots outside the application. No GitHub push or deployment. Work stopped at Phase 8.6.

## Phase 8.5 — Future Horizon

The original App Router structure, site copy, partnership terms, learning areas, navigation destinations and procedural 3D experiences remain in place. No dependency changes, external models, GitHub push or deployment.

### Design changes

- [Shared colour values](src/config/horizon.ts) supply CSS variables through the root layout and feed the SVGs, generated textures and WebGL scenes directly. [Global CSS](src/app/globals.css) maps these values to Tailwind utilities and semantic surfaces, text, controls, borders, shadows and focus states. The suggested colour proportions guided emphasis rather than a measured pixel quota.
- Royal Blue is the primary action colour. The header and closing partnership links use Sunrise Orange with Deep Ocean Blue text. Royal Blue on Cloud White measures 4.94∶1. Deep Ocean Blue on Sunrise Orange measures 6.24∶1. Sky Blue and Soft Amber distinguish technical details on dark surfaces. A source scan found no remaining Space Grotesk, Midnight Navy or violet brand references. Neutral metals and distinct error colours remain.
- Chrome confirmed Deep Ocean Blue on the hero and partnership sections, Cloud White on About and Programs, and Ice Blue on the lab. Secondary text on light surfaces uses Slate. Browser values matched all eight brief colours. Sora headings, Inter body copy and IBM Plex Mono labels loaded through Next.js fonts at all nine sizes.
- The hero separates its text and robot into grid areas. Portrait tablets stack the content. A calibrated circular guide frames the robot, which retains its assembly, pointer tracking, idle movement and pause control. Updated ceramic surfaces, metal reflections, sky lighting, orange details and platform shading also informed the mobile artwork.
- About uses an editorial photo crop, distinct Mission and Vision treatments and a separate credit line on phones. The laboratory has a centered introduction and a light model surface. Its six workstations stay in place as the equipment, trainer and activities appear. The comparison controls work with the WebGL and SVG versions.
- The program explorer keeps four keyboard-selectable learning objects. The network distinguishes input, hidden and output layers. The robot, code symbols and microcontroller share improved lighting and responsive scaling. The partnership diagram has clearer connectors, icon spacing, step numbers and readable entry transitions.
- Defined the responsive small-text token used by the five partnership rules. Added the Next.js smooth-scroll attribute and verified the development route transition. Visibility observers now track the scene containers directly.

### Responsive verification

Chrome 159 and Playwright captured ten matching homepage views for each viewport before and after the changes. The review package includes 90 comparison pairs. The measured right inset is the distance from the Pause motion button to the viewport edge. Negative baseline values mean the button was clipped. No horizontal document overflow or text and robot overlap was detected at the tested sizes.

| Viewport | Before inset | After inset | Rendering after scrolling through the page |
| --- | ---: | ---: | --- |
| 1920 × 1080 | 243px | 224px | Three WebGL canvases |
| 1440 × 900 | 3px | 58px | Three WebGL canvases |
| 1366 × 768 | 3px | 55px | Three WebGL canvases |
| 1152 × 864 | −63px | 46px | Three WebGL canvases |
| 1024 × 768 | −56px | 41px | Three WebGL canvases |
| 820 × 1180 | −77px | 33px | WebGL hero, SVG lab and programs |
| 768 × 1024 | −72px | 31px | WebGL hero, SVG lab and programs |
| 390 × 844 | SVG | SVG | Static hero, interactive lab and program SVGs |
| 320 × 640 | SVG | SVG | Static hero, interactive lab and program SVGs |

### Checks and remaining limits

| Check | Result |
| --- | --- |
| Accessibility | axe-core 4.14.1 reported zero violations in the selected WCAG A/AA checks on the reduced-motion homepage at all nine sizes. Normal-motion checks at 1440px and 390px and expanded navigation and program states at those widths also returned zero. The two partnership labels now measure 6.83∶1 and the six step numbers 9.52∶1 against Deep Ocean Blue. |
| Navigation and motion | Keyboard desktop menu and touch drawer showed four program destinations. Escape restored focus. The hero link reached the About section, the photo revealed and the final CTA opened Contact. The mobile photo credit has an 8px gap. |
| 3D and alternatives | Pointer direction changed head orientation, pause and resume toggled, and all four 3D program selections matched their panels. Scroll and canvas values agreed at 0 → 0.35 → 0.62 → 0.86 → 1 → 0.38 → 0. Enter and Space reached both lab endpoints. Reduced motion produced zero mounted canvases and zero active homepage animations. With WebGL disabled the SVG alternatives remained available. |
| Quality checks | TypeScript, ESLint and the production build passed. All ten site routes were prerendered and returned HTTP 200. Local development preview runs on `http://127.0.0.1:3000`. |
| Known warning | React Three Fiber 9.8.2 instantiates `new THREE.Clock()` in its internal store. Three.js 0.187.0 marks Clock deprecated. This remains visible pending a compatible upstream change. No warning suppression or node_modules edits. |
| Limits and scope | Testing used headless Chrome, touch emulation and software WebGL. Physical devices, other browser engines and a full manual accessibility assessment remain unverified. The nine secondary pages, including Contact, remain placeholders. Enquiry handling, footer and other future content were outside this phase. |

### Phase 8.5 file inventory

The following list covers all 27 project files changed or added. Screenshot artifacts and temporary test harnesses live outside the application.

- [`src/app/globals.css`](src/app/globals.css)
- [`src/app/layout.tsx`](src/app/layout.tsx)
- [`src/components/layout/development-page.tsx`](src/components/layout/development-page.tsx)
- [`src/components/layout/site-header.tsx`](src/components/layout/site-header.tsx)
- [`src/components/layout/wordmark.tsx`](src/components/layout/wordmark.tsx)
- [`src/components/sections/home-hero.tsx`](src/components/sections/home-hero.tsx)
- [`src/components/sections/lab-transformation.tsx`](src/components/sections/lab-transformation.tsx)
- [`src/components/sections/institutional-partnership.tsx`](src/components/sections/institutional-partnership.tsx)
- [`src/components/sections/training-programs.tsx`](src/components/sections/training-programs.tsx)
- [`src/components/three/educational-robot.tsx`](src/components/three/educational-robot.tsx)
- [`src/components/three/lab-experience.tsx`](src/components/three/lab-experience.tsx)
- [`src/components/three/lab-illustration.tsx`](src/components/three/lab-illustration.tsx)
- [`src/components/three/lab-scene.tsx`](src/components/three/lab-scene.tsx)
- [`src/components/three/program-experience.tsx`](src/components/three/program-experience.tsx)
- [`src/components/three/program-illustration.tsx`](src/components/three/program-illustration.tsx)
- [`src/components/three/program-scene.tsx`](src/components/three/program-scene.tsx)
- [`src/components/three/robot-experience.tsx`](src/components/three/robot-experience.tsx)
- [`src/components/three/robot-illustration.tsx`](src/components/three/robot-illustration.tsx)
- [`src/components/three/robot-scene.tsx`](src/components/three/robot-scene.tsx)
- [`src/components/ui/button.tsx`](src/components/ui/button.tsx)
- [`src/components/ui/input.tsx`](src/components/ui/input.tsx)
- [`src/components/ui/section-number.tsx`](src/components/ui/section-number.tsx)
- [`src/components/ui/text-link.tsx`](src/components/ui/text-link.tsx)
- [`src/components/ui/textarea.tsx`](src/components/ui/textarea.tsx)
- [`src/config/horizon.ts`](src/config/horizon.ts) (new)
- [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md)
- [`PROGRESS.md`](PROGRESS.md)

## Initial handoff audit

*Historical baseline before Phase 8.5. The current checkpoint above supersedes these design and test results.*

At handoff, the homepage explained the partnership model and included all five planned sections through Phase 8. Visitors could explore the training and responsibilities but could not submit an enquiry. The implementation still uses the earlier visual system. The approved Future Horizon brief is recorded in [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md).

### Phase verification

| Phase | What exists | Current finding |
| --- | --- | --- |
| 1. Foundation | Next.js App Router, strict TypeScript, Tailwind, shadcn Base Nova, npm lockfile | All declared top-level dependencies installed. TypeScript, lint and production build passed. |
| 2. Design system | CSS tokens, light and dark sections, responsive sizing, focus and motion rules, reusable UI components | Two of seven Future Horizon colours match. Inter matches the body brief. Headings and technical labels still use the previous fonts. |
| 3. Navigation and layout | Fixed header, skip link, active routes, four-item Programs menu and mobile drawer | Desktop keyboard menu and mobile disclosure worked. Escape restored focus. Nine secondary destinations still use `DevelopmentPage`. No shared footer. |
| 4. Hero | Procedural articulated robot with assembly, idle motion, pointer response, particles and pause control | WebGL rendered at 1440px. Pointer positions changed the head orientation. Pause and resume responded. Tablet clipping needs attention. |
| 5. About | Company introduction, Mission, Vision, credited illustrative classroom photo and scroll reveal | Image loaded on desktop and mobile. The mobile credit runs into the preceding sentence. The About link leads to a placeholder. |
| 6. Laboratory | Six computer stations, four ScrollTrigger stages, hand-operated comparison and two-state SVG | Forward and reverse progress matched the 3D canvas. Both controls worked on desktop and mobile. The original lab remains in place as training layers appear. |
| 7. Programs | AI and Robotics as core programs, Programming and Electronics and STEM as supporting areas | All four tabs changed content and corresponding 3D or SVG visuals. Keyboard wrap worked. The two supporting areas share the STEM route. Curriculum examples remain explicitly provisional. |
| 8. Partnership | Five partner responsibilities, six Intellion responsibilities, animated diagram and six onboarding steps | The original model specified a timetable and fee collection process that have since been superseded by individual agreements. The enquiry link reaches the unfinished Contact page. |

### Priorities before launch

1. **Provide a working enquiry destination.** The header and hero Partner With Us links and the final Become a Partner link all point to `/contact`. The page has a development notice and Return home link, with no form, contact channel or submission handler. The same placeholder component serves `/about`, `/programs`, `/programs/ai`, `/programs/robotics`, `/programs/stem`, the original partnership route, `/innovation` and `/privacy`. All ten site routes returned HTTP 200 in production on desktop and mobile. The homepage is the only substantive page.
2. **Apply Future Horizon consistently.** [Global CSS](src/app/globals.css#L102) uses `#080D19`, `#2563EB`, `#8B5CF6`, `#E2E8F0` and `#F8FAFC`. Royal Blue and Cloud White match. Deep Ocean Blue, Sky Blue, Sunrise Orange, Soft Amber and Ice Blue are absent as exact values in source. [Root layout](src/app/layout.tsx#L3) loads Inter and Space Grotesk. Computed styles confirmed Space Grotesk on headings and the hero label. Some numbering uses a system monospace stack. Sora and IBM Plex Mono are absent. Scene lighting, materials, screen textures and SVGs contain hard-coded colours, so a CSS-only change would leave old accents in the artwork.
3. **Keep tablet hero copy and controls clear.** The [hero breakpoints](src/app/globals.css#L587) shift the visual right while the [motion button](src/app/globals.css#L522) is positioned inside it. At 768×1024 and 820×1180 the WebGL robot overlaps the description. At 768, 820, 1024 and 1152px, respectively, approximately 72, 77, 56 and 63px of the 128px button extended beyond the viewport. It fit at 1180px. The hero clips its contents, so a document overflow check misses the problem. The 768px SVG fallback also crowds the text. At 768px the Intellion Tech Provides label touches the CPU icon.
4. **Correct small-text contrast.** With motion disabled, axe reported eight persistent instances on both 390px and 1440px. The [Together label](src/app/globals.css#L2072) measured 3.59∶1. The [journey label](src/app/globals.css#L2126) and [six step numbers](src/app/globals.css#L2172) measured 3.75∶1. These fall below the 4.5∶1 threshold for normal text. Additional results during entry animations were excluded from this count.
5. **Resolve styling details.** Five references to `--font-size-small` in [partnership CSS](src/app/globals.css#L2040) have no declaration or fallback. The central paragraph inherited 17px at 1440px and 16px at 390px. At 320px and 390px the [photo credit](src/app/globals.css#L983) appears as “classroom.Vanessa Loring” with no separation.
6. **Prepare remaining site details.** The temporary wordmark and starter Next.js favicon remain. Privacy has no navigation link. There is basic title and description metadata, with no dedicated social preview image, sitemap, robots file or placeholder indexing restriction. The README still describes the starter project. No automated test suite or test script is checked in.

### Architecture and installed packages

- [Homepage](src/app/page.tsx) composes server-rendered sections. Client components handle navigation, tab selection and the three lazy scene experiences. Data and route definitions live in `src/data` and `src/config`. The shared UI, layouts, sections and procedural scenes live in `src/components`. Styling is concentrated in a 2,463-line global stylesheet. Cache Components and partial prefetching are enabled. No API route, database integration or server action was found.
- Node 20.20.2, npm 10.8.2, Next.js 16.5.3, React and React DOM 19.3.1, TypeScript 5.9.3, ESLint 9.39.4 and eslint-config-next 16.5.3. Tailwind and its Turbopack loader are 4.3.3. UI packages include Base UI 1.10.0, shadcn 4.24.1, Lucide 1.96.0, class-variance-authority 0.7.1, cn 0.4.0 and tw-animate-css 1.5.0. Type packages cover Node, React, React DOM and Three.js.
- Three.js 0.187.0, React Three Fiber 9.8.2, Drei 10.7.9 and GSAP 3.15.1 drive the scenes. Motion 15.0.3, Lenis 1.3.32 and React Three Postprocessing 3.2.2 are installed with no direct application imports. `npm ls --depth=0` also flagged `@emnapi/runtime` 1.11.3 and `@img/sharp-wasm32` 0.35.6 as extraneous. No packages were changed.
- Models are built from code. The public model and texture directories are empty. The hero enables WebGL2 from 768px and the lab and programs from 1024px, subject to capability and motion preferences. Pixel ratio is capped at 1.5. The hero has a continuous loop with pause support. The lab and program scenes render on demand. About and partnership use native CSS view timelines.

### Verification and limits

| Check | Observed result |
| --- | --- |
| Development | Started on `http://127.0.0.1:3000`. Homepage returned HTTP 200. |
| Static checks | `npm run typecheck` and `npm run lint` both exited successfully. |
| Production | `npm run build` passed with all ten site routes static. The sandbox initially blocked a Turbopack worker port. Rerunning with local port access and a fresh generated build cache succeeded. The temporary production server was stopped after testing. |
| Desktop | 1440×900 Chrome with software WebGL rendered the robot, laboratory and all four program models. Lab progress matched at 0, 0.35, 0.62, 0.86, 1, 0.38 and 0. All three canvases remained mounted after visiting the sections. |
| Mobile and reduced motion | 390×844 and 320×640 touch emulation and 1440×900 reduced motion used SVGs with zero mounted canvases. No horizontal document overflow at those sizes. Reduced motion disabled the partnership animations. |
| Accessibility and warnings | axe-core 4.14.1 on the production homepage found the contrast issues above. Development logged a Next.js smooth-scroll notice and a Three.js Clock deprecation from React Three Fiber. No uncaught application errors observed. |
| Tools and scope | Used installed Playwright with Chrome 159 and the local Next.js documentation. The five requested MCP integrations were unavailable in this session. Tests used emulated devices and software rendering. Physical devices, other browser engines, hardware GPU performance and a full manual accessibility review remain unverified. |
| Preservation | Git metadata was unavailable. Before-and-after SHA-256 checks matched the source, public assets, manifests, lockfile, instructions and checked configuration. Only project documentation was edited intentionally. No deployment, push or Phase 9 implementation. |

## Historical Phase 8 checkpoint

- Local preview: `http://localhost:3000`
- Development server: running; HTTP 200 confirmed
- Current page: cinematic 3D hero, editorial About section, interactive laboratory story, `03 / WHAT WE TEACH` program explorer and the original partnership overview
- Robot experience: interactive desktop WebGL with original static artwork for mobile, reduced motion and unsupported WebGL
- About section: exact supplied company, Mission and Vision copy; responsive asymmetric layout; licensed illustrative image and native scroll reveal
- Laboratory experience: fixed existing computer-lab architecture with four reversible scroll-driven transformation stages, manual comparison controls and a clean two-state mobile SVG
- Training programs: accessible split-layout explorer with all four selectable learning areas, original procedural desktop 3D objects, detailed educational content and lightweight mobile SVGs
- Partnership overview with an animated responsibility diagram, six-step onboarding journey, reduced-motion defaults, responsive mobile composition and Become a Partner link to `/contact`
- Application routes beyond the homepage: temporary development placeholders pending their approved content phases
- Remaining homepage sections and cinematic experiences: awaiting later approved phases
- Deployment and GitHub push: not performed

## Completed in Phase 1

- Confirmed this was a new project with no existing application or migration requirements.
- Initialized Next.js `16.5.3` with App Router, React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.3` and ESLint `9.39.4`.
- Installed Three.js `0.187.0`, React Three Fiber `9.8.2`, Drei `10.7.9`, React Three Postprocessing `3.2.2`, GSAP `3.15.1`, Motion `15.0.3`, Lenis `1.3.32` and Lucide React `1.96.0`.
- Pinned Three.js to `0.187.0` because Postprocessing `6.39.6` requires Three.js `>=0.168.0 <0.188.0`.
- Initialized shadcn/ui with the Base Nova style, Lucide icons and the `@shadcn` registry.
- Created the requested `src` and `public` directory structure.
- Added reusable utilities, guarded GSAP/ScrollTrigger registration, site configuration and a secret-free `.env.example`.
- Configured self-hosted Inter and Space Grotesk through `next/font`.

## Completed in Phase 2

- Established a token-led visual identity using the five approved brand colours as the single source of truth.
- Added semantic tokens for backgrounds, text, accents, borders, shadows, typography, spacing, container widths, animation durations/easing and responsive breakpoints.
- Made Midnight Navy the default surface and added scoped light-theme tokens for alternating sections.
- Added a responsive `clamp()` typography scale with rem-based limits and balanced heading wrapping.
- Customized the shadcn/Base UI button with primary and secondary variants, restrained radii and Electric Blue interactions.
- Created reusable `TextLink`, `SectionHeading`, `SectionNumber`, `ContentContainer`, `Input`, `Textarea`, `Label` and `TechnicalPattern` components.
- Added consistent outline-based focus states, reduced-motion handling and forced-colors fallbacks.
- Added subtle grid, column and tick technical patterns without decorative glow effects.
- Built an original dark–light–dark editorial preview with oversized headings, asymmetrical columns and generous spacing.
- Used 21st.dev animated-link references for interaction research and implemented original link styling.

## Completed in Phase 3

- Added a fixed global header with a transparent 80px hero state and a solid Midnight Navy 64px scrolled state.
- Built responsive desktop navigation with animated underlines, exact current-page indicators and an Electric Blue Partner With Us CTA.
- Added an accessible Base UI Programs menu containing the overview, Artificial Intelligence, Robotics, and Coding and STEM routes.
- Added an accessible mobile dialog drawer with animated entry/exit, Programs disclosure, focus containment, Escape dismissal and focus restoration.
- Created a temporary typographic `INTELLION TECH` wordmark; no official logo was invented.
- Centralized navigation data, route types and active-path utilities in `src/config/navigation.ts`, `src/types/navigation.ts` and `src/lib/navigation.ts`.
- Added the global header, keyboard skip link and fixed-header scroll padding to the application layout.
- Created `/about`, `/programs`, `/programs/ai`, `/programs/robotics`, `/programs/stem`, the original partnership route, `/innovation`, `/contact` and `/privacy` with explicit temporary development notices.
- Preserved the approved Phase 2 design-system preview at `/` without implementing the production homepage.

## Completed in Phase 4

- Replaced the temporary homepage preview with the approved full-viewport editorial hero and exact supplied copy.
- Added responsive Partner With Us and Explore Programs links, staggered typography reveals, subtle technical geometry, 30 background particles and a scroll indicator.
- Authored an original procedural educational robot with ceramic white and metallic silver materials, illuminated blue details, articulated mechanical limbs, detailed panels, joints, bolts and a friendly face.
- Added controlled initial component assembly, smooth idle motion and delta-damped cursor-responsive head movement.
- Used Three.js, React Three Fiber and Drei with local Environment Lightformers, capped device pixel ratio, PCF shadows and a low-resolution contact-shadow pass.
- Lazy-loaded the scene through a conditional React lazy import; mobile fallback sessions do not request the Three.js or React Three Fiber modules.
- Added an original accessible SVG robot fallback for mobile, reduced-motion preferences and unavailable WebGL.
- Added a visible pause/resume control, offscreen rendering pauses through `contentvisibilityautostatechange` with an IntersectionObserver fallback, and touch-safe behavior.
- Added a clean Ice White Future Classroom transition without implementing further homepage sections.
- Preserved the global navigation, design tokens, reusable components and all Phase 3 routes.

## Phase 1 Verification

- Dependency resolution passed with 0 vulnerabilities.
- TypeScript, ESLint and production build passed.
- Browser preview returned HTTP 200 with no console errors.

## Phase 2 Verification

| Check | Verified result |
| --- | --- |
| Colour consistency | Browser tokens resolve exactly to `#080D19`, `#2563EB`, `#8B5CF6`, `#E2E8F0` and `#F8FAFC` |
| Primary action contrast | Ice White on Electric Blue: `4.94:1` |
| Violet highlight contrast | Intelligence Violet on Midnight Navy: `4.58:1` |
| Desktop accessibility | Lighthouse accessibility score `100` |
| Mobile accessibility | Lighthouse accessibility score `100`; 51 audits passed, 0 failed |
| Mobile best practices and SEO | Both Lighthouse scores `100` |
| Typography hierarchy | Space Grotesk headings and Inter body confirmed from computed styles |
| Fluid type | Desktop H1 `108px`; 390px H1 `45.8px`; 320px H1 `44px` |
| Desktop layout | 1440px viewport; no horizontal overflow |
| Mobile layout | 390px and 320px viewports; no overflowing elements |
| Keyboard focus | 2px Electric Blue outline with 4px offset on the first interactive element |
| Control targets | All preview controls exceed WCAG 24×24px minimum |
| Form labels | 0 orphaned inputs; hint connected with `aria-describedby` |
| Browser console | No current warnings, errors or accessibility issues |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run build` | Passed; `/` prerendered as static content |

The `modern-web-guidance` CLI was run through an on-demand Node.js 22 package because the installed runtime is Node.js 20. The `accessibility`, `forms`, `typography` and `color` guides informed focus states, form labels, control sizing, fluid type and contrast verification.

## Phase 3 Verification

| Check | Verified result |
| --- | --- |
| Route availability | All ten requested routes returned HTTP 200 |
| Desktop links | Home, About Us, all four Programs destinations, the partnership page, Innovation, Contact and Partner With Us reached the correct path and H1 |
| Programs keyboard support | ArrowDown opened the menu, moved through all items and Escape returned focus to the trigger |
| Current-page indicators | Only the active section and exact active destination are marked; Electric Blue indicators verified |
| Sticky behaviour | Fixed header; transparent 80px at the top and `rgb(8, 13, 25)` 64px after scrolling |
| Mobile drawer | Accessible dialog name, initial close-button focus, forward/backward focus wrapping and Programs disclosure verified |
| Mobile navigation | Artificial Intelligence navigation closed the drawer; Escape restored focus to the trigger |
| Responsive overflow | No horizontal overflow or overflowing elements at 390px and 320px |
| Desktop Lighthouse | Accessibility, Best Practices, SEO and Agentic Browsing `100`; 53 passed, 0 failed |
| Mobile Lighthouse | Accessibility, Best Practices, SEO and Agentic Browsing `100`; 53 passed, 0 failed |
| Browser console | No warnings, errors or issues after the final reload |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run build` | Passed; all ten requested routes prerendered as static content |

The `navbar`, `navigation-drawer` and `menu` Modern Web Guidance references informed current-page semantics, modal drawer behavior and arrow-key navigation. Context7 supplied the installed Base UI dialog, menu link and transition patterns.

## Phase 4 Verification

| Check | Verified result |
| --- | --- |
| Genuine 3D rendering | Interactive scene created one real WebGL2 canvas; browser confirmed `data-renderer="webgl"` |
| Robot composition | Full ceramic/metal robot, antenna, articulated hands, feet and platform verified in desktop screenshots |
| Robot interaction | Left and right pointer events produced clearly different head orientations |
| Initial assembly and idle motion | Component assembly, subtle body movement and chest pulse completed without React state updates in the frame loop |
| Motion control | Pause changed the scene to its paused state; Resume restored motion |
| Primary CTA | Partner With Us navigated to `/contact` and the Contact H1 |
| Secondary CTA | Explore Programs navigated to `/programs` and the Programs H1 |
| Scroll transition | Indicator reached `#future-classroom`; next section resolved to `rgb(248, 250, 252)` |
| Mobile fallback | 390px touch emulation used the original accessible SVG with zero canvases and no horizontal overflow |
| Lazy loading | Mobile requests contained the small async loader but no Three.js or React Three Fiber modules |
| Reduced motion | 1440px reduced-motion emulation used static artwork, zero canvases, no entrance animations and fully visible content |
| Narrow layout | 320px homepage had no document overflow or overflowing hero elements |
| Desktop Lighthouse | Accessibility, Best Practices, SEO and Agentic Browsing `100`; 51 passed, 0 failed |
| Mobile Lighthouse | Accessibility, Best Practices, SEO and Agentic Browsing `100`; 50 passed, 0 failed |
| Browser console | No errors; the scene-specific shadow warning was fixed |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run build` | Passed; all routes prerendered as static content |

The remaining console notices are the upstream `THREE.Clock` deprecation inside React Three Fiber `9.8.2` and the headless browser's software-WebGL notice. The scene uses the supported `shadows="percentage"` mode; no application errors or shadow warnings remain.

The `motion`, `efficient-background-processing` and `responsive-design` Modern Web Guidance references informed opt-in animation, the pause control, offscreen rendering and dynamic viewport sizing. Context7 supplied version-matched React Three Fiber frame-loop and Drei lighting/shadow guidance.

## Phase 4 Asset Sources and Licensing

| Asset | Source | Licensing status |
| --- | --- | --- |
| Interactive educational robot | Original procedural geometry in `src/components/three/educational-robot.tsx` | Original in-repo work; no third-party model license required |
| Static robot artwork | Original SVG in `src/components/three/robot-illustration.tsx` | Original in-repo work; no external image license required |
| Lighting, shadows and particles | Procedural scene in `src/components/three/robot-scene.tsx` | No downloaded HDRI, texture or particle assets |
| External GLB models | None used | No external model attribution or commercial-use clearance required |

## Completed in Phase 5

- Added the About Intellion Tech section immediately after the cinematic hero with the exact supplied `01 / WHO WE ARE` label, headline, company paragraphs, Mission and Vision content.
- Built a twelve-column asymmetric desktop composition with oversized Space Grotesk typography, indented Electric Blue headline text, an offset editorial image and a separate reading column.
- Added distinct Mission and Vision treatments: a Midnight Navy Mission statement and an offset, rule-bordered Vision statement without a repetitive card grid.
- Added a locally optimized Next.js classroom image with responsive sizing, a blur placeholder, reserved proportions and default below-fold lazy loading.
- Added a native scroll-driven clip reveal and image scale settle, with a fully visible default and reduced-motion state.
- Added a visible illustrative-image disclaimer, photographer attribution and a Learn More About Us link to `/about`.
- Preserved the Phase 4 robot, hero content, navigation, design tokens, routes and responsive fallbacks.

## Phase 5 Verification

| Check | Verified result |
| --- | --- |
| Content accuracy | Headline, all three company paragraphs, Mission, Vision and link text matched the supplied copy; accessible heading text includes the intended space |
| Editorial composition | 1440px browser inspection confirmed the twelve-column title, image, copy, Mission and offset Vision placement |
| Colour consistency | About background resolved to `rgb(248, 250, 252)`; Midnight Navy and Electric Blue accents use the approved tokens |
| Typography | Space Grotesk heading and Inter body confirmed; desktop headline `97.92px`, 390px headline `46.8px`, 320px headline `44px` |
| Readable contrast | Muted body text on Ice White `6.73:1`; Electric Blue on Ice White `4.94:1`; small Mission label corrected to Metallic Silver on Midnight Navy |
| Hero transition | Enter the future classroom navigated to `#future-classroom`; the Ice White section followed the hero with the fixed header preserved |
| About link | Learn More About Us navigated to `/about` and the About Us H1 development placeholder |
| Scroll reveal | Image advanced from clipped/scaled to `inset(0px 0px 0%)` and identity scale when fully entered; image loaded successfully |
| Reduced motion | Image reveal animations resolved to `none`, clipping and transforms were absent, and the static robot fallback remained active |
| Mobile layout | 390px and 320px About sections had no horizontal overflow; 390px document width was exactly 390px |
| Mobile fallback | Touch emulation used the original static robot artwork with zero canvases |
| Browser console | No warnings, errors or issues in the final 390px browser check |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run build` | Passed; all routes prerendered as static content |

The `motion`, `optimize-image-priority` and `css-layout` Modern Web Guidance references informed native view-timeline reveals, default lazy loading and reserved image proportions. Browser assertions and computed-style checks were used because this project has no test runner.

## Phase 5 Asset Sources and Licensing

| Asset | Source | Licensing status |
| --- | --- | --- |
| Classroom illustration | `public/images/robotics-classroom-illustration.jpg`, Vanessa Loring via [Pexels photo 7869134](https://www.pexels.com/photo/children-creating-machines-7869134/) | Free stock photo under the [Pexels license](https://www.pexels.com/license/), which permits use without attribution. The image description identifies it as illustrative. |
| Editorial layout and reveal | Original implementation in `src/components/sections/about-intellion.tsx` and `src/app/globals.css` | Original in-repo work; no third-party component or animation asset required |

## Completed in Phase 6

- Added the exact `02 / OUR APPROACH` label, `Same Lab. New Possibilities.` headline and supplied infrastructure/expertise subheading after the About section.
- Authored an original procedural React Three Fiber computer laboratory with six computer stations, monitors, chairs, desks, walls, windows, a teaching display and fixed classroom architecture.
- Added independently revealed trainer and curriculum, AI learning screens, robotics kits, microcontrollers, sensors, three programmable robots and practical project stations without changing the original room.
- Added all four requested storytelling stages with business-model-accurate copy: existing learning facilities, Intellion trainers and curriculum, practical robotics and AI activities, and a future-ready learning environment.
- Coordinated isometric camera movement, layer visibility and active-stage content with GSAP ScrollTrigger; the layout uses CSS sticky positioning without scroll hijacking or GSAP pinning.
- Added animated Before / With Intellion controls with `aria-pressed`, live status announcements and native keyboard operation. Scrolling clears manual override and restores scroll synchronization.
- Added lazy desktop WebGL activation, a WebGL2 capability probe, orthographic demand rendering, DPR capped at `[1, 1.5]`, stepped shadow updates and offscreen rendering pauses.
- Added an original lightweight two-state SVG for mobile, reduced-motion preferences and unsupported WebGL. Fixed malformed SVG coordinates and unintended path fills found during browser verification; both final states are visually clean.
- Preserved the approved hero, About section, design tokens, navigation, routes and responsive behavior.

## Phase 6 Verification

| Check | Verified result |
| --- | --- |
| Genuine 3D laboratory | One Three.js `r187` WebGL2 canvas rendered the original isometric room and equipment |
| Business model | Original desks, computers, monitors, chairs and architecture remain present; only training, curriculum, AI activities and practical equipment are introduced |
| Forward scrolling | Progress `0.000 → 0.200 → 0.500 → 0.800 → 1.000` synchronized the canvas and active stages exactly |
| Reverse scrolling | Progress `1.000 → 0.800 → 0.400 → 0.000` restored earlier layers and the empty existing lab exactly |
| Final-stage reachability | Stage 4 and progress `1.000` were reachable at the section endpoint, including direct initialization after refresh |
| Manual comparison | With Intellion reached `1.000`; Before reached `0.000`; `aria-pressed`, visible status and scene layers matched both states |
| Keyboard and focus | Native Enter and Space activated the comparison controls; 2px Electric Blue outline with 4px offset was visible |
| Mobile alternative | 390px touch emulation used one SVG, zero canvases and both exact comparison endpoints; final Before and With Intellion screenshots passed visual inspection |
| Narrow layout | 390px and 320px document widths matched the viewport with no laboratory overflow or out-of-bounds SVG paths |
| Reduced motion | 1440px reduced-motion emulation used the SVG, zero canvases and zero section animations |
| WebGL performance | SwiftShader software-renderer check used DPR 1 and an 862×522 canvas; idle sample used 64.17ms main-thread task time over 1600ms and offscreen sample 75.35ms over 1600ms |
| Browser console | Zero application errors; only the known upstream `THREE.Clock` deprecation and headless software-WebGL notices |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run build` | Passed; all routes prerendered as static content |
| Preview | `http://localhost:3000` returned HTTP 200 |

The `scrollytelling`, `motion`, `efficient-background-processing` and `accessibility` Modern Web Guidance references informed reduced-motion fallbacks, transform-based reveals, demand/offscreen rendering and native button semantics. Browser assertions and screenshots were used because this project has no test runner.

## Phase 6 Asset Sources and Licensing

| Asset | Source | Licensing status |
| --- | --- | --- |
| Interactive computer laboratory | Original procedural geometry and canvas-generated screen textures in `src/components/three/lab-scene.tsx` | Original in-repo work; no third-party model, texture, HDRI or screen-image license required |
| Mobile laboratory illustration | Original SVG in `src/components/three/lab-illustration.tsx` | Original in-repo work; no external image license required |
| Transformation and controls | Original implementation in `src/components/three/lab-experience.tsx`, `src/components/sections/lab-transformation.tsx` and `src/app/globals.css` | Original in-repo work using the existing licensed project dependencies |

## Completed in Phase 7

- Added the exact `03 / WHAT WE TEACH` label and `Skills Beyond the Textbook.` headline after the laboratory transformation.
- Built an asymmetric editorial split layout with numbered vertical program selectors, detailed learning content and a dark sticky visual stage; mobile uses a clear selector–visual–content reading order.
- Presented Artificial Intelligence and Robotics as the two core programs, with Programming and Electronics and STEM explicitly identified as supporting learning areas.
- Added every requested learning area, original educational descriptions and links to `/programs/ai`, `/programs/robotics` and `/programs/stem` through typed data in `src/data/programs.ts`.
- Labeled every activity `Curriculum example` and stated that final curriculum details are subject to company confirmation.
- Authored original procedural React Three Fiber visuals for a neural network, mechanical robot, code symbols and microcontroller. Only the selected model mounts, with a short transform-and-opacity transition.
- Added native button tabs with `aria-selected`, a labelled `tabpanel`, roving tabindex, selection-follows-focus, Arrow-key navigation, Home/End support and a shape indicator in addition to colour.
- Added lazy WebGL activation and capability detection, DPR capped at `[1, 1.5]`, demand rendering and offscreen frame-loop pausing. Original lightweight SVG illustrations serve mobile, reduced-motion and unsupported-WebGL sessions.
- Fixed duplicate React keys discovered during visual verification; previous models no longer remain mounted and the browser console is free of application errors.
- Preserved the approved hero, About section, laboratory transformation, design tokens, navigation, routes and responsive behavior.

## Phase 7 Verification

| Check | Verified result |
| --- | --- |
| Section content | Exact label, headline, all four program names, required learning areas and curriculum qualifications passed browser assertions |
| Program selection | Real pointer input selected every program; each displayed the matching content, route link, visual name and active 3D model |
| Genuine 3D visuals | One WebGL2 canvas rendered each distinct original model; screenshots confirmed clean neural-network, robot, code-symbol and microcontroller transitions with no previous-model remnants |
| Keyboard accessibility | Trusted ArrowDown selected Robotics, End selected Electronics and STEM, Home selected AI and ArrowUp wrapped to Electronics and STEM; focus and `aria-selected` moved together |
| Tab semantics | Exactly one selected and one tabbable control for every state; selected state uses a vertical rule and arrow as well as colour |
| Program links | AI reached `/programs/ai`, Robotics reached `/programs/robotics`, and Programming reached `/programs/stem`; Electronics and STEM uses the same STEM destination |
| Mobile interaction | All four programs selected their exact content and SVG at 390px with touch emulation and zero canvases |
| Responsive overflow | Document widths matched 390px and 320px viewports; zero overflowing program elements at both sizes |
| Reduced motion | 1440px reduced-motion emulation used SVG, zero canvases and zero program-section animations |
| WebGL resource usage | Single 527×486 canvas at DPR 1 in the software-renderer check; idle sample used 83.25ms main-thread task time over 1600ms; only the active model remained mounted |
| Browser console | Zero application errors; remaining notices are the known upstream `THREE.Clock` deprecation and Next.js smooth-scroll development warning |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run build` | Passed; all routes prerendered as static content |
| Preview | `http://localhost:3000` returned HTTP 200 |

The `tabs`, `accessibility`, `motion` and `efficient-background-processing` Modern Web Guidance references informed selection-follows-focus, non-colour selection indicators, native button behavior, transform/opacity transitions and demand/offscreen rendering. Browser assertions, trusted input and screenshots were used because this project has no test runner.

## Phase 7 Asset Sources and Licensing

| Asset | Source | Licensing status |
| --- | --- | --- |
| Neural network, mechanical robot, code symbols and microcontroller | Original procedural geometry in `src/components/three/program-scene.tsx` | Original in-repo work; no third-party model, texture, HDRI or external image license required |
| Four lightweight program illustrations | Original SVGs in `src/components/three/program-illustration.tsx` | Original in-repo work; no external image license required |
| Program explorer and transitions | Original implementation in `src/components/sections/program-explorer.tsx`, `src/components/three/program-experience.tsx` and `src/app/globals.css` | Original in-repo work using the existing licensed project dependencies |

## Completed in Phase 8

- Added the original partnership label and three-line `Your Infrastructure. Our Expertise. Their Future.` headline after Training Programs.
- Created introductory copy for institutional leaders focused on using existing computer laboratories and coordinated training delivery.
- Built an original partnership diagram with separate responsibility lists for both parties, animated SVG connectors and a shared `Practical technology education.` outcome.
- Included the original five partner responsibilities and six Intellion Tech responsibilities, including progress monitoring. Current responsibilities are documented above.
- Added the complete six-step professional journey from initial consultation through practical training and progress monitoring, with original operational descriptions.
- Added an Electric Blue Become a Partner button linking to `/contact`.
- Used semantic headings, unordered responsibility lists, an ordered journey and decorative SVG hidden from assistive technologies. All diagram information remains available as readable HTML.
- Added progressive scroll-driven connector and journey reveals using native view timelines with full static defaults, feature detection and reduced-motion behavior.
- Added responsive institution–outcome–Intellion mobile composition, visible vertical connectors and compact 320px typography without horizontal overflow.
- Included no pricing, percentages, revenue sharing or confidential agreement details.
- Preserved every previously approved homepage section, navigation route, visual token and interaction.

## Phase 8 Verification

| Check | Verified result |
| --- | --- |
| Server-rendered content | Test-first assertion initially failed for the missing section, then passed with the exact label, headline, responsibilities, journey and CTA |
| Partner responsibilities | All five items matched the initial brief |
| Intellion Tech responsibilities | All six supplied items matched the Intellion Tech Provides list |
| Shared outcome | The shared outcome showed practical training on site |
| Partnership journey | All six requested steps appeared in the correct order with semantic ordered-list markup |
| Commercial boundaries | No pricing, percentages, revenue-sharing or confidential agreement details were introduced |
| Desktop diagram | 1440px screenshots confirmed the asymmetric heading, two responsibility columns, circular shared outcome and two animated SVG connectors |
| Scroll interactions | Two connectors, two connector nodes and six journey steps had native view-timeline animations in normal-motion mode |
| Responsive diagram | 390px touch emulation used the stacked institution–outcome–Intellion composition with visible vertical connectors and zero overflow |
| Narrow layout | 320px document width matched the viewport; zero overflowing section elements; headline resolved to 44px |
| Reduced motion | Zero section animations; connector offset `0px`, journey opacity `1` and transform `none` |
| CTA accessibility and size | Native link exposed as `Become a Partner`; 52px height at 320px with the existing visible focus treatment |
| Partnership enquiry | Real browser click reached `/contact` and the Contact H1 |
| Browser console | No warnings or errors during section verification; the known Next.js smooth-scroll development notice appeared after route navigation |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run build` | Passed; all routes prerendered as static content |
| Preview | `http://localhost:3000` returned HTTP 200 |

The `scroll-entry-exit-effects`, `motion` and `accessibility` Modern Web Guidance references informed native view-timeline feature detection, static reduced-motion defaults, compositor-friendly step reveals, semantic lists and decorative SVG handling. Browser assertions, screenshots and real link activation were used because this project has no test runner.

## Phase 8 Asset Sources and Licensing

| Asset | Source | Licensing status |
| --- | --- | --- |
| Partnership diagram and SVG connectors | Original implementation in `src/components/sections/institutional-partnership.tsx` and `src/app/globals.css` | Original in-repo work; no external visual or animation assets |
| Institution and technology icons | Existing Lucide React dependency | Existing project license; decorative icons hidden from assistive technologies |
| Responsibilities and journey content | `src/data/institutional-partnership.ts` | Supplied business responsibilities with original supporting copy; no fabricated commercial claims |

## MCP Availability and Usage

| Integration | Actual status | Evidence |
| --- | --- | --- |
| Context7 MCP | Available | Version-matched React Three Fiber and Drei guidance used in Phase 4; not needed for Phase 8 |
| 21st.dev Magic MCP | Unavailable in Phase 8 | Animated-link references used in Phase 2; not claimed as used in Phase 8 |
| shadcn MCP | Available | Registry detection and button research used in Phase 2; existing customized primitives were sufficient for Phase 8 |
| Playwright MCP | Available | Browser connection used in Phase 1; not needed for Phase 8 |
| Chrome DevTools MCP | Connected | Phase 8 desktop and touch-emulated diagram checks, screenshots and real CTA navigation completed successfully |

Phase 8 session update: Chrome DevTools MCP was connected and used for section verification. Context7, shadcn and Playwright tools were available but not needed; 21st.dev was unavailable and is not claimed as used.

## Next Step

Wait for instructions after Phase 14. Read both `PROJECT_CONTEXT.md` and `PROGRESS.md` before beginning the next requested phase.

## Phase Log

| Phase | Scope | Status | Verification |
| --- | --- | --- | --- |
| Project setup | Requirements and progress documentation | Complete | Documentation-only checkpoint |
| Phase 1 | Next.js foundation, dependencies, shadcn/ui and scalable structure | Complete | Dependencies, TypeScript, lint, production build and browser preview verified |
| Phase 2 | Global design tokens, reusable primitives and temporary editorial preview | Complete | Contrast, typography, accessibility, desktop/mobile layouts and production build verified |
| Phase 3 | Responsive navigation, accessible menus, routes and development placeholders | Complete | Links, keyboard, drawer, sticky states, overflow, Lighthouse, console and production build verified |
| Phase 4 | Cinematic procedural robot hero, motion system and responsive fallbacks | Complete | WebGL, interaction, CTAs, mobile/reduced-motion fallback, audits, licensing and production build verified |
| Phase 5 | Editorial About section, licensed classroom image and scroll reveal | Complete | Exact copy, typography, contrast, links, reveal, reduced motion, 390px/320px layouts, console and production build verified |
| Phase 6 | Interactive 3D laboratory transformation, four-stage scroll story, comparison controls and mobile SVG | Complete | Forward/reverse states, manual controls, keyboard focus, mobile/reduced-motion fallbacks, overflow, WebGL performance, console and production build verified |
| Phase 7 | Interactive training programs, four original 3D learning objects, accessible tabs and mobile SVGs | Complete | All program states and content, real pointer/keyboard input, links, 390px/320px layouts, reduced motion, WebGL resources, console and production build verified |
| Phase 8 | Institutional partnership responsibilities, animated diagram, six-step journey and enquiry CTA | Complete | Exact responsibilities and steps, desktop/mobile diagrams, reduced motion, enquiry link, console and production build verified |
| Phase 8.5 | Future Horizon design migration, 3D refinements and responsive corrections | Complete | Nine viewport comparisons, axe, WebGL, SVG, navigation, typecheck, lint and build verified |
| Phase 8.6 | Cinematic robot introduction | Complete | Staged and live Chrome captures, session and input checks, fallback paths, responsive layouts, typecheck, lint and production build verified |
| Phase 8.6 follow-up | Centered greeting and matching rendered fallback | Complete | Chrome with and without WebGL, responsive and session tests, typecheck, lint and production build passed |
| Phase 8.6 follow-up | Procedural energy portal and illuminated platform | Complete | Six before and after viewport pairs, motion and fallback checks, typecheck, lint and production build passed |
| Phase 9 | Interactive student learning journey | Complete | Five stages, two-way navigation, responsive and fallback tests, accessibility checks, typecheck, lint and production build passed |
| Phase 10 | Homepage redesign and relocation of detailed content | Complete | Seven sizes, Chrome and axe checks, navigation, animation, fallbacks, TypeScript, lint and production build passed |
| Phase 11 | Dedicated About Us page and leadership | Complete | Six widths, viewer controls, reduced motion, navigation, accessibility checks and production build passed |
| Phase 12 | Training programs and curriculum | Complete | Four routes, interactive models, journey, mobile navigation, accessibility checks, typecheck, lint and production build passed |
| Phase 13 | Dedicated school partnership page | Complete | School and institutional routes, contact links, timeline, FAQs, responsive screenshots, typecheck, lint and build verified |
| Phase 14 | Interactive innovation exhibition | Complete | Three models, 15 hotspots, gallery, WebGL performance, fallbacks, responsive and touch checks, typecheck, lint and build verified |
