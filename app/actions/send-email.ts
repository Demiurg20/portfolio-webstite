"use client"

import emailjs from "@emailjs/browser"

export async function sendEmail(formData: FormData) {
  try {
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const subject = formData.get("subject") as string
    const budget = formData.get("budget") as string
    const message = formData.get("message") as string
    const contactMethod = formData.get("contact-method") as string

    // Send email using EmailJS
    await emailjs.send(
      process.env.EMAILJS_SERVICE_ID!,
      process.env.EMAILJS_TEMPLATE_ID!,
      {
        name,
        email,
        subject,
        budget,
        message,
        contact_method: contactMethod,
      },
      {
        publicKey: process.env.EMAILJS_PUBLIC_KEY!,
      },
    )

    return { success: true }
  } catch (error) {
    console.error("[v0] EmailJS error:", error)
    return { success: false, error: "Failed to send email" }
  }
}
