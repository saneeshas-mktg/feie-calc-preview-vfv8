# FEIE Calculator: build requirements

**For:** Nahuel (development) · **From:** Saneesha Sahni, Marketing
**Page:** `https://www.greenbacktaxservices.com/tools/feie-calculator/`
**Timeline:** build in December · live early to mid January, before tax season opens at the end of January

**Live prototype:** https://saneeshas-mktg.github.io/feie-calc-preview-vfv8/

> The prototype carries a `noindex` tag and a `robots.txt`, so search engines skip it. The URL itself is
> public, though: anyone with the link can open it, so please don't post it anywhere.

## Start here

This repo has a **working prototype** (`index.html` + `src/`) and **this README**, which spells out
everything the calculator has to do, as text you can copy. The same requirements are in the Google Doc
[FEIE Calculator: Build Requirements](https://docs.google.com/document/d/1j6xZVg5tGMrICiTUS02YCFbmboF84yHJfIKLF8Mt1rE/edit). The questions, branching, math and result copy are final.
Changes are made in the Google Doc first, then copied here.

**Nahuel:** open the live prototype and click through a few paths, then read §1 (Must-haves) and §2
(How the flow works). §3 has every question, its helper text and its link; §4 is the math; §6 is the
test scenarios to build against.

**You choose the build route.** Gravity Forms (which can handle conditional logic), a custom block, or
reusing this JavaScript are all fine, as long as the requirements in §1 are met. If something here is
hard to build the way it's written, tell us and we'll adjust.

**Styling:** follow the new service pages and the Support Call and Consultations page designs. The
calculator sits in the hero where the form card sits on those pages. Swap the prototype CSS for the
site's own classes (`btn-primary`, `btn-orange`, the services-hub hero, the FAQ accordion). There is no
stats strip on this page. Every heading, question, answer, label and button is in Title Case; keep it
that way.

**Calculator card design:**
- **One result style for all five results.** Deep green header band (`#00291C`) with a small uppercase eyebrow (mint text) and the result title in white. Every result uses the same colors. Readers never see the result letters A to E; they exist only for tracking and testing.
- **Four type sizes in the card:** Lora 32px (headline figure), Lora 24px (question and result titles, second figures), DM Sans 16px (body, helper text, answers, links), DM Sans 13px (eyebrows, figure labels, small print, chips). Eyebrows are 13px bold uppercase with letter spacing.
- **Colors:** mint panel (`#E5F8F4`) for figures; cream (`#FAF5ED`) for helper text and the Good to Know box. Green buttons and links as on the service pages.
- **Question screens:** each question has a step eyebrow, e.g. "STEP 3 OF 10 · WHERE YOU LIVE", above a thin progress bar. Answer buttons are at least 48px tall.
- **Result screens:** Get Started is a full-width button. The two booking options are text links on one line (stacked on mobile). The answer trail folds behind an "Edit My Answers" link so the card stays short on mobile.

**IRS figures:** the 2026 figures in §4 and `src/figures.js` match Rev. Proc. 2025-32 (FEIE limit,
standard deductions, tax brackets, child tax credit) and the SSA wage base table. Sources are in §7.

---

## 1. Must-haves

| # | Requirement | Why |
|---|---|---|
| 1 | **Embedded on the page**, not a pop-up. One question per screen, with a progress bar and a Back button. Changing an earlier answer clears the answers after it. | Readers answer one question at a time. |
| 2 | **The result shows on the page with no email gate.** | Google lists open calculators in AI Overviews. Gated tools don't get listed. |
| 3 | **Every question shows its helper text and link** (Section 3). | Readers know what each question means before they answer. |
| 4 | **No dead ends.** Readers the FEIE doesn't fit get the result and links in Section 5, never a bare "not eligible". | Every reader leaves with a next step. |
| 5 | **Every result has three actions:** **Get Started** (opens Greenback's existing Get Started pop-up form), **Book a Consultation** (`/services/expat-tax-consultation/`, paid, with a CPA or Enrolled Agent) and **Book a Support Call** (`/services/support-call/`, free, with the Greenback team). | Get Started is the main conversion; the other two are for readers who aren't ready. |
| 6 | **H1, quick answer, "How This FEIE Calculator Works", the FAQ and the bottom CTA are plain HTML text** on the page, crawlable without running JavaScript. The H1 is the small eyebrow label "FEIE Calculator for U.S. Expats", as on the new service pages, with the large display line under it. | So Google can read and quote the page. The prototype shows the placement. |
| 7 | **All IRS figures live in one table** (`src/figures.js` in the prototype), keyed by tax year, not repeated inside form rules. | One place to update each November (Section 7). |
| 8 | **Answers are not stored or sent anywhere.** The calculator runs in the browser and submits nothing. | Income answers are personal. |
| 9 | Works on mobile, keyboard-accessible, and the result is announced to screen readers (`aria-live`). | |
| 10 | **Remove `noindex` and the yellow prototype bar from the live page.** Both are on the GitHub prototype on purpose, so the prototype never competes with the live page in search. | |
| 11 | **SEO metadata (no year in either):** title `FEIE Calculator: Estimate Your U.S. Expat Tax \| Greenback` (57 characters); meta description `Free Foreign Earned Income Exclusion calculator for U.S. expats. Estimate your U.S. tax with the FEIE and see if the Foreign Tax Credit fits better.` (148 characters). Mark up the three FAQs as `FAQPage` schema and the tool as `WebApplication` schema. | The page targets the calculator searches (FEIE calculator, foreign earned income exclusion calculator, U.S. expat tax calculator). How the FEIE works and who qualifies stay with the FEIE guide, which the page links to, so the two pages don't compete. |
| 12 | **The tool offers the 2026 tax year only** (plus "An Earlier Year I Haven’t Filed", which goes to result B). `src/figures.js` keeps the 2025 figures for reference and testing. | Tax season opening in January 2027 is for 2026 returns. |
| 13 | **Links in the page copy point at Greenback pages only.** No IRS links anywhere a reader can see, including the sources line under the figures table. The IRS URLs in `src/figures.js` and in §7 are source notes recording where each figure came from, so they can be re-checked each November; they are not page copy and should stay. The FEIE guide is linked twice on purpose: the head-term anchor in the intro, and the citation under the figures table. Keep both. | A reader at the figures table shouldn’t have to scroll back to the hero for the source. |

**Tracking (confirm event names with marketing before launch):** one GA4 event when a result shows (result letter A to E as a parameter; the prototype puts it on the card as `data-result`, never on screen), plus clicks on Get Started and the two booking links.

---

## 2. How the flow works

Up to 10 questions. Questions 1 to 5 check whether the FEIE can apply at all. Questions 6 to 10 work out the estimate and whether the Foreign Tax Credit (FTC) may fit better. Follow-up questions only appear when an answer needs one. Every reader lands on one of five results:

| Result | Name | Who lands here |
|---|---|---|
| **A** | May Not Apply Yet | Not a U.S. citizen or green card holder, still in the U.S., not enough time abroad yet, or paid only by the U.S. government |
| **B** | Get Started for a Personal Review | An unfiled earlier year, no home base, or other income (investment, rental, pension). No number shown. |
| **C** | Strong Fit: $0 U.S. Tax | Income at or below the no-tax line for their filing status |
| **D** | Good Fit, Some U.S. Tax | Above the line, with under 10% of pay going to foreign tax |
| **E** | Compare With the Foreign Tax Credit | Above the line with 10% or more foreign tax (or not sure), or anyone with children under 17 |

The **automatic check** after Q9 isn't a question, and the reader never sees it. The code checks whether the reader's income is low enough to owe $0 in U.S. income tax. If it is, they go to result C; if not, they answer Q10 (see Section 4).

---

## 3. Questions, helper text, links and routing

Copy exactly. Curly apostrophes are intentional.

### Q1: What Is Your U.S. Tax Status?

**Answers:**
- U.S. Citizen
- Green Card Holder
- Neither

**Helper text:** U.S. citizens and green card holders file a U.S. tax return each year their income is over the filing threshold, wherever they live. The FEIE is how many of them keep the same income from being taxed twice.

**Link under the helper:** [Taxes for U.S. Citizens Living Abroad](https://www.greenbacktaxservices.com/who-we-help/taxes-for-us-citizens-living-abroad/)

**Goes to:** U.S. citizen or green card holder → Q2. Neither → **Result A** (reason: status).

### Q2: Which Tax Year Are You Estimating?

**Answers:**
- 2026 (Filing in 2027)
- An Earlier Year I Haven’t Filed

**Helper text:** A tax year is the calendar year your income was earned. Income from January to December 2026 goes on the return you file in 2027.

**Link under the helper:** [U.S. Tax Deadlines for Americans Abroad](https://www.greenbacktaxservices.com/knowledge-center/tax-deadlines-expats/)

**Goes to:** 2026 → Q3, and the estimate uses the 2026 IRS figures. Earlier year → **Result B** (reason: late).

### Q3: Where Do You Live Right Now?

**Answers:**
- In One Country Outside the U.S.
- I Moved Abroad This Year
- I Live in a Few Countries During the Year
- I Travel Full Time With No Home Base
- I Still Live in the U.S.

**Helper text:** The FEIE only covers income from work you do while living outside the U.S. If you live in the U.S. and work remotely for a company abroad, it doesn’t apply.

**Goes to:** One country, moved this year, or a few countries → Q4 (movers also get the move-month and U.S.-pay follow-ups after Q7). No home base → **Result B** (reason: nomad). Still in the U.S. → **Result A** (reason: us).

### Q4: In Any 12 Months in a Row, How Many Full Days Were You Outside the U.S.?

**Answers:**
- 330 or More
- 300 to 329
- Under 300
- Not Sure Yet

**Helper text:** A full day runs from midnight to midnight. The days don’t have to be in one country, and the 12 months don’t have to match the calendar year. If you moved recently and plan to stay, count the 12 months from your move.

**Link under the helper:** [Physical Presence Test](https://www.greenbacktaxservices.com/knowledge-center/physical-presence-test/)

**Goes to:** 330 or more → Q5. Any other answer → follow-up "Have you lived in one country for a full calendar year?"

### Q4 follow-up: Have You Lived in One Country for a Full Calendar Year?
*Shown only when: Q4 is not "330 or more".*

**Answers:**
- Yes
- No

**Helper text:** A full calendar year is January 1 to December 31. Short trips away are fine if you kept your home there. Green card holders can usually use this test only if they’re a citizen of a country with a U.S. tax treaty.

**Link under the helper:** [Bona Fide Residence Test](https://www.greenbacktaxservices.com/knowledge-center/bona-fide-residence-test/)

**Goes to:** Yes → Q5. No → **Result A** (reason: days).

### Q5: Who Pays You?

**Answers:**
- A Foreign Company
- A U.S. Company
- I’m Self-Employed
- More Than One
- Only the U.S. Government or Military

**Helper text:** Where your employer is based doesn’t decide it. What counts is where you live and do the work. Pay from the U.S. government can’t be excluded.

**Link under the helper:** [Do U.S. Expats Pay Self-Employment Tax?](https://www.greenbacktaxservices.com/knowledge-center/do-us-expats-pay-self-employment-tax/) (shown on the result for self-employed readers, not under the question)

**Goes to:** Any employer or self-employed → Q6. Only the U.S. government or military → **Result A** (reason: gov). Self-employed readers get a self-employment tax line and link on their result.

### Q6: What Is Your Filing Status?

**Answers:**
- Single
- Head of Household
- Married Filing Separately
- Married Filing Jointly

**Helper text:** If your spouse isn’t a U.S. citizen or green card holder, you usually file as married filing separately, unless you choose to file jointly.

**Link under the helper:** [Filing With a Foreign Spouse](https://www.greenbacktaxservices.com/knowledge-center/filing-joint-taxes-foreign-spouse/)

**Goes to:** Married filing jointly → follow-up "Does your spouse also earn income abroad?" Everyone else → Q7.

### Q6 follow-up: Does Your Spouse Also Earn Income Abroad?
*Shown only when: Q6 is married filing jointly.*

**Answers:**
- Yes
- No

**Helper text:** Each spouse who works abroad can exclude their own income, up to $132,900 each for 2026.

**Goes to:** Either answer → Q7. "Yes" doubles the exclusion and the no-tax line.

### Q7: About How Much Do You Earn in a Year?
*Title for movers: About How Much Will You Earn Abroad This Year?*

**Answers:**
Under $50,000 · $50,000 to $75,000 · $75,000 to $100,000 · $100,000 to $125,000 · $125,000 to $150,000 · $150,000 to $175,000 · $175,000 to $200,000 · $200,000 to $250,000 · $250,000 to $300,000 · Over $300,000

**Helper text:** If you selected single, head of household or married filing separately, enter your own income. If you’re married filing jointly, enter both incomes together. Count pay before tax and self-employment profit after business expenses, in U.S. dollars.

**Helper text for movers:** Enter what you earn abroad this year. If you’re married filing jointly, include both incomes. Before tax, in U.S. dollars.

**Goes to:** Movers → move month follow-up. Everyone else → Q8.

### Q7 follow-up: Which Month Did You Move Abroad?
*Shown only when: Q3 is "I moved abroad this year".*

**Answers:**
January · February · March · April · May · June · July · August · September · October · November · December

**Helper text:** Your FEIE limit is cut to the part of the year you lived abroad, so the month you moved changes the estimate.

**Link under the helper:** [Moving Abroad](https://www.greenbacktaxservices.com/who-we-help/moving-abroad/)

**Goes to:** Movers only. → U.S. pay before the move.

### Q7 follow-up: About How Much Did You Earn in the U.S. This Year Before Moving?
*Shown only when: Q3 is "I moved abroad this year".*

**Answers:**
None · Under $50,000 · $50,000 to $75,000 · $75,000 to $100,000 · $100,000 to $125,000 · $125,000 to $150,000 · $150,000 to $175,000 · $175,000 to $200,000 · $200,000 to $250,000 · $250,000 to $300,000 · Over $300,000

**Helper text:** Pay for work done in the U.S. is fully taxed. Count it before tax.

**Goes to:** Movers only. → Q8.

### Q8: Do You Have Any Other Income?

**Answers:**
- None
- Investment
- Rental
- Pension
- More Than One

**Helper text:** The FEIE only covers pay for work. Investment, rental and pension income are taxed separately.

**Goes to:** None → Q9. Anything else → follow-up "About How Much of That Income Do You Get in a Year?"

### Q8 follow-up: About How Much of That Income Do You Get in a Year?
*Shown only when: Q8 is anything other than "None".*

**Answers:**
- Under $5,000
- $5,000 or More
- Not Sure

**Helper text:** Small amounts can still be estimated. Larger amounts change how the FEIE and the Foreign Tax Credit work together, so an accountant looks at them with you.

**Goes to:** Under $5,000 → Q9, and the amount is included and taxed in full. $5,000 or more, or not sure → **Result B** (reason: other).

### Q9: How Many Children Under 17 Live With You?

**Answers:**
- None
- 1
- 2
- 3 or More

**Helper text:** Claiming the FEIE means you can’t get the refundable part of the child tax credit, so the Foreign Tax Credit is often the better fit for parents.

**Link under the helper:** [Child Tax Credit for Expats](https://www.greenbacktaxservices.com/knowledge-center/child-tax-credit-for-expats/)

**Goes to:** 1 or more → **Result E** (reason: children), no Q10. None → automatic check: at or below the no-tax line → **Result C**; above it → Q10.

### Q10: About What Share of Your Pay Goes to Income Tax Where You Live?

**Answers:**
- None or Under 10%
- 10% to 20%
- Over 20%
- Not Sure

**Helper text:** If you pay 10% or more in foreign income tax, the Foreign Tax Credit may lower your U.S. tax further.

**Link under the helper:** [FEIE vs. FTC](https://www.greenbacktaxservices.com/knowledge-center/feie-vs-ftc/)

**Goes to:** None or under 10% → **Result D**. Anything else → **Result E** (reason: foreignTax).

## 4. The math

All dollar figures come from `src/figures.js` (`FIGURES[year]`), never typed into the logic. The calculator does two things: it works out how much of the reader's foreign pay is tax-free, then how much U.S. tax is left on the rest. The full, tested code is in `src/logic.js` (`estimate()`, `rangeFor()`, `isBelowNoTaxLine()`); the snippets below use the same names.

**Step 1. Exclusion limit.** The FEIE lets a reader leave a capped amount of foreign pay off their U.S. return: $132,900 for 2026. The code calls this cap `limitEach`.

- Everyone starts with the full cap.
- Readers who moved abroad this year get a smaller cap, in proportion to the days from the 1st of their move month to December 31.
- Married couples who both work abroad each get their own cap. We assume each spouse earns half the household income, and the result says so.

```js
const limitEach = Math.round(fig.feieLimit * abroadShare(year, moveMonth)); // abroadShare() is 1 unless the reader moved this year
```

**Step 2. Excluded amount.** The tax-free part: the reader's foreign pay, up to the cap. U.S. pay earned before a move is never tax-free.

```js
const twoEarners = filing === 'mfj' && spouseAbroad === 'yes';
const excluded = twoEarners
  ? 2 * Math.min(foreignIncome / 2, limitEach)
  : Math.min(foreignIncome, limitEach);
```

**Step 3. Taxable income.** Add up all income, take off the tax-free part, then take off the standard deduction (a flat amount every filer subtracts, set by filing status). Never below zero.

```js
const gross = foreignIncome + usIncome + otherIncome;
const taxable = Math.max(0, gross - excluded - fig.standardDeduction[filing]);
```

**Step 4. U.S. income tax.** U.S. tax works in tiers (brackets): the first slice of income is taxed at 10%, the next slice at 12%, and so on. `bracketTax()` walks those tiers. The FEIE rule: the tax-free pay still fills up the cheap low tiers, so the taxable part is charged at the higher rates that come after it. In code, that is the tax on everything minus the tax on the tax-free part.

```js
const brackets = fig.brackets[filing];
const feieTax = taxable > 0
  ? bracketTax(taxable + excluded, brackets) - bracketTax(excluded, brackets)
  : 0;
```

**Step 5. Child tax credit.** Each child under 17 takes up to $2,200 off the tax. The credit shrinks by $50 for every $1,000 (or part of $1,000) that gross income is over $200,000 ($400,000 married filing jointly). It can bring the tax to $0 but never below, because FEIE filers can't get the cash-back part of the credit.

```js
const ctcStart = filing === 'mfj' ? 400000 : 200000;
const ctcCut = gross > ctcStart ? 50 * Math.ceil((gross - ctcStart) / 1000) : 0;
const ctcMax = Math.max(0, fig.childTaxCredit * children - ctcCut);
const ctcUsed = Math.min(feieTax, ctcMax);
const feieTaxAfterCtc = feieTax - ctcUsed;
```

**Step 6. Foreign Tax Credit (result E, when Q10 was answered).** Income tax the reader paid to the other country, on pay above the cap, comes off the U.S. tax, down to $0. Q10 gives a range of rates, not one rate:

| Q10 answer | Rate range used |
|---|---|
| None or Under 10% | 0 to 0.10 |
| 10% to 20% | 0.10 to 0.20 |
| Over 20% | 0.20 to 0.35 |
| Not Sure | 0 to 0.35 |

```js
const creditable = foreignTaxRate * Math.max(0, foreignIncome - excluded);
const ftcTax = Math.max(0, feieTaxAfterCtc - creditable);
```

**Step 7. Self-employment tax (self-employed readers only).** A separate Social Security and Medicare tax on self-employed profit; the FEIE doesn't reduce it. It applies to 92.35% of profit. The Social Security part stops at the wage base ($184,500 for 2026); the Medicare part has no cap. It's an estimate, so it skips two small adjustments (the deduction for half of this tax and the 0.9% Additional Medicare Tax).

```js
const base = foreignIncome * 0.9235;
const seTax = Math.min(base, fig.ssWageBase) * 0.124 + base * 0.029;
```

**Step 8. The range.** Readers pick bands, not exact numbers, so Steps 1 to 7 run twice:

- **Low end:** bottom of the income band, top of the foreign-tax range.
- **High end:** top of the income band, bottom of the foreign-tax range.
- Both ends round to the nearest $500. If they match, show one figure.
- "Over $300,000" is calculated at $300,000 and shown as "at least $X".

```js
const round500 = n => Math.round(n / 500) * 500;
```

**Automatic check (between Q9 and Q10).** Run Step 4 at the top of the reader's income band. If the tax rounds to $0, the reader goes straight to result C; otherwise they answer Q10. In practice, a reader owes nothing when income is at or below the cap plus the standard deduction:

```js
const noTaxLine = (twoEarners ? 2 * limitEach : limitEach) + fig.standardDeduction[filing];
```

| Filing status | 2026 no-tax line |
|---|---|
| Single or married filing separately | $149,000 |
| Head of household | $157,050 |
| Married filing jointly, one earner abroad | $165,100 |
| Married filing jointly, both earning abroad (each earning about half) | $298,000 |

Movers' line uses their reduced cap.

**Show U.S. tax owed, never a "saving."** Results never compare against claiming nothing at all. Anyone paying foreign tax would claim the credit anyway, so a "saving" figure overstates the FEIE. Show the tax, and on result E show it both with the FEIE alone and after the credit.

**Check figure (use this to test your build):** single, $175,000, 2026, living in Spain.

| Value | Calculation | Result |
|---|---|---|
| `excluded` | min($175,000, $132,900) | $132,900 |
| `taxable` | $175,000 − $132,900 − $16,100 | $26,000 |
| `feieTax` | `bracketTax(158900)` − `bracketTax(132900)` = $30,734 − $24,494 | $6,240 |
| `ftcTax` | Spanish tax over 20% on the $42,100 above the cap is at least $8,420, more than $6,240 | $0 |


---

## 5. Results: copy

Every result shows, in this order: the eyebrow and title, the figures (C, D, E), the explanation and "Read more" links, the **Good to Know** box (C, D, E), **Your Next Step** with the Get Started button, the not-ready block with both booking links, and small print. Under the result: Back, Start Over, and "Edit My Answers", which opens the answer trail (chips; clicking a chip reopens that question). The letters A to E are never shown to readers.

Eyebrow above each result title:

| Result | Eyebrow | Title |
|---|---|---|
| A | Before You Claim the FEIE | May Not Apply Yet |
| B | Personal Review | Get Started for a Personal Review |
| C | FEIE Estimate | Strong Fit: <span>$</span>0 U.S. Tax |
| D | FEIE Estimate | Good Fit, Some U.S. Tax |
| E | FEIE vs. Foreign Tax Credit | Compare With the Foreign Tax Credit |

Self-employed readers also get a "Self-Employment Tax" eyebrow over that figure, with the label "Not reduced by the FEIE".

Good to Know box (C, D, E), label "Good to Know", two bullets and two links:
- When the headline figure is a range: "Why a range? You picked an income band, so the estimate shows the tax at the low and high end of that band, rounded to the nearest <span>$</span>500."
- When it is one number: "Why one number? Your estimate comes out the same at both ends of your income band."
- Always: "The FEIE isn’t automatic. You claim it on Form 2555 with your U.S. return, even when you owe <span>$</span>0."
- Read more: Form 2555 (/knowledge-center/form-2555/) · FEIE Guide

Not-ready block (all results), label "Not Ready Yet?":
> Book a paid consultation with a CPA or Enrolled Agent, or a free support call with the Greenback team. Book a Consultation → · Book a Support Call →

Small print:
- C, D, E: "Estimate only, based on [YEAR] IRS figures and your answers. It isn’t tax advice. U.S. citizens and green card holders file a U.S. return each year their income is over the filing threshold, even when no tax is due."
- A, B: "This isn’t tax advice. U.S. citizens and green card holders file a U.S. return each year their income is over the filing threshold, even when no tax is due."

### Result A: May Not Apply Yet

| Reason | Explanation | Read more links | Next step |
|---|---|---|---|
| Not a citizen or green card holder (Q1) | The FEIE is for U.S. citizens and green card holders. If you live in the U.S. on a visa, or abroad as a non-U.S. citizen, different rules decide what you file. | [Tax Help for Visa and Green Card Holders](https://www.greenbacktaxservices.com/who-we-help/foreign-nationals/), [U.S. Taxes for Foreigners](https://www.greenbacktaxservices.com/knowledge-center/us-taxes-for-foreigners/) | Get Started, so a Greenback accountant can tell you what you need to file. |
| Still in the U.S. (Q3) | The FEIE only covers income from work you do while living outside the U.S., even when your employer is abroad. If you have accounts or property abroad, you may still have reporting to do. | [FBAR Guide](https://www.greenbacktaxservices.com/knowledge-center/fbar/), [Tax Help for Americans With Property Abroad](https://www.greenbacktaxservices.com/who-we-help/foreign-property-owners/) | Get Started, so a Greenback accountant can check what you need to report. |
| Not enough time abroad (Q4) | The FEIE can apply once you reach 330 full days abroad in 12 months, or a full calendar year living in one country. Form 2350 gives you extra time to file while you get there. | [Form 2350](https://www.greenbacktaxservices.com/knowledge-center/form-2350/), [Physical Presence Test](https://www.greenbacktaxservices.com/knowledge-center/physical-presence-test/) | Get Started, so a Greenback accountant can plan your first return abroad. |
| U.S. government pay (Q5) | Pay from the U.S. government, including the military, can’t be excluded with the FEIE, even when you live abroad. | [FEIE Guide](https://www.greenbacktaxservices.com/knowledge-center/tips-updates-foreign-earned-income-exclusion/) | Get Started, so a Greenback accountant can look at what else you can claim. |

### Result B: Get Started for a Personal Review
No number. Next step on every B: "Get Started, so a Greenback accountant can look at all of your income together."

| Reason | Explanation (two lines) | Read more links |
|---|---|---|
| Earlier unfiled year (Q2) | Earlier years that haven’t been filed change how the FEIE is claimed. A Greenback accountant can look at every year together. / No number is shown, because each year is figured with its own IRS figures and rules. | [Late Filers](https://www.greenbacktaxservices.com/who-we-help/late-filers/), [Streamlined Filing Procedures](https://www.greenbacktaxservices.com/knowledge-center/everything-to-know-streamlined-filing/) |
| No home base (Q3) | The FEIE needs a tax home abroad. Without a fixed base, whether you qualify depends on details an accountant should look at with you. / No number is shown, because whether the FEIE applies depends on where your tax home is. | [Digital Nomads](https://www.greenbacktaxservices.com/who-we-help/digital-nomads/), [Digital Nomad Taxes](https://www.greenbacktaxservices.com/knowledge-center/digital-nomad-taxes/) |
| Other income (Q8) | Investment, rental and pension income aren’t covered by the FEIE, and they change how the FEIE and the Foreign Tax Credit work together. A Greenback accountant works it out with you. / No number is shown, because that income changes the math for both the FEIE and the Foreign Tax Credit. | [Foreign Rental Income](https://www.greenbacktaxservices.com/knowledge-center/report-rental-income-foreign-property/), [Tax Help for U.S. Retirees Living Abroad](https://www.greenbacktaxservices.com/who-we-help/retirees-abroad/) |

### Result C: Strong Fit: <span>$</span>0 U.S. Tax
Figure: "Estimated U.S. Income Tax for [YEAR]: <span>$</span>0"
Text: "Your income is at or below the point where U.S. income tax starts for your filing status (about <span>$</span>[LINE]). You still file a U.S. return to claim the FEIE." Married jointly, both earning abroad, adds: "This assumes you each earn about half, and neither of you earns more than <span>$</span>[LIMIT]."
Movers: "With the FEIE covering your pay abroad, your income stays below the point where U.S. income tax starts. You still file a U.S. return to claim the FEIE."
Next step: "Get Started, so a Greenback accountant can file the return that claims the FEIE."

### Result D: Good Fit, Some U.S. Tax
Figure: "Estimated U.S. Income Tax With the FEIE for [YEAR]: <span>$</span>[LOW] to <span>$</span>[HIGH]"
Text, first sentence by situation, then "Pay above the limit is taxed at the rate it would face if nothing were excluded.":
- Default: "The FEIE covers up to <span>$</span>[LIMIT] of your pay."
- Married jointly, both earning abroad: "The FEIE covers up to <span>$</span>[LIMIT] of each spouse’s pay. This estimate assumes you each earn about half."
- Movers: "Because you moved this year, your FEIE limit is cut to about <span>$</span>[REDUCED], the part of <span>$</span>[LIMIT] for the months you lived abroad. U.S. pay before the move is taxed in full."
Next step: "Get Started, so a Greenback accountant can confirm the figure and file your return."

### Result E: Compare With the Foreign Tax Credit
Figure 1: "Estimated U.S. Income Tax With the FEIE Alone for [YEAR]: <span>$</span>[LOW] to <span>$</span>[HIGH]"
- **Reached from Q10:** Figure 2: "Once Foreign Tax Is Credited on the Rest: <span>$</span>[LOW] to <span>$</span>[HIGH]". Text: "You pay enough foreign tax that the Foreign Tax Credit may cut your U.S. tax further, either on its own or alongside the FEIE." If Q10 was "Not sure": "If you pay 10% or more in foreign income tax, the Foreign Tax Credit may cut your U.S. tax further, either on its own or alongside the FEIE."
- **Reached from Q9 (children), no second figure:**
  - If the FEIE estimate is above <span>$</span>0: "This already takes off up to <span>$</span>[CTC] of child tax credit. With the FEIE you can’t get the refundable part of that credit, so the Foreign Tax Credit often works out better for parents."
  - If the FEIE estimate is <span>$</span>0: "The FEIE would bring your U.S. income tax to zero, but you’d give up the refundable part of the child tax credit (up to <span>$</span>[1,700 × children]). With the Foreign Tax Credit instead, many parents can claim it as a refund."
  - Extra link: [Child Tax Credit for Expats](https://www.greenbacktaxservices.com/knowledge-center/child-tax-credit-for-expats/)

Link on every E: [FEIE vs. FTC](https://www.greenbacktaxservices.com/knowledge-center/feie-vs-ftc/)
Next step: "Get Started, so a Greenback accountant compares the FEIE with the FTC for you."

### Extra lines that can appear on C, D or E
- **Self-employed (Q5):** figure "Self-Employment Tax (Not Reduced by the FEIE): <span>$</span>[LOW] to <span>$</span>[HIGH]", text "Self-employment tax still applies. A Social Security agreement with your country may remove it.", link [Do U.S. Expats Pay Self-Employment Tax?](https://www.greenbacktaxservices.com/knowledge-center/do-us-expats-pay-self-employment-tax/)
- **More than one payer (Q5):** text "If part of your pay is self-employment income, self-employment tax may also apply. The FEIE doesn’t reduce it." and the same link. No figure.
- **Movers (Q3):** link [Moving Abroad](https://www.greenbacktaxservices.com/who-we-help/moving-abroad/)

---

## 6. Test scenarios

Run `node tests/scenarios.test.js` to check the prototype logic. Use the same answers on the live build; each must land on the same result and figures.

The runner prints **25 PASS lines** and ends with `22/22 scenarios passed`. That is rows 1 to 22 below, plus three checks that are not reader scenarios: the check figure in row 23, the child tax credit phase-out, and the no-tax lines. All 25 must pass.

`base` = U.S. citizen, 2026, one country abroad, 330+ days, foreign employer, single, $175k to $200k, no other income, no children.

| # | Reader | Key answers | Result | Figures |
|---|---|---|---|---|
| 1 | Not a U.S. citizen or green card holder | `status: neither` | A | no figure |
| 2 | Late filer, earlier year | `status: citizen, year: earlier` | B | no figure |
| 3 | Digital nomad with no home base | `base + where: noBase` | B | no figure |
| 4 | Still living in the U.S. | `base + where: us` | A | no figure |
| 5 | Under 330 days, no full calendar year | `base + days: 300to329, fullYear: no` | A | no figure |
| 6 | Under 330 days but a full calendar year (bona fide residence) | `base + days: under300, fullYear: yes, foreignTax: 10to20` | E | Estimated U.S. Income Tax With the FEIE Alone for 2026: $6,000 to $12,000 ; Once Foreign Tax Is Credited on the Rest: $0 to $5,500 |
| 7 | Paid only by the U.S. government | `base + payer: gov` | A | no figure |
| 8 | Rental income of $5,000 or more | `base + otherIncome: rental, otherAmount: 5kPlus` | B | no figure |
| 9 | Not sure how much investment income | `base + otherIncome: investment, otherAmount: notSure` | B | no figure |
| 10 | Small investment income under $5,000 still gets an estimate | `base + otherIncome: investment, otherAmount: under5k, foreignTax: under10` | D | Estimated U.S. Income Tax With the FEIE for 2026: $6,000 to $13,500 |
| 11 | Single, $50k to $75k, 2026: below the no-tax line | `base + income: b2` | C | Estimated U.S. Income Tax for 2026: $0 |
| 12 | Single, $125k to $150k, 2026: top of band is $1,000 over the line, estimate rounds to $0, so C | `base + income: b5` | C | Estimated U.S. Income Tax for 2026: $0 |
| 13 | Single, $150k to $175k, 2026: above the line, Q10 asked | `base + income: b6, foreignTax: under10` | D | Estimated U.S. Income Tax With the FEIE for 2026: $0 to $6,000 |
| 14 | Single, $175k to $200k, 2026, low foreign tax (e.g. UAE) | `base + foreignTax: under10` | D | Estimated U.S. Income Tax With the FEIE for 2026: $6,000 to $12,000 |
| 15 | Single, $175k to $200k, 2026, over 20% foreign tax (e.g. Spain) | `base + foreignTax: over20` | E | Estimated U.S. Income Tax With the FEIE Alone for 2026: $6,000 to $12,000 ; Once Foreign Tax Is Credited on the Rest: $0 |
| 16 | Married jointly, both work abroad, $250k to $300k, 2026: band top is above the $298,000 line | `base + filing: mfj, income: b9, spouseAbroad: yes, foreignTax: under10` | D | Estimated U.S. Income Tax With the FEIE for 2026: $0 to $500 |
| 17 | Married jointly, both work abroad, $200k to $250k, 2026: below the $298,000 line | `base + filing: mfj, income: b8, spouseAbroad: yes` | C | Estimated U.S. Income Tax for 2026: $0 |
| 18 | Married jointly, one earner, $175k to $200k, 2026 | `base + filing: mfj, spouseAbroad: no, foreignTax: 10to20` | E | Estimated U.S. Income Tax With the FEIE Alone for 2026: $2,000 to $7,500 ; Once Foreign Tax Is Credited on the Rest: $0 to $1,000 |
| 19 | Parent with 2 children goes to E without Q10 | `base + children: 2` | E | Estimated U.S. Income Tax With the FEIE Alone for 2026: $2,000 to $8,000 |
| 20 | Self-employed in Thailand, $75k to $100k, 2026: $0 income tax but SE tax shown | `base + payer: self, income: b3` | C | Estimated U.S. Income Tax for 2026: $0 ; Self-Employment Tax (Not Reduced by the FEIE): $10,500 to $14,000 |
| 21 | Moved abroad in July 2026, $50k U.S. pay before the move, $75k to $100k abroad | `base + where: moved, income: b3, moveMonth: 7, usPay: u2, foreignTax: under10` | D | Estimated U.S. Income Tax With the FEIE for 2026: $9,500 to $21,500 |
| 22 | Over $300,000 shows an open-ended figure | `base + income: b10, foreignTax: notSure` | E | Estimated U.S. Income Tax With the FEIE Alone for 2026: at least $43,500 ; Once Foreign Tax Is Credited on the Rest: from $0 |
| 23 | Check figure: single, $175,000 exactly, 2026, Spain | exact inputs | n/a | $6,240 with the FEIE alone; $0 once Spanish tax is credited |

---

## 7. Every November: update the figures

When the IRS publishes next year's inflation adjustments (usually October or November, as a Revenue Procedure):

1. Add the new year to `figures.js`: FEIE limit, standard deductions, bracket tables for all four filing statuses, child tax credit, Social Security wage base (from SSA).
2. Change the year in Q2 to the new tax year (the tool offers one year at a time).
3. Update the figures table in "How This FEIE Calculator Works", the quick answer, the hero line "Uses [YEAR] IRS Figures", the bottom CTA and the FAQ answers.
4. Rerun the test scenarios and update the expected figures.
5. A Greenback EA or CPA checks the figures and the result wording before the update goes live.

**Sources for the 2025 and 2026 figures:** [IRS, Figuring the FEIE](https://www.irs.gov/individuals/international-taxpayers/figuring-the-foreign-earned-income-exclusion) · [IRS, 2025 tax brackets](https://www.irs.gov/filing/federal-income-tax-rates-and-brackets) · [Rev. Proc. 2025-32 (2026 figures), Internal Revenue Bulletin 2025-45](https://www.irs.gov/irb/2025-45_IRB) · [IRS, standard deduction 2025 and 2026](https://www.irs.gov/newsroom/working-families-tax-cuts-individuals-and-workers) · [IRS, Child Tax Credit](https://www.irs.gov/credits-deductions/individuals/child-tax-credit) · [SSA, wage base](https://www.ssa.gov/oact/cola/cbb.html)

---

## 8. Files

| File | What it is |
|---|---|
| `index.html` | Prototype page: H1, quick answer, calculator, "How This FEIE Calculator Works", FAQ, disclaimer, bottom CTA |
| `src/figures.js` | All IRS figures by year, and the answer bands |
| `src/logic.js` | Questions, routing, math and result copy (no DOM; runs in Node too) |
| `src/app.js` | The on-page UI |
| `src/styles.css` | Greenback design tokens from the live service and Who We Help pages |
| `assets/greenback-logo.jpg` | Logo for the prototype header |
| `tests/scenarios.test.js` | Test scenarios (`node tests/scenarios.test.js`) |
| `tests/build-readme-sections.js` | Regenerates Section 3 of this README from `logic.js` |
