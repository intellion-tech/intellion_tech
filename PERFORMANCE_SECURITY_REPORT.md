# Phase 18 — Performance, defensive security and enquiry quality

## Scope and decisions

This audit used a local production build, isolated Chrome profiles and a disposable PostgreSQL instance with synthetic records. The existing project documentation identifies the linked Neon branch as production. No connection to that branch, change to a hosted role or schema, real enquiry, notification, deployment or push was part of this audit.

The implementation and migration use **`public.intellion_school_enquiries`**. In the local schema, `to_regclass('public.institution_enquiries')` returned null. The existing inbox name and primary key were preserved. No parallel table was created.

**Before a hosted rollout**, review the runtime database role and [migration 002](db/migrations/002_enquiry_limits.sql) on an isolated development branch. Until the migration is applied, shared write limits are unavailable on the hosted project. Local tests cannot establish the current privileges, policies, connectivity, history or availability of the remote database.

## Measured performance

Lighthouse 12.8.2 ran sequentially against Next.js 16.5.3 in production mode on loopback using headless Chrome 159. The mobile simulation used 150 ms RTT, 1,638.4 Kbps throughput and a 4× CPU slowdown. The local build used the documented canonical origin and public indexing settings for SEO checks. Preview indexing defaults remain in place. These are local lab results. They do not establish real-user Core Web Vitals.

### Mobile retest

The comparison uses the same Lighthouse version, four categories and mobile simulation as the original audit. Each of three passes visited all ten public pages in order. Each visit launched a fresh Chrome process with a 412 × 823 viewport and device scale factor 1.75. The Next production server stayed running across visits, so its image cache could be warm. The local server used synthetic enquiry mode.

**All nine previously slow routes had a median mobile Largest Contentful Paint (LCP) below 2.5 seconds.** Privacy also stayed below the threshold. Medians ranged from 1.969 seconds on Privacy to 2.441 seconds on Contact. Of 30 individual page loads, 29 met the target. The first homepage visit took 2.592 seconds. Its next two visits took 2.392 and 2.389 seconds. Contact and Innovation had less than 70 ms of margin, so repeat the measurements on the intended host and representative phones.

Homepage median LCP improved from 3.30 to 2.392 seconds. Median transfer dropped from 456 to 289 KiB and script transfer from 246,361 to 174,105 bytes. Median performance scores ranged from 98 to 99. Accessibility, best practices and SEO scored 100 on every run. Lighthouse recorded zero cumulative layout shift (CLS) in all 30 runs.

The previous column comes from the initial Phase 18 audit below. LCP and FCP are in seconds. Performance, FCP, total blocking time (TBT) and transferred KiB are medians. The CLS column shows the largest observed layout shift score for each route. Pass/fail comparisons use unrounded values. [All 30 measurements](docs/mobile-lighthouse.csv) include the individual timings, category scores and bytes transferred.

| Route | Previous LCP | Run 1 | Run 2 | Run 3 | Median LCP | Performance | FCP | TBT (ms) | Max CLS | KiB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 3.30 | 2.592 | 2.392 | 2.389 | **2.392** | 98 | 0.758 | 42.5 | 0.0000 | 289 |
| /about | 2.78 | 2.382 | 2.363 | 2.365 | **2.365** | 98 | 0.908 | 48.5 | 0.0000 | 256 |
| /programs | 3.34 | 2.404 | 2.369 | 2.372 | **2.372** | 98 | 0.909 | 63.0 | 0.0000 | 246 |
| /programs/ai | 2.56 | 2.426 | 1.960 | 2.357 | **2.357** | 98 | 0.907 | 102.0 | 0.0000 | 253 |
| /programs/robotics | 2.56 | 2.370 | 2.364 | 2.355 | **2.364** | 98 | 0.906 | 54.0 | 0.0000 | 253 |
| /programs/stem | 3.11 | 2.374 | 2.363 | 2.383 | **2.374** | 98 | 0.905 | 66.0 | 0.0000 | 252 |
| /for-institutions | 2.99 | 2.369 | 2.212 | 2.365 | **2.365** | 98 | 0.907 | 55.0 | 0.0000 | 268 |
| /innovation | 3.42 | 2.477 | 2.433 | 2.428 | **2.433** | 98 | 0.906 | 24.5 | 0.0000 | 255 |
| /contact | 2.63 | 2.456 | 2.441 | 2.312 | **2.441** | 98 | 0.907 | 35.5 | 0.0000 | 251 |
| /privacy | 2.41 | 1.958 | 1.969 | 2.230 | **1.969** | 99 | 0.907 | 53.0 | 0.0000 | 231 |

#### Changes affecting first paint

- The layout preloads the three [local font subsets](src/app/fonts/README.md). Combined WOFF2 size fell from 91,988 to 46,840 bytes. Sora and Inter retain their variable weights. IBM Plex Mono retains weight 500. Local fonts cover the site's current English copy. Other glyphs use system fallback.
- Mobile navigation opens a native modal dialog, with links mounted on first use. Shared button styles can now load without the full button component. Turbopack groups small scripts while keeping the interactive 3D imports separate. The partnership page owns its diagram, timeline and FAQ styles.
- Self-hosted production builds precompress JavaScript and CSS chunks with Node's Brotli encoder. The original chunks remain available. Keep both representations together and honor `Vary: Accept-Encoding` at any cache. Vercel builds skip this step. Recheck compression on the approved host.
- The home and closing robots reuse one of two AVIF stills prepared from the original WebP. The mobile candidate is 20,124 bytes. This removes on-demand conversion from the first request. The one-shot greeting and activation clips bypass the still sources. The SVG error fallback loads only if needed. High-priority images have explicit decoding hints. The processor, rover and gallery request responsive image sizes. The classroom photo loads within 360 px of the viewport and has a no-script fallback. Journey illustrations now use native lazy loading. The procedural models and animation timelines remain unchanged.

#### Browser checks

In a separate Playwright pass, Chrome applied network and CPU throttling directly at 390 × 844 with touch emulation, a 1.75 device scale factor and software WebGL enabled. The settings were 150 ms latency, 1,638.4 Kbps down, 675 Kbps up and 4× CPU slowdown. Each route opened in a fresh browser context. A PerformanceObserver recorded the latest LCP candidate through 4.5 seconds after the load event. There was one sample per route. Keep these values separate from the simulated Lighthouse medians.

| Route | Direct LCP (ms) | Route | Direct LCP (ms) |
| --- | ---: | --- | ---: |
| / | 1,100 | /programs/stem | 832 |
| /about | 984 | /for-institutions | 812 |
| /programs | 872 | /innovation | 876 |
| /programs/ai | 852 | /contact | 968 |
| /programs/robotics | 840 | /privacy | 744 |

- Chrome loaded all three fonts on all ten pages without horizontal overflow, failed HTTP responses or uncaught page errors during the direct pass.
- With reduced motion enabled and WebGL disabled, axe-core reported zero violations under the selected WCAG A and AA rules at 390 × 900 and 1440 × 900. This covered all pages, both open navigation menus and the form with validation errors. Escape returned focus to the menu triggers. With JavaScript disabled, all ten pages retained their main heading and both classroom photos loaded.
- Blocking the robot poster showed the SVG fallback and revealed the headline. The mobile journey loaded all five stages and their alternate illustrations in both directions.
- The phone hero displayed the poster before the headline and played the greeting on request. At 768 and 1280 px, Chrome rendered the live hero before revealing the headline. Replay, skip, pause, resume and scroll guidance worked on desktop. The software renderer took around 6.5 seconds from navigation to the headline reveal in that check. This is separate from the phone LCP measurement. Confirm animation timing on hardware-accelerated devices.
- All 34 production JS and CSS chunks matched the original files after decoding in four request cases. Chrome-style requests received Brotli. Gzip, identity and requests excluding Brotli with `br;q=0` received compatible responses.

#### Reproducing the lab test

Build with the project’s documented canonical origin, public indexing configuration and synthetic enquiry mode in a local test environment. Run `npm run build`, then `npm run start -- --hostname 127.0.0.1 --port 3180` using the same settings. Keep the default Lighthouse mobile throttling. With Lighthouse 12.8.2 available locally, run this from a separate terminal and save the output outside the public directory.

```bash
for pass in 1 2 3; do
  for route in '' about programs programs/ai programs/robotics programs/stem for-institutions innovation contact privacy; do
    name=${route:-home}
    lighthouse "http://127.0.0.1:3180/$route" \
      --chrome-flags="--headless --disable-dev-shm-usage --no-first-run --disable-extensions" \
      --only-categories=performance,accessibility,best-practices,seo \
      --output=json --output-path="/tmp/intellion-${pass}-${name//\//-}.json" --quiet
  done
done
```

### Initial Phase 18 measurements

The first row is one pre-change homepage run. The original Phase 18 homepage row uses the median of three runs per metric. Other routes have one run each in this earlier comparison. Transfer includes all resources seen in that run. It varies with the viewport, cache state and browser capabilities.

| Route | Performance | Accessibility | Best practices | SEO | FCP (s) | LCP (s) | CLS | TBT (ms) | KiB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| / before | 76 | 100 | 100 | 100 | 0.92 | 7.18 | 0.0000 | 43 | 1137 |
| / after initial audit | 92 | 100 | 100 | 100 | 1.51 | 3.30 | 0.0022 | 21.5 | 456 |
| /about | 96 | 100 | 100 | 100 | 1.36 | 2.78 | 0.0004 | 25 | 499 |
| /programs | 92 | 100 | 100 | 100 | 1.36 | 3.34 | 0.0188 | 28.5 | 454 |
| /programs/ai | 97 | 100 | 100 | 100 | 1.36 | 2.56 | 0.0123 | 59 | 371 |
| /programs/robotics | 97 | 100 | 100 | 100 | 1.36 | 2.56 | 0.0139 | 68 | 371 |
| /programs/stem | 93 | 100 | 100 | 100 | 1.51 | 3.11 | 0.0030 | 48 | 370 |
| /for-institutions | 94 | 100 | 100 | 100 | 1.51 | 2.99 | 0.0177 | 34 | 380 |
| /innovation | 91 | 100 | 100 | 100 | 1.36 | 3.42 | 0.0168 | 30 | 448 |
| /contact | 96 | 100 | 100 | 100 | 1.51 | 2.63 | 0.0023 | 43.5 | 368 |
| /privacy | 98 | 100 | 100 | 100 | 1.36 | 2.41 | 0.0068 | 56 | 347 |

All ten routes met the four category targets and the CLS target. Before the mobile follow-up, only Privacy met the 2.5-second simulated LCP goal. The slowest initial Phase 18 LCP was 3.42 seconds on Innovation. TBT means total blocking time. FCP means first contentful paint.

### Changes in the original audit

- Homepage transfer fell from 1,137 to 456 KiB, about 60%. Transferred JavaScript fell from 295,102 to 246,361 bytes, about 17%. The JavaScript figures measure transferred scripts for this visit. Mobile LCP improved from 7.18 to 3.30 seconds. The final three LCP readings were 3.27, 3.33 and 3.30 seconds. All three performance scores were 92. First contentful paint regressed from 0.92 to 1.51 seconds in this comparison. The single baseline run limits conclusions about small differences.
- The first phone render previously fetched the robot still and switched to a 510 KiB greeting clip. It now keeps a responsive poster, sizes it explicitly and starts the accompanying text after image load. The measured poster was 23,607 bytes. The later wave and motion controls remain available. The first desktop visit retains the live robot timeline.
- Next Image negotiates AVIF and WebP for supported stills. The Innovation page uses the existing rover still with a short entrance below 768 px, saving the 1.3 MB assembly download on phones. The larger-screen assembly remains. The initial audit preloaded Sora alone. The follow-up preloads all three smaller local font files.
- Server-rendered pages pass only the five fields the homepage program preview needs. Removed obsolete program panel CSS and client branches. The desktop Programs menu loads only at desktop widths, with a working Programs link during loading. GSAP and ScrollTrigger load for motion-enabled larger screens. CSS starts text entrances without a second hide/reveal at hydration. Page history and native scrolling remain in use.
- Project import and configuration checks found no remaining use of `lenis`, `motion` or `@react-three/postprocessing`. Removed those dependencies and updated the lockfile. No runtime dependencies were added.

**Targets.** Performance 90+, accessibility, best practices and SEO 95+, LCP ≤2.5 s, CLS ≤0.1, INP ≤200 ms. The mobile follow-up above supersedes this initial comparison. Lighthouse total blocking time is a separate lab metric from INP.

### Initial local interaction measurements

A separate Playwright run used Chrome at 390 × 844 with touch emulation, WebGL disabled, direct DevTools throttling (150 ms latency, 1,638.4 Kbps down, 675 Kbps up and 4× CPU slowdown) and the Web Vitals library bundled with Next.js. The test harness loaded that library in the test browser only. It opened and closed the menu, selected programs, triggered form validation, typed synthetic institution details and moved between form steps.

| Route | INP | LCP | CLS |
| --- | ---: | ---: | ---: |
| / | 80 ms | 1.04 s | 0.0022 |
| /contact | 80 ms | 0.90 s | 0.0001 |

Each row covers one scripted browser session with direct throttling. Lighthouse simulates network and CPU behavior from a trace and produced the higher LCP numbers above. Keep the methods separate. There is no field INP or real-user percentile in this report.

## WebGL review

Chrome with software WebGL 2 rendered the following scenes at a 1280 × 800 viewport. The test counted WebGL draw calls and triangle primitives submitted per sampled animation frame, including shadow passes. Counts describe these states, not hardware frame rates.

| Scene and sampled state | Draw calls | Triangles |
| --- | ---: | ---: |
| Homepage robot, steady, before | 139 | 134,888 |
| Homepage robot, steady, after | 126 | 125,672 |
| Program explorer, neural network | 3 | 5,142 |
| About processor | 21 | 15,510 |
| Programs studio | 52 | 40,792 |
| Learning journey, stage transition | 158 | 100,272 |
| Exhibition, exploded car | 93 | 17,220 |

- Shared silver, ceramic and dark finishes within each robot. Batched static bolts and vents with instanced meshes and trimmed subdivisions on small limbs. Preserved face geometry, animated emissive materials, the 512² shadow map and the hero environment resolution. Fully retracted halo layers stop rendering. No new particle or postprocessing passes were added.
- The About processor reuses three disposable circuit textures in place of five 768² maps. Two 512² surfaces and one 256² core reduce base-level pixel count by 80%. The program preview skips unused network geometry, uses a 64² light environment and replaces a contact-shadow pass and blur targets with a soft procedural footprint. Smaller journey parts use fewer segments. Stationary exhibit hotspot coordinates skip redundant DOM writes.
- Shared DPR is capped at 1.25. Intersection and document visibility stop offscreen drawing. Demand viewers invalidate on input and while settling. Context loss releases scene children and restoration reinitializes scene resources. In the test, the hero's cumulative draw count stayed at 7,689 during pause and 10,115 during the offscreen sample. Drawing resumed after both manual resume and simulated context loss. Navigating to Contact twice left zero canvas elements.
- Verified phone, tablet and desktop entrances, replay, skip, reverse scroll, model changes and reduced-motion fallbacks. A simulated low-memory and Save-Data device loaded zero canvases and no automatic robot clips on the four tested scene routes. This does not prove the absence of native GPU leaks on every physical device. A longer hardware Chrome session remains useful.

## Enquiry storage and defensive controls

### Local database verification

A private Unix socket served PostgreSQL 19.0 at READ COMMITTED. The local test applied [001](db/migrations/001_school_enquiries.sql) and [002](db/migrations/002_enquiry_limits.sql) in order. The real Next.js Server Action and Neon client were exercised with a local test transport that forwarded the bound SQL and parameters to PostgreSQL. A separate local test owner verified stored rows. The transport tested SQL, driver result handling and UI behavior without exercising Neon networking or TLS.

| Check | Local result |
| --- | --- |
| Restricted writer | INSERT permitted. No SELECT, UPDATE, DELETE or TRUNCATE privileges. A read and an insert without consent were denied. |
| Daily idempotency | Eight concurrent copies produced one stored row and seven duplicate responses. |
| Shared contact limits | Eight distinct messages sharing an email produced five writes and three limits. A separate phone test, including plus-sign variants, produced the same result. |
| Shared volume limit | A 125-request synthetic batch produced 120 writes and five busy responses. |
| Browser save | A mobile submission produced exactly one matching row with the expected count, program and consent. A pending double submit and later retry added no rows. |
| Final isolated database | All 133 stored records had distinct fingerprints, synthetic .test email addresses and affirmative consent. The temporary database server was stopped. |

### Implementation and remaining configuration

1. The action validates on the server even when client validation is bypassed. It rejects repeated fields, bad institution and program options, malformed email and phone values, unsupported control characters, invalid counts and dates, missing consent, and a populated, missing or repeated honeypot. The form asks for an aggregate count and explicitly discourages individual student details. Free text still requires handling as potentially sensitive.
2. Both the fingerprint and JSON are bound parameters. PostgreSQL supplies the timestamp and UTC day. The primary key on day and fingerprint handles concurrent retries. The adapter avoids returning inbox data, disables fetch caching, sets a 10-second timeout and acknowledges only an INSERT command with exactly one affected row. Zero rows gives a duplicate message. Indeterminate results and connection failures never produce a receipt. A timed-out request may already have committed. Retrying the same normalized payload on the same UTC day is idempotent.
3. Server memory tracks hashed contact attempts and a total attempt budget, expiring old entries. The new database trigger counts accepted writes across instances on the existing table, including the current insert. It serializes the count with a transaction advisory lock and uses a timestamp index. Above five writes per email or phone per 15 minutes, or 120 total per minute, it raises a private code and rolls back. The application translates those codes into retry guidance. These are starting thresholds for review. Local attempt budgets reset on cold starts. Shared write limits cannot prevent traffic from consuming serverless invocations or exhausting the global budget.
4. The configured username resembles an owner role. This is a naming observation only. The first migration enables row-level security but defines no writer policy. A table owner can normally bypass those policies. Keep the migration owner separate from the runtime login. Use a dedicated non-owner without elevated memberships or BYPASSRLS. Review inherited permissions, other permissive policies and existing grants before adopting this example. The trigger function runs with its owner's privileges, uses a fixed search path, qualifies its table and revokes public execution. Its owner must be able to count recent rows. A forced-RLS setup requires a separate review of that visibility.
5. Production requires an explicit storage mode. Use `INTELLION_ENQUIRY_MODE=neon` and a private server-side `DATABASE_URL` for the restricted login after configuration. Never use a public-prefixed variable for that URL. Local files are unsuitable for ephemeral serverless instances and the action refuses local mode on Vercel. Local and synthetic file modes still use a private directory, exclusive temporary files and atomic publication. The local tests use temporary directories.

The equivalent of the role-specific grant and policy tested locally is below. The sample assumes a separately provisioned restricted role named `enquiry_writer`. Do not run it against production without a grants review and an approved change window. No credential belongs in this file.

```sql
GRANT USAGE ON SCHEMA public TO enquiry_writer;
GRANT INSERT ON public.intellion_school_enquiries TO enquiry_writer;
CREATE POLICY enquiry_insert ON public.intellion_school_enquiries
  FOR INSERT TO enquiry_writer
  WITH CHECK (
    details->'consent' = 'true'::jsonb
    AND received_at = statement_timestamp()
  );
```

After applying the migrations on an authorized development branch, use a synthetic .test contact, verify one row through a separate authorized reader, retry it, check denied reads as the writer and confirm the two shared rate limits. Verify the hosted connection's certificate and role settings there. No remote branch or credential was created here.

## HTTP, credentials and privacy

- `DATABASE_URL` is read by the server action. Both storage adapters use `server-only`. The configured connection string, password variants, PostgreSQL URL prefixes and the variable name had zero matches in 59 built static assets and 63 generated HTML, RSC and route-body files. No credentials were printed. Git ignored the tested environment files, `.neon` and the private inbox. Only `.env.example` was tracked among those paths.
- Tested all ten pages for the configured content security, anti-framing, MIME sniffing, referrer and permissions headers and absence of X-Powered-By. The CSP limits base URLs, objects, framing and form destinations. It does not restrict scripts, styles or images. Test a stricter policy in report-only mode with Next.js hydration, the inline intro, Three.js and existing transitions before enforcement. Verify HTTPS and HSTS at the edge before enabling a long-lived transport policy.
- The Server Action body limit is 32 KiB. An oversized local request was rejected without a write. Next.js logged an internal 413 size error and returned a generic HTTP 500 action response. The form showed a safe failure and retained entries. A hosting-layer request limit can return an explicit 413 before reaching the framework.
- There are no application logs of submitted fields or connection strings in the reviewed path. Local error responses omitted the test database name, diagnostics, socket and connection details. Hosting and database log settings were outside the audit. Limit access and review retention of logs and backups. Records currently remain until manual removal. Confirm a deletion period and privacy contact with the company.
- The final `npm audit` result reported zero known vulnerabilities across all severities. No automated dependency report guarantees the absence of defects.

## Reliability and accessibility checks

- `npm run typecheck`, `npm run lint`, `npm run test:enquiry` (8 passed), `npm run build` and `git diff --check` passed. Ten public routes, sitemap and robots output were generated. No-JavaScript Chrome verified the public pages, 29 internal links, head metadata, structured data, share assets, the 308 legacy redirect and 404 page.
- Browser tests at 390 × 844 covered missing fields, malformed contact details, interrupted requests, an unavailable database socket, preserved inputs, disabled pending controls, repeated clicks, storage confirmation, duplicate feedback and oversized requests. Regression tests also cover invalid institution types, consent, program choices, honeypots, configuration errors, file failures, malformed driver results and throttling codes. The test mode and transport mocks send no external messages.
- Playwright and axe-core 4.14.1 reported zero violations under the selected WCAG A/AA checks at 390 × 900 and 1440 × 900 with reduced motion and WebGL disabled. This covered all ten pages, both open menu states and both invalid form states. No horizontal overflow was measured. Tab reached the skip link first, Escape returned focus to each menu trigger, and arrow, Home and End keys selected the program tabs. The form has a stronger focus indicator. Validation focuses the first invalid field. Storage failures focus the alert and confirmed saves focus the receipt.
- A normal-motion Lighthouse pass caught a skipped heading level in the partnership diagram and transient low contrast on Privacy. Added a section heading and kept mobile scroll text opaque. The final checks cover automated rules and keyboard behavior. Screen reader and physical-device testing remain advisable.

## Recommended follow-up

1. Review the migration and restricted role on an isolated Neon development branch. Check hosted writer permissions, database timeouts and retry behavior with synthetic data before authorizing any rollout.
2. Add provider-level abuse controls for excessive requests, using trusted proxy metadata only. Review the global write budget and advisory-lock contention against expected traffic.
3. Repeat these measurements on real phones and the approved host. Confirm the negotiated encoding, image transfer and variability on cold visits. Compare repeated runs on the same device and network before changing the animation timing again. Obtain field LCP, CLS and INP from an approved source when available. No analytics or external monitoring was added.
