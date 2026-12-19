import InvestorHome, { investorMetadata } from "@/components/InvestorHome";
export const metadata = investorMetadata("de");
export default function Page() { return <InvestorHome locale="de" />; }
