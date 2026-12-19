import InvestorHome, { investorMetadata } from "@/components/InvestorHome";
export const metadata = investorMetadata("pt-br");
export default function Page() { return <InvestorHome locale="pt-br" />; }
