import PolicyPage, { policyMetadata } from "@/components/policies/PolicyPage";
import { getPolicy } from "@/data/policies";

const policy = getPolicy("refund-policy");

export const metadata = policyMetadata(policy);

export default function Page() {
  return <PolicyPage policy={policy} />;
}
