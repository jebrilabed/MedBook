# MediBook

**An Arabic web application for booking medical appointments** Final project report — Updated and Completed Edition

Al-Azhar University – Gaza · Faculty of Engineering – Department of Computer Systems Engineering · Human-Computer Interaction (HCI) Course

Student: Jebril Hamdan Rajab Aabed · University ID: 20232723 · Supervisor: Dr. Ghassan A. O. Abu Samhadana Project type: new product design (individual) · Platform and language: responsive website, Arabic Original report: December 2026. This edition: audited, completed and updated against Iteration 2 evidence (screenshots and live site: https://med-book-bay.vercel.app/).

*All doctor, price, rating and appointment data in the prototype is sample data, not a real medical service.*

**Editor’s note on this edition.** This version keeps the original report’s structure, terminology and research intact. It adds verified Iteration 2 evidence (eight before/after/new-feature screenshots), a before/after comparison, a report audit, and a final quality check. Nothing here claims a feature was tested just because its screen exists; every claim is marked by its evidence source. Items that cannot be confirmed from the supplied materials are flagged, not guessed.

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

**Update for this edition:** a second iteration has since been implemented. Screenshot evidence (Appendix I) confirms a reschedule action ("تعديل الموعد") on My Appointments, a Doctor Profile link ("الملف الكامل للطبيب") on the booking card, and a contained, scrollable day-strip in place of the old booking-page overflow. These close part of the H3 gap identified in Iteration 1. No new usability test was run on Iteration 2; claims below are evidence-based (screenshots, live site structure), not retested, and this is stated wherever it applies.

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
| Iteration-2 screenshots (new, this edition) | 8 before/after/new-feature screenshots, mobile (390px) and desktop (1440px) | Section 7, Appendix I |
| Live site (new, this edition) | https://med-book-bay.vercel.app/ — a client-rendered React app; static fetch returns only the page shell, so its interactive behaviour (reschedule flow, slot validation) could not be exercised from this review and is not claimed as tested | Cross-check only |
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
| US2 | Rana | Know the doctor’s experience | Partial: years and rating only | **Improved:** Doctor Profile link now present on the booking card (Fig. I-3); full profile contents not independently verified beyond the screenshot caption — see Section 7.3 |
| US3 | Salma | Filter doctors by specialty | Done | Done |
| US4 | Salma | Read patient opinions | Partial: numeric rating only | Unchanged (no evidence of a review/comment feature in Iteration 2 screenshots) |
| US5 | Salma | Not be offered taken times | Done | Done |
| US6 | Khaled | Change a time without visiting | Missing: cancel only | **Done (screenshot-evidenced):** "تعديل الموعد" button now on My Appointments (Fig. I-1/I-2); the reschedule screen’s internal logic (slot validation, ID preservation) is not verifiable from screenshots alone — see Section 7.1 and Appendix K |
| US7 | Khaled | A reminder | Missing: generic note only | Unchanged (still a fixed reminder card in both before/after Appointments screenshots) |
| US8 | Khaled | Hours and price in advance | Missing | **Partial:** clinic and price now shown on the booking card ("عيادة النخيل", “90 شيكل”) in the after-booking screenshots; working hours not shown in any supplied screenshot |
| US9 | Heba | Record the actual patient | Partial: name and phone only | Unchanged (no new evidence) |
| US10 | Heba | Qualifications, clinic details and price | Missing | **Partial:** clinic and price visible on the card; qualifications/biography not shown in supplied screenshots |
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
| Vezeeta | Direct | Booking by specialty with ratings and reminders \[1\]\[2\] |
| DoctorUna | Direct | Search, compare, book and reschedule online \[3\]\[4\] |
| Hajzak Al-Tibbi | Direct | Arabic app: search, then date and time \[5\] |
| Facebook | Indirect | No booking system, but used by P3, P4, P5 |
| Altibbi | Adjacent | Remote consultations, outside MediBook’s scope \[6\] |

*Grades: Needs work, Okay, Good, Outstanding. Limits: competitors were not tried hands-on; grades rest on published descriptions, which lean towards marketing. “Unverified” is used where evidence is missing, so first impression and visual design were not graded.*

| Aspect | Vezeeta | DoctorUna | Hajzak Al-Tibbi | Facebook |
| --- | --- | --- | --- | --- |
| Booking | Good: instant confirmation \[1\]; one review reports a schedule mismatch | Good: 24/7 booking \[3\] | Okay: search then date and time \[5\] | Needs work: no schedule, page messages |
| Doctor information | Good: background, experience, verified-patient ratings \[1\]; ratings cannot be edited | Good: bilingual profiles \[3\] | Unverified | Okay: comments and groups |
| Reminders | Good: SMS \[1\] | Good: email and SMS \[4\] (old source) | Unverified | Not applicable |
| Rescheduling | Unverified (rebooking mentioned \[1\]) | Good: instant \[3\] | Unverified | Needs work: message or call |
| Price transparency | Good: clinic price, no extra fee \[1\]\[2\] | Unverified | Unverified | Needs work: not fixed |
| Arabic | Unverified | Good: bilingual, 40% Arabic users per article \[4\] | Okay: Arabic listing \[5\] | Good: used in Arabic |

*Patterns: direct competitors focus on instant booking, doctor information, reminders and price. Vezeeta also covers pharmacy, consultations and home visits \[1\]; MediBook is deliberately narrower. Opportunities: local (Palestinian) coverage, not found in the sources and still to be checked; a simple right-to-left Arabic flow; booking for someone else; and a single up-to-date source of times. Next step: hands-on testing of each competitor with the same three tasks, reading reviews from lowest to highest. This audit was not re-run for this edition — no new competitor evidence was supplied.*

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

## 7. Iteration 2 — Implemented Improvements and Evidence Review

This section is new in this edition. It reviews eight screenshots supplied for Iteration 2 (four before/after pairs: Booking Desktop, Booking Mobile; three My-Appointments views; see Appendix I for the full inventory) against the Iteration-1 improvement plan (Section 7 of the original report, items I1–I9) and against the brief for this review. **Method note:** the live site (https://med-book-bay.vercel.app/) is a client-rendered app that could not be exercised interactively from this review (Section 5.1), so every claim below rests on the screenshots alone. A claim is marked **Confirmed** only where the screenshot shows it directly, **Partly confirmed** where the screenshot shows part of it, and **Not verifiable from supplied evidence** where it would need source code or an interactive session. No claim here is based on assuming a feature works because its screen exists.

### 7.1 Responsive Booking Page (Before/After)

Iteration-1 problem (I1): the booking page overflowed horizontally at several widths (about 1566 px in a 1280 px window; 1479 px in a 390 px window), because the 14-day date strip expanded the layout. Proposed fix: constrain the day strip with grid rules such as `minmax(0, ...)` so it wraps or scrolls inside its own container instead of widening the page.

&#91;image: Figure 14. Booking page — before — mobile (before-booking-390.png)\] *Figure 14. Booking page, before, mobile (390 px). The 14-day strip is laid out as a 4-column grid that fits inside the frame in this capture.*

&#91;image: Figure 15. Booking page — before — desktop (before-booking-1440.png)\] *Figure 15. Booking page, before, desktop. The day strip spans two rows (9 then 5 days) across a wide canvas, consistent with the reported overflow, though the capture’s own width cannot by itself prove the whole page required horizontal scrolling.*

&#91;image: Figure 16. Booking page — after — mobile (after-booking-390.png)\] *Figure 16. Booking page, after, mobile. Only four day buttons are shown at once, with the prompt "اختر يومًا لعرض الأوقات" (choose a day to see times) — consistent with the strip now being a contained, narrower control rather than a full 14-day row.*

&#91;image: Figure 17. Booking page — after — desktop (after-booking-1440.png)\] *Figure 17. Booking page, after, desktop. A day is still partially cut off at the frame’s left edge, which reads as an intentionally scrollable, contained day-strip component (matching the proposed fix) rather than evidence the defect persists — but this is an interpretation, not a confirmed test of page-level scroll behaviour.*

**Evidence assessment:**

- **Partly confirmed:** the after-screenshots show a narrower, contained day-selection control in place of the old 14-day row, consistent with proposed fix I1.
- **Evidence gap:** the before-mobile screenshot (Fig. 14) does not itself show the overflow defect — the grid fits the frame. The strongest before-evidence for the defect is the before-desktop capture (Fig. 15), which is suggestive but not conclusive on its own (a screenshot cannot show whether the user had to scroll).
- **Not verifiable from supplied evidence:** whether the page as a whole still scrolls horizontally at any width has to be tested in a live browser at multiple widths (360–1440 px, as the original claim specified) rather than inferred from static captures. See Appendix K, item K1.

### 7.2 New Feature Introduced in Iteration 2: Reschedule Appointment ("تعديل الموعد")

Per the brief, this is documented as a new feature, not a before/after comparison, because no reschedule control existed in Iteration 1.

&#91;image: Figure 18. My Appointments — before — desktop (before-appointments-1440.png)\] *Figure 18. My Appointments, before, desktop. Brand shown as “MedBook”. Each appointment card offers only "قادم" (status) and "إلغاء الموعد" (cancel) — no reschedule control, confirming its absence in Iteration 1.*

&#91;image: Figure 19. My Appointments — before — mobile (before-appointments-390.png)\] *Figure 19. My Appointments, before, mobile. This capture shows an empty-list state ("لا توجد مواعيد هنا بعد") alongside a populated "موعدك القادم" (next appointment) card for the same patient — an internal inconsistency in the evidence itself (an empty appointment list alongside a specific next appointment), noted here rather than silently resolved, per the brief’s Rule 12.3. It is not used as before/after evidence for the reschedule comparison; Fig. 18 is used for that instead.*

&#91;image: Figure 20. My Appointments — after — mobile (after-appointments-390.png)\] *Figure 20. My Appointments, after, mobile. Brand shown as "ميدي بوك / MediBook". Each card now offers "تعديل الموعد" (edit/reschedule) beside "إلغاء الموعد" (cancel).*

&#91;image: Figure 21. My Appointments — after — desktop (after-appointments-1440.png)\] *Figure 21. My Appointments, after, desktop. Same reschedule control as Fig. 20, in the desktop layout.*

**Evidence assessment against the brief’s reschedule requirements (Section 4.A of the task brief):**

| Requirement | Status | Basis |
| --- | --- | --- |
| A reschedule action is available for upcoming appointments | **Confirmed** | Fig. 20, 21 |
| Opens `/reschedule/:id` | Not verifiable from supplied evidence | No screenshot of the reschedule screen itself was supplied |
| Shows current doctor, specialty, date, time, clinic on that screen | Not verifiable from supplied evidence | Same reason |
| User can select a new date/time and review/confirm | Not verifiable from supplied evidence | Same reason |
| Returning without confirming does not save changes | Not verifiable from supplied evidence | Requires interaction testing |
| Same appointment ID is updated, not duplicated | Not verifiable from supplied evidence | Requires source code or data inspection |
| Previously-occupied slots rejected; current slot not reselectable | Not verifiable from supplied evidence | Requires interaction testing |
| Cancelled/completed/missing/invalid appointments handled with clear messages | Not verifiable from supplied evidence | Requires interaction testing |
| Old slot becomes available again after a successful reschedule | Not verifiable from supplied evidence | Requires interaction testing or data inspection |

Only the existence of the control is confirmed. The nine behavioural requirements beneath it are listed, not assumed, as unverified — see Appendix K, item K2.

### 7.3 New Feature Introduced in Iteration 2: Doctor Profile

Also documented as new, not before/after, per the brief.

The after-booking screenshots (Fig. 16, 17) show a doctor summary card during booking that now includes a clinic name ("عيادة النخيل"), a consultation price (“90 شيكل”), and a button labelled "الملف الكامل للطبيب" (the doctor’s full file). None of the equivalent before-booking screenshots (Fig. 14, 15) show a clinic name, price, or profile link on the booking card.

**Evidence assessment:**

- **Confirmed:** clinic name and consultation price are now shown inline on the booking card; a labelled link to a fuller doctor record exists.
- **Not verifiable from supplied evidence:** the brief’s full Doctor Profile specification — a dedicated `/doctor/:id` route showing specialty, working hours, biography and a seven-day availability grid, with slot selection prefilling the booking flow — cannot be confirmed because no screenshot of that page was supplied. This is listed in Appendix K, item K3, with the specific evidence that would resolve it (a screenshot or recording of the `/doctor/:id` page).

### 7.4 Accessibility Audit (updated)

The brief asks that no criterion be marked Passed without evidence, and that verified, partially verified and still-to-test items be kept separate.

| Criterion | Result | Evidence | Required action |
| --- | --- | --- | --- |
| Keyboard navigation | Partially verified | Iteration-1 code review found native buttons and ARIA roles (Section 5.7); not re-verified in Iteration 2 (no code supplied) | Retest with keyboard only, both iterations |
| Visible focus indicators | Partially verified | Iteration-1 code review found a 3 px focus ring; not shown in static screenshots (focus is a live-interaction state) | Verify by tabbing through the live site |
| Escape-key behaviour (cancel dialog) | Not verified | Iteration-1 code had no Esc handling (edge case I9 in the original plan); no evidence either way for Iteration 2 | Test the cancel and reschedule dialogs for Esc-to-close and focus return |
| Colour contrast | Verified (Iteration 1 only) | Computed ratios in Section 5.7 (13.0:1–14.8:1 for primary text; 4.7:1 for purple-on-lavender) | Recompute if Iteration-2 colours changed (the brand/logo colour changed — Section 5.2) |
| Text readability | Partially verified | Screenshots show clear Arabic typography at both widths in both iterations | No numeric measurement taken |
| Responsive usability | Partially verified | Fig. 16 shows a workable mobile booking layout; Fig. 14 also renders without visible clipping | Test at the full 360–440 px range on the live site, not only 390 px |
| Form labels and validation | Verified (Iteration 1 only) | Code review found `role="alert"` messages under invalid fields (Section 5.7) | Confirm unchanged in Iteration 2 (no booking-form screenshot with an error state was supplied) |
| Semantic structure | Partially verified | Code review found native buttons, `aria-pressed`, `aria-current` (Iteration 1) | Not independently checked for Iteration 2 |

*No criterion here is marked Passed outright; all five criteria that previously rested only on Iteration-1 source-code review are marked accordingly, since that code was not resupplied for this edition.*

### 7.5 LocalStorage Migration (brief Section 4.E)

The brief lists intended behaviours: preserving existing records, assigning missing IDs/statuses, avoiding deletion of corrupted records, and synchronising data across open tabs. **None of these can be confirmed from the supplied screenshots**, which show only rendered UI states, not storage internals. Confirming them requires either the Iteration-2 source code or a live session inspecting `localStorage` and testing multi-tab behaviour, neither of which was available to this review. Listed in Appendix K, item K4.

### 7.6 Summary of Iteration 2 against the Iteration-1 plan (Section 7.1 of the original report)

| # | Iteration-1 problem | Proposed fix | Iteration-2 status |
| --- | --- | --- | --- |
| I1 | Booking page overflows horizontally | Wrap/scroll the day strip in its container | Partly confirmed (Section 7.1) |
| I2 | No rescheduling | “Change time” button | Confirmed as a UI control; underlying behaviour not verifiable (Section 7.2) |
| I3 | No profile, clinic info or price | Profile with qualifications, address, hours, fee | Partly confirmed: clinic and price shown; qualifications, address and hours not shown in supplied evidence (Section 7.3) |
| I4 | No reminders | Notification centre with dated reminder | **Not implemented**: the reminder card text is identical (fixed, generic) in both before and after My Appointments screenshots |
| I5 | Errors stay after correction | Clear the error when fixed | Not verifiable (no error-state screenshot supplied for either iteration) |
| I6 | Search sensitive to the Arabic hamza | Normalise hamza and diacritics | Not verifiable (no search-result screenshot with a hamza query supplied) |
| I7 | Hesitation choosing a time (P3) | Group morning/evening; highlight choice; retest | Not retested |
| I8 | No booking for another person | “Patient” field with family option | Not verifiable (no patient-details screenshot supplied for Iteration 2) |
| I9 | Dialog lacks Esc and focus trap | Add both and restore focus | Not verifiable (Section 7.4) |

Of the nine items in the original improvement plan, two (I1, I3) show partial screenshot evidence of progress, one (I2) shows a confirmed UI control with unconfirmed behaviour, one (I4) shows no evidence of implementation, and five (I5–I9) cannot be assessed from the materials supplied for this edition.

## 8. Conclusion, Next Steps and Reflection

### 8.1 Next steps after launch

- Measure booking completion and time, changes and cancellations, and no-shows.
- Run a short post-booking survey and follow-up interviews.
- Test competitors hands-on with the same tasks.
- Test accessibility with users with sight, movement, hearing and speech needs.
- Verify real doctor data and privacy policies before real use; the prototype does not protect real data.
- **New for this edition:** run a retest of Iteration 2 with at least five participants — including one with an access need — covering the reschedule flow end to end, the booking page at 360–1440 px, and the doctor profile link, since none of these were retested after implementation.

### 8.2 Conclusion

The problem starts before booking (unclear availability and information) and continues after it (changing and remembering). Iteration 1 addressed a main part: specialty search, visible times, three-step booking, and viewing and cancelling bookings. Iteration 2, reviewed in Section 7, adds screenshot-confirmed UI controls for rescheduling and a fuller doctor record, and shows progress on the booking-page overflow — but none of these were validated by a new usability test, and several of the Iteration-1 plan’s items (notifications, hamza-insensitive search, error persistence, booking for another person, dialog accessibility) show no evidence of implementation in the materials supplied. The report’s original internal inconsistency over the modification task (Section 6.5) is not resolved by the new evidence and is not claimed as resolved.

### 8.3 Reflection

- Surprise: 15 of 16 prefer online booking although the phone is the most used route (8 of 16), and Facebook is a main source of recommendations for P3 and P5.
- Incomplete assumption: that booking alone is enough; price, reminders and changes matter too.
- Next time: review the prototype on a phone before testing, record quotations, document consent from the start, include a participant with an access need, and — new for this edition — retest after every iteration rather than relying on screenshots alone to judge whether a fix worked.

## 9. References

### 9.1 Competitor and market sources

&#91;1\] Vezeeta – Doctors & Pharmacy, App Store listing and reviews. [apps.apple.com/app/id1010281314](https://apps.apple.com/app/id1010281314) (accessed December 2026). \[2\] Vezeeta website. [vezeeta.com/en](https://www.vezeeta.com/en) \[3\] “DoctorUna.com Offers Accessible Healthcare in One Click”, PR.com, 12 December 2019. [pr.com/press-release/801241](https://www.pr.com/press-release/801241) \[4\] K. Chehayeb, “Paging DoctorUna”, Entrepreneur Middle East. [entrepreneur.com/en-ae/…](https://www.entrepreneur.com/en-ae/entrepreneurs/paging-doctoruna-reem-haj-ali-wants-to-help-you-find-the/249627) (old article). \[5\] Hajzak Al-Tibbi, App Store listing. [apps.apple.com/us/app/…id1543891767](https://apps.apple.com/us/app/%D8%AD%D8%AC%D8%B2%D9%83-%D8%A7%D9%84%D8%B7%D8%A8%D9%8A/id1543891767) \[6\] Altibbi, App Store listing. [apps.apple.com/us/app/id1065353019](https://apps.apple.com/us/app/id1065353019)

### 9.2 Method references

&#91;7\] T. Brown, “Design Thinking”, Harvard Business Review, 86(6), 84–92, 2008. \[8\] J. Nielsen, Usability Engineering, Morgan Kaufmann, 1993. \[9\] ISO 9241-210:2019, Human-centred design for interactive systems. \[10\] W3C, WCAG 2.2, 2023. [w3.org/TR/WCAG22](https://www.w3.org/TR/WCAG22/) \[11\] Al-Azhar University – Gaza, HCI Course Project: From Idea to Tested Prototype with Design Thinking, Dr. Ghassan Abu Samhadana.

### 9.3 New for this edition

&#91;12\] Live prototype: [med-book-bay.vercel.app](https://med-book-bay.vercel.app/) (consulted December 2026; static fetch only — see Section 5.1).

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
| src/lib.js | Sample doctors, dates, availability, LocalStorage |
| src/App.jsx | Header, navigation, routes |
| src/pages (Home, Doctors, Book, Appointments) | The four main pages |
| src/components | Doctor card and avatar |
| src/styles.css | Design and colour variables |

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

## Appendix I – Evidence Inventory (Iteration-2 screenshots)

| Filename | Version | Page/feature | Device | Classification | What it proves | Report location |
| --- | --- | --- | --- | --- | --- | --- |
| after-appointments-390.png | After | My Appointments | Mobile (390 px) | Before/After | Reschedule button ("تعديل الموعد") now present | Fig. 20, Section 7.2 |
| after-appointments-1440.png | After | My Appointments | Desktop (1440 px) | Before/After | Same, desktop layout | Fig. 21, Section 7.2 |
| after-booking-390.png | After | Booking (time step) | Mobile (390 px) | Before/After + New Feature | Contained day-strip; doctor-profile link; clinic and price shown | Fig. 16, Sections 7.1, 7.3 |
| after-booking-1440.png | After | Booking (time step) | Desktop (1440 px) | Before/After + New Feature | Same, desktop layout | Fig. 17, Sections 7.1, 7.3 |
| before-appointments-390.png | Before | My Appointments | Mobile (390 px) | Before/After (not used as primary evidence — internal inconsistency noted) | Empty-list state shown with a populated next-appointment card | Fig. 19, Section 7.2 |
| before-appointments-1440.png | Before | My Appointments | Desktop (1440 px) | Before/After | Cancel-only actions; no reschedule control | Fig. 18, Section 7.2 |
| before-booking-390.png | Before | Booking (time step) | Mobile (390 px) | Before/After | 14-day grid; no clinic/price/profile link | Fig. 14, Section 7.1 |
| before-booking-1440.png | Before | Booking (time step) | Desktop (1440 px) | Before/After | 14-day row across two lines; no clinic/price/profile link | Fig. 15, Section 7.1 |

All eight screenshots were legible and usable as supplied; none required a replacement. All eight have been embedded at the report locations listed above (Figures 14–21).

## Appendix J – Full Report Audit

| Report section | Status before this edition | Missing or weak content found | Action taken | Evidence used |
| --- | --- | --- | --- | --- |
| Abstract | Covered Iteration 1 only | Did not mention Iteration 2 | Added a dated update paragraph | Fig. 14–21 |
| 1. Introduction | Complete | None found | Unchanged (sample-data notice, scope table kept) | — |
| 2. Empathize | Complete, well-evidenced | None found | Unchanged; Section 2.8 user-story status column extended | Original interviews/survey |
| 3. Define | Complete | Hypotheses not re-evaluated against Iteration 2 | Cross-reference added to Section 7.6/6.6 | — |
| 4. Ideate | Complete | Crazy Eights / MVP status table stopped at Iteration 1 | Status column extended; competitive audit left unchanged (no new competitor evidence supplied) | Fig. 16, 17, 20, 21 |
| 5. Prototype | Described Iteration 1 only | Did not mention the live hosted link, the rebrand, or that Iteration 2 existed | Added cross-references to Section 7 throughout; noted live-site method limit | Fig. 14–21 |
| 6. Test | Complete for Iteration 1; modification-task inconsistency already flagged | Needed an explicit statement that Iteration 2 does not resolve the Section 6.5 inconsistency | Added Section 6.5/6.6 updates | Fig. 20, 21 |
| 7. Iteration | Was a *proposed, not-implemented* plan | Materially out of date — Iteration 2 had in fact been implemented | Rewritten as “Iteration 2 — Implemented Improvements and Evidence Review”, with before/after figures, a new-features section, an updated accessibility table, and item-by-item status against the old plan | Fig. 14–21; brief Sections 3–7 |
| 8. Conclusion | Written for Iteration 1 only | Did not reflect Iteration 2 | Updated conclusion and next steps; reflection point added on retesting | — |
| 9. References | Complete | No Iteration-2 source | Added reference \[12\] for the live site | — |
| Appendices A–G | Complete, well-sourced | None found | Unchanged (verbatim data preserved) | Original |
| Appendix H | Complete for Iteration 1 | Did not list Iteration-2 gaps | Extended with Iteration-2 items; row added for the now-available hosted link | — |
| Low-fi wireframes / Crazy Eights (Section 5.4, 4.3) | Already honestly labelled as redrawn, not original sketches | None found beyond what was already flagged | Unchanged; original sketch sheet still listed as unavailable in Appendix H | — |
| Figure/table numbering | Sequential through Figure 13 | — | New figures numbered 14–21, continuing the sequence; no renumbering of original figures | — |

## Appendix K – Outstanding Items

Each item lists exactly what additional evidence would resolve it; none is guessed at in the body of this report.

| # | Outstanding item | Evidence that would resolve it |
| --- | --- | --- |
| K1 | Whether the booking page still overflows the viewport at any width between 360 and 1440 px | A live-browser test (or screen recording) resizing the window at the live URL, or the Iteration-2 CSS/source code |
| K2 | The nine behavioural requirements of the reschedule flow (routing, data shown, slot validation, ID preservation, edge-case messaging) | A screenshot or recording of the `/reschedule/:id` screen in each state (normal, taken slot, current slot, cancelled appointment), or the Iteration-2 source code |
| K3 | The full Doctor Profile page contents (specialty, hours, biography, 7-day grid, slot prefill into booking) | A screenshot or recording of the `/doctor/:id` page |
| K4 | LocalStorage migration behaviour (ID/status assignment, corrupted-record handling, cross-tab sync) | The Iteration-2 source code, or a recorded session opening the app in two tabs |
| K5 | Whether Esc closes the cancel/reschedule dialogs and returns focus correctly | A keyboard-only test session on the live site |
| K6 | Whether search now tolerates the Arabic hamza (improvement I6) | A screenshot of a search for a specialty typed without the hamza |
| K7 | Whether validation errors clear once corrected (improvement I5) | A screenshot sequence of the details form: invalid → corrected |
| K8 | Whether a “patient” field for booking on someone else’s behalf was added (improvement I8) | A screenshot of the booking-details step |
| K9 | Whether notifications/reminders became dated or personalised (improvement I4) | A screenshot of the reminder card’s current text, or the notification code |
| K10 | Why the before-appointments-390 screenshot shows an empty list alongside a populated next-appointment card (Fig. 19) | Clarification from the person who captured it, or a replacement screenshot in a consistent state |
| K11 | Whether Iteration 2 was usability-tested at all | Test data (success, time, notes) for Iteration 2, in the same format as Section 6 |

## Appendix L – Final Quality Check

| Check (brief Section 6, Deliverable 6) | Result |
| --- | --- |
| Every screenshot matches its caption | Yes — all 8 captions (Fig. 14–21) were written from direct inspection of the corresponding image and its filename |
| No fabricated findings or quotations exist | Yes — no new interview or test quotations were added; all Iteration-2 claims are screenshot-sourced and qualified as Confirmed / Partly confirmed / Not verifiable (Section 7, Appendix K) |
| All claims are supported | Yes, with explicit exceptions listed in Appendix K rather than asserted |
| Before/After comparisons use the correct versions | Yes — matched by filename prefix (before-/after-) and cross-checked against visible brand name (“MedBook” vs "ميدي بوك/MediBook") and UI differences (cancel-only vs. cancel+reschedule) |
| New features are not incorrectly represented as old features | Yes — Reschedule and Doctor Profile are documented under “New Features Introduced in Iteration 2” (Sections 7.2, 7.3), not as before/after comparisons, per the brief |
| The testing results are internally consistent | **No** — the Section 6.5 modification-task inconsistency from the original report is explicitly preserved and flagged, not silently resolved, because no new test data was supplied to resolve it |
| All references and figure numbers are correct | Yes — figures renumbered continuously from the original Figure 13 (new figures are 14–21); reference \[12\] added for the live site |

*Overall: this edition is complete to the extent the supplied materials allow. It is not a finished verification of Iteration 2 — it is a screenshot-based audit that separates what the images show from what the brief asked to confirm. Appendix K lists exactly what would close each remaining gap.*
