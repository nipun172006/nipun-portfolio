import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the portfolio homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Nipun Patel Thumu — Backend &amp; Applied AI Engineering<\/title>/i,
  );
  assert.match(html, /Building systems/);
  assert.match(html, /View selected work/);
  assert.match(html, /ScribeFlow/);
  assert.match(html, /Distributed Search Typeahead System/);
  assert.match(html, /LexGuard/);
  assert.match(html, /href="https:\/\/lexguard-fawn\.vercel\.app\/"/);
  assert.match(html, /Teaching Assistant experience/);
  assert.match(html, /Teaching Assistant — MERN Full-Stack Development/);
  assert.match(html, /Buddy — First-Year Computer Science Curriculum/);
  assert.match(html, /Part-time/);
  assert.match(html, /approximately 30 first-year students/i);
  assert.match(html, /approximately three times per week/i);
  assert.match(html, /40 students/i);
  assert.match(html, /two labs each week/i);
  assert.match(html, /August 2026/);
  assert.match(html, /November 2026/);
  assert.match(html, /August 2025/);
  assert.match(html, /June 2026/);
  assert.match(html, /mailto:nipunthumu17@gmail\.com/);
  assert.match(html, /Scaler School of Technology/);
  assert.match(html, /BITS Pilani/);
  assert.match(html, /aria-label="Primary navigation"/);
  assert.match(html, /class="wordmark-goggles"/);
  assert.match(html, /class="wordmark-cord"/);
  assert.doesNotMatch(html, />NT</);
  assert.match(html, /href="https:\/\/github\.com\/nipun172006"/);
  assert.match(html, /href="https:\/\/in\.linkedin\.com\/in\/nipun-thumu17"/);
  assert.match(html, /href="\/resume\.pdf"/);
  assert.match(html, /download="Nipun_Patel_Thumu_Resume\.pdf"/);
  assert.match(html, /Email me/);
  assert.match(html, /class="contact-orbit"/);
  assert.doesNotMatch(html, /<meta[^>]+(?:og:image|twitter:image)/i);
  assert.doesNotMatch(html, /<img[^>]+nipun-character-v1\.webp/i);
  assert.doesNotMatch(html, /Illustrated from life|Nipun, in motion/);
  assert.doesNotMatch(html, /profile\.jpg/);
  assert.doesNotMatch(html, /_vinext\/image/);
  assert.doesNotMatch(html, /YOUR_|codex-preview|Starter Project|SkeletonPreview/);
});

test("renders the project index with source-only fallbacks", async () => {
  const response = await render("/projects");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>Projects — Nipun Patel Thumu<\/title>/i);
  assert.match(html, /03 detailed case studies/);
  assert.match(html, /Python HTTP\/1\.1 Server/);
  assert.match(html, /Math Animation Generator/);
  assert.match(html, /University Library Platform/);
  assert.match(html, /RideShare Backend/);
  assert.match(html, /Anvil Retrieval Controller/);
  assert.match(html, /Coursework foundations/);
  assert.match(html, /MiniProjectMERN/);
  assert.match(html, /Low-Level Design Exercises/);
  assert.match(html, /Redis/);
  assert.match(html, /Consistent hashing/i);
  assert.match(html, /Cache invalidation/i);
  assert.match(html, /Batching/i);
  assert.match(html, /SQLite fallback/i);
  assert.match(html, /Source only/);
  assert.match(html, /href="https:\/\/scribeflow\.onrender\.com\/"/);
  assert.match(html, /href="https:\/\/lexguard-fawn\.vercel\.app\/"/);
  assert.match(html, /href="https:\/\/mern-final-project-phi\.vercel\.app\/"/);
  assert.match(html, /Live demo/);
});

for (const [slug, name] of [
  ["scribeflow", "ScribeFlow"],
  ["search-typeahead", "Distributed Search Typeahead System"],
  ["lexguard", "LexGuard"],
]) {
  test(`renders the ${name} case study`, async () => {
    const response = await render(`/projects/${slug}`);
    assert.equal(response.status, 200);

    const html = await response.text();
    assert.match(html, new RegExp(`<title>${name} Case Study`));
    assert.match(html, /Problem &amp; solution/);
    assert.match(html, /Engineering decisions/);
    assert.match(html, /Testing and reliability/);
    assert.match(html, /Current limitations/);
    assert.match(html, /Back to projects/);
    if (slug === "lexguard") {
      assert.match(html, /href="https:\/\/lexguard-fawn\.vercel\.app\/"/);
    }
  });
}

test("renders accessible shared navigation", async () => {
  const response = await render("/projects");
  const html = await response.text();

  assert.match(html, /aria-label="Primary navigation"/);
  assert.match(html, /aria-label="Mobile navigation"/);
  assert.match(html, /aria-controls="mobile-navigation"/);
  assert.match(html, /href="\/projects"/);
  assert.match(html, /href="\/#contact"/);
  assert.ok((html.match(/mailto:nipunthumu17@gmail\.com/g) ?? []).length >= 2);
  assert.ok((html.match(/href="\/resume\.pdf"/g) ?? []).length >= 2);
  assert.match(html, /Résumé/);
});

test("renders confirmed profile facts and keeps optional details private", async () => {
  const [profile, page, journeyHero, aboutPortrait] = await Promise.all([
    readFile(new URL("../app/data/profile.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/JourneyHero.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/AboutPortrait.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(profile, /professionalEmail: "nipunthumu17@gmail\.com"/);
  assert.match(profile, /linkedInUrl: "https:\/\/in\.linkedin\.com\/in\/nipun-thumu17"/);
  assert.match(profile, /institutionName: "Scaler School of Technology"/);
  assert.match(profile, /degreeAwardingUniversity: "BITS Pilani"/);
  assert.match(profile, /degreeTitle: "B\.Sc\. in CSE"/);
  assert.match(profile, /expectedGraduationYear: "2027"/);
  assert.match(profile, /institutionCompletionYear: "2028"/);
  assert.match(profile, /internshipAvailability: "Available for software engineering internships year-round"/);
  assert.match(profile, /profilePhotoPath: "\/profile\.jpg"/);
  assert.match(profile, /profileIllustrationPath: "\/nipun-character-v1\.webp"/);
  assert.match(profile, /resumePath: "\/resume\.pdf"/);
  assert.doesNotMatch(page, /Portrait of|profilePhotoPath/);
  assert.match(page, /<AboutPortrait src=\{profile\.profileIllustrationPath\}/);
  assert.match(aboutPortrait, /isOpen &&/);
  assert.match(aboutPortrait, /Nipun wearing sunglasses and a glasses cord/);
  assert.doesNotMatch(journeyHero, /fillText\(["']17["']/);
  assert.doesNotMatch(page, /YOUR_EMAIL_HERE|YOUR_LINKEDIN/);
});

test("keeps contact destinations unique between the contact moment and footer", async () => {
  const [page, footer] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/SiteFooter.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /contact-orbit-primary/);
  assert.match(page, /contact-orbit-satellite/);
  assert.doesNotMatch(page, /profile\.resumePath|profile\.githubUrl/);
  assert.doesNotMatch(footer, /profile\.professionalEmail|profile\.linkedInUrl/);
  assert.match(footer, /profile\.resumePath/);
  assert.match(footer, /profile\.githubUrl/);
});

test("does not publish unconfirmed TA claims or private employment information", async () => {
  const response = await render("/");
  const html = await response.text();

  assert.doesNotMatch(html, /₹|10,000|12,000|stipend|salary/i);
  assert.doesNotMatch(html, /offer letter|payslip|student id|signature|phone number|personal address/i);
  assert.match(html, /class="experience-highlights"/);
  assert.match(html, /Reviewed assignments and projects/);
});

test("provides a reduced-motion fallback", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /animation: none !important/);
  assert.match(css, /transition: none !important/);
  assert.match(css, /scroll-behavior: auto !important/);
});
