# MediBook — Final Audit Remediation Report

**Date:** December 26, 2026  
**Project Root:** `C:\Users\Jebril\Desktop\medibook\medibook`  
**Deliverables Directory:** `MediBook_Final_Deliverables/`  
**Official Rubric:** *Human Computer Interaction: Course Project — From Idea to Tested Prototype with Design Thinking* (Dr. Ghassan A. O. AbuSamhadana, Al-Azhar University – Gaza)

---

## 1. Remediation Summary Table

| # | Audit Finding | Original Status | Action Taken | Modified / Created Files | Supporting Evidence |
|---|---|---|---|---|---|
| 1 | Missing updated `.md` & `.docx` in `MediBook_Final_Deliverables/` | **Critical** | Created synchronized master `MediBook_Final_Report.md` and exported matching `MediBook_Final_Report.docx` (40 tables, 21 images) and `MediBook_Final_Report.pdf` (35 pages: 29 body + 6 appendix). | `MediBook_Final_Report.md`, `MediBook_Final_Report.docx`, `MediBook_Final_Report.pdf` | File sizes, OOXML structure, visual PDF inspection |
| 2 | Stale contradictory text ("source code not supplied", "no browser automation", "Esc unverified") | **High** | Removed all stale statements in §1.4, §5.1, §5.6, §5.7, Ref [12], and Appendix H; replaced with accurate code-verified & test-verified statements. | `MediBook_Final_Report.md` (§1.4, §5.1, §5.6–5.7, §9.3, App. H) | Zero stale pattern hits verified programmatically |
| 3 | Outdated figure & section cross-references (`Fig. 2–21`, `Fig. 8–21`, `Fig. 2–29`, `I-1/I-2`, `7.6.1–7.6.4`) | **High** | Renumbered all visuals sequentially (`Figure 1`–`Figure 22`) and aligned every in-text reference, Table 2, §7.8, Appendix I, and Appendix J to `Figure 1–22` and `§7.7`. | `MediBook_Final_Report.md` | Verified all 21 `<img>` paths and captions |
| 4 | Journey maps in §2.9 not formatted as 4-row tables | **Medium** | Converted Rana's and Heba's journey maps into 4-row tables (`Action`, `Task list`, `Feeling adjective`, `Improvement opportunities`) preserving all original data. | `MediBook_Final_Report.md` (§2.9) | Course Brief §4.2 |
| 5 | Missing low-fidelity wireframes, Crazy Eights sheet, and persona illustrations | **Medium** | Generated clearly labeled post-hoc grayscale `wireframes-redrawn.png` (Fig. 4), `crazy-eights-reconstructed.png` (Fig. 3), and neutral `personas-illustrative.png` (Fig. 2). | `images/wireframes-redrawn.png`, `images/crazy-eights-reconstructed.png`, `images/personas-illustrative.png`, `MediBook_Final_Report.md` | Visually inspected in PDF |
| 6 | Iteration-1 §6.5 modification-task inconsistency & missing Iteration-2 human test package | **High** | Preserved §6.5 inconsistency verbatim; added §7.7.2 and 5 unpopulated templates in `templates/` for genuine future sessions. | `templates/usability_test_protocol.md`, `participant_consent_template.md`, `observation_sheet.md`, `usability_results_template.md`, `recruitment_checklist.md` | Zero fabricated participant data |
| 7 | Original evidence & previous PDF backup | **Required** | Archived original `photos/`, original `.md`, and `TEST_REPORT.md` in `original_evidence/` and backed up prior PDF in `backup_before_completion/`. | `original_evidence/*`, `backup_before_completion/MediBook_Final_Report_prev.pdf` | Directory verification |

---

## 2. Tests Actually Executed vs. Previously Reported

| Test / Check | Execution Status | Result |
|---|---|---|
| `node MediBook_Final_Deliverables/qa/verify_lib.mjs` | **Independently Executed** (isolated in-memory `localStorage`) | **10/10 PASSED** |
| `node MediBook_Final_Deliverables/qa/e2e_cdp.mjs` (against local `vite preview`) | **Independently Executed** (Headless Chrome + CDP) | **33/33 PASSED** (including **35/35** responsive overflow & **7/7** sticky footer checks) |
| Skip-link (`.skip`) & Time-slot CSS polish (`320, 390, 1440 px`) | **Independently Executed** (Headless Chrome + CDP) | **Skip-link PASSED**; **3/3 viewports PASSED** (`white-space: nowrap`, 0 overflow) |
| `npm run build` (`vite build`) | **Independently Executed** | **PASSED** (44 modules, 1.68 s, 0 errors) |
| Live screen-reader evaluation (NVDA / VoiceOver / TalkBack) | **Not Performed** | Disclosed honestly in §7.5, §8.1, and Appendix K |
| Firefox / Safari cross-browser E2E | **Not Performed** | Disclosed honestly in §8.1 and Appendix K |
| Iteration-2 human usability retest (5 participants) | **Not Performed** (Requires real humans) | Templates prepared in `templates/`; disclosed in §6.5, §7.7.2, §8.1 |

---

## 3. Remaining Limitations & Tasks Requiring Real Human / Instructor Action

1. **Iteration-2 Human Usability Study:** Run 5 genuine participant sessions using `MediBook_Final_Deliverables/templates/` (including >=1 participant with an accessibility need and >=2 non-friend participants) and populate `usability_results_template.md`.
2. **Original Iteration-1 Research Artifacts:** Signed consent forms, non-friend recruitment records, original paper sketches, and original Crazy Eights sheet were not present in the submitted materials and cannot be retroactively manufactured.
3. **Live Screen-Reader & Non-Chromium Testing:** Perform a spot check with NVDA/VoiceOver and test in Firefox/Safari if required by the instructor.

---

## 4. Final Submission Readiness Verdict

**Verdict: Ready for Submission (Technical & Documentation Complete; Optional Human Retest Package Included)**

All resolvable documentation, synchronization, cross-reference, formatting, visual-schematic, and technical QA remediation items are complete and verified. The main report body spans **29 pages** (within the Course Brief's 20–30 page target), with Appendices on pages 30–35 (**35 pages total**).
