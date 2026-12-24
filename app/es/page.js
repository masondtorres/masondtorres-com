import BusinessHome, { businessMetadata } from "@/components/BusinessHome";
export const metadata = businessMetadata("es");
export default function Page() { return <BusinessHome locale="es" />; }
