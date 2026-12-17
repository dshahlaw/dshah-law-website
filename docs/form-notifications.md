# Contact form notifications

Messages from the website's "Send us a message" form are stored in Netlify and can be emailed to the firm.

## Set up the email
1. In Netlify, open the site, then **Project configuration → Notifications → Emails and webhooks → Form submission notifications**
   (also reachable from **Forms → Form notifications**).
2. **Add notification → Email notification.**
3. Event: **New form submission**. Form: **contact**.
4. Email: the firm's address that should receive enquiries (_pending_). Add one notification per address
   if more than one person should get them.
5. Save, then send a test message from the live site or a deploy preview and check it arrives.
   Look in spam the first time and mark it "not spam".

## Good to know
- Every message is also kept in Netlify under **Forms → contact**, including ones flagged as spam.
- The email comes from Netlify, not from the person. Reply to the address in the message body.
- The form asks people not to send confidential details and to confirm that writing doesn't make them a client.
- The form only works on Netlify (live site and deploy previews), not when a developer runs the site on their own computer.
- If messages stop arriving: check **Forms** in Netlify first. If they're there, the problem is the email
  (spam folder, wrong address). If they're not, check that form detection is still on.
