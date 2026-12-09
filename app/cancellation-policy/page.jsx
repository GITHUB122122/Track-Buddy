import PolicyPage, { policyMetadata } from "@/components/policies/PolicyPage";
import { getPolicy } from "@/data/policies";

const policy = getPolicy("cancellation-policy");

export const metadata = policyMetadata(policy);

export default function Page() {
  return <PolicyPage policy={policy} />;
}
