import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

/**
 * Sends a confirmation email to the student when their time capsule is sealed.
 */
export async function sendCapsuleConfirmationEmail(student: any, capsule: any) {
  // Extract email address from socialLinks Json structure if available
  const socialLinks = student.socialLinks as any
  const email = socialLinks?.email || null

  if (!email) {
    console.warn(`No email found for student ${student.fullName} (id: ${student.id}), skipping confirmation email.`)
    return
  }

  const timestamp = new Date(capsule.createdAt).toUTCString()

  try {
    await resend.emails.send({
      from: "Batch '26 Archive <onboarding@resend.dev>",
      to: email,
      subject: 'Your Time Capsule is Sealed 🔒 | Batch \'26',
      text: `Hey ${student.fullName},

Your time capsule has been safely sealed.

On July 15, 2031, we'll send you another email to let you know it's time to open it.

You wrote to your future self at ${timestamp}.

See you on the other side,
The Batch '26 Archive`,
    })
  } catch (error) {
    console.error('Failed to send confirmation email via Resend:', error)
  }
}

/**
 * Sends an email notification to the student when their time capsule unlocks in 2031.
 */
export async function sendCapsuleUnlockEmail(student: any) {
  const socialLinks = student.socialLinks as any
  const email = socialLinks?.email || null

  if (!email) {
    console.warn(`No email found for student ${student.fullName} (id: ${student.id}), skipping unlock email.`)
    return
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  const link = `${appUrl}/timecapsule/${student.slug}`

  try {
    await resend.emails.send({
      from: "Batch '26 Archive <onboarding@resend.dev>",
      to: email,
      subject: 'It\'s Time to Open Your Time Capsule 📬 | Batch \'26',
      text: `Hey ${student.fullName},

It's July 15, 2031. Five years since we graduated.

Your time capsule from 2026 is now open.

Visit ${link} to read your message to your future self.

Some things to think about as you open it:
• Where are you now vs where you thought you'd be?
• Did any of your predictions come true?
• What would you tell your 2026 self?

With nostalgia,
The Batch '26 Archive`,
    })
  } catch (error) {
    console.error('Failed to send unlock email via Resend:', error)
  }
}

/**
 * Sends a reminder email to the student who has not yet sealed their time capsule.
 */
export async function sendCapsuleReminderEmail(student: any) {
  const socialLinks = student.socialLinks as any
  const email = socialLinks?.email || null

  if (!email) {
    console.warn(`No email found for student ${student.fullName} (id: ${student.id}), skipping reminder email.`)
    return
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  const link = `${appUrl}/student/${student.slug}`

  try {
    await resend.emails.send({
      from: "Batch '26 Archive <onboarding@resend.dev>",
      to: email,
      subject: 'Seal Your Time Capsule ⏳ | Batch \'26',
      text: `Hey ${student.fullName},

This is a friendly reminder that you haven't sealed your time capsule for the Batch '26 Graduation Archive yet!

Classmates are locking away their messages, thoughts, voice notes, and memory photos to be opened in five years on July 15, 2031.

Please visit your profile page to seal your capsule before the deadline:
${link}

Don't leave your future self with an empty envelope.

Best regards,
The Batch '26 Archive Team`,
    })
  } catch (error) {
    console.error('Failed to send reminder email via Resend:', error)
  }
}
