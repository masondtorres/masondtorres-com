import BusinessHome, { businessMetadata } from "@/components/BusinessHome";
export const metadata = businessMetadata("en");
export default function Page() { return <BusinessHome locale="en" />; }
