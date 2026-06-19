import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  try {
    const data = await req.json()

    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'aswin.hcloud@gmail.com',
      subject: 'New Fleet Inquiry',
      html: `
        <h2>Fleet Inquiry</h2>

        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Company:</strong> ${data.company}</p>
        <p><strong>Equipment:</strong> ${data.equipment}</p>
        <p><strong>Duration:</strong> ${data.duration}</p>
        <p><strong>Message:</strong> ${data.message}</p>
      `,
    })

    return NextResponse.json({
      success: true,
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json({
      success: false,
      error: 'Failed to send email',
    })
  }
}