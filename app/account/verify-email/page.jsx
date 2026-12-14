import AccountBanner from "@/components/account/AccountBanner";
import VerifyEmailStatus from "@/components/account/VerifyEmailStatus";

// The one-time token is in the link's #fragment and is read only in the browser.
export const metadata = {
  title: "Confirm Email | Tripophile",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function VerifyEmailPage() {
  return (
    <>
      <AccountBanner eyebrow="My account" title="Confirm your" accent="email." />
      <div className="bg-[#F7F9F6] py-12 lg:py-16">
        <div className="mx-auto max-w-xl px-5 sm:px-8">
          <VerifyEmailStatus />
        </div>
      </div>
    </>
  );
}
