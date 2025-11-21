import React from 'react';

const ApiOverview: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="bg-white p-8 rounded-xl border shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Perccent Bonds Platform Bonds API Documentation</h1>
        <p className="text-gray-500">
          Complete reference for the Online Bond Platform Partner (OBPP) integration and Perccent Bonds Platform Bonds platform architecture.
        </p>
      </div>

      {/* 1. Partner Lifecycle */}
      <section className="bg-white p-8 rounded-xl border shadow-sm space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">1. Partner Lifecycle</h2>
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg text-gray-800">Register partner</h3>
            <code className="block bg-gray-100 p-2 rounded text-sm text-red-600 mt-1 mb-2">
              POST /wm/api/partner/register
            </code>
            <p className="text-gray-600">
              One-time; sends your business details, bank info, webhook URL, logo, disclaimer, and platform configuration.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg text-gray-800">Approve partner (Altifi internal)</h3>
            <code className="block bg-gray-100 p-2 rounded text-sm text-red-600 mt-1 mb-2">
              POST /wm/api/partner/&#123;partnerId&#125;/approve?isApproved=true
            </code>
            <p className="text-gray-600">
              Used only by Altifi. After approval, they share <code>clientId</code> and <code>clientSecret</code> (via webhook/email or
              secure channel).
            </p>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800">
            <strong>Product assumption:</strong> Your platform treats <code>partnerId</code>, <code>clientId</code> and{' '}
            <code>clientSecret</code> as pre-provisioned secrets. You rarely (if ever) call <code>/partner/register</code> from the app
            itself.
          </div>
        </div>
      </section>

      {/* 2. Authentication */}
      <section className="bg-white p-8 rounded-xl border shadow-sm space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">2. Authentication</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg text-gray-800">Generate bearer token</h3>
            <code className="block bg-gray-100 p-2 rounded text-sm text-red-600 mt-1 mb-2">
              POST /wm/api/partnerauth/&#123;partnerId&#125;/token
            </code>
            <p className="text-gray-600">
              Request body contains <code>clientId</code> and <code>clientSecret</code>. Response returns a short-lived bearer token.
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border">
            <p className="font-medium mb-2">All subsequent Altifi API calls must include:</p>
            <ul className="list-disc list-inside space-y-1 text-sm font-mono text-gray-700">
              <li>Authorization: Bearer &lt;token&gt;</li>
              <li>X-PARTNER-ID: &lt;partnerId&gt;</li>
            </ul>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg text-sm text-yellow-800">
            <strong>Backend only:</strong> Token handling lives strictly on the backend. The frontend never sees{' '}
            <code>clientId</code>, <code>clientSecret</code>, or raw Altifi tokens.
          </div>
        </div>
      </section>

      {/* 3. Investor Management */}
      <section className="bg-white p-8 rounded-xl border shadow-sm space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">3. Investor Management</h2>
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg text-gray-800">Register investor</h3>
            <code className="block bg-gray-100 p-2 rounded text-sm text-green-600 mt-1 mb-2">
              POST /wm/api/partner/&#123;partnerId&#125;/register
            </code>
            <ul className="list-disc list-inside text-gray-600 ml-2 space-y-1">
              <li>Personal details (name, DOB, email, phone, marital status, etc.).</li>
              <li>
                Vectors: PAN, Aadhaar and other IDs in a structured <code>vectors</code> array.
              </li>
              <li>Address details: permanent & correspondence.</li>
              <li>Bank details: IFSC, account number, primary flag.</li>
              <li>Demat details: depository type (NSDL/CDSL), DP ID, client ID.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg text-gray-800">Fetch investor details</h3>
            <code className="block bg-gray-100 p-2 rounded text-sm text-blue-600 mt-1 mb-2">
              GET /wm/api/partner/&#123;partnerId&#125;/investor/&#123;investorId&#125;
            </code>
            <p className="text-gray-600">
              Returns full investor profile: personal data, addresses, bank & demat accounts, KYC flags, PEP/sanctions status, and
              registration/kyc status fields.
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-700">
            <strong>Platform rule:</strong> Perccent Bonds Platform maps its own <code>userId</code> to Altifi&apos;s <code>investorId</code> and never
            exposes <code>investorId</code> directly to the client UI.
          </div>
        </div>
      </section>

      {/* 4. Bond Catalogue & Issuer Info */}
      <section className="bg-white p-8 rounded-xl border shadow-sm space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">4. Bond Catalogue & Issuer Info</h2>
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg text-gray-800">Search instruments</h3>
            <code className="block bg-gray-100 p-2 rounded text-sm text-blue-600 mt-1 mb-2">
              GET /wm/api/partner/&#123;partnerId&#125;/instruments
            </code>
            <p className="text-gray-600">
              Query params: <code>category</code>, <code>isCorporate</code>, <code>product</code>, <code>rating</code>,{' '}
              <code>pageNo</code>, <code>pageSize</code>. Response includes yield, price, maturity, rating, issuer, and availability.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg text-gray-800">Instrument details</h3>
            <code className="block bg-gray-100 p-2 rounded text-sm text-blue-600 mt-1 mb-2">
              GET /wm/api/partner/&#123;partnerId&#125;/instrument/info
            </code>
            <p className="text-gray-600">
              Takes <code>isinId</code> (and usually <code>investorId</code>) and returns price per unit, yields, lot size, coupon,
              repayment schedules, tenor, natureOfInstrument, payoutType, and rating info.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg text-gray-800">Issuer/entity info</h3>
            <code className="block bg-gray-100 p-2 rounded text-sm text-blue-600 mt-1 mb-2">
              GET /wm/api/partner/&#123;partnerId&#125;/entity/info
            </code>
            <p className="text-gray-600">
              Returns company profile, key facts, shareholding pattern, management team, high-level financials, and URLs for annual
              reports, financial statements, and rating reports.
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-700">
            <strong>UX implication:</strong> All data needed for Perccent Bonds Platform&apos;s &quot;Bond card&quot;, &quot;Details page&quot; and
            &quot;Issuer deep-dive&quot; comes from this cluster of APIs. No scraping or external data vendor needed for v1.
          </div>
        </div>
      </section>

      {/* 5. Platform Actions (Whitelabel SSO) */}
      <section className="bg-white p-8 rounded-xl border shadow-sm space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">5. Platform Actions (Whitelabel SSO)</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg text-gray-800">Get investor session token</h3>
            <code className="block bg-gray-100 p-2 rounded text-sm text-blue-600 mt-1 mb-2">
              GET /wm/api/partner/&#123;partnerId&#125;/investor/&#123;investorId&#125;/token
            </code>
            <p className="text-gray-600 mt-2">
              Generates a short-lived session token which is embedded into a redirect URL for transferring the investor into Altifi&apos;s
              whitelabel (WL) UI.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-1 text-sm">Redirect URL format</h4>
            <pre className="bg-gray-900 text-gray-100 p-3 rounded mt-1 overflow-x-auto text-xs">
https://altifiuat.in/partner?sessionId=&#123;sessionId&#125;&partnerId=&#123;partnerId&#125;&redirectUrl=&#123;urlEncodedRedirectUrl&#125;
            </pre>
            <p className="text-gray-500 text-xs mt-2">
              <strong>redirectUrl</strong> is where Altifi sends the user back after they&apos;re done (e.g. Perccent Bonds Platform portfolio page).
            </p>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg text-sm text-yellow-800">
            <strong>Critical:</strong> Altifi docs emphasise discovery &amp; analytics via API and <strong>execution via WL</strong>. Perccent Bonds Platform
            does not implement its own order placement screens unless a separate &quot;order&quot; API set is provided.
          </div>
        </div>
      </section>

      {/* 6. Dashboard & Reporting */}
      <section className="bg-white p-8 rounded-xl border shadow-sm space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">6. Dashboard &amp; Reporting</h2>
        <ul className="space-y-4">
          <li>
            <h3 className="font-semibold text-gray-800">Investor dashboard summary</h3>
            <code className="bg-gray-100 px-2 py-1 rounded text-sm text-blue-600">
              GET /wm/api/partner/&#123;partnerId&#125;/dashboard/&#123;investorId&#125;
            </code>
            <p className="text-gray-600 text-sm mt-1">
              Returns holdings and performance snapshot: invested amount, current value, XIRR/returns, and high-level allocation.
            </p>
          </li>
          <li>
            <h3 className="font-semibold text-gray-800">Investor report</h3>
            <code className="bg-gray-100 px-2 py-1 rounded text-sm text-blue-600">
              GET /wm/api/partner/&#123;partnerId&#125;/reports/investorReport
            </code>
            <p className="text-gray-600 text-sm mt-1">
              Returns detailed transaction/holding report, suitable for investor statements and CSV/PDF generation on Perccent Bonds Platform side.
            </p>
          </li>
        </ul>
      </section>

      {/* 7. Webhooks */}
      <section className="bg-white p-8 rounded-xl border shadow-sm space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">7. Webhooks</h2>
        <p className="text-gray-600">Altifi pushes asynchronous events to your configured webhook URL for:</p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
          <li>Partner approval / rejection.</li>
          <li>Investor registration status changes.</li>
          <li>Investment transaction confirmations / failures.</li>
          <li>KYC status changes and remediation flags.</li>
          <li>Payment and payout notifications (interest, maturity, etc.).</li>
        </ul>
        <p className="text-xs text-gray-500 mt-2">
          Perccent Bonds Platform must treat webhooks as the source of truth for &quot;final&quot; states and reconcile with periodic API pulls.
        </p>
      </section>

      {/* 8. Core User Flows */}
      <section className="bg-white p-8 rounded-xl border shadow-sm space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">8. Core User Flows (Product Level)</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-700">
          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">8.1 Partner setup (one-time)</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Altifi provisions partnerId, clientId, clientSecret.</li>
              <li>Perccent Bonds Platform configures webhook URL and redirectUrl(s).</li>
              <li>Secrets stored in secure config (not in code).</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">8.2 Perccent Bonds Platform user auth</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Perccent Bonds Platform handles its own login/signup (email/phone/OTP).</li>
              <li>On first login, user is prompted to complete investor onboarding.</li>
              <li>Local <code>userId</code> is primary identity for Perccent Bonds Platform.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">8.3 Investor onboarding</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Multi-step KYC flow: personal, vectors (PAN/Aadhaar), address, bank, demat.</li>
              <li>Perccent Bonds Platform backend calls <code>/partner/&#123;partnerId&#125;/register</code>.</li>
              <li>Receives <code>investorId</code> and initial KYC/registration status.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">8.4 Investor profile &amp; KYC status</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Perccent Bonds Platform fetches investor details via <code>/investor/&#123;investorId&#125;</code>.</li>
              <li>Shows KYC/KRA status, bank/demat summary, PEP/sanctions flags.</li>
              <li>Webhooks update status in near-real-time.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">8.5 Bond discovery</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Perccent Bonds Platform lists instruments using <code>/instruments</code> with filters.</li>
              <li>Drilldown uses <code>/instrument/info</code> and <code>/entity/info</code>.</li>
              <li>Perccent Bonds Platform enriches with its own UX logic (tags, sorting, &quot;recommended&quot; etc.).</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">8.6 Execution &amp; post-trade</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>On &quot;Invest&quot; click, Perccent Bonds Platform backend gets WL session token for investor.</li>
              <li>Frontend redirects user into Altifi WL for cart, payment, and order placement.</li>
              <li>Webhooks + reports update Perccent Bonds Platform&apos;s view of transactions and holdings.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">8.7 Portfolio &amp; reporting</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Perccent Bonds Platform shows summary via <code>/dashboard/&#123;investorId&#125;</code>.</li>
              <li>Detailed history via <code>/reports/investorReport</code>.</li>
              <li>Optional deep-link into WL portfolio with another session redirect.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">8.8 Notifications &amp; lifecycle</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Perccent Bonds Platform processes webhooks for final status changes.</li>
              <li>Updates local DB and pushes in-app notifications / emails / WhatsApp.</li>
              <li>Reconciles with periodic pulls in case a webhook was missed.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Backend Architecture & Responsibilities */}
      <section className="bg-gray-900 text-gray-100 p-8 rounded-xl shadow-sm space-y-6">
        <h2 className="text-2xl font-bold text-white border-b border-gray-700 pb-2">
          9. Backend Architecture &amp; Responsibilities
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-accent">9.1 Altifi Integration Layer</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-200">
              <li>Token service to generate and cache Bearer tokens.</li>
              <li>Typed client wrapper for all Altifi endpoints (investor, instruments, entity, dashboard, reports, token).</li>
              <li>Centralised error handling, retry logic, timeout and logging.</li>
              <li>Single place where headers (Authorization, X-PARTNER-ID) are injected.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-accent">9.2 Domain Model &amp; Persistence</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-200">
              <li>
                <strong>users</strong>: Perccent Bonds Platform app user accounts (auth, roles, devices).
              </li>
              <li>
                <strong>user_investor_mapping</strong>: maps <code>userId</code> ↔ <code>partnerId</code>,{' '}
                <code>investorId</code>, onboarding state.
              </li>
              <li>
                <strong>instruments</strong>: cached copy of Altifi instrument catalogue for search, filters, recommendations.
              </li>
              <li>
                <strong>portfolio_snapshots</strong>: denormalised cache of dashboard metrics for fast load.
              </li>
              <li>
                <strong>webhook_events</strong>: append-only log of incoming webhook payloads for audit and replay.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-accent">9.3 Non-Functional &amp; Safety</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-200">
              <li>Secrets in Vault/KeyVault/Parameter Store, never in config files.</li>
              <li>Rate limiting and backoff for Altifi calls.</li>
              <li>Circuit breakers with clear fallbacks in the UI.</li>
              <li>Structured logs and tracing for all outbound requests.</li>
              <li>IP whitelisting / HMAC validation for webhooks (if available).</li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 mt-2 text-sm text-gray-200">
          <strong>Blunt rule:</strong> Backend owns all communication with Altifi. Frontend talks only to Perccent Bonds Platform&apos;s REST/GraphQL API
          and never directly to Altifi.
        </div>
      </section>

      {/* 10. Frontend Screens & Responsibilities */}
      <section className="bg-white p-8 rounded-xl border shadow-sm space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">10. Frontend Screens &amp; Responsibilities</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-700">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">10.1 Global Shell &amp; Auth</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>App shell with navigation: Home / Discover / Portfolio / Activity / Profile.</li>
              <li>Login/Signup: email/phone + OTP or password.</li>
              <li>Auth guard: blocks access to bonds unless user is logged in.</li>
              <li>On first login, check mapping to <code>investorId</code>; if none, push to onboarding flow.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">10.2 Investor Onboarding UI</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Multi-step, mobile-first form: Personal → PAN/Aadhaar → Address → Bank → Demat.</li>
              <li>Progress indicator and ability to resume if user drops mid-way.</li>
              <li>Client-side validation before hitting Perccent Bonds Platform backend.</li>
              <li>Displays KYC status (Pending / In-Progress / Verified / Failed) from backend.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">10.3 Bond Discovery &amp; Details</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Filterable bond listing based on category, issuer type, product, rating, tenor, yield range.</li>
              <li>
                Bond card: instrument name, issuer, rating, coupon, yield, maturity, minimum investment, and availability (units left,
                sold-out status).
              </li>
              <li>
                Detail page: coupon schedule, payout type, risk flags, security cover, issuer profile, financials, and download links
                to reports.
              </li>
              <li>&quot;Invest&quot; CTA that triggers WL session creation on backend and then redirects.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">10.4 Portfolio &amp; Reports</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Portfolio summary: invested amount, current value, XIRR, issuer/rating/maturity breakdown.</li>
              <li>Holdings list: per-ISIN view with units, average buy price, current value, P&amp;L.</li>
              <li>Activity/transactions: list from investor report API (date, ISIN, qty, price, status).</li>
              <li>Download/export actions: Perccent Bonds Platform-generated CSV/PDF or direct use of report data.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">10.5 Profile &amp; Settings</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Display investor profile summary (from Perccent Bonds Platform backend, which talks to Altifi).</li>
              <li>KYC and compliance section with status and required actions (if any).</li>
              <li>Read-only bank/demat view; edits may require support flow if APIs don&apos;t support update.</li>
              <li>Security settings: devices, sessions, 2FA (Perccent Bonds Platform-level).</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">10.6 WL Execution Integration</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>On &quot;Invest&quot; or &quot;View full statement&quot;, call Perccent Bonds Platform backend to fetch WL session token.</li>
              <li>Redirect user to WL URL in same tab (or controlled popup if needed).</li>
              <li>Handle return via <code>redirectUrl</code> (e.g. show success badge, refresh portfolio).</li>
              <li>Ensure clear UI so users know they&apos;re in a secure partner environment (Altifi WL) for payments.</li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg border text-xs text-gray-600 mt-2">
          If Altifi exposes direct &quot;order placement&quot; APIs later, Perccent Bonds Platform can add a separate &quot;Native Execution&quot; module.
          Until then, all real trades go via WL redirect.
        </div>
      </section>
    </div>
  );
};

export default ApiOverview;