import AccountBanner from "@/components/account/AccountBanner";
import ResetPasswordForm from "@/components/account/ResetPasswordForm";

// The one-time token is in the link's #fragment and is read only in the browser.
export const metadata = {
  title: "Reset Password | Tripophile",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function ResetPasswordPage() {
  return (
    <>
      <AccountBanner eyebrow="My account" title="Reset your" accent="password." />
      <div className="bg-[#F7F9F6] py-12 lg:py-16">
        <div className="mx-auto max-w-xl px-5 sm:px-8">
          <ResetPasswordForm />
        </div>
      </div>
    </>
  );
}
