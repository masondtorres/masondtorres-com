import Link from "next/link";
const base="https://masondtorres.com";
export const metadata={
  title:"Privacidad",
  description:"Información sobre la privacidad y las herramientas gratuitas de masondtorres.com.",
  alternates:{canonical:base+"/es/privacy",languages:{en:base+"/privacy",es:base+"/es/privacy","x-default":base+"/privacy"}},
  openGraph:{title:"Privacidad",description:"Información sobre la privacidad y las herramientas gratuitas de masondtorres.com.",url:base+"/es/privacy",locale:"es"}
};
export default function Page(){
  return (
    <section className="shell section prose-page">
      <h1>Privacidad</h1>
      <p>Este sitio no requiere una cuenta ni acepta pagos. Las calculadoras para pequeños negocios y el generador de facturas funcionan en tu navegador. Estas herramientas no guardan ni envían los datos que ingresas. Guarda tu propia copia de la factura antes de salir de la página o borrar los datos. Si se añade un formulario de solicitudes más adelante, actualizaremos esta página antes de publicarlo.</p>
      <p>Memory Keeper guarda historias, oraciones, fotos y grabaciones localmente en este navegador. No es un servicio de almacenamiento cifrado en la nube. Cualquier persona con acceso a este perfil del navegador podría leer las entradas. Exporta una copia de seguridad privada antes de cambiar de dispositivo o borrar los datos del navegador. El alojamiento web puede procesar información técnica, como la dirección IP y detalles del navegador.</p>
      <p>Los enlaces a Amazon y otros sitios externos abren páginas de terceros sujetas a sus propias políticas de privacidad y condiciones.</p>
      <p><Link href="/privacy" lang="en" hrefLang="en">Read this page in English</Link></p>
    </section>
  );
}
