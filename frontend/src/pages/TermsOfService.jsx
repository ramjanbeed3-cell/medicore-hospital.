export default function TermsOfService() {
  return (
    <div className="max-w-3xl mx-auto px-5 md:px-8 py-14">
      <h1 className="font-display text-3xl text-ink">Terms of Service</h1>
      <p className="text-slate text-sm mt-2">Last updated: August 2026</p>

      <div className="prose-sm mt-8 flex flex-col gap-6 text-sm text-ink/80 leading-relaxed">
        <section>
          <h2 className="font-display text-lg text-ink mb-2">1. Using this platform</h2>
          <p>
            MediCore lets you view live doctor availability, book appointments online or
            register as a walk-in, order from the pharmacy, and make payments. By creating
            an account or booking through this site, you agree to these terms.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg text-ink mb-2">2. Appointments</h2>
          <p>
            An online booking reserves a slot but is not a guarantee of a specific time —
            actual wait may vary based on real-time demand, same as a walk-in. Cancel or
            reschedule as early as possible so the slot can be offered to someone else.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg text-ink mb-2">3. Payments</h2>
          <p>
            Online payments are processed by a third-party payment gateway. MediCore does
            not store your card or bank details. Refunds for cancelled appointments follow
            our standard refund window — contact reception for specifics.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg text-ink mb-2">4. Medical store orders</h2>
          <p>
            Prescription items require a valid prescription on file. Orders are subject to
            stock availability and pharmacist verification before pickup.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg text-ink mb-2">5. Not a substitute for emergency care</h2>
          <p>
            This platform is for scheduling and information purposes. In a medical
            emergency, call your local emergency number or go directly to the Emergency &
            Trauma department — do not wait for an online booking.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg text-ink mb-2">6. Contact</h2>
          <p>
            Questions about these terms can be sent to{" "}
            <a href="mailto:ramjanbeed3@gmail.com" className="text-navy font-semibold hover:text-mint">
              ramjanbeed3@gmail.com
            </a>.
          </p>
        </section>
        <p className="text-xs text-slate italic">
          This is a template for a demo project, not reviewed by a lawyer. Have real terms
          drafted or reviewed before using this with real patients or real payments.
        </p>
      </div>
    </div>
  );
}
