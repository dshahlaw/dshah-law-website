# Calendly setup

The "Book a free consultation" buttons link to a Calendly page. The free plan is enough: it allows one
event type and one connected calendar.

## Set it up
1. Sign up at calendly.com **with the firm's email**, and turn on two-factor authentication.
2. Connect the calendar the lawyers actually use (Google or Outlook), so booked times block out real availability.
3. Create one event type:
   - Name: **Free consultation**
   - Length: _pending_ (for example 30 minutes)
   - Location: phone, video or the office address, as the firm prefers
   - Availability: the office hours (_pending_), with buffer time between meetings if wanted
   - Booking questions, to check for conflicts before the meeting:
     - What is this about? (short answer)
     - Names of anyone else involved (other parties, companies)
     - A note: please don't include confidential details yet
4. Copy the event link, for example `https://calendly.com/<firm>/free-consultation`.

## Put the link on the website
Change `calendlyUrl` in `src/content/site.json` from `null` to the link in quotes, and open a pull request.
Or ask Claude: _"Set the Calendly booking link to https://calendly.com/… and open a pull request."_

## Good to know
- The free plan doesn't send automatic reminders to clients.
- The privacy policy already says bookings go through Calendly and what it collects. If the booking
  questions change, check the policy still matches.
