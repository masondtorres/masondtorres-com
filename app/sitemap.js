const base="https://masondtorres.com";
export default function sitemap(){
 const alternates={languages:{en:base+"/",es:base+"/es","x-default":base+"/"}};
 return [{url:base+"/",alternates},{url:base+"/es",alternates},...["/websites","/contact","/privacy"].map(path=>({url:base+path}))];
}
