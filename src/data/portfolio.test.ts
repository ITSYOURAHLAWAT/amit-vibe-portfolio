import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
  AI_ENGINEERING_CASE_STUDY,
  CASE_STUDIES,
  EDUCATION,
  EXPERIENCE,
  NAV_LINKS,
  PROOF_STATS,
  SITE_CONFIG,
  SKILL_GROUPS,
  TERMINAL_FACTS,
  WORKFLOW_STAGES,
} from "./portfolio.ts";

describe("portfolio data integrity", () => {
  it("orders featured case studies with CriticAI, BreatheWise AI, ShopifyGuard-RAG", () => {
    assert.deepEqual(
      CASE_STUDIES.map((study) => study.slug),
      ["critic-ai", "breathewise-ai", "shopifyguard-rag"]
    );
  });

  it("includes all three CriticAI URLs and required case study fields", () => {
    const criticAi = CASE_STUDIES[0];
    assert.equal(criticAi.slug, "critic-ai");
    assert.equal(criticAi.liveUrl, "https://critic-ai-application.vercel.app/");
    assert.equal(
      criticAi.demoUrl,
      "https://critic-ai-application.vercel.app/demo/debate"
    );
    assert.equal(criticAi.repoUrl, "https://github.com/ITSYOURAHLAWAT/CriticAI");
    assert.ok(criticAi.deepDive);

    for (const study of CASE_STUDIES) {
      assert.ok(study.title.length > 0);
      assert.ok(study.problem.length > 0);
      assert.ok(study.contribution.length > 0);
      assert.ok(study.measurableResult.length > 0);
      assert.ok(study.stack.length > 0);
      assert.ok(study.architectureSteps.length >= 3);
      assert.ok(study.results.length > 0);
      assert.ok(study.repoUrl.startsWith("https://github.com/ITSYOURAHLAWAT"));
      if (study.liveUrl) {
        assert.ok(study.liveUrl.startsWith("https://"));
      }
      if (study.demoUrl) {
        assert.ok(study.demoUrl.startsWith("https://"));
      }
    }
  });

  it("defines the AI-assisted engineering case study with bundle metrics and 4 stages", () => {
    assert.equal(AI_ENGINEERING_CASE_STUDY.stages.length, 4);
    assert.equal(AI_ENGINEERING_CASE_STUDY.performanceMetric.before, "~1.18 MB");
    assert.equal(AI_ENGINEERING_CASE_STUDY.performanceMetric.after, "474 KB");
    assert.ok(AI_ENGINEERING_CASE_STUDY.myResponsibilities.length >= 5);
    assert.ok(AI_ENGINEERING_CASE_STUDY.agentContributions.length >= 4);
    assert.ok(AI_ENGINEERING_CASE_STUDY.debuggingExample.rootCause.includes("overflow: hidden"));
  });

  it("defines all 8 responsible AI-assisted workflow stages in sequence", () => {
    assert.equal(WORKFLOW_STAGES.length, 8);
    assert.deepEqual(
      WORKFLOW_STAGES.map((stage) => stage.step),
      ["01", "02", "03", "04", "05", "06", "07", "08"]
    );
    for (const stage of WORKFLOW_STAGES) {
      assert.ok(stage.description.length > 0);
      assert.ok(stage.evidence.length > 0);
    }
  });

  it("organizes skills into 6 discoverable categories with valid case-study links", () => {
    const validSlugs = new Set(CASE_STUDIES.map((s) => s.slug));
    assert.equal(SKILL_GROUPS.length, 6);
    for (const group of SKILL_GROUPS) {
      assert.ok(group.skills.length >= 3);
      for (const work of group.relatedWork) {
        assert.ok(validSlugs.has(work.slug));
      }
    }
  });

  it("keeps verified experience, education, nav links, proof stats, and terminal facts", () => {
    assert.equal(EXPERIENCE.length, 3);
    assert.ok(EDUCATION.certifications.length === 2);
    assert.equal(PROOF_STATS.length, 4);
    assert.ok(NAV_LINKS.some((link) => link.href === "/#ai-assisted-engineering"));

    const commands = new Set(TERMINAL_FACTS.map((fact) => fact.command));
    for (const required of [
      "whoami",
      "projects",
      "ai-engineering",
      "workflow",
      "experience",
      "skills",
      "contact",
    ]) {
      assert.ok(commands.has(required), `Missing terminal command: ${required}`);
    }
  });

  it("references existing public assets for portrait and resume", () => {
    if (SITE_CONFIG.portraitUrl) {
      const portraitFile = path.join(process.cwd(), "public", SITE_CONFIG.portraitUrl);
      assert.ok(fs.existsSync(portraitFile), `Missing portrait at ${portraitFile}`);
    }
    const resumeFile = path.join(process.cwd(), "public", SITE_CONFIG.resumeUrl);
    assert.ok(fs.existsSync(resumeFile), `Missing resume at ${resumeFile}`);
  });
});
