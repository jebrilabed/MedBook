# MediBook — Iteration 2 Usability Test Protocol

**Study Type:** Formative & Evaluative Think-Aloud Usability Test (Unpopulated Template — Ready for Genuine Human Sessions)  
**Target Sample:** Minimum **5 participants** matching MediBook target users (including **at least 1 participant with an accessibility need** or documented assistive-technology perspective, and **at least 2 participants who are not friends or classmates**).  
**Prototype Under Test:** MediBook Iteration 2 (React 18 + Vite 5, local build or `https://med-book-bay.vercel.app/`).  
**Before Starting:** Clear `localStorage` (`medibook.appts` and `medibook.appts.backup`) so each participant begins with a clean state, or pre-seed one upcoming appointment for Task 4 (Rescheduling) after Task 3.

---

## 1. Session Setup & Rules (Course Brief §8.1–8.2)

1. Obtain signed informed consent (`participant_consent_template.md`) before starting or recording.
2. Record device type, operating system, screen width, browser, and assistive technology (if any).
3. Instruct the participant to **think aloud** while completing each task.
4. **Do not help the participant and do not defend the design.** Only prompt gently (*"What are you looking for right now?"*) if they stall completely.
5. Record task completion (`Success` / `Failure`), time in seconds, errors/hesitations, and **verbatim quotations**.

---

## 2. Task Scenarios (Mapped to User Stories & Hypotheses)

| Task | Scenario Prompt (Read to Participant) | Mapped US / Hypothesis | Success Criteria |
|---|---|---|---|
| **T1: Find a Doctor** | *"You have persistent back pain and want to find an orthopaedist in MediBook. Find a suitable doctor and open their full profile."* | US2, US3, US11 / H1, H2 | Navigates to `/doctors`, filters or searches for العظام والمفاصل / د. عمر قاسم, opens `/doctor/4`. |
| **T2: Evaluate Doctor Profile** | *"Before booking, check how much the consultation costs, where the clinic is located, and what the clinic's working hours are."* | US2, US8, US10 / H2, H4 | Correctly states fee (`150 شيكل`), clinic (`عيادة السلام`), address, and hours (`9:00 ص – 7:00 م`) from `/doctor/:id`. |
| **T3: Book an Appointment** | *"Book the earliest available appointment with this doctor. First try submitting the form with an invalid phone number to see what happens, then correct it and confirm the booking."* | US1, US5 / H1 | Selects day/slot, observes live validation error on invalid phone, corrects input, reviews, and reaches confirmation screen. |
| **T4: Reschedule an Appointment** | *"Your schedule changed. Go to 'My Appointments' and move your upcoming appointment to a different day and time without cancelling it."* | US6 / H3 | Opens `/appointments`, clicks `تعديل الموعد`, selects a new slot (noting current slot disabled), reviews `من / إلى`, confirms update. |
| **T5: Cancel & Recover** | *"Suppose you no longer need that appointment. Start cancelling it, then press Escape (or 'Keep') to verify you don't lose it by mistake, or complete cancellation if desired."* | US6 / H3 | Opens confirmation dialog, tests `Escape` or `إبقاء الموعد`, verifies appointment state matches intent. |

---

## 3. Post-Task Interview Questions

1. How was your overall experience using MediBook today?
2. Which task felt easiest, and which felt most confusing or slow? Why?
3. Did the Doctor Profile give you enough information to trust your choice? What was missing?
4. When you entered an invalid phone number, was the error message clear and easy to fix?
5. How confident did you feel that your rescheduled appointment updated without creating a duplicate?
6. Did you encounter any visual, reading, or navigation difficulties (including on mobile or keyboard)?
