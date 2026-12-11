import type { Metadata } from "next";
import { LegalPage, H2, UL, Mail, COMPANY_NAME } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | AFCL",
  description:
    "How AFCL (Afri Food Connect & Logistics) collects, uses, shares and protects your personal data.",
  alternates: { canonical: "/privacy" },
};

const B = "text-[#0f3d2b]";

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="10 December 2026">
      <p>
        {COMPANY_NAME} (&quot;AFCL&quot;, &quot;we&quot;, &quot;us&quot;) is a
        private company registered in Nigeria (RC 9258113). Our registered
        address is No. 3, First ECWA Church, Luwuna Kurama, Lere, Kaduna State,
        Nigeria.
      </p>
      <p>
        We run an online farm-to-table marketplace and delivery service through
        our Android app, our web app (app.afrifoodconnect.com) and our website
        (www.afrifoodconnect.com), together the &quot;Service&quot;. Farmers and
        food producers list produce, buyers order it, and registered drivers
        deliver it.
      </p>
      <p>
        This policy explains what personal data we collect, why we use it, who
        we share it with, how long we keep it, and what rights you have. AFCL is
        the data controller for the data described here. We follow the Nigeria
        Data Protection Act 2023 (&quot;NDPA&quot;). By creating an account or
        using AFCL you confirm that you have read this policy.
      </p>

      <H2>1. What data we collect</H2>
      <p className={`font-semibold ${B}`}>All users</p>
      <UL>
        <li>
          Name, email address, phone number, address, profile photo and role
          (buyer, farmer or driver).
        </li>
        <li>Your password, which we store in hashed form and cannot read.</li>
        <li>
          Messages you send in order chats, price negotiations and support
          tickets, and the notifications we send you.
        </li>
        <li>
          Technical data: your phone&apos;s notification token, device type,
          language, login times and IP address.
        </li>
      </UL>
      <p className={`font-semibold ${B}`}>Buyers, farmers and sellers</p>
      <UL>
        <li>
          Delivery address, pickup location and product location, and the map
          location they correspond to. We use your typed address to place the
          delivery pin. We use your device&apos;s GPS only if you choose to
          share it.
        </li>
        <li>
          Order history, amounts, payment references, wallet balance, refunds
          and payout requests.
        </li>
        <li>Product photos and videos, and reviews you write.</li>
      </UL>
      <p className={`font-semibold ${B}`}>Drivers</p>
      <p>Before a driver can accept jobs we check who they are. We collect:</p>
      <UL>
        <li>
          Government ID type and number (NIN), driver&apos;s licence number and
          expiry date.
        </li>
        <li>A photo of your ID and licence, and a live selfie.</li>
        <li>
          Vehicle type, plate number, and ownership and insurance details.
        </li>
        <li>
          Your live location while you have an active delivery, including when
          the app is in the background. The buyer sees it and so does AFCL. A
          notification shows on your phone while this is happening, and
          sharing stops when you have no active delivery. We also keep delivery
          proof photos.
        </li>
      </UL>
      <p>
        Your ID details and selfie are <strong>sensitive personal data</strong>.
        We compare the selfie with your ID photo to confirm you are the ID
        holder. We limit access to a few authorised staff.
      </p>
      <p className={`font-semibold ${B}`}>People who receive a parcel</p>
      <p>
        When a user sends a parcel, they give us the recipient&apos;s name,
        phone number and address. If you are a recipient, we use these details
        only to deliver that parcel.
      </p>
      <p className={`font-semibold ${B}`}>Payment card data</p>
      <p>
        Card and bank details are entered on our payment provider&apos;s page.
        We do not see or store card numbers.
      </p>

      <H2>2. Why we use your data and our legal basis</H2>
      <p>
        The NDPA lets us use personal data only where we have a lawful reason.
        These are ours:
      </p>
      <UL>
        <li>
          <strong className={B}>Create and run your account</strong> (identity
          and contact data). Basis: contract.
        </li>
        <li>
          <strong className={B}>
            Process orders, payments, refunds, wallet and payouts
          </strong>{" "}
          (order and payment data). Basis: contract, and legal obligation for
          tax and accounting records.
        </li>
        <li>
          <strong className={B}>Deliver orders and show live tracking</strong>{" "}
          (addresses, driver location, delivery proof). Basis: contract, and
          your consent for location sharing.
        </li>
        <li>
          <strong className={B}>Check driver identity and licence</strong> (ID,
          licence, selfie, vehicle details). Basis: your consent, and our
          legitimate interest in keeping buyers and sellers safe.
        </li>
        <li>
          <strong className={B}>
            Send order updates, phone alerts and emails
          </strong>{" "}
          (contact data, notification token). Basis: contract and legitimate
          interest. Push notifications are sent only if you allow them.
        </li>
        <li>
          <strong className={B}>Give support and settle disputes</strong>{" "}
          (messages, tickets, order records). Basis: contract and legitimate
          interest.
        </li>
        <li>
          <strong className={B}>
            Keep the platform secure and investigate fraud or abuse
          </strong>{" "}
          (login times, IP address, audit logs). Basis: legitimate interest and
          legal obligation.
        </li>
      </UL>
      <p>
        Where we rely on your consent you can withdraw it at any time (see
        section 7). Withdrawing does not affect what we did before. We do{" "}
        <strong>not</strong> sell your personal data, show third-party
        advertising, or profile you for marketing.
      </p>

      <H2>3. Who we share your data with</H2>
      <p>We share data only as needed to run AFCL.</p>
      <UL>
        <li>
          <strong className={B}>Other users:</strong> a buyer sees the
          seller&apos;s name and pickup location, and the driver&apos;s name,
          vehicle and live position during a delivery. A seller sees the
          buyer&apos;s name and delivery details for their order. A driver sees
          the pickup and delivery addresses and the contact number needed to
          complete jobs they accept.
        </li>
        <li>
          <strong className={B}>Service providers</strong> that process data
          for us and may use it only to provide their service: MongoDB Atlas
          (database hosting), Render (backend hosting), Cloudinary (photo, video
          and document storage), Paystack (online payments), Brevo (email),
          Expo and Google Firebase Cloud Messaging (phone alerts), Google Maps
          (maps, routes and address search), and Cloudflare and Vercel (hosting
          of our web app and website). Our demo videos are hosted on Facebook
          (Meta). Facebook&apos;s player loads only if you press play, and then
          Meta may collect data under its own policy. We plan to add Dojah for automated checks
          of driver NIN, licence and selfie, and will update this list before
          we do.
        </li>
        <li>
          <strong className={B}>Authorities</strong> where the law requires it,
          or to protect people and property.
        </li>
        <li>
          <strong className={B}>A new owner</strong> if AFCL is sold or merged,
          who must follow this policy.
        </li>
      </UL>

      <H2>4. Transfers outside Nigeria</H2>
      <p>
        Some providers store or process data on servers outside Nigeria,
        including in India (where our database is hosted), the United States
        and the European Union. We send data abroad only where the country
        gives adequate protection, or we have safeguards such as the
        provider&apos;s data processing terms, encryption and limited access.
        Driver ID documents and selfies are the most sensitive and are kept in
        restricted storage.
      </p>

      <H2>5. How long we keep your data</H2>
      <UL>
        <li>
          <strong className={B}>Account data:</strong> while your account is
          open, and for 12 months after you close it.
        </li>
        <li>
          <strong className={B}>Order, payment and wallet records:</strong> 6
          years, because tax and accounting rules require it.
        </li>
        <li>
          <strong className={B}>Driver ID documents and selfies:</strong> while
          the driver account is active, and deleted within 12 months after it
          closes or is rejected, unless a dispute or the law requires us to keep
          them longer.
        </li>
        <li>
          <strong className={B}>Chats and support tickets:</strong> 24 months
          after they end.
        </li>
        <li>
          <strong className={B}>Security and audit logs:</strong> 24 months.
        </li>
      </UL>
      <p>
        When the time is up we delete the data or remove anything that
        identifies you. You can ask us to delete your account on our Delete
        account page.
      </p>

      <H2>6. How we protect your data</H2>
      <p>
        Passwords are stored hashed. Sessions use signed tokens. Traffic is
        encrypted in transit. Staff see only the screens their department
        needs, accounts lock after repeated wrong passwords, and every admin
        action is recorded in an audit log. No system is completely secure. If
        a breach puts your rights at risk, we will tell you and the Nigeria Data
        Protection Commission (NDPC) within the time the law requires.
      </p>

      <H2>7. Your rights</H2>
      <p>Under the NDPA you may:</p>
      <UL>
        <li>ask for a copy of the data we hold about you;</li>
        <li>ask us to correct data that is wrong or incomplete;</li>
        <li>ask us to delete your data, where we no longer need it;</li>
        <li>object to, or ask us to restrict, how we use your data;</li>
        <li>receive your data in a portable format;</li>
        <li>withdraw your consent at any time, such as for location sharing;</li>
        <li>
          not be subject to a decision made only by automated means that
          significantly affects you. We do not currently make such decisions.
        </li>
      </UL>
      <p>
        To use a right, email <Mail />. We may ask you to prove who you are, and
        we will reply within 30 days. Some data we must keep by law, and we will
        tell you if so.
      </p>

      <H2>8. Children</H2>
      <p>
        The Service is for people aged 18 and over. We do not knowingly collect
        data from children. If you think a child has an account, contact <Mail />{" "}
        and we will delete it.
      </p>

      <H2>9. Complaints</H2>
      <p>
        If you are unhappy with how we handle your data, contact us first at{" "}
        <Mail />. You also have the right to complain to the Nigeria Data
        Protection Commission (NDPC) at ndpc.gov.ng.
      </p>

      <H2>10. Changes to this policy</H2>
      <p>
        We may update this policy. We will post the new version here with a new
        date and, for important changes, tell you in the app or by email.
      </p>

      <H2>11. Contact us</H2>
      <p>
        <strong className={B}>Data Protection Officer:</strong> Melchizedek Lot
        <br />
        <strong className={B}>Company:</strong> {COMPANY_NAME}
        <br />
        <strong className={B}>Address:</strong> No. 3, First ECWA Church,
        Luwuna Kurama, Lere, Kaduna State, Nigeria
        <br />
        <strong className={B}>Email:</strong> <Mail />
      </p>
    </LegalPage>
  );
}
