export default function PrivacyPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-5 md:px-8 py-14">
      <h1 className="font-display text-3xl text-ink">Privacy Policy</h1>
      <p className="text-slate text-sm mt-2">Last updated: August 2026</p>

      <div className="prose-sm mt-8 flex flex-col gap-6 text-sm text-ink/80 leading-relaxed">
        <section>
          <h2 className="font-display text-lg text-ink mb-2">1. Information we collect</h2>
          <p>
            When you register, book an appointment, or use the medical store, we collect
            your name, phone number, email address, and appointment or order details.
            Reception check-ins may include a photo captured at the front desk. Payment
            details are processed by our payment partner and are not stored on our servers.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg text-ink mb-2">2. How we use it</h2>
          <p>
            Your information is used to schedule and manage appointments, dispense and
            track pharmacy orders, verify identity at check-in, and communicate with you
            about your care. We do not sell patient data to third parties.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg text-ink mb-2">3. Who can see your data</h2>
          <p>
            Medical staff involved in your care, reception staff handling check-in and
            billing, and system administrators for support purposes. Access is role-based —
            reception cannot see clinical notes, and department staff only see patients in
            their own department.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg text-ink mb-2">4. Data retention</h2>
          <p>
            Appointment and treatment records are retained as required by applicable
            healthcare regulations. You may request a copy of your records or ask that
            your patient-portal account be deleted by contacting us below.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg text-ink mb-2">5. Contact</h2>
          <p>
            Questions about this policy or your data can be sent to{" "}
            <a href="mailto:ramjanbeed3@gmail.com" className="text-navy font-semibold hover:text-mint">
              ramjanbeed3@gmail.com
            </a>.
          </p>
        </section>
        <p className="text-xs text-slate italic">
          This is a template policy for a demo project. Before real patient data is
          collected, have this reviewed by a lawyer familiar with healthcare privacy law
          in your jurisdiction (e.g. HIPAA in the US, DPDP Act in India).
        </p>
      </div>
    </div>
  );
}
