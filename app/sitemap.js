const base="https://masondtorres.com";
export default function sitemap(){
 const alternates={languages:{en:base+"/",es:base+"/es","x-default":base+"/"}};
 const invoiceAlternates={languages:{en:base+"/tools/invoice",es:base+"/es/tools/invoice","x-default":base+"/tools/invoice"}};
 const privacyAlternates={languages:{en:base+"/privacy",es:base+"/es/privacy","x-default":base+"/privacy"}};
 return [{url:base+"/",alternates},{url:base+"/es",alternates},{url:base+"/tools/invoice",alternates:invoiceAlternates},{url:base+"/es/tools/invoice",alternates:invoiceAlternates},{url:base+"/privacy",alternates:privacyAlternates},{url:base+"/es/privacy",alternates:privacyAlternates},...["/websites","/contact","/memory-keeper"].map(path=>({url:base+path}))];
}
