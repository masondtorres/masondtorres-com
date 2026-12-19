import InvestorHome, { investorMetadata } from "@/components/InvestorHome";
export const metadata = investorMetadata("fr");
export default function Page() { return <InvestorHome locale="fr" />; }
