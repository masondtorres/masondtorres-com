import { DocumentShell } from "@/components/DocumentShell";
import { baseMetadata } from "@/lib/site-metadata";
export const metadata = baseMetadata;
export default function Layout({children}) { return <DocumentShell locale="de">{children}</DocumentShell>; }
