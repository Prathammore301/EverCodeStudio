import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site.config";

export interface ContactPayload {
  inquiryType: string;
  services: string[];
  priority: string;
  projectName: string;
  description: string;
  budget: number;
  timeline: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  commPref: string;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function formatBudget(value: number) {
  const marks = [
    { value: 0, label: "Under $1K" },
    { value: 25, label: "~$5K" },
    { value: 50, label: "~$15K" },
    { value: 75, label: "~$30K" },
    { value: 100, label: "$50K+" },
  ];
  return marks.reduce((best, m) =>
    Math.abs(m.value - value) < Math.abs(best.value - value) ? m : best
  ).label;
}

function buildEmailBody(data: ContactPayload) {
  return [
    `New project brief from ${siteConfig.name}`,
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : null,
    data.company ? `Company: ${data.company}` : null,
    "",
    `Inquiry type: ${data.inquiryType}`,
    `Priority: ${data.priority}`,
    `Services: ${data.services.join(", ") || "Not specified"}`,
    "",
    `Project: ${data.projectName}`,
    `Timeline: ${data.timeline}`,
    `Budget: ${formatBudget(data.budget)}`,
    `Preferred contact: ${data.commPref}`,
    "",
    "Description:",
    data.description,
  ]
    .filter(Boolean)
    .join("\n");
}

async function sendViaFormSubmit(data: ContactPayload) {
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(siteConfig.email)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: `[Evercode Studio] New brief: ${data.projectName}`,
      _template: "table",
      _captcha: "false",
      name: data.name,
      email: data.email,
      phone: data.phone ?? "",
      company: data.company ?? "",
      inquiry_type: data.inquiryType,
      priority: data.priority,
      services: data.services.join(", "),
      project_name: data.projectName,
      timeline: data.timeline,
      budget: formatBudget(data.budget),
      comm_pref: data.commPref,
      message: data.description,
      body: buildEmailBody(data),
    }),
  });

  if (!response.ok) {
    throw new Error(`Form delivery failed (${response.status})`);
  }

  const json = (await response.json()) as { success?: string };
  if (json.success !== "true") {
    throw new Error("Form delivery was not accepted");
  }
}

async function sendViaResend(data: ContactPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM ?? `Evercode Studio <onboarding@resend.dev>`,
      to: [process.env.CONTACT_EMAIL ?? siteConfig.email],
      reply_to: data.email,
      subject: `[Evercode Studio] New brief: ${data.projectName}`,
      text: buildEmailBody(data),
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend failed (${response.status})`);
  }

  return true;
}

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as ContactPayload;

    if (!data.name?.trim() || !data.email?.trim() || !data.projectName?.trim() || !data.description?.trim()) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    if (!isValidEmail(data.email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    if (data.description.trim().length < 20) {
      return NextResponse.json({ error: "Please provide more project detail." }, { status: 400 });
    }

    const usedResend = await sendViaResend(data);
    if (!usedResend) {
      await sendViaFormSubmit(data);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact]", error);
    return NextResponse.json(
      {
        error:
          "We could not deliver your brief right now. Please email us directly at hello@evercodestudio.com",
      },
      { status: 502 }
    );
  }
}
