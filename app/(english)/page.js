import InvestorHome, { investorMetadata } from "@/components/InvestorHome";
export const metadata = investorMetadata("en");
export default function Page() { return <InvestorHome locale="en" />; }
