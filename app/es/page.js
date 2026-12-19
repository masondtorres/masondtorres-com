import InvestorHome, { investorMetadata } from "@/components/InvestorHome";
export const metadata = investorMetadata("es");
export default function Page() { return <InvestorHome locale="es" />; }
