import LocalizedHome, { localizedMetadata } from "@/components/LocalizedHome";
export const metadata = localizedMetadata("fr");
export default function Page() { return <LocalizedHome locale="fr" />; }
