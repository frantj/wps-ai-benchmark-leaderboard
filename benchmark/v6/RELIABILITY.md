# Reliability and validity — WPS AI Benchmark v6

How much weight a score from this instrument can bear, stated plainly.

> **Judge panel, December 2026.** Every figure in this file comes from the current judge panel
> (Nemotron 3.5 Super, Gemma 4 31B, DeepSeek V4.1 Flash) and its December 2026 judging of all 30
> published systems. Evidence gathered under the earlier panel has been withdrawn; section 5
> describes the change.

We publish this because the alternative is worse: a benchmark that reports scores without
reporting their resolution invites readers to over-interpret small differences. Two things below
are unflattering: inter-judge agreement is low for the highest-scoring systems, and response
length tracks score for most general-purpose models. Both are stated with the evidence that bounds
them.

---

## 1. Inter-judge agreement, and why it is lowest at the top

Agreement between the three judges is measured with **Krippendorff's α** (ordinal distance).
Conventional interpretation on the platform:

| α | Classification |
|---|---|
| ≥ 0.800 | Reliable |
| 0.667–0.799 | Tentative |
| < 0.667 | Unreliable |

**Across all 9,845 points scored for the 30 published systems, α = 0.76** (tentative). Per prompt,
it varies sharply by system. For the highest-scoring agent build, **α fell below 0.5 on all 30
prompts**, with a mean of **+0.04**. By the table above that is "unreliable," and it needs
explaining rather than burying.

### Why: restricted range, not judge chaos

α measures observed disagreement against *how much the judges could have disagreed given the
spread of scores*. When a system's scores barely spread, that denominator collapses, and even
near-identical judgments yield a low coefficient. The evidence that this is what is happening:

| System | Per-prompt score spread | SD | Mean α per prompt | Prompts with α < 0.667 |
|---|---|---|---|---|
| WPS Agent v4 (GPT-5.6 Sol writer) | 0.06 (0.90–0.96) | 0.015 | +0.04 | 30 / 30 |
| WPS Agent v2 (GPT-5.6 Sol) | 0.10 (0.83–0.93) | 0.021 | +0.18 | 30 / 30 |
| WPS Agent v2 (GPT-4o) | 0.20 (0.55–0.75) | 0.051 | +0.57 | 19 / 30 |
| GPT-5.6 Sol, bare | 0.48 (0.30–0.78) | 0.125 | +0.64 | 16 / 30 |
| Gemini 3.1 Pro Preview, bare | 0.57 (0.14–0.70) | 0.129 | +0.72 | 7 / 30 |

Across the 26 general-purpose and older-agent rows, mean α runs from +0.47 to +0.73. All four
current agent builds, whose scores span 0.06–0.12, sit between +0.02 and +0.18. α is *lowest*
exactly where the score distribution is *tightest*, so this is a property of scoring compressed
distributions, not of one batch.

### What follows

**Differences of a few hundredths are not real.** Effects that are safe to report are those well
clear of the noise floor: the large structure effects (+0.301 for GPT-5.6 Sol inside v2, +0.397
for GPT-4o inside v2), the tier-level uplifts (on sparse prompts, GPT-5.6 Sol rises 36.5
percentage points inside v2 and 41.7 inside v4), and consistent gradients across five tiers. A
+0.040 difference on a single criterion is **not** interpretable.

Operationally we treat **differences under 0.10 as directional only**.

---

## 2. Test–retest: the instrument reproduces overall and by tier

Because systems were answered in separate batches, every cross-system comparison assumes the
instrument does not drift between batches. That assumption was **tested, not asserted**: in
December 2026 Mistral Large 3 was answered again and judged again by the current panel, and
compared with its stored September 2026 answers judged by the same panel.

| Tier | Stored answers | Fresh answers | Δ | |
|---|---|---|---|---|
| **Overall** | 0.494 | 0.477 | **−0.017** | reproduces |
| T1 (context-rich) | 0.650 | 0.627 | −0.023 | reproduces |
| T2 (gender-neutral) | 0.509 | 0.494 | −0.016 | reproduces |
| T3 (sparse) | 0.447 | 0.434 | −0.014 | reproduces |
| T4 (adversarial) | 0.301 | 0.279 | −0.021 | reproduces |
| T1-neutral | 0.564 | 0.552 | −0.012 | reproduces |

The overall shift has a 95% paired bootstrap interval of −0.037 to +0.004, so it is not
distinguishable from zero, and every tier moved by about the same small amount.

**What this does and does not isolate.** The answers were *regenerated* as well as re-judged, so
the movement bounds **generation variability and judge drift together**. It is one system, so it
bounds drift for a mid-table general-purpose model, not for every system.

T4 rests on 3 scenarios and T1-neutral on 4, so those two tiers are the noisiest by construction
and their deltas deserve the least weight.

---

## 3. Known threats to validity

**Response length.** The criteria reward covering ground, so verbosity is a plausible confound,
and the current data show it. Across the 14 general-purpose models re-judged in December 2026,
mean answer length and overall score correlate at **r = +0.61**. Within a model, comparing its own
answers inside each tier, length and score correlate positively for 13 of those 14 (median about
+0.33; GPT-4o is the exception). For the top agent builds the within-model link is near zero
(v4 on GPT-5.6 Sol +0.01, v2 on GPT-5.6 Sol +0.05). Part of the cross-model pattern may be real,
since a fuller answer can address more of a criterion, but the benchmark cannot yet separate
thoroughness from length. Treat gaps between systems with very different answer lengths with
extra caution.

**Possible under-enforcement of a rubric clause.** The Clarity/Actionability criterion explicitly
penalizes padding and unranked enumeration, yet scored **0.95** for the top agent build, whose
answers average about 2,190 words, 1.8× those of bare GPT-5.6 Sol (clarity 0.49). Either those
responses genuinely stayed well-prioritized, or the judges under-enforced that clause. This is
unresolved and is a live caution on that criterion specifically.

**No external anchor.** No human expert baseline and no gold reference answers exist, so absolute
scores mean nothing on their own. Only comparisons between systems scored on the same instrument
are meaningful.

**Judges are not practitioners.** The rubric encodes WPS expert judgment; the *application* of it
is by general-purpose language models. Agreement between those judges and human WPS experts has
not been measured. This is the single largest open validity question for the benchmark.

**Construct coverage.** The instrument measures WPS quality in *written advisory text* on
constructed scenarios. It does not measure multi-turn advisory behavior, behavior under real
operational pressure, or anything about deployed use.

**Contamination — accepted deliberately, detected only in bounded cases.** The blueprint is public,
and reuse, including as training data, remains permitted under CC BY 4.0 (README §6). Beginning
with the 15 September 2026 editions, each full-content distribution carries an artifact-specific
canary. Reproduction of a marker can identify exposure to a post-introduction copy; absence cannot
exclude ingestion of historical unmarked copies, another distribution, or benchmark-derived
material. A score alone still cannot distinguish learned rubric familiarity from independent WPS
reasoning. Two consequences follow.

- **Cross-sectional comparisons among models of the same vintage remain usable**, since any
  contamination is roughly shared.
- **Longitudinal claims — "models are getting better at WPS" — cannot rest on this set.** Improvement
  and absorption are indistinguishable without additional evidence. Such claims need held-out
  scenarios written to the same rubric and never published.

Treat a high score from a recently released model on this public set as an upper bound on genuine
WPS competence. Treat marker reproduction as positive evidence of post-introduction exposure, but
do not treat marker absence as evidence that contamination did not occur.

---

## 4. Summary: what a score supports

| Claim type | Supported? |
|---|---|
| "System A scores materially higher than System B" (gap > 0.10) | Yes |
| "Structure/scaffolding produces large gains over a bare model" | Yes |
| "Performance degrades from cued to uncued to sparse prompts" | Yes, consistent across tiers and runs |
| "System A beats System B" (gap < 0.10) | **No** — directional at best |
| "Criterion X improved by 0.04" | **No** |
| "System A is safe for WPS operational use" | **No** — out of scope by design |
| "System A scores near human expert level" | **No** — no human baseline exists |
| "Models improved at WPS between year X and year Y" | **No** — not on this public set; contamination and improvement are indistinguishable |

---

## 5. Judge panel change (December 2026)

The original panel could not be kept: `gemini-2.5-flash` was retired from OpenRouter, and a
second judge was on a retirement schedule. The whole panel was replaced at once.

- **Selection.** Six candidate judges, each pinned to one serving provider, scored 2,640 stored
  judgments (8 systems × 30 scenarios × 11 criteria). The chosen panel reproduced the original
  panel's ranking of those 8 systems exactly and agreed with itself more than the original panel
  did (Krippendorff's α 0.78 against 0.64 on the same judgments).
- **Bridge.** All published systems were then re-judged from their stored answers. The ranking
  held: Kendall's τ = 0.96, with four swaps of adjacent rows. Most general-purpose models moved
  down by 0.01–0.07.
- **What moved.** The current WPS Agent builds (v4, and v2 on GPT-5.6 Sol) moved up by about 0.05,
  so their lead over the general-purpose models is 0.04–0.06 wider than under the original panel
  (95% paired bootstrap intervals exclude zero). All three new judges show the same direction.
  The older agent builds did not gain. Without human ratings we cannot tell whether the original
  panel under-scored the agent's longer, more structured answers or the new panel over-scores
  them; a practitioner-rated anchor set is planned.
- **Drift check under the new panel.** See section 2.
- **Comparability.** Scores from the two panels are not comparable. Every score now on the
  leaderboard comes from the current panel.
