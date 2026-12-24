import InvoiceMaker from "@/components/InvoiceMaker";
import {invoiceCopy} from "@/lib/invoice-copy";
const base="https://masondtorres.com";
const canonical={en:base+"/tools/invoice",es:base+"/es/tools/invoice"};
export function invoiceMetadata(locale){
 const c=invoiceCopy[locale], title=c.title+" | Mason Torres";
 return {title:{absolute:title},description:c.meta,alternates:{canonical:canonical[locale],languages:{en:canonical.en,es:canonical.es,"x-default":canonical.en}},openGraph:{title,description:c.meta,url:canonical[locale],type:"website",images:["/opengraph-image"]},twitter:{card:"summary_large_image",title,description:c.meta,images:["/opengraph-image"]}};
}
export default function InvoicePage({locale}){
 const c=invoiceCopy[locale];
 return <div className="invoice-page"><div className="shell">
 <section className="invoice-intro"><a href={locale==="es"?"/es#tools":"/#tools"}>{c.back}</a><h1>{c.title}</h1><p>{c.intro}</p></section>
 <InvoiceMaker locale={locale}/>
 </div></div>;
}
