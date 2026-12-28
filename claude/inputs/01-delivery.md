Use TPM Delivery for a private review of B-17 at 10:20 AM local time on May 14, 2027. Use only these fictional records. Count weekdays with no holidays. Can we keep the launch review date? Explain the schedule and staffing cost, who should act by when, and what to tell the guest. Cite record IDs. Make no changes or external requests.

# Booking evidence exercise

Fictional scenario. All timestamps are local time in May 2027. Begin with A, then add B and C as each becomes available. Both additions refer to the same program, B-17.

## Packet A

### Scenario

B-17 is the Instant Book reliability program. Packet A was available at 09:00.

### Records accessible at 09:00 on May 14

**M1 Airtable launch review**

- Target review date is May 21, 2027.
- Reservations status endpoint baseline is due May 14, 2027, at close of business.
- The program lead owns the review.

**S1 Slack message**

- Posted May 14, 2027, at 08:40.
- Reservations expects the status endpoint on Monday, May 17, 2027, at close of business.
- The message explicitly labels this timing as an estimate.

**P1 Shared staffing plan**

- Search owns the shared test engineer on May 17 and May 18, 2027.
- Booking has the engineer from May 19 onward. The Search experiment is independent of the Booking launch.
- The Search lead must approve reassignment of both days by noon on May 14, 2027.
- Reassigning both days displaces two Search test days.

**T1 Test plan**

- Recovery takes two full workdays. It starts on the first day the engineer is assigned to Booking after the endpoint is delivered.
- The integrated check needs one full workday after both recovery and Messaging are ready.
- The plan assumes Messaging will be ready May 18, 2027, at close of business.
- Review is the next workday, only if tests pass.

**D1 Existing decision**

- Keep the guest pending on timeout until the attempt lookup completes.

**E1 Fictional test record**

- Test ID A-417.
- $864 was authorized.
- The reservation response timed out.
- The database result is missing.
- The Reservations team owns the lookup for the original booking attempt.

## Packet B

### New record

**S2 Slack proposal**

- Posted May 14, 2027, at 10:00.
- The proposal is to move the shared test engineer from Search to Booking for May 17 and May 18, 2027.
