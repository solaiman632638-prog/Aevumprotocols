import type { Metadata } from "next";
import { Contact, LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Aevum collects, where it is stored, and how to delete it.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <section>
        <h2>The short version</h2>
        <ul>
          <li>Without an account, everything you enter stays in your browser. We never receive it.</li>
          <li>With an account, your profile and check-ins are stored so they sync across your devices.</li>
          <li>We do not sell your data, show ads, or share it for marketing.</li>
          <li>You can ask us to export or delete your data at any time, and we will.</li>
        </ul>
      </section>

      <section>
        <h2>What you enter</h2>
        <p>
          The Today page asks for health information: age, sex, height, weight,
          goals, training habits, health conditions, medications, supplements,
          allergies, and daily check-ins such as sleep, energy, soreness,
          stress, heart rate, weight, the peptides you log with their amounts
          and injection sites, and side effects. The Training page stores the
          lifts you log. We treat all of it as sensitive.
        </p>
        <p>
          <strong>Apple Health.</strong> If you link the Aevum Heart Shortcut,
          your iPhone sends your resting heart rate, heart rate variability,
          and breathing rate to your account each time it runs. Unlink it by
          deleting the Shortcut; deleting your data removes the readings.
        </p>
        <p>
          <strong>Body analysis photos.</strong> A photo you upload for body
          analysis is sent to OpenAI to be analysed and is not saved by Aevum.
          OpenAI does not use it to train its models. The result is kept only
          in your browser.
        </p>
        <p>
          <strong>If you do not sign in,</strong> this information is saved only
          in your browser&apos;s local storage on that device. It is not sent to
          {" "}{site.domain} or anyone else. Clearing your browser data deletes it.
        </p>
        <p>
          <strong>If you create an account,</strong> we store your email
          address, your profile, your check-ins, your workouts, and any heart
          readings from Apple Health with our database provider
          so you can use them on more than one device. Access is restricted so
          that only your signed-in account can read or change your records. If
          you choose a password, it is stored only as a secure hash by our
          authentication provider; we never see it.
        </p>
      </section>

      <section>
        <h2>Analytics</h2>
        <p>
          We use Vercel Web Analytics to count page views. It does not use
          cookies, does not identify you, and does not see anything you enter
          on Today.
        </p>
      </section>

      <section>
        <h2>Who processes your data</h2>
        <ul>
          <li>Vercel, which hosts the website.</li>
          <li>Supabase, which stores account data if you sign in.</li>
          <li>OpenAI, which answers Aevum AI questions and analyses body photos you upload.</li>
        </ul>
        <p>These providers may store data on servers outside Canada.</p>
        <p>
          Aevum Performance and the NovaEvum store are run by the same operator. Your account&apos;s
          name, email, sign-up date and last sign-in appear in the store&apos;s private admin page so
          the operator can manage accounts from both sites in one place. They are not added to the
          store&apos;s mailing list, and the store does not email you because of it.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>
          You can see, correct, export, or delete your information. Local data is
          yours to clear in your browser at any time. For synced data, email us
          at the address below and we will export or delete it. We keep synced
          data until you ask us to remove it or you close your account.
        </p>
      </section>

      <section>
        <h2>Children</h2>
        <p>Aevum is not intended for anyone under 13.</p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          If we change this policy we will update the effective date above, and
          tell signed-in users about material changes before they apply.
        </p>
      </section>

      <Contact />
    </LegalPage>
  );
}
