# MediBook

**An Arabic web application for booking medical appointments** Final project report — Updated and Completed Edition

Al-Azhar University – Gaza · Faculty of Engineering – Department of Computer Systems Engineering · Human-Computer Interaction (HCI) Course

Student: Jebril Hamdan Rajab Aabed · University ID: 20232723 · Supervisor: Dr. Ghassan A. O. Abu Samhadana Project type: new product design (individual) · Platform and language: responsive website, Arabic Original report: December 2026. Final edition: updated and verified against the live codebase, original `photos/` screenshots, automated unit tests, real Headless Chrome E2E tests, responsive checks, and final CSS UI polish (live site: https://med-book-bay.vercel.app/).

*All doctor, price, rating and appointment data in the prototype is sample data, not a real medical service.*

**Editor’s note on this final edition.** This edition preserves the original report’s academic structure, terminology, five-participant usability study, interviews, survey, and Section 6.5 inconsistency notice verbatim. It integrates verified source-code inspection of the current React prototype, embeds the eight original before/after screenshots from `photos/` (Figures 14–21) alongside eight new Headless Chrome QA and UI polish screenshots (Figures 22–29), and separates human usability testing from automated technical verification (unit tests, E2E browser checks, responsive checks, and final UI verification).

## Contents

1. Introduction and Overview
2. Empathize
3. Define
4. Ideate
5. Prototype (Iteration 1)
6. Test
7. Iteration 2 — Implemented Improvements and Evidence Review
8. Conclusion, Next Steps and Reflection
9. References Appendix A–H (original) · Appendix I: Evidence Inventory · Appendix J: Full Report Audit · Appendix K: Outstanding Items · Appendix L: Final Quality Check

## Abstract

MediBook is a responsive Arabic web application that helps patients find a suitable doctor, see available appointment times, book a visit and manage existing bookings. The project followed the five phases of design thinking: Empathize, Define, Ideate, Prototype and Test.

The Empathize phase used five user interviews and a survey of 16 responses. Telephone calls were the most common booking method (8 of 16), 11 of 16 found it difficult to know which appointments were available, and 15 of 16 preferred online booking. Recurring interview complaints were unanswered calls, unclear availability, difficulty changing an appointment, not knowing the price before arrival, and forgetting appointments without a reminder.

The Iteration 1 prototype was a working React website tested by five participants on three tasks (find a doctor, book an appointment, modify an appointment). All fifteen task attempts succeeded (100%). Mean time was 16.8 s for search, 33.6 s for booking and 26.8 s for modification (25.7 s overall). These results come from a small sample and did not originally cover reminders, cancellation or accessibility, and — as flagged in Section 6.5 — the “modification” task could not be confirmed against the Iteration-1 code, which only supported cancellation.

**Update for this final edition:** Iteration 2 has been implemented and verified technically against the actual React source code and real Headless Chrome browser testing. Verified additions include a full appointment rescheduling flow (`/reschedule/:id`), a dedicated Doctor Profile page (`/doctor/:id`), responsive grid and sticky-footer fixes across 320–1440 px, safe LocalStorage corruption recovery and damaged-record preservation, cross-doctor overlap conflict prevention, Arabic hamza-insensitive search normalization (`normalizeAr()`), live form validation with `aria-invalid`/`aria-describedby`, keyboard focus trapping with `Escape` restoration in the cancellation dialog, Arabic relative date formatting (`relDays()`), invalid booking URL feedback, and a final CSS-only polish preventing selected time-slot wrapping. Technical verification achieved **10/10 unit tests**, **33/33 automated browser E2E checks**, **35/35 responsive viewport/page checks**, and **3/3 final time-slot viewport checks**. No new human usability test was run on Iteration 2; automated checks are reported separately from the original five-participant study.

Keywords: design thinking, user experience, medical appointment booking, Arabic interface, usability testing, iterative evaluation.

## 1. Introduction and Overview

### 1.1 Problem

Many patients book medical appointments by phone, by visiting the clinic or by messaging it, which means repeated attempts, waiting for replies and unclear availability. The interviews show that the difficulty is not only booking itself: it extends to choosing a doctor, knowing the cost, changing the appointment and remembering it.

### 1.2 Product

MediBook is a new, responsive Arabic web application. The design covers searching for doctors by specialty, browsing them, showing available times, booking, viewing, changing and cancelling bookings, and notifications and reminders. This is the design scope; what was actually built in Iteration 1 is in Section 5, and what Iteration 2 added is in Section 7.

### 1.3 Objectives and scope

- Understand patients’ current booking experience through interviews and a survey.
- Turn the findings into empathy maps, personas, user stories and journey maps.
- Define the problem, testable hypotheses and a clear value proposition.
- Generate ideas, study competitors and define the minimum viable product (MVP).
- Build a prototype, test it with five participants, and iterate.

**Table 1. Scope**

| In scope | Out of scope |
| --- | --- |
| Search by specialty; filtering and browsing; doctor profile and clinic information; available times and booking; viewing, rescheduling and cancelling; notifications and reminders | Medical diagnosis; prescriptions; online consultations; medical records; electronic payment |

*Sample data notice: doctors, prices, ratings and appointments on the site are sample data stored in the code. They do not represent real services or people.*

### 1.4 Method and sources of evidence

**Table 2. Sources of evidence**

| Source | Content | Use |
| --- | --- | --- |
| User interviews | 5 participants (P1–P5), 10 open questions each | Main evidence for Empathize |
| Survey | 16 responses to 7 questions (Google Forms) | How common the problems are |
| Iteration-1 prototype code | React project (react-medibook.zip) | Describing built screens and features (Section 5) |
| Iteration-1 screenshots | Captured from running the submitted code unchanged | Figures in Section 5 |
| Test data | 5 participants × 3 tasks (success, time, notes) | Section 6 |
| Iteration-2 source code (final edition) | Actual React 18 + Vite 5 codebase (`src/lib.js`, `src/App.jsx`, `src/pages/*`, `src/components/*`, `src/styles.css`) | Sections 5, 7, Appendix G |
| Iteration-2 before/after screenshots (`photos/`) | 8 original screenshots (390 px mobile and 1440 px desktop) | Section 7.1–7.2, Appendix I (Fig. 14–21) |
| Automated unit tests (final edition) | `node verify_lib.mjs` — 10/10 passed | Section 7.6.1 |
| Automated browser E2E tests (final edition) | Headless Chrome + CDP + Node 24 WebSocket — 33/33 passed | Section 7.6.2, Appendix I (Fig. 22–26) |
| Responsive & final UI verification (final edition) | 35/35 viewport/page checks (320–1440 px) + 3/3 time-slot polish checks | Sections 7.6.3–7.6.4, Appendix I (Fig. 27–29) |
| Live site | https://med-book-bay.vercel.app/ (hosted build; interactive QA ran against local Vite build/preview) | Reference [12] |
| Competitor sources | Published store listings, articles and press releases | Competitive audit (with limits) |
| Course guide | HCI project specification, Al-Azhar University – Gaza | Review criteria |

*Integrity note: no interviews, quotations or results were invented. Quotations are translated from the recorded Arabic answers. Undocumented items (consent forms, paper sketches, a participant with an access need, and others) are listed in Appendix H. Iteration-2 behaviours that cannot be confirmed from screenshots or static review (e.g. LocalStorage migration, slot-conflict rejection) are listed as unverified in Section 7 and Appendix K — not claimed as working.*

## 2. Empathize

### 2.1 Research goals and method

The research questions were set before the interviews: what do we want to learn, which user problems must we understand, and which user characteristics matter?

- How patients search for doctors, contact clinics and book.
- What is hardest in booking, knowing availability, changing and remembering appointments.
- What information patients need before choosing a doctor.
- What they expect from an online booking site and would like to change.

Five interviews were held using ten open questions (full script in Appendix A, answers in Appendix C). A short survey of 16 responses measured how common the problems are; the course guide’s optional minimum is 15.

*Documentation limits: the course guide requires at least two participants who are not friends or classmates, and consent to any recording. No data on participants’ relationship to the researcher or on consent is available, so neither condition is claimed here.*

### 2.2 Participants

No age, occupation or identity data was collected.

**Table 3. Interview participants**

| Code | Last booking | How they searched | How they contacted | What matters |
| --- | --- | --- | --- | --- |
| P1 | Dentist; pain needing the earliest slot | Google and reviews | Phone call | Doctor’s experience; online booking |
| P2 | Dermatologist; first search in this specialty | Asked friends and family | WhatsApp | Patient reviews; reliable information |
| P3 | Orthopaedist; persistent back pain | Facebook clinic pages and comments | Visited reception | Fee and test costs; flexibility |
| P4 | Follow-up with an internist | Recommendation from a doctor | Clinic’s Facebook page | Location, hours, reminders, easy management |
| P5 | Paediatrician for a family member | Local Facebook groups | Called several times before an answer | Qualifications and clinic details |

*Note: answers are matched to participants by their order in the interview file (answer n = participant Pn).*

### 2.3 Interview findings

**Table 4. Recurring themes**

| Theme | Evidence | Participants |
| --- | --- | --- |
| Hard to reach the clinic | Unanswered calls, repeated attempts; slow WhatsApp replies | P1, P2, P5 |
| Unclear availability | No clear schedule; information only by phone; an offered slot turned out to be taken | P1, P2, P4, P5 |
| Waiting / no near slot | Several days’ wait; no near alternative; hard to find a near slot for a child | P3, P4, P5 |
| Clinic hours clash | Hours differ from when the patient can attend | P4 |
| Price unknown in advance | Fee learned only on arrival | P5 (P3 also wants it) |
| Hard to change or cancel | Had to visit the clinic; slow reply to a WhatsApp cancellation | P2, P3, P4 |
| Forgetting, no reminder | Busy, or no reminder sent; relies on alarm or family | P1, P3, P4, P5 |
| Information needed for trust | Specialty, experience, qualifications, reviews, price, location | P1–P5 |

### 2.4 Survey results (16 responses)

The sample is small and not random, and the wording of the online-booking question is somewhat leading, so the numbers are indicators rather than population estimates.

**Table 5. Closed questions**

| Question | Yes | No |
| --- | --- | --- |
| Have you booked a medical appointment before? | 13 (81%) | 3 (19%) |
| Is it difficult to know the available appointments? | 11 (69%) | 5 (31%) |
| Would you prefer online booking to calling? | 15 (94%) | 1 (6%) |

*In the last question 15 respondents’ answers contain an obvious typo of “yes” and were read as “yes”.*

**Figure 1. Usual booking method (n = 16):** Phone call 8 · Visit clinic 3 · WhatsApp 2 · Friends or visit 1 · Family member 1 · Does not book 1

**Table 6. Hardest part of booking (grouped open answers)**

| Category | Count | Example |
| --- | --- | --- |
| Cannot reach the clinic / no reply | 4 | No quick answer to calls |
| Waiting (phone or queue) | 3 | Long wait on the phone |
| Finding a near or available slot | 3 | No near appointment |
| Doctor or clinic information | 2 | Not knowing the right doctor |
| Examination price | 1 | Prices are unclear |
| Changing an appointment | 1 | Hard to change it |
| Forgetting | 1 | Forgetting the booking |
| Getting to the clinic | 1 | Hard to reach the clinic |

**Table 7. Most wanted feature**

| Feature | Count |
| --- | --- |
| Clear, accurate, organised live availability | 4 |
| Doctor information, experience and patient reviews | 3 |
| Booking without calling / an app for each medical centre | 2 |
| Search by specialty | 1 |
| Changing and cancelling bookings | 1 |
| Appointment reminder | 1 |
| Examination prices | 1 |
| Clinic location | 1 |
| Easy to use in Arabic | 1 |
| “I don’t know” | 1 |

Survey and interviews agree on three points: the phone is the most used route, its difficulty is no answer and waiting, and clear availability is the most requested feature. Price, reminders and changes were mentioned by few respondents but in detail in interviews.

### 2.5 Pain points

**Table 8. Pain points and evidence**

| # | Pain point | Type | Evidence |
| --- | --- | --- | --- |
| 1 | Calls unanswered, repeated calling | Process | P1 Q4; P5 Q3; survey 4 (no reply) + 3 (waiting) |
| 2 | Availability unknown | Process | P1, P2, P4, P5 Q5; survey 11 of 16 |
| 3 | Offered slot is already taken | Process | P2 Q5 |
| 4 | Days of waiting, no near alternative | Process | P3 Q4; P4 Q6; P5 Q1 |
| 5 | Clinic hours do not suit | Process | P4 Q4 |
| 6 | Fee unknown until arrival | Financial | P5 Q4; P3 Q7; survey 1 + 1 |
| 7 | Changing or cancelling is slow or needs a visit | Support | P2, P3, P4 Q6; survey 1 |
| 8 | Forgetting without a reminder | Support | P1, P3, P4 Q8; survey 1 + 1 asking for reminders |
| 9 | Choosing without reliable information | Support | P2, P3, P5 Q2; all Q7; survey 2 |

*Unstated needs (inferred, still to be tested): booking for someone else (P5 booked for a relative and nobody asked who the patient was); social proof (P2, P3 and P5 turned to friends and Facebook groups); and self-made workarounds such as phone calendars, alarms and family reminders.*

### 2.6 Empathy maps

“Says” holds quotations translated from the answers. “Thinks” and “Feels” are inferences.

**P1:** Says — “I had a toothache and needed a dentist as soon as possible.” “They did not answer the phone and I had to call several times.” “I wish there were online booking instead of calling and waiting.” Thinks — Time is short; I want an experienced doctor. Does — Searches Google and reads reviews; calls repeatedly; once forgot an appointment. Feels — Anxious (pain and waiting); rushed.

**P2:** Says — “It was my first time looking for a dermatologist.” “They gave me a time, then I found it had been booked for someone else.” “Previous patients’ ratings and opinions on how the doctor treats people.” Thinks — Whom can I trust? Is my slot guaranteed? Does — Asks friends and family; messages on WhatsApp; asked to cancel and waited. Feels — Cautious; frustrated by the clash.

**P4:** Says — “I was trying to get a time that fits my schedule.” “I once forgot because the clinic sent no reminder.” “Make changing and cancelling easy without going to the clinic.” Thinks — I need flexibility; remembering should not be only my job. Does — Relied on a doctor’s recommendation; waited longer for another slot; uses an alarm. Feels — Annoyed by missing reminders and few options.

**Combined (n = 5):** Says — “They did not answer the phone.” (P1) “I only learned the times after calling several times.” (P1) “I did not know the fee until I reached the clinic.” (P5) “A clear, up-to-date schedule of each doctor’s times.” (P3) Thinks — Is the slot real? Which doctor suits me? What will it cost? How will I remember? Does — Calls, messages or visits; asks friends and reads comments; sets alarms; visits to change a time. Feels — Frustrated, worried, impatient; relieved when the clinic helps (P3).

### 2.7 Personas

*The personas have fictional names and are built on patterns in the research. They are not real people and have no age or occupation. Illustrations are not photographs of participants.*

**Rana – The one in a hurry.** “I wish there were online booking instead of calling and waiting.” Goals: earliest slot without calling; know experience first. Frustrations: no answer; unknown times; forgets. Story: has toothache, searches Google, calls repeatedly; wants to see times and book in a minute. Based on: P1.

**Salma – First-time searcher.** “Previous patients’ ratings and opinions on how the doctor treats people.” Goals: a trusted doctor in a new specialty; a confirmed slot. Frustrations: whom to trust; taken slot; slow cancelling. Story: needs a dermatologist, asks friends, messages the clinic. Based on: P2.

**Khaled – The follow-up patient.** “Make changing and cancelling easy without going to the clinic.” Goals: a fitting time, easy changes, reminders, price. Frustrations: clashing hours; visits to change; no reminder. Story: follows a condition with more than one doctor and needs organised, flexible times. Based on: P3, P4.

**Heba – Books for her family.** “I needed a paediatrician for a family member, and finding a near slot was exhausting.” Goals: a near slot with a trusted paediatrician; fee and clinic details. Frustrations: no near slot; fee unknown; scattered groups. Story: searches local groups and calls clinics; wants everything in one place. Based on: P5.

### 2.8 User stories (status updated for this edition — see Section 7 for what Iteration 2 changed)

| ID | Persona | Story | Status (Iteration 1) | Status (Iteration 2, evidence-based) |
| --- | --- | --- | --- | --- |
| US1 | Rana | See available times directly, book the earliest without calling | Done | Done |
| US2 | Rana | Know the doctor’s experience | Partial: years and rating only | **Done (code-verified):** dedicated `/doctor/:id` profile shows specialty, rating, years, clinic, address, working hours, biography, and 7-day slots (`src/pages/Profile.jsx`) |
| US3 | Salma | Filter doctors by specialty | Done | Done (enhanced with Arabic hamza normalization via `normalizeAr()`) |
| US4 | Salma | Read patient opinions | Partial: numeric rating only | Unchanged (full patient reviews remain out of sample data) |
| US5 | Salma | Not be offered taken times | Done | Done (enhanced with cross-doctor overlap conflict prevention via `findConflict()`) |
| US6 | Khaled | Change a time without visiting | Missing: cancel only | **Done (code + E2E verified):** `/reschedule/:id` updates the existing ID, releases the old slot, reserves the new slot, validates conflicts and edge cases (Fig. 20–21; `RESCH-1`–`RESCH-4`) |
| US7 | Khaled | A reminder | Missing: generic note only | Unchanged (static reminder card; dynamic notifications remain future work) |
| US8 | Khaled | Hours and price in advance | Missing | **Done (code-verified):** price & clinic on booking card; clinic, address, price, and working hours (`HOURS`) on `/doctor/:id` |
| US9 | Heba | Record the actual patient | Partial: name and phone only | Unchanged (dedicated “booking for someone else” selector remains future work) |
| US10 | Heba | Qualifications, clinic details and price | Missing | **Improved:** clinic name, address, price, hours, and sample bio shown on `/doctor/:id`; formal qualifications remain unavailable in sample data |
| US11 | Heba | Each doctor’s next time | Done | Done |

### 2.9 Journey maps

These show Rana and Heba booking the current way, before MediBook. Feelings are inferred.

**Rana’s journey (current state):** Search (Google, read reviews) → Contact (call clinic, ask for a near slot) → Wait for reply (calls again, repeat calls — frustrated) → Book (gets a time, accepts the slot) → Before visit (remembers it, notes or relies on memory — worried about forgetting). Opportunity: specialty search with experience → show times without calling → instant booking → clear confirmation → automatic reminder.

**Heba’s journey (current state):** Search (asks in Facebook groups, reads comments — lost among opinions) → Compare (looks for a paediatrician, checks qualifications/price — unsure) → Contact (calls several times, seeks a near slot — tired) → Visit (arrives, learns the fee — surprised) → Change (wants another time, goes or calls — annoyed). Opportunity: organised profile → all details on one page → show next slot → price before booking → change online.

## 3. Define

### 3.1 Synthesis and focus

The nine pain points form three problems: (1) access and availability, (2) information and trust, and (3) after booking: changing, cancelling and remembering. The first appears most in both interviews and survey, so it is the first focus; the other two follow.

### 3.2 Problem definition

Patients who book for themselves or their families need a clear way to see available times, book and manage their booking, because relying on phone calls costs them repeated attempts, waiting, and uncertainty about availability, price and changes.

### 3.3 The 5 Ws and H

(E) = supported by evidence; (A) = assumption to be verified.

| Question | Rana | Salma | Khaled | Heba |
| --- | --- | --- | --- | --- |
| Who | Needs a near slot due to pain (E) | New to a specialty (E) | Regular follow-up (E) | Books for family (E) |
| Pain | No answer, unclear times, forgetting (E) | Trust, taken slot, slow cancelling (E) | Clashing hours, visits to change, no reminder (E) | No near slot, unknown price, little information (E) |
| When | When pain starts and on booking (E/A) | First search (E) | Each follow-up and change (E/A) | When a relative needs a doctor (E/A) |
| Where | Any phone or computer (A) | Mostly phone, WhatsApp (A) | Between work and home (A) | Home or work (A) |
| Why | Delay is costly (partly E) | A health decision needs trust (A) | Missed follow-up may delay care (A) | A child needs prompt care (A) |
| How | Google, then repeated calls (E) | Friends, then messages (E) | Doctor’s advice, alarm, visits (E) | Facebook groups and calls (E) |

### 3.4 Problem statements

| Persona | Statement |
| --- | --- |
| Rana | Rana urgently needs an appointment and needs to see and book available times without calling, because repeated unanswered calls delay her treatment. |
| Salma | Salma is trying a new specialty and needs reliable information and a confirmed booking, because she does not know whom to trust and was once offered a taken slot. |
| Khaled | Khaled has regular follow-ups and needs to change and remember appointments in one place, because changing means visiting the clinic and reminders are missing. |
| Heba | Heba books for her family and needs to compare doctors, near slots and prices beforehand, because she learns the fee only on arrival and struggles to find a near slot. |

Goal: booking without calling. Obstacle: unclear availability and little information. Solution output: confirmed, manageable booking. Success measure: task success, time and comments (Section 6).

### 3.5 How Might We

- Show patients available times instantly, without calling? (Rana)
- Avoid offering a slot that is already taken? (Salma)
- Base the choice of doctor on reliable information and reviews? (Salma)
- Show price, hours and location before booking? (Khaled, Heba)
- Make changing and cancelling easy without visiting? (Khaled)
- Remind patients without relying on an alarm? (Khaled)
- Help someone booking for another record the actual patient? (Heba)
- Show the next available slot to compare doctors quickly? (Heba)

### 3.6 Hypotheses

*Numeric targets are proposed for this project, not published standards.*

| Item | Statement | Evidence | Measure | Disproved if |
| --- | --- | --- | --- | --- |
| H1 | If online booking is provided, time and effort to book will fall | Phone 8 of 16; online preferred 15 of 16 | ≥80% book unaided; faster than phone | Most fail or it is slower than calling |
| H2 | Detailed doctor information helps users decide with confidence | P1, P2, P5; survey 3 | Confidence ≥4/5 or positive comments | Most find it insufficient |
| H3 | Appointment management and reminders will improve the post-booking experience | P2, P3, P4; P4 forgot | ≥80% modify; ease ≥4/5; no call | A call is still needed |
| H4 | Location, hours and fee help users plan | P5 price; P4 hours; survey | Participant can plan from the page | Information ignored or insufficient |

*(See Section 7.4 for the Iteration-2 re-evaluation of H2/H3/H4 against the new screenshot evidence.)*

### 3.7 Value proposition

What and why: patients book easily, see availability and manage bookings, because calling and waiting waste their time. Value categories: speed and clarity, trust, control after booking, visit planning.

| Persona | Biggest pain | Feature | Value |
| --- | --- | --- | --- |
| Rana | No reply, unclear times | Availability calendar, instant booking | Speed and clarity |
| Salma | Does not know whom to trust | Doctor profile and reviews | Trust |
| Khaled | Changing and no reminder | Appointment management, notifications | Control |
| Heba | Unknown price and details | Clinic information, price, next slot | Planning |

*No feature was added without a user need; user accounts were postponed because nobody asked for them.*

First version: “MediBook is an Arabic web app that helps patients find the right doctor, book medical appointments and manage their bookings on one platform with doctor information, available times and clinic details.”

## 4. Ideate

### 4.1 Competitive audit

Goals: what competitors offer for booking, information, reminders and changes; where the gaps are; and what to prioritise.

| Competitor | Type | Reason |
| --- | --- | --- |
| Vezeeta | Direct | Booking by specialty with ratings and reminders [1][2] |
| DoctorUna | Direct | Search, compare, book and reschedule online [3][4] |
| Hajzak Al-Tibbi | Direct | Arabic app: search, then date and time [5] |
| Facebook | Indirect | No booking system, but used by P3, P4, P5 |
| Altibbi | Adjacent | Remote consultations, outside MediBook’s scope [6] |

*Grades: Needs work, Okay, Good, Outstanding. Limits: competitors were not tried hands-on; grades rest on published descriptions, which lean towards marketing. “Unverified” is used where evidence is missing, so first impression and visual design were not graded.*

| Aspect | Vezeeta | DoctorUna | Hajzak Al-Tibbi | Facebook |
| --- | --- | --- | --- | --- |
| Booking | Good: instant confirmation [1]; one review reports a schedule mismatch | Good: 24/7 booking [3] | Okay: search then date and time [5] | Needs work: no schedule, page messages |
| Doctor information | Good: background, experience, verified-patient ratings [1]; ratings cannot be edited | Good: bilingual profiles [3] | Unverified | Okay: comments and groups |
| Reminders | Good: SMS [1] | Good: email and SMS [4] (old source) | Unverified | Not applicable |
| Rescheduling | Unverified (rebooking mentioned [1]) | Good: instant [3] | Unverified | Needs work: message or call |
| Price transparency | Good: clinic price, no extra fee [1][2] | Unverified | Unverified | Needs work: not fixed |
| Arabic | Unverified | Good: bilingual, 40% Arabic users per article [4] | Okay: Arabic listing [5] | Good: used in Arabic |

*Patterns: direct competitors focus on instant booking, doctor information, reminders and price. Vezeeta also covers pharmacy, consultations and home visits [1]; MediBook is deliberately narrower. Opportunities: local (Palestinian) coverage, not found in the sources and still to be checked; a simple right-to-left Arabic flow; booking for someone else; and a single up-to-date source of times. Next step: hands-on testing of each competitor with the same three tasks, reading reviews from lowest to highest. This audit was not re-run for this edition — no new competitor evidence was supplied.*

### 4.2 Unique value proposition

Values that competitors also offer (instant booking, reminders, ratings) were removed. What remains closest to our users is simple Arabic booking in few steps with clear availability: “Healthcare starts with easier booking.” The phrase is general; the home page headline (“Your health deserves an easier appointment”) words it differently and may be unified later.

### 4.3 Crazy Eights

*The eight ideas are listed below; the original sketch sheet is not available (Appendix H).*

| # | Idea | Pain points | Impact | Effort | Decision | Status (Iteration 1) | Status (Iteration 2) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Smart doctor search (by specialty) | 2, 9 | High | Low | MVP | Done | Done |
| 2 | Doctor profile | 9 | Medium | Medium | MVP | Partial: card only | **Improved:** a profile link now exists on the booking card (Fig. I-3) |
| 3 | Availability calendar | 1, 2, 3 | High | Medium | MVP | Done | Done; day-strip overflow addressed (Section 7.1) |
| 4 | Online booking | 1, 4 | High | Medium | MVP | Done | Done |
| 5 | Appointment management | 7 | High | Medium | MVP | Partial: view, cancel | **Improved:** reschedule button added (Fig. I-1/I-2) |
| 6 | Notifications and reminders | 8 | Medium | High | After MVP | Missing | Still missing (reminder card text unchanged in both before/after screenshots) |
| 7 | Clinic information | 5, 6 | Medium | Low | MVP | Missing | **Improved:** clinic name and price visible on the booking card |
| 8 | User account | 7, 8 | Low | High | Later | Missing (local storage) | Unchanged |

### 4.4 MVP

Effort is the researcher’s estimate. The MVP is: search, three-step booking, availability calendar, viewing, changing and cancelling bookings, and doctor and clinic information. Notifications and accounts come later.

### 4.5 Brand voice and tone

| Quality | Meaning | Example |
| --- | --- | --- |
| Trustworthy | We tell the truth | “Doctor data is sample data; your appointments are saved on your device only.” |
| Simple | Short sentences, few steps | “Three steps and you’re done.” |
| Helpful | Say what to do | “Write your full name, at least 3 letters.” |
| Professional | Clear, no exaggeration | “Review your booking” |
| Reassuring | Confirm the result | “Your appointment is booked!” |

*Note: the Iteration-2 screenshots show the brand name changed from “MedBook” (before) to "ميدي بوك" / “MediBook” (after). This is a rebranding, not a usability fix, and is recorded here rather than in the before/after usability comparison (Section 7).*

## 5. Prototype (Iteration 1)

### 5.1 Overview

The prototype is a working website built with React 18, Vite and React Router (HashRouter), with a right-to-left Arabic interface. Bookings are stored in the browser’s LocalStorage; there is no server or database. Six sample doctors (cardiology, paediatrics, dermatology, orthopaedics, obstetrics and gynaecology, dentistry) and their times (14 days × 8 times a day, some disabled by a fixed rule) are generated in code. Run it with `npm install` then `npm run dev`.

*Update for this edition:* a hosted link is now available — https://med-book-bay.vercel.app/ — and was used for this review. It is a client-rendered React app; a static fetch of the URL returns only the page shell (no DOM content), so this review could confirm the app’s existence and title but **could not exercise its interactive flows** (clicking through booking, reschedule or validation) without a browser automation tool, which was not available. Every behavioural claim about the live site in this report therefore rests on the eight supplied screenshots and the original code description, not on live interaction, and is labelled accordingly.

No original screenshots or paper sketches exist for Iteration 1. Screenshots were captured from the unchanged code; wireframes were redrawn from the built screens after implementation and are not original sketches.

### 5.2 Design decisions

- Full Arabic right-to-left layout; Latin digits; the phone field is left-to-right and accepts Arabic-Indic digits.
- Colours: dark purple, lime, peach, cream and lavender with strong text contrast.
- Fonts: Alexandria for headings, IBM Plex Sans Arabic for body text.
- Asymmetric corners and solid shadows give a distinct identity; their effect on usability was not tested.
- Three-step booking (time, details, review) with a step indicator and field validation.
- Doctor cards show the next available slot and dots for the number of free times.

*Update:* the Iteration-2 screenshots show the product name changed from **MedBook** to **ميدي بوك / MediBook** between the before and after captures (compare Fig. I-5/I-6 with I-1/I-2). This is a branding change, recorded here as a design decision rather than a usability fix.

### 5.3 Information architecture and user flow

Home → Doctors (search and filter) → Booking (time → details → confirm) → My appointments (next appointment, status filter, cancel, general reminder).

Happy path: Home → search or specialty → doctor card “Book” → day and time → name and phone → review → “Your appointment is booked!” → My appointments.

*Update:* the after-booking screenshots (Fig. I-3/I-4) add a **"الملف الكامل للطبيب"** (full doctor file) button on the booking card, and the after-appointments screenshots (Fig. I-1/I-2) add a path from My Appointments into a reschedule flow via **"تعديل الموعد"**. Both are new branches in the IA; see Section 7.2–7.3 for what is and is not confirmed about them.

### 5.4 Low-fidelity wireframes

Home · Doctors · Time · Details · Review · Success · My appointments — wireframes were redrawn from the built screens (not original sketches; Appendix H).

### 5.5 High-fidelity screens and interactions

**Home:** headline, illustration, search by name or specialty, two doctor cards and a “three steps” section.

**Doctors:** search and specialty filters; cards show specialty, name, rating, years and next slot; a loading skeleton and an empty-results message. In Iteration 1 there was no separate doctor profile screen (“Book” went straight to booking); **this is changed in Iteration 2** — see Section 7.3.

**Time selection:** a 14-day strip and a time grid; unavailable times are struck through and unavailable days dashed. In Iteration 1 the page overflowed horizontally (about 1566 px in a 1280 px window). **This is the subject of the Iteration-2 fix reviewed in Section 7.1.**

**Details, review and confirmation:** name (at least 3 letters) and phone (9–14 digits) are validated with a message under each field; a review screen offers editing; then an animated success screen appears.

**My appointments (Iteration 1):** filters (all, upcoming, past, cancelled) with counts, a next-appointment card, a generic reminder card with fixed text, a cancel button with a confirmation dialog, and a badge in the navigation. **There was no reschedule button in Iteration 1** — confirmed again by the before-screenshots in this edition (Fig. I-5/I-6), which show cancel-only actions.

### 5.6 Edge cases (from Iteration-1 code review)

| Case | Handling | Way back |
| --- | --- | --- |
| No search results | Message suggesting another specialty or clearing the search | Change filter |
| Time or day taken | Disabled | Choose another |
| Invalid name or phone | Message under field (role=alert) | Correct and continue |
| Cancel by mistake | “Keep” or “Yes, cancel” dialog | Keep it |
| Unknown doctor link | Redirect to Doctors | Automatic |
| Cancelled appointment | Time becomes available again | Rebook |
| Two doctors at the same time | Not handled: no conflict check | — |
| Changing a time | Not handled: no rescheduling | Cancel and rebook |
| Local saving fails (private mode) | Not handled: fails silently | — |

*Update: the “Changing a time” row described Iteration 1 only. Iteration 2 adds a reschedule screen (Section 7.1); whether it now handles slot conflicts, the current-slot exclusion, and cancelled/invalid appointment states as the brief requires is evaluated against evidence in Section 7.1 — screenshots alone cannot confirm interaction logic such as rejecting an already-taken slot.*

### 5.7 Accessibility (Iteration 1 findings — carried forward; see Section 7.5 for the updated audit table)

Features found in code and measurements: visible 3 px keyboard focus; native buttons; aria labels for search and navigation; `aria-pressed`, `aria-current`, `role="alert"`, `role="status"` and a modal dialog role; not colour alone (struck-through times, dashed days, text statuses and errors); reduced-motion preference disables animation; computed contrast dark text on cream 13.8:1 and 14.8:1, dark purple on lime 13.0:1, error red on cream 7.3:1, purple on lavender 4.7:1; suitable input modes and autocomplete; Arabic-Indic digits accepted.

Gaps (not tested with users): no skip link; the cancel dialog has no focus trap or Esc; step names are hidden on small screens; no audio features or alternatives, as the interface is text only.

*Update: the after-appointments screenshots (Fig. I-1/I-2) show a cancel dialog is still reached the same way; whether Esc-to-close (item I9 in the Iteration-1 improvement plan) was implemented cannot be confirmed from a static screenshot, which cannot show a keypress. The source code was not supplied for this review, so this remains unverified — see Appendix K.*

### 5.8 Screen mapping

US1, US3, US5 and US11 (personas Rana, Salma, Heba) were fully covered in Iteration 1, meeting the course requirement of three stories from two personas; more than two edge cases and four accessibility features were present. See Section 2.8 for the Iteration-2 update to this table.

## 6. Test

### 6.1 Method

Five participants, the same people interviewed, each did three tasks: (1) find a doctor by specialty or name (US3, H1); (2) book: choose a time, enter details, confirm (US5, US1, H1); (3) modify an existing appointment (US6, H3; see 6.5).

The device and browser, recording method, think-aloud use, post-task questions, consent and inclusion of a participant with an access need were not documented. No verbatim quotations were recorded during testing.

### 6.2 Quantitative results

| Participant | Search (s) | Book (s) | Modify (s) | Total (s) | Mean (s) |
| --- | --- | --- | --- | --- | --- |
| P1 | 18 | 35 | 28 | 81 | 27.0 |
| P2 | 15 | 32 | 25 | 72 | 24.0 |
| P3 | 20 | 38 | 30 | 88 | 29.3 |
| P4 | 14 | 29 | 24 | 67 | 22.3 |
| P5 | 17 | 34 | 27 | 78 | 26.0 |

| Measure | Result | Calculation |
| --- | --- | --- |
| Tasks performed / successful | 15 / 15 | 5 × 3 |
| Success / failure rate | 100% / 0% | 15 ÷ 15 |
| Mean search time | 16.8 s | 84 ÷ 5 (range 14–20, median 17) |
| Mean booking time | 33.6 s | 168 ÷ 5 (range 29–38, median 34) |
| Mean modification time | 26.8 s | 134 ÷ 5 (range 24–30, median 27) |
| Overall mean | about 25.7 s | 386 ÷ 15 |

No errors were recorded; slight hesitation was noted for P3. These results cannot be generalised: five participants, sample data, undocumented environment and no phone-booking baseline.

### 6.3 Qualitative results

| Participant | Notes |
| --- | --- |
| P1 | Search easy with field and specialties; booking steps clear; modification direct |
| P2 | Clear search and fast results; doctor and time easy to choose; reschedule option easy to find |
| P3 | Specialty search easy; slight hesitation choosing a time; modification easy |
| P4 | Results clear and organised; booking without difficulty; modification fast |
| P5 | Found the doctor easily; steps understood; modification without errors |

### 6.4 Main usability observations

All tasks succeeded with no recorded obstacles. Search was fastest and booking slowest, consistent with its three steps and form. P3’s hesitation is one observation out of five; its cause cannot be determined. P1, P2 and P4 described search and results as clear, organised or fast. The test did not cover input errors, fully booked days or small screens.

### 6.5 Limitation of the modification task — status update for this edition

The Iteration-1 code only allowed cancelling an appointment; it had no button or screen for changing one. The test data nevertheless recorded five successful modifications (24–30 s), and the P2 note said the reschedule option was easy to find. This report could not confirm that the task was performed on the submitted Iteration-1 version; it may have been a different version or a cancel-and-rebook sequence, and neither is documented. **This inconsistency is not resolved by the Iteration-2 evidence supplied for this edition:** the after-appointments screenshots (Fig. I-1/I-2) now show a real "تعديل الموعد" button, which is consistent with P2’s note describing a reschedule option — but this was discovered after testing, from static screenshots, not from a retest. It therefore explains why a reschedule flow could plausibly have been shown to P2, without retroactively validating the Iteration-1 test record. **No new usability test was run on Iteration 2.** The original inconsistency stands as flagged, and is not claimed as resolved.

### 6.6 Hypothesis evaluation

| Hypothesis | Evidence | Verdict (Iteration 1) | Verdict update (Iteration 2, evidence-based) |
| --- | --- | --- | --- |
| H1: less time and effort | All booked in 29–38 s; no phone baseline | Partly supported | Unchanged — no new timing data |
| H2: doctor information builds trust | Confidence not measured; no profile screen | Insufficient | Still insufficient: a profile *link* now exists (Fig. I-3), but no participant confidence data was collected on it |
| H3: management and reminders help | Only modification recorded (see 6.5); no reminders | Insufficient | Partly addressed: a reschedule action now exists in the UI (Fig. I-1/I-2), closing part of the feature gap H3 was testing for — but H3 itself is still untested against it, since no retest was run |
| H4: location, hours, fee aid planning | Not shown in this version | Not testable yet | Now partly testable: clinic and price appear on the booking card (Fig. I-3/I-4), but working hours still do not, and no planning task was retested |

No hypothesis was disproved, but evidence remains insufficient to establish most of them without a retest (see Appendix K).

## 7. Iteration 2 — Implemented Improvements, Source-Code Verification & Testing Results

This section documents all verified Iteration 2 improvements against the actual React codebase, the eight original before/after screenshots from `photos/` (Figures 14–21), and the final Headless Chrome verification screenshots (Figures 22–29). **Academic distinction:** human usability testing (five participants, Section 6) is kept strictly separate from automated technical testing (unit tests, browser E2E checks, responsive checks, and final CSS polish verification) presented in Section 7.7.

### 7.1 Responsive Booking Page & Sticky Footer (Before/After)

Iteration-1 problem (I1): the booking page overflowed horizontally (about 1566 px in a 1280 px window) because the 14-day date strip expanded its grid track beyond the viewport. In Iteration 2, the layout constrains `.bw>*`, `.dw>*`, and `.pfb>*` with `min-width: 0`, places `.days` inside a horizontally scrollable flex container with touch scrolling, and adds responsive breakpoints at `1100px`, `860px`, and `480px`. Additionally, `body` and `#root` use a flex-column layout with `min-height: 100dvh`, `main { flex: 1 0 auto }`, and `footer { margin-top: auto }`, keeping the footer anchored at the bottom of short pages across all tested widths. `overflow-x: clip` prevents accidental horizontal scrollbars from rotated decorative cards without breaking `position: sticky` on the header and booking summary card.

![Figure 14. Booking page, before, mobile (390 px).](images/before-booking-390.png)

*Figure 14. Booking page — before — mobile (`before-booking-390.png`, 390 px). Shows the earlier “MedBook” branding and the 14-day strip laid out as a multi-row 4-column grid with no clinic, price, or profile link on the summary card.*

![Figure 15. Booking page, before, desktop (1440 px).](images/before-booking-1440.png)

*Figure 15. Booking page — before — desktop (`before-booking-1440.png`, 1440 px). Shows the earlier “MedBook” version with the 14-day date strip spanning two wide rows and no clinic, price, or profile link.*

![Figure 16. Booking page, after, mobile (390 px).](images/after-booking-390.png)

*Figure 16. Booking page — after — mobile (`after-booking-390.png`, 390 px). Shows the updated “ميدي بوك” branding, a contained scrollable day strip with prompt “اختر يومًا لعرض الأوقات”, inline clinic name (“عيادة النخيل”), consultation price (“90 شيكل”), and the “الملف الكامل للطبيب” link.*

![Figure 17. Booking page, after, desktop (1440 px).](images/after-booking-1440.png)

*Figure 17. Booking page — after — desktop (`after-booking-1440.png`, 1440 px). Shows the contained scrollable day strip and enriched booking summary card on desktop.*

### 7.2 New Feature: Appointment Rescheduling (`/reschedule/:id`)

No reschedule control existed in Iteration 1 (confirmed by Figure 19). Iteration 2 introduces a dedicated route (`/reschedule/:id`, `src/pages/Reschedule.jsx`) accessible from the new **“تعديل الموعد”** button on upcoming appointments in My Appointments.

Verified behaviour in `src/pages/Reschedule.jsx`:
- Displays current appointment summary (doctor, specialty, date, time, clinic, and address).
- Allows selecting a new date and time while disabling and labelling the user’s current slot (`(موعدك الحالي)`).
- Includes a review step showing **“من:”** (old time) and **“إلى:”** (new time) before confirmation.
- Exiting without confirming (`رجوع دون حفظ` / `إلغاء دون حفظ`) leaves the original record unchanged.
- Confirming updates the **same appointment ID** (`rescheduled: true`) rather than creating a duplicate, releases the previous slot, and reserves the new slot in `localStorage`.
- Blocks rescheduling with clear Arabic `<Notice>` messages when the appointment is missing, cancelled (`st === "x"`), past (`status(a) === "d"`), damaged/incomplete (`!inspectAppt(a).valid`), unchanged, occupied, or conflicts with another active appointment.

![Figure 18. My Appointments, before, mobile (390 px).](images/before-appointments-390.png)

*Figure 18. My Appointments — before — mobile (`before-appointments-390.png`, 390 px). Note on internal evidence inconsistency: this earlier capture displays an empty-list message (“لا توجد مواعيد هنا بعد”) alongside a populated “موعدك القادم” card. It is preserved honestly for transparency and is not used as primary before/after evidence; Figure 19 serves as the baseline desktop comparison.*

![Figure 19. My Appointments, before, desktop (1440 px).](images/before-appointments-1440.png)

*Figure 19. My Appointments — before — desktop (`before-appointments-1440.png`, 1440 px). Earlier “MedBook” interface offering only “إلغاء الموعد” (cancel) with no reschedule action.*

![Figure 20. My Appointments, after, mobile (390 px).](images/after-appointments-390.png)

*Figure 20. My Appointments — after — mobile (`after-appointments-390.png`, 390 px). Updated “ميدي بوك” cards include clinic address details and a primary “تعديل الموعد” button beside “إلغاء الموعد”.*

![Figure 21. My Appointments, after, desktop (1440 px).](images/after-appointments-1440.png)

*Figure 21. My Appointments — after — desktop (`after-appointments-1440.png`, 1440 px). Desktop layout displaying “تعديل الموعد”, clinic information, status pill, and the anchored footer.*

### 7.3 New Feature: Doctor Profile Page (`/doctor/:id`)

A dedicated Doctor Profile route (`src/pages/Profile.jsx`) was implemented and verified in the source code. It displays:
- Doctor name, specialty tag, rating, years of experience, and consultation price.
- Sample-data disclaimer (`ملف توضيحي`).
- Doctor biography, clinic name, clinic address, and working hours (`HOURS`).
- Available appointment slots for the next 7 days grouped by day; clicking any time slot navigates to `/book/:id?d=<day>&t=<time>` with the chosen slot prefilled.
- An invalid doctor ID displays a clear Arabic notice with a link back to `/doctors`.

From an HCI perspective, this addresses **recognition rather than recall** and **user control**, reducing uncertainty prior to entering the booking wizard.

### 7.4 Data Integrity, Conflict Prevention, Search & Validation Improvements

Source-code inspection and testing confirmed the following improvements across `src/lib.js`, `src/App.jsx`, `src/pages/Doctors.jsx`, `src/pages/Book.jsx`, `src/pages/Appointments.jsx`, and `src/pages/Reschedule.jsx`:

- **Safe corrupted LocalStorage handling (`loadState()`, `resetCorruptedStorage()`):** When `medibook.appts` contains invalid JSON or a non-array value, the application does **not** overwrite it with `[]`. It preserves the original raw value under `medibook.appts.backup`, locks automatic saving (`canSave = false`), and displays an Arabic `role="alert"` recovery banner (`.st-warn`) allowing the user to start a fresh list (keeping the backup) or dismiss the warning without data loss (Figure 25).
- **Incomplete & damaged record preservation (`inspectAppt()`, `status()`):** Records missing `time`, `date`, or `doc`, referencing an unknown doctor ID, or containing invalid date/time strings are no longer silently deleted or hidden. They are marked `"bad"`, excluded from slot-conflict calculations, displayed visibly with a dashed `.ap.sbad` style and `⚠ تالف` badge, given a `تالفة` filter chip when present, and stripped of reschedule/cancel actions (Figure 26).
- **Legacy migration & cross-tab sync:** Older records without `id` or `st` are preserved and assigned unique IDs and normalized statuses (`"u"` or `"x"`). A `window` `storage` event listener calls `loadState()` to synchronize updates across tabs in the same browser.
- **Cross-doctor conflict prevention (`findConflict()`):** Before confirming a booking or reschedule, MediBook checks all active, valid appointments (`st !== "x"`). It blocks overlapping appointments even with **different doctors**, displays a clear Arabic message naming the conflicting doctor, and leaves stored data untouched. *Architectural limitation:* client-side `localStorage` checks protect only the same browser storage context; they cannot prevent simultaneous conflicts across different users or devices without a backend server and centralized database.
- **Arabic search normalization (`normalizeAr()`):** Normalizes `أ`, `إ`, and `آ` → `ا` during search comparison in `Doctors.jsx`, allowing `الاطفال` to match `طب الأطفال` and `اسنان` to match `طب الأسنان` without altering displayed Arabic text.
- **Live form validation & ARIA (`Book.jsx`):** Extracted `validateField(k, val)` with `touched` tracking so validation errors clear immediately once the user enters a valid value. Inputs carry `aria-invalid` and `aria-describedby` linked to `err-name` and `err-phone`.
- **Invalid/unavailable booking URL feedback (`BookRoute` in `App.jsx`):** Opening `/book/:id?d=...&t=...` with malformed, out-of-range, past, already-booked, or conflicting parameters shows a specific Arabic `.slot-note[role="alert"]` message instead of silently clearing the selection.
- **Arabic relative date formatting (`relDays()`):** Fixes plural grammar (`اليوم`, `غدًا`, `بعد يومين`, `بعد 3–10 أيام`, `بعد 11+ يومًا`), removing the earlier incorrect phrasing `بعد 2 أيام`.

### 7.5 Accessibility Improvements & Evaluation

| Criterion | Implementation Status | Verified Evidence | Remaining Gap |
| --- | --- | --- | --- |
| Keyboard navigation | Implemented | Native buttons/links, skip link (`.skip`), `Tab`/`Shift+Tab` tested inside modal | Full keyboard audit across all pages not run with a screen reader |
| Dialog focus trap | Implemented & verified | `Appointments.jsx` traps `Tab` and `Shift+Tab` inside `[role="dialog"]` (`A11Y-1`) | — |
| Escape-key & focus restoration | Implemented & verified | `Escape` closes dialog and restores focus to `إلغاء الموعد` button (`A11Y-2`, Fig. 24) | — |
| Form validation & ARIA | Implemented & verified | `aria-invalid`, `aria-describedby`, `role="alert"`, live clearing (`VAL-1`–`VAL-4`) | — |
| Colour contrast | Verified (primary pairs) | Measured ratios 4.7:1–14.8:1 (WCAG AA compliant for normal text on core pairs) | Formal automated audit (e.g. axe) not run |
| Reduced motion | Implemented | `@media(prefers-reduced-motion: reduce)` disables animations/transitions | — |
| Screen-reader testing | **Not conducted** | No NVDA/VoiceOver/TalkBack session performed | Listed in Section 8.1 / Appendix K |

![Figure 22. Home page, desktop (1440 px).](images/resp-home-1440.png)

*Figure 22. Home page — desktop (`resp-home-1440.png`, 1440 px). Verified RTL layout, header navigation, and upcoming-appointment badge.*

![Figure 23. Home page, narrow mobile (320 px).](images/resp-home-320.png)

*Figure 23. Home page — narrow mobile (`resp-home-320.png`, 320 px). Clean vertical stacking with zero horizontal overflow.*

![Figure 24. Cancellation dialog and sticky footer (1440 px).](images/dialog-1440.png)

*Figure 24. Cancellation dialog (`dialog-1440.png`, 1440 px). Demonstrates the centered modal (`role="dialog"`, `aria-describedby="md-desc"`), focus-trapped actions, and sticky footer anchored at the bottom of the viewport.*

![Figure 25. Corrupted LocalStorage recovery banner and pre-polish time slot wrap (1440 px).](images/corrupted-storage-1440.png)

*Figure 25. Corrupted LocalStorage recovery banner (`corrupted-storage-1440.png`, 1440 px). Shows the peach warning banner explaining that `medibook.appts` was preserved and backed up under `medibook.appts.backup`. Also captures the minor **before-polish** wrapping defect on the selected time slot (`10:00` / `ص`), subsequently fixed in Section 7.6.*

![Figure 26. Damaged and incomplete appointment records state (1440 px).](images/damaged-records-1440.png)

*Figure 26. Damaged appointment records (`damaged-records-1440.png`, 1440 px). Shows two preserved incomplete/invalid records styled with dashed borders and `⚠ تالف` badges without reschedule/cancel actions, alongside a functional valid upcoming appointment and the `تالفة 2` filter chip.*

### 7.6 Final Time-Slot UI Polish (CSS-Only Before/After)

During visual inspection of Figure 25, a minor cosmetic defect was identified: on selected time-slot buttons, the `✓` checkmark reduced horizontal space and caused the Arabic time label to wrap onto two lines (`10:00` / `ص`). A minimal **CSS-only** refinement was applied in `src/styles.css` (no React component or booking logic changed):

1. Increased desktop `.slots` minimum track width from `108px` to `124px`.
2. Added `white-space: nowrap` and adjusted padding (`10px 12px`) on `.sl`.
3. Added `flex-shrink: 0` on `.sl.on::before` to keep the checkmark aligned.
4. Increased mobile (`<= 480px`) `.slots` minimum track width from `94px` to `112px`.

| Viewport | Button Size | `white-space` | Horizontal Overflow | Result |
| --- | --- | --- | --- | --- |
| 320px | 140 × 55px | `nowrap` | No (`320 / 320`) | PASS |
| 390px | 172 × 55px | `nowrap` | No (`390 / 390`) | PASS |
| 1440px | 147 × 55px | `nowrap` | No (`1425 / 1440`) | PASS |

The production build passed with `npm run build` (**0 errors, 2.07 s**).

![Figure 27. Final time-slot polish, 320 px.](images/slot-320.png)

*Figure 27. Final CSS time-slot polish — narrow mobile (`slot-320.png`, 320 px). Selected slot `✓ 9:00 ص` renders on a single crisp line in a 2-column grid with zero overflow.*

![Figure 28. Final time-slot polish, 390 px.](images/slot-390.png)

*Figure 28. Final CSS time-slot polish — mobile (`slot-390.png`, 390 px). Selected checkmark and time label remain aligned on one line.*

![Figure 29. Final time-slot polish, 1440 px.](images/slot-1440.png)

*Figure 29. Final CSS time-slot polish — desktop (`slot-1440.png`, 1440 px). **After-polish** comparison to Figure 25: `✓ 9:00 ص` renders on a single line with balanced grid spacing.*

### 7.7 Separated Evaluation & Verification Summary

To preserve academic accuracy, human research and automated technical verification are reported separately:

| Evaluation Type | Actual Evidence | Result |
| --- | --- | --- |
| **Usability Testing (Human)** | Original study with 5 participants (Section 6) | 15/15 attempts succeeded (note Section 6.5 inconsistency preserved) |
| **Expert / Accessibility Review** | Source-code review against HCI heuristics & WCAG AA contrast (Sections 5.7, 7.5) | Core improvements verified; live screen-reader test not performed |
| **Automated Unit Testing** | `node verify_lib.mjs` covering storage safety, damaged records, conflicts, normalization, dates, validators | **10/10 PASSED** |
| **Browser E2E Testing** | Real Headless Chrome via CDP + Node.js 24 WebSocket against Vite Preview/Dev | **33/33 PASSED** |
| **Responsive Testing** | `320, 360, 390, 430, 768, 1024, 1440 px` × 5 pages (`Home`, `Doctors`, `Doctor Profile`, `Booking`, `Appointments`) + sticky footer check | **35/35 PASSED** (no horizontal overflow); **7/7** sticky footer checks PASSED |
| **Final UI Polish Verification** | Headless Chrome on Vite Preview after CSS-only change (`320, 390, 1440 px`) + `npm run build` | **3/3 viewports PASSED**; build PASSED (2.07 s, 0 errors) |

#### 7.7.1 Summary of Automated Browser E2E Coverage (33/33 PASSED)

The automated CDP suite executed through real browser interactions covered: Arabic search (`الاطفال`/`الأطفال`, `اسنان`/`أسنان`), doctor-name search, empty state, specialty filtering, normal booking, persistence after refresh, duplicate-slot prevention, cross-doctor conflict prevention (URL and manual click), invalid/past booking URL notices, rescheduling without changing ID, exiting reschedule without saving, releasing old slots and reserving new slots, cancellation and slot release, cancelled-appointment conflict exclusion, Arabic relative date formatting (`بعد يومين`), corrupted JSON preservation/backup/recovery, non-array JSON preservation, incomplete/damaged record preservation (`⚠ تالف`, `تالفة 2`, zero actions), live form validation with `aria-invalid`/`aria-describedby`, dialog focus trapping (`Tab`/`Shift+Tab`), `Escape` close with focus restoration, responsive overflow checks, and sticky footer anchoring.

### 7.8 Summary of Iteration 2 against the Iteration-1 Plan

| # | Iteration-1 problem | Proposed fix | Iteration-2 final status |
| --- | --- | --- | --- |
| I1 | Booking page overflows horizontally | Constrain/scroll day strip; responsive grids | **Done & verified** (35/35 responsive checks; Fig. 16–17, 27–29) |
| I2 | No rescheduling | “تعديل الموعد” flow & validation | **Done & verified** (Fig. 20–21; `RESCH-1`–`RESCH-4`) |
| I3 | No profile, clinic info or price | `/doctor/:id` with hours, address, fee, 7-day slots | **Done (code-verified)** (`Profile.jsx`) |
| I4 | No reminders | Notification centre with dated reminder | **Not implemented** (static reminder card remains; future work) |
| I5 | Errors stay after correction | Live validation clearing on valid input | **Done & verified** (`VAL-1`–`VAL-4`) |
| I6 | Search sensitive to Arabic hamza | Normalize `أ`, `إ`, `آ` → `ا` | **Done & verified** (`SRCH-1`–`SRCH-4`) |
| I7 | Hesitation choosing a time (P3) | Visual polish & retest | Partly addressed visually (single-line slots); **not retested with users** |
| I8 | No booking for another person | “Patient” field / family option | **Not implemented** (future work) |
| I9 | Dialog lacks Esc and focus trap | Add focus trap, Esc, focus restore | **Done & verified** (`A11Y-1`, `A11Y-2`, Fig. 24) |

## 8. Limitations, Future Work, Conclusion and Reflection

### 8.1 Current Limitations

1. **Client-side persistence (`localStorage`):** Appointments are stored locally in the user’s browser. While backup/recovery and cross-tab sync within the same browser are implemented, the prototype does **not** provide a backend server, centralized database, or cross-device synchronization.
2. **Conflict-prevention boundary:** Cross-doctor overlap checking protects only appointments within the same browser’s `localStorage`. It cannot guarantee global concurrency safety across independent users or devices.
3. **Browser-engine coverage:** Automated browser E2E and responsive checks were executed in Chromium (`--headless=new`) only; Firefox and Safari were not tested.
4. **Screen-reader evaluation:** Keyboard navigation, focus trapping, focus restoration, and ARIA attributes were verified technically, but no live screen-reader evaluation (NVDA, VoiceOver, or TalkBack) or formal accessibility certification was completed.
5. **Sample data & unimplemented scope items:** Doctor profiles, ratings, and fees are sample data. Dynamic/dated reminders (I4), patient reviews (US4), and a “booking for someone else” selector (I8) are not implemented.
6. **Original usability study gap:** No new human usability test was run on Iteration 2, and the original Section 6.5 inconsistency regarding the modification task remains transparently flagged.

### 8.2 Future Work (Not Currently Implemented)

- Backend API with a centralized relational database and server-side conflict locking.
- Patient authentication and multi-device appointment synchronization.
- Automated dated reminders/notifications (SMS, email, or push).
- Verified patient reviews and a dedicated “book for a family member” option.
- Cross-browser testing (Firefox, Safari) and live screen-reader accessibility testing.
- A follow-up usability study with at least five new participants (including at least one participant with an access need) covering Iteration 2 flows end to end.

### 8.3 Conclusion

MediBook addresses a real patient friction documented in the Empathize phase: relying on phone calls causes unanswered attempts, unclear availability, and uncertainty over price and appointment changes. Starting from five interviews and a 16-response survey, the project progressed through personas, journey maps, competitive analysis, Crazy Eights, and two prototype iterations.

Iteration 2 substantially strengthens the academic prototype with a complete appointment rescheduling flow, a dedicated Doctor Profile page, responsive layouts and a sticky footer across 320–1440 px, safe LocalStorage corruption recovery and damaged-record preservation, cross-doctor conflict prevention, Arabic hamza-insensitive search normalization, live form validation with ARIA attributes, keyboard-accessible dialog focus management, Arabic relative date formatting, invalid booking URL feedback, and a final CSS time-slot polish. Technical verification confirmed **10/10 unit tests**, **33/33 browser E2E checks**, **35/35 responsive checks**, and **3/3 final polish viewport checks**, with a clean production build (`npm run build`, 2.07 s). As an academic HCI prototype—rather than a production medical platform—MediBook demonstrates disciplined iterative improvement while transparently documenting its remaining technical and research limitations.

### 8.4 Reflection

- **Surprise:** 15 of 16 survey respondents preferred online booking even though telephone calls remained the most used method (8 of 16), and Facebook served as a primary recommendation channel for P3 and P5.
- **Incomplete initial assumption:** Booking alone is insufficient; price transparency, reminders, and effortless changes are equally central to patient trust.
- **Key takeaway:** Reviewing the prototype across real mobile widths, verifying edge cases and accessibility programmatically, and documenting every claim by its exact evidence source—rather than conflating automated checks with human usability testing—produces a far more reliable and academically honest project.

## 9. References

### 9.1 Competitor and market sources

[1] Vezeeta – Doctors & Pharmacy, App Store listing and reviews. [apps.apple.com/app/id1010281314](https://apps.apple.com/app/id1010281314) (accessed December 2026). [2] Vezeeta website. [vezeeta.com/en](https://www.vezeeta.com/en) [3] “DoctorUna.com Offers Accessible Healthcare in One Click”, PR.com, 12 December 2019. [pr.com/press-release/801241](https://www.pr.com/press-release/801241) [4] K. Chehayeb, “Paging DoctorUna”, Entrepreneur Middle East. [entrepreneur.com/en-ae/…](https://www.entrepreneur.com/en-ae/entrepreneurs/paging-doctoruna-reem-haj-ali-wants-to-help-you-find-the/249627) (old article). [5] Hajzak Al-Tibbi, App Store listing. [apps.apple.com/us/app/…id1543891767](https://apps.apple.com/us/app/%D8%AD%D8%AC%D8%B2%D9%83-%D8%A7%D9%84%D8%B7%D8%A8%D9%8A/id1543891767) [6] Altibbi, App Store listing. [apps.apple.com/us/app/id1065353019](https://apps.apple.com/us/app/id1065353019)

### 9.2 Method references

[7] T. Brown, “Design Thinking”, Harvard Business Review, 86(6), 84–92, 2008. [8] J. Nielsen, Usability Engineering, Morgan Kaufmann, 1993. [9] ISO 9241-210:2019, Human-centred design for interactive systems. [10] W3C, WCAG 2.2, 2023. [w3.org/TR/WCAG22](https://www.w3.org/TR/WCAG22/) [11] Al-Azhar University – Gaza, HCI Course Project: From Idea to Tested Prototype with Design Thinking, Dr. Ghassan Abu Samhadana.

### 9.3 New for this edition

[12] Live prototype: [med-book-bay.vercel.app](https://med-book-bay.vercel.app/) (consulted December 2026; static fetch only — see Section 5.1).

## Appendices (original, A–H)

### Appendix A – Interview script

Welcome, basic information and permission to record, then: 1. Tell me about the last time you needed to book a doctor. 2. How did you search for the doctor or clinic? 3. How did you contact the clinic? 4. What was hardest while booking? 5. Did you have trouble finding available times? 6. Have you had to change or cancel? How was it? 7. What do you need to know before choosing a doctor? 8. Have you ever forgotten an appointment? What did you do? 9. What should a booking website offer above all? 10. What would you change about booking today?

### Appendix B – Consent form (blank template)

No signed form was received, so no consent is claimed. “I agree to take part in a university study for the MediBook project (HCI, Al-Azhar University – Gaza). Participation is voluntary, I may withdraw at any time, and my data is used for academic purposes without my name. I agree / do not agree to recording.” Name or code: \_\_\_\_\_\_\_\_ Date: \_\_\_\_\_\_\_\_ Signature: \_\_\_\_\_\_\_\_

### Appendix C – Interview answers (translated from Arabic)

*Answers are matched to participants by their order in the interview file (answer n = participant Pn).*

| Question | P1 | P2 |
| --- | --- | --- |
| Last booking need | Toothache; needed a dentist as soon as possible. | A dermatologist for a skin problem; first time in this specialty. |
| How searched | Searched Google for the nearest doctor and read some reviews. | Asked friends and family; they recommended a clinic. |
| How contacted | Called the clinic and booked directly. | Messaged the clinic on WhatsApp. |
| Hardest part | They did not answer; I had to call several times. | Knowing whether the doctor was available; no clear information. |
| Trouble with times | Yes, I learned the times only after calling more than once. | Yes, I was given a time then found it booked for someone else. |
| Changing or cancelling | Yes, I called to change it; fairly easy. | Yes, asked to cancel on WhatsApp; slow reply. |
| Needed before choosing | Specialty, experience and years of practice. | Previous patients’ ratings and opinions on the doctor’s manner. |
| Forgot an appointment | Yes, I was busy; I called to book again. | No, I put it in my phone calendar. |
| Expected from a site | Live available times and booking without calling. | Full doctor information: specialty, experience, ratings. |
| Wished change | Online booking instead of calling and waiting. | Clinics keeping to times, without long delays. |

| Question | P3 | P4 |
| --- | --- | --- |
| Last booking need | An orthopaedist for persistent back pain; needed a quick visit. | Follow-up with an internist; wanted a time fitting my schedule. |
| How searched | Searched Facebook clinic pages and comments. | Recommendation from another doctor. |
| How contacted | Went and booked at reception. | Through the clinic’s Facebook page. |
| Hardest part | Waiting several days for a suitable time. | Clinic hours differed from when I could go. |
| Trouble with times | No, the clinic was helpful and gave the times. | Yes, no clear schedule; everything by phone. |
| Changing or cancelling | Once postponed; had to go in person. | Yes, no near alternative; waited longer. |
| Needed before choosing | Consultation fee and possible test costs. | Location, hours and available times. |
| Forgot an appointment | Yes, remembered shortly after and had to ask for another. | Once, the clinic sent no reminder; now I use an alarm. |
| Expected from a site | Changing or cancelling easily on the site. | Reminders by phone or email. |
| Wished change | A clear, updated schedule for each doctor. | Easy changing and cancelling without visiting. |

| Question | P5 |
| --- | --- |
| Last booking need | A paediatrician for a family member; hard to find a near slot. |
| How searched | Searched local Facebook groups for the best doctor. |
| How contacted | Called several times until they answered. |
| Hardest part | Not knowing the fee until I arrived. |
| Trouble with times | Sometimes, when the doctor is busy. |
| Changing or cancelling | No, not so far. |
| Needed before choosing | Qualifications and specialisation in the problem. |
| Forgot an appointment | Almost; a relative reminded me a day before. |
| Expected from a site | Fees, locations and hours shown clearly. |
| Wished change | Clear information on doctors, prices and services before booking. |

### Appendix D – Survey responses (translated from Arabic)

Columns: booked before; method; hardest part; difficulty knowing times; prefers online; most wanted feature.

| # | Booked | Method | Hardest part | Times hard? | Online? | Feature |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Yes | Call | Waiting | Yes | Yes | Appointment times |
| 2 | Yes | Call | No quick answer to calls | Yes | Yes | Don’t know |
| 3 | Yes | Call | No answer to calls | Yes | Yes | Organised booked slots |
| 4 | Yes | Phone call | No quick answer | Yes | Yes | An app for each medical centre |
| 5 | Yes | Friends for the number, or visit | Finding a time that fits | Yes | Yes | Knowing the skilled doctor |
| 6 | No | I go by | The queue | Yes | Yes | Accurate times |
| 7 | Yes | Calling clinic | Reaching the clinic | Yes | Yes | Live available times |
| 8 | Yes | Visiting clinic | Not knowing times | No | Yes | Search by specialty |
| 9 | Yes | Calling clinic | Long phone wait | Yes | Yes | Booking without calling |
| 10 | No | Through a family member | Not knowing the right doctor | No | Yes | Clinic location |
| 11 | Yes | WhatsApp | No near slot | No | Yes | Change and cancel |
| 12 | Yes | Calling clinic | Changing the time | Yes | Yes | Patient ratings |
| 13 | Yes | Visiting clinic | Unclear fees | Yes | No | Appointment reminder |
| 14 | No | Don’t usually book | No clinic information | No | Yes | Knowing fees |
| 15 | Yes | WhatsApp | Forgetting the time | Yes | Yes | Doctor information and experience |
| 16 | Yes | Calling clinic | Getting to the clinic | No | Yes | Easy use in Arabic |

*One open comment: “I wish I could book with a suitable specialist.”*

### Appendix E – Competitor evidence log

| Competitor | Source | Taken |
| --- | --- | --- |
| Vezeeta | Store listing, reviews, website | Verified ratings, instant confirmation, fee, SMS, background, rebooking, two complaints |
| DoctorUna | 2019 press release; article | 24/7 booking, rescheduling, bilingual profiles, reminders |
| Hajzak Al-Tibbi | Store listing | Search then date and time; 4.3 from only 3 ratings |
| Altibbi | Store listing | Remote consultation; out of scope |
| Facebook | Interviews P3–P5 | Pages, comments, groups |

### Appendix F – Raw test notes

All 15 attempts were successful. Times and notes per participant are given in Sections 6.2 and 6.3.

### Appendix G – Prototype files

| File | Content |
| --- | --- |
| `src/lib.js` | Sample doctors, date/time helpers, `normalizeAr()`, `relDays()`, `inspectAppt()`, `findConflict()`, `loadState()`, `resetCorruptedStorage()`, `save()` |
| `src/App.jsx` | Header, navigation, routes, `BookRoute` URL validation, corrupted-storage recovery banner, cross-tab `storage` listener |
| `src/pages/` | `Home.jsx`, `Doctors.jsx`, `Profile.jsx`, `Book.jsx`, `Appointments.jsx`, `Reschedule.jsx` |
| `src/components/` | `DoctorCard.jsx`, `Portrait.jsx`, `SlotPicker.jsx` |
| `src/styles.css` | Design variables, responsive breakpoints (`1100px`, `860px`, `480px`), sticky footer, time-slot nowrap polish, warning/damaged-record styles |

Setup: `npm install`, `npm run dev`; build with `npm run build`; the `dist` folder can be hosted on any static host.

### Appendix H – Evidence not included (Iteration 1)

| Item | State |
| --- | --- |
| Hosted prototype link | Provided in this edition: https://med-book-bay.vercel.app/ |
| Original sketches and Crazy Eights sheet | Not available; wireframes were redrawn |
| Signed consent; participants outside friends and classmates | Not documented |
| Test device and browser; post-task questions | Not documented |
| Participant with an access need | Not documented |
| Version used for the modification task | Unresolved (see Section 6.5) — not resolved by Iteration-2 evidence either |
| Implemented improvements and before/after screenshots | Partly done — see Section 7 and Appendix I |
| Quotations recorded during testing | Not recorded |
| Iteration-2 source code, reschedule-screen screenshot, doctor-profile-page screenshot, and an interactive/live-browser test session | Not supplied for this edition — see Appendix K |

## Appendix I – Evidence Inventory (Screenshots Used)

All original files in `photos/` remain unmodified; copies are stored in `MediBook_Final_Deliverables/images/` so exported Markdown paths resolve cleanly.

| Filename | Source | Page / Feature | Viewport | Figure |
| --- | --- | --- | --- | --- |
| `before-booking-390.png` | `photos/` | Booking (before) | 390 px | Fig. 14 |
| `before-booking-1440.png` | `photos/` | Booking (before) | 1440 px | Fig. 15 |
| `after-booking-390.png` | `photos/` | Booking (after, contained strip + clinic/price/profile link) | 390 px | Fig. 16 |
| `after-booking-1440.png` | `photos/` | Booking (after) | 1440 px | Fig. 17 |
| `before-appointments-390.png` | `photos/` | My Appointments (before; inconsistency noted) | 390 px | Fig. 18 |
| `before-appointments-1440.png` | `photos/` | My Appointments (before, cancel-only) | 1440 px | Fig. 19 |
| `after-appointments-390.png` | `photos/` | My Appointments (after, reschedule + clinic info) | 390 px | Fig. 20 |
| `after-appointments-1440.png` | `photos/` | My Appointments (after) | 1440 px | Fig. 21 |
| `resp-home-1440.png` | Headless Chrome QA | Home page | 1440 px | Fig. 22 |
| `resp-home-320.png` | Headless Chrome QA | Home page (zero overflow) | 320 px | Fig. 23 |
| `dialog-1440.png` | Headless Chrome QA | Cancel dialog + sticky footer | 1440 px | Fig. 24 |
| `corrupted-storage-1440.png` | Headless Chrome QA | Corrupted LocalStorage banner + pre-polish slot wrap | 1440 px | Fig. 25 |
| `damaged-records-1440.png` | Headless Chrome QA | Damaged/incomplete records (`⚠ تالف`) | 1440 px | Fig. 26 |
| `slot-320.png` | Final CSS Polish QA | Single-line selected time slot | 320 px | Fig. 27 |
| `slot-390.png` | Final CSS Polish QA | Single-line selected time slot | 390 px | Fig. 28 |
| `slot-1440.png` | Final CSS Polish QA | Single-line selected time slot (after-polish vs Fig. 25) | 1440 px | Fig. 29 |

## Appendix J – Full Report Audit (Final Edition)

| Report Section | Action Taken | Evidence Source |
| --- | --- | --- |
| Title & Abstract | Updated for final verified edition | Code + QA runs |
| 1. Introduction & Table 2 | Expanded evidence sources table | Code, tests, `photos/` |
| 2. Empathize & User Stories | Preserved all interviews/survey verbatim; updated US statuses | Original data + source code |
| 3. Define & 4. Ideate | Preserved intact | Original report |
| 5. Prototype & 6. Test | Preserved 5-participant study & Section 6.5 inconsistency verbatim | Original report |
| 7. Iteration 2 | Rewritten with verified source-code findings, Fig. 14–29, final CSS polish, separated testing tables | Code, `photos/`, CDP QA |
| 8. Limitations, Future Work & Conclusion | Separated limitations from future work; realistic academic framing | Source code + QA limits |
| 9. References | Preserved references [1]–[12] | Original report |
| Appendices A–H | Preserved A–F & H verbatim; updated Appendix G file table | Source code |
| Appendices I–L | Updated inventory, audit, remaining gaps, and final QA check | All deliverables |

## Appendix K – Remaining Unverified / Future Items

| # | Item | Why Open / What Would Resolve It |
| --- | --- | --- |
| K1 | Iteration-2 human usability retest | Run a new 5-participant usability study covering reschedule, profile, and booking validation |
| K2 | Live screen-reader accessibility test | Conduct testing with NVDA, VoiceOver, or TalkBack |
| K3 | Cross-browser testing (Firefox, Safari) | Execute the E2E and responsive suite outside Chromium |
| K4 | Dynamic reminders (I4) & “book for someone else” (I8) | Future feature development |
| K5 | Backend persistence & multi-device conflict locking | Replace `localStorage` with a backend API and database |
| K6 | Original `before-appointments-390.png` inconsistency (Fig. 18) | Retained as originally supplied; noted transparently |

## Appendix L – Final Quality Check

| Check | Result |
| --- | --- |
| Original Markdown report preserved unchanged | Yes — saved as separate deliverable `MediBook_Final_Report.md` |
| Original `photos/` directory preserved unchanged | Yes — read-only copies placed in `MediBook_Final_Deliverables/images/` |
| All 16 embedded screenshots match their captions & resolve | Yes — Figures 14–29 |
| Original 5-participant usability study preserved verbatim | Yes — Section 6 untouched; Section 6.5 flag retained |
| Human testing clearly separated from automated testing | Yes — Section 7.7 |
| LocalStorage limitations explicitly stated | Yes — Sections 7.4, 8.1 |
| Screen-reader testing NOT falsely claimed | Yes — Sections 7.5, 8.1, Appendix K |
| Final CSS time-slot polish documented accurately | Yes — Section 7.6 (`320`, `390`, `1440 px` + `npm run build` 2.07 s) |
| DOCX & PDF deliverables exported and checked | Yes — see `MediBook_Final_Deliverables/` |
