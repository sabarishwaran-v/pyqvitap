import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAuthEnabled } from "@/config/auth";
import {
  Lock,
  EyeOff,
  UserCheck,
  ShieldCheck,
  Server,
  Trash2,
  Cookie,
  Mail,
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy | PyqVitAp",
  description:
    "Privacy Policy for PyqVitAp — how we protect your institutional VIT-AP email, uphold user privacy, and adhere to DPDP Act 2023 data minimization principles.",
};

export default async function PrivacyPage() {
  const authEnabled = await isAuthEnabled();
  if (!authEnabled) {
    redirect("/terms");
  }
  return (
    <div className="min-h-screen bg-[#F3F5FF] px-4 py-12 text-black dark:bg-[#070114] dark:text-white sm:px-6 md:px-8 lg:py-16">
      <div className="mx-auto max-w-4xl space-y-10">
        {/* Page Header */}
        <div className="space-y-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#562EE7]/30 bg-[#562EE7]/10 px-4 py-1.5 text-xs font-semibold text-[#562EE7] dark:border-[#A47DE5]/40 dark:bg-[#A47DE5]/10 dark:text-[#A47DE5]">
            <Lock className="h-4 w-4" />
            <span>VIT-AP Privacy & Data Protection</span>
          </div>
          <h1 className="font-vipnabd text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mx-auto max-w-2xl font-play text-sm text-gray-600 dark:text-gray-400 sm:text-base">
            PyqVitAp is built by students for the VIT-AP community. We believe your privacy is fundamental. This policy outlines how your institutional sign-in data and platform usage are handled with strict minimization, zero commercialization, and full transparency.
          </p>
          <div className="font-play text-xs text-gray-500 dark:text-gray-400">
            Last Updated: December 2026 &bull; Compliant with Digital Personal Data Protection (DPDP) Act 2023 principles
          </div>
        </div>

        {/* Main Content Cards */}
        <div className="space-y-6">
          {/* Section 1: Privacy Commitment & Principles */}
          <section className="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:border-[#3A3745] dark:bg-[#130E1F]/70 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-[#562EE7]/10 p-3 text-[#562EE7] dark:bg-[#A47DE5]/15 dark:text-[#A47DE5]">
                <ShieldCheck className="h-6 w-6 shrink-0" />
              </div>
              <div className="space-y-3">
                <h2 className="font-jost text-xl font-bold sm:text-2xl">
                  1. Our Privacy Philosophy & Data Protection Commitment
                </h2>
                <div className="space-y-2 font-play text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  <p>
                    At <strong>PyqVitAp</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;the platform&rdquo;), we recognize that students and faculty value their privacy and digital autonomy. Our platform operates as a restricted institutional educational archive under four non-negotiable principles:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Verified Institutional Access Only:</strong> Browsing the catalogue, searching papers, and viewing/downloading PDFs are restricted to verified VIT-AP University email accounts (<code>@vitapstudent.ac.in</code> and <code>@vitap.ac.in</code>) via Clerk authentication.</li>
                    <li><strong>Strict Data Minimization:</strong> We process only the minimum identity fields required to verify your VIT-AP domain eligibility and keep your session secure.</li>
                    <li><strong>Zero Monetization:</strong> We never sell, rent, trade, or distribute user information to advertisers, coaching companies, or data aggregators.</li>
                    <li><strong>Full Control & Erasure:</strong> You may unsubscribe from optional newsletter updates or request permanent deletion of your account and data at any time.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: What Data We Collect */}
          <section className="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:border-[#3A3745] dark:bg-[#130E1F]/70 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-[#562EE7]/10 p-3 text-[#562EE7] dark:bg-[#A47DE5]/15 dark:text-[#A47DE5]">
                <UserCheck className="h-6 w-6 shrink-0" />
              </div>
              <div className="space-y-3">
                <h2 className="font-jost text-xl font-bold sm:text-2xl">
                  2. What Data We Collect & Why
                </h2>
                <div className="space-y-2 font-play text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  <p>To protect academic resources for the VIT-AP community, PyqVitAp processes minimal data strictly for authentication, security, and platform reliability:</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      <strong>Institutional Authentication Data (via Clerk):</strong> Your verified VIT-AP email address (<code>@vitapstudent.ac.in</code> or <code>@vitap.ac.in</code>), optional display name, email verification status, and authentication user ID — used solely to confirm university membership and protect paper endpoints.
                    </li>
                    <li>
                      <strong>Voluntary Newsletter Subscription:</strong> If you voluntarily enter your email in the footer to receive exam pack updates, your email is stored solely to dispatch revision updates. It is never sold, shared, or used for commercial marketing.
                    </li>
                    <li>
                      <strong>Voluntary Paper Submissions & Requests:</strong> Uploaded PDF files, course metadata, slot reports, and paper requests submitted voluntarily to improve the archive.
                    </li>
                    <li>
                      <strong>Security Rate-Limiting & Usage Telemetry:</strong> Temporary IP counters to defend against automated scraping/DoS floods, alongside basic page and feature analytics to improve platform performance and search accuracy.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: What We NEVER Collect */}
          <section className="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:border-[#3A3745] dark:bg-[#130E1F]/70 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-red-500/10 p-3 text-red-600 dark:bg-red-500/20 dark:text-red-400">
                <EyeOff className="h-6 w-6 shrink-0" />
              </div>
              <div className="space-y-3">
                <h2 className="font-jost text-xl font-bold sm:text-2xl">
                  3. Information We Strictly NEVER Collect
                </h2>
                <div className="space-y-2 font-play text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  <p>To eliminate any ambiguity, PyqVitAp has never and will never collect:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>No VTOP or Portal Passwords:</strong> Authentication uses passwordless email OTP or OAuth through Clerk. PyqVitAp never sees or stores your VTOP password or university portal credentials.</li>
                    <li><strong>No Academic Records:</strong> We do not collect or have access to your CGPA, grades, course attendance, registration numbers, or exam marks.</li>
                    <li><strong>No Portal Access:</strong> We have zero connection to, or access into, your private VTOP portal or university administration systems.</li>
                    <li><strong>No Sensitive Personal Data:</strong> We do not collect phone numbers, government IDs, physical addresses, financial details, or payment card information.</li>
                    <li><strong>No Google Account Access:</strong> If you sign in via Google OAuth, Clerk receives only your email address, basic profile name, and verification status; we never have access to your Google Drive, Gmail, or personal files.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Zero Monetization & No Spam */}
          <section className="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:border-[#3A3745] dark:bg-[#130E1F]/70 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-[#562EE7]/10 p-3 text-[#562EE7] dark:bg-[#A47DE5]/15 dark:text-[#A47DE5]">
                <Lock className="h-6 w-6 shrink-0" />
              </div>
              <div className="space-y-3">
                <h2 className="font-jost text-xl font-bold sm:text-2xl">
                  4. Zero-Monetization & Strict No-Spam Pledge
                </h2>
                <div className="space-y-2 font-play text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  <p>
                    <strong>We do not sell user data.</strong> PyqVitAp has never and will never sell, lease, trade, share, or license institutional email addresses or user data to third-party commercial entities, coaching centers, recruiters, or advertisement networks under any circumstance.
                  </p>
                  <p>
                    <strong>No Spam Policy:</strong> We do not send unsolicited marketing emails, advertisements, or third-party promotional material. Optional exam updates are only sent to users who explicitly subscribed via the footer, with one-click unsubscription in every message.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Infrastructure & Third-Party Service Providers */}
          <section className="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:border-[#3A3745] dark:bg-[#130E1F]/70 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-[#562EE7]/10 p-3 text-[#562EE7] dark:bg-[#A47DE5]/15 dark:text-[#A47DE5]">
                <Server className="h-6 w-6 shrink-0" />
              </div>
              <div className="space-y-3">
                <h2 className="font-jost text-xl font-bold sm:text-2xl">
                  5. Third-Party Infrastructure & Security Architecture
                </h2>
                <div className="space-y-2 font-play text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  <p>
                    To ensure industry-leading security without maintaining complex in-house authentication servers, we rely on established infrastructure providers:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      <strong>Clerk (Clerk, Inc.):</strong> Manages secure institutional authentication (<code>@vitapstudent.ac.in</code> and <code>@vitap.ac.in</code> verification), passwordless OTP/OAuth flows, and signed session tokens.
                    </li>
                    <li>
                      <strong>Microsoft Azure &amp; Cloudflare:</strong> Application hosting runs on Microsoft Azure infrastructure behind Cloudflare&apos;s global DNS, DDoS protection, and Full (Strict) TLS encryption.
                    </li>
                    <li>
                      <strong>Cloudflare R2, MongoDB Atlas &amp; Upstash Redis:</strong> Store archived question paper PDFs/thumbnails (served strictly via authenticated media endpoints), course metadata, and temporary security rate-limit counters.
                    </li>
                    <li>
                      <strong>PostHog &amp; Google Analytics:</strong> Provide anonymized usage and page-load analytics to measure reliability and improve search experience; never used for third-party advertising.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Section 6: Cookies & Local Storage */}
          <section className="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:border-[#3A3745] dark:bg-[#130E1F]/70 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-[#562EE7]/10 p-3 text-[#562EE7] dark:bg-[#A47DE5]/15 dark:text-[#A47DE5]">
                <Cookie className="h-6 w-6 shrink-0" />
              </div>
              <div className="space-y-3">
                <h2 className="font-jost text-xl font-bold sm:text-2xl">
                  6. Cookies & Client-Side Storage
                </h2>
                <div className="space-y-2 font-play text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  <p>
                    PyqVitAp uses cookies and browser storage solely for authentication, preferences, and basic platform analytics:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Authentication &amp; Session Cookies (Clerk):</strong> Strictly necessary signed cookies (such as <code>__session</code> and <code>__client_uat</code>) to keep your verified VIT-AP session active across routes and API calls.</li>
                    <li><strong>Analytics Identifiers (PostHog &amp; Google Analytics):</strong> First-party cookies/storage used strictly to measure page performance, feature adoption, and search reliability.</li>
                    <li><strong>Theme &amp; Pinned Preferences:</strong> Stored locally in your browser (<code>theme</code> and pinned subjects) for personal convenience.</li>
                  </ul>
                  <p>
                    We do <strong>not</strong> sell personal data or run third-party advertising networks (such as Meta Pixel or Google Ads remarketing).
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 7: User Rights & Right to Erasure */}
          <section className="rounded-2xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:border-[#3A3745] dark:bg-[#130E1F]/70 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-[#562EE7]/10 p-3 text-[#562EE7] dark:bg-[#A47DE5]/15 dark:text-[#A47DE5]">
                <Trash2 className="h-6 w-6 shrink-0" />
              </div>
              <div className="space-y-3">
                <h2 className="font-jost text-xl font-bold sm:text-2xl">
                  7. Your Rights & Data Deletion (Right to be Forgotten)
                </h2>
                <div className="space-y-2 font-play text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  <p>
                    Under India&apos;s <strong>Digital Personal Data Protection (DPDP) Act 2023</strong> and internationally recognized privacy principles, you have complete sovereignty over your data:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Right to Review:</strong> You may inquire what records exist associated with your institutional email.</li>
                    <li><strong>Right to Permanent Erasure:</strong> You can at any time request the permanent deletion of your email address and profile from our authentication database.</li>
                  </ul>
                  <p>
                    To exercise your right to erasure, simply email us at <a href="mailto:pyqvitap@gmail.com" className="font-semibold text-[#562EE7] underline dark:text-[#A47DE5]">pyqvitap@gmail.com</a> with the subject &ldquo;Data Erasure Request&rdquo; from your institutional account. We will permanently purge your user records within 48 hours.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 8: Grievance Officer & Contact */}
          <section className="rounded-2xl border border-[#562EE7]/30 bg-gradient-to-br from-white/90 to-[#562EE7]/5 p-6 shadow-sm backdrop-blur-sm dark:border-[#A47DE5]/30 dark:bg-gradient-to-br dark:from-[#130E1F]/90 dark:to-[#562EE7]/10 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-[#562EE7] p-3 text-white dark:bg-[#A47DE5] dark:text-black">
                <Mail className="h-6 w-6 shrink-0" />
              </div>
              <div className="space-y-3">
                <h2 className="font-jost text-xl font-bold sm:text-2xl">
                  8. Grievance Officer & Contact Information
                </h2>
                <div className="space-y-2 font-play text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  <p>
                    If you have any questions, feedback, security concerns, or requests regarding this Privacy Policy or data processing on PyqVitAp, please contact our student maintainer and privacy lead:
                  </p>
                  <div className="space-y-1 pt-1 font-play text-sm text-gray-800 dark:text-gray-200">
                    <p><strong>Platform:</strong> PyqVitAp (Independent Academic Resource Project)</p>
                    <p><strong>Maintainer:</strong> Sabarish V</p>
                    <p><strong>Dedicated Privacy Inbox:</strong> <a href="mailto:pyqvitap@gmail.com" className="text-[#562EE7] underline dark:text-[#A47DE5]">pyqvitap@gmail.com</a></p>
                  </div>
                  <div className="pt-2">
                    <a
                      href="mailto:pyqvitap@gmail.com"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#562EE7] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4531b3] dark:bg-[#A47DE5] dark:text-black dark:hover:bg-[#8e65d4]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Contact pyqvitap@gmail.com</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Navigation Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 border-t border-gray-200 pt-6 dark:border-[#3A3745] sm:gap-6">
          <Link
            href="/"
            className="font-play text-sm font-semibold text-[#562EE7] underline underline-offset-4 transition-colors hover:text-[#4531b3] dark:text-[#A47DE5] dark:hover:text-[#FFC6E8]"
          >
            &larr; Back to Home
          </Link>
          <span className="text-gray-400 dark:text-gray-600">&bull;</span>
          <Link
            href="/terms"
            className="font-play text-sm font-semibold text-[#562EE7] underline underline-offset-4 transition-colors hover:text-[#4531b3] dark:text-[#A47DE5] dark:hover:text-[#FFC6E8]"
          >
            Terms of Service
          </Link>
          <span className="text-gray-400 dark:text-gray-600">&bull;</span>
          <Link
            href="/disclaimer"
            className="font-play text-sm font-semibold text-[#562EE7] underline underline-offset-4 transition-colors hover:text-[#4531b3] dark:text-[#A47DE5] dark:hover:text-[#FFC6E8]"
          >
            Disclaimer & Rights
          </Link>
        </div>
      </div>
    </div>
  );
}
