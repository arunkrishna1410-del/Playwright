# Appointment Portal End-User Test Plan

## Application Overview

Test plan for the appointment portal at https://apps.uat.mspsandbox.com/appointment/#/login. Exploration confirmed a login screen with email and password fields, a Sign In button, and a password visibility toggle. Empty submission displays “Please enter email and password”; submitting an invalid email with a non-account password displays “Invalid email or password”; the visibility icon toggles between visibility_off and visibility. No registration, password-recovery, or authenticated appointment UI was exposed. The five core operations below are typical appointment-user workflows and must be confirmed against product requirements; authenticated scenarios require an authorized UAT account and test data.

## Test Scenarios

### 1. Core end-user operations

**Seed:** `default seed file`

#### 1.1. Sign in and validate access

**File:** `tests/appointment-portal/sign-in.spec.ts`

**Steps:**
  1. Start from a fresh browser session at the supplied login URL. Leave both fields empty and select Sign In.
    - expect: The login page remains open and displays “Please enter email and password”.
    - expect: No authenticated content is shown.
  2. Enter a malformed email address and a non-account test password, then select Sign In.
    - expect: The page rejects the credentials and displays a generic invalid-credentials message; the observed UAT message is “Invalid email or password”.
    - expect: No authenticated content is shown.
  3. Enter a valid authorized UAT email and password, then toggle the password visibility control on and off before selecting Sign In.
    - expect: The visibility control reveals and masks the password without changing its value.
    - expect: Successful authentication opens the application's authenticated landing page; verify the signed-in user is identifiable and the page loads without an error.
    - expect: Failure condition: credentials are rejected unexpectedly or protected appointment content is accessible before successful authentication.

#### 1.2. Find an available slot and book an appointment

**File:** `tests/appointment-portal/book-appointment.spec.ts`

**Steps:**
  1. Using an authorized test account in a fresh browser session, sign in. Ensure the test account has no existing active appointment and that bookable appointment types, providers, and future slots are available.
    - expect: The authenticated landing page offers the appointment-booking flow. If these entities differ in the product, follow the product's actual booking fields and note the variation.
  2. Start a new booking, select a valid appointment type/service and any required provider or location, and choose an available future date and time.
    - expect: Only eligible available slots can be selected; past dates and unavailable slots cannot be booked.
  3. Submit the booking and review the resulting confirmation and appointment details.
    - expect: The booking is confirmed exactly once and displays the selected service, date, time, and any required provider/location details.
    - expect: The selected slot is no longer offered as available for a conflicting booking.
    - expect: Failure condition: a failed or duplicate submission creates an appointment, or the confirmation differs from the submitted selection.
  4. Repeat the booking attempt with required information omitted or with a slot that has become unavailable, if the interface permits this state.
    - expect: Required fields are identified and submission is blocked, or a stale-slot conflict is clearly reported without creating a booking.

#### 1.3. View appointment details and status

**File:** `tests/appointment-portal/view-appointment.spec.ts`

**Steps:**
  1. Using an authorized test account in a fresh browser session, sign in with one confirmed future appointment already provisioned for the account.
    - expect: The authenticated interface provides access to the user's appointments.
  2. Open the appointment list or history and locate the provisioned appointment.
    - expect: The appointment appears once and its status is clearly represented.
  3. Open the appointment details.
    - expect: The details match the fixture (appointment type/service, date, time, and any provider/location information).
    - expect: The user sees only appointments authorized for their account; unrelated account data is not exposed.
    - expect: Failure condition: the appointment is missing, duplicated, incorrect, or details are accessible to an unauthorized user.

#### 1.4. Reschedule a confirmed appointment

**File:** `tests/appointment-portal/reschedule-appointment.spec.ts`

**Steps:**
  1. Using an authorized test account in a fresh browser session, sign in with a confirmed future appointment provisioned and eligible for rescheduling.
    - expect: The appointment is visible and the reschedule action is available when permitted by the product's policy.
  2. Choose a different eligible future date and available time, then submit the reschedule.
    - expect: The appointment reflects the new date and time after confirmation.
    - expect: The previous slot is released and the newly selected slot is reserved.
    - expect: The system does not create a second active appointment when rescheduling.
  3. Attempt to choose a past date, unavailable slot, or a slot outside any configured booking window, and verify any final confirmation step before committing changes.
    - expect: Ineligible selections are prevented or clearly rejected without changing the existing appointment.
    - expect: Any confirmation step accurately identifies the change; cancelling that step leaves the original appointment unchanged.
    - expect: Failure condition: invalid selection overwrites the appointment or leaves conflicting active bookings.

#### 1.5. Cancel a confirmed appointment

**File:** `tests/appointment-portal/cancel-appointment.spec.ts`

**Steps:**
  1. Using an authorized test account in a fresh browser session, sign in with a confirmed future appointment provisioned and eligible for cancellation.
    - expect: The appointment is visible and cancellation is available when permitted by the product's policy.
  2. Start cancellation and decline or dismiss the confirmation, if offered.
    - expect: The appointment remains confirmed and unchanged.
  3. Start cancellation again and confirm it.
    - expect: The appointment is shown as cancelled or removed according to product policy, and is no longer presented as an active confirmed appointment.
    - expect: The released slot becomes available again if the product supports immediate slot reuse.
    - expect: The user receives a clear success indication and cannot accidentally cancel a different appointment.
    - expect: Failure condition: cancellation is applied without the required confirmation, the wrong appointment is changed, or the canceled appointment remains bookable as active.
