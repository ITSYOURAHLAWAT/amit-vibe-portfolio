import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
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
  it("orders featured case studies with BreatheWise AI, CriticAI, ShopifyGuard-RAG", () => {
    assert.deepEqual(
      CASE_STUDIES.map((study) => study.slug),
      ["breathewise-ai", "critic-ai", "shopifyguard-rag"]
    );
  });

  it("ensures every case study has required fields and valid URLs", () => {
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
    }
  });

  it("defines all 6 AI-first workflow stages in sequence", () => {
    assert.equal(WORKFLOW_STAGES.length, 6);
    assert.deepEqual(
      WORKFLOW_STAGES.map((stage) => stage.step),
      ["01", "02", "03", "04", "05", "06"]
    );
    for (const stage of WORKFLOW_STAGES) {
      assert.ok(stage.description.length > 0);
      assert.ok(stage.evidence.length > 0);
    }
  });

  it("organizes skills into the 4 target role categories with valid case-study links", () => {
    const validSlugs = new Set(CASE_STUDIES.map((s) => s.slug));
    assert.equal(SKILL_GROUPS.length, 4);
    for (const group of SKILL_GROUPS) {
      assert.ok(group.skills.length >= 5);
      for (const work of group.relatedWork) {
        assert.ok(validSlugs.has(work.slug));
      }
    }
  });

  it("keeps verified experience, education, nav links, proof stats, and terminal facts", () => {
    assert.equal(EXPERIENCE.length, 3);
    assert.ok(EDUCATION.certifications.length === 2);
    assert.ok(PROOF_STATS.length === 3);
    assert.ok(NAV_LINKS.some((link) => link.href === "/#workflow"));

    const commands = new Set(TERMINAL_FACTS.map((fact) => fact.command));
    for (const required of ["whoami", "projects", "workflow", "experience", "skills", "contact"]) {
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
