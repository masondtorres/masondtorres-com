import { ImageResponse } from "next/og";
export function GET() {
  return new ImageResponse(
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"70px 82px",background:"#1d392a",color:"#fafcf8"}}>
      <div style={{fontSize:34,fontWeight:700,color:"#c7ddc9"}}>Mason Torres</div>
      <div style={{fontSize:77,fontWeight:700,maxWidth:970,lineHeight:1.04}}>East Tennessee Rental Properties</div>
      <div style={{fontSize:28,color:"#dce7d9"}}>Sevierville and nearby communities · masondtorres.com</div>
    </div>, {width:1200,height:630});
}
