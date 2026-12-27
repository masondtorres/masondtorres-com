const base="https://masondtorres.com";
export default function sitemap(){
 const alternates={languages:{en:base+"/",es:base+"/es","x-default":base+"/"}};
 const invoiceAlternates={languages:{en:base+"/tools/invoice",es:base+"/es/tools/invoice","x-default":base+"/tools/invoice"}};
 return [{url:base+"/",alternates},{url:base+"/es",alternates},{url:base+"/tools/invoice",alternates:invoiceAlternates},{url:base+"/es/tools/invoice",alternates:invoiceAlternates},...["/websites","/contact","/privacy","/memory-keeper"].map(path=>({url:base+path}))];
}
