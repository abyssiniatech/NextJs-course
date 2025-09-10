import { Albert_Sans } from "next/font/google";
import { Bokor } from "next/font/google";
const newFonts = Albert_Sans({subsets:['latin'],weight:['400','700']})
const bokorFont =Bokor({weight:['400'],subsets:['latin']})
export default function page(){
    return(
        <div style={{margin:'50px', backgroundColor:'lightgrey', padding:'20px'}}>
        <div style={{backgroundColor:"teal",color:"white",borderRadius:"20px",padding:'20px'}} className={`  ${newFonts.className}`}>
              <h1>Albert sans font</h1>
                <p>Hello these is the amazing font course in next js 15 and also how to use fonts in next js app ..... Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officiis, porro molestias nostrum libero aperiam perspiciatis rem, similique obcaecati, magni neque repudiandae eligendi eius consequuntur iste nulla ea facere impedit debitis?</p>
            
            </div>
            <div style={{backgroundColor:"pink",color:"white",borderRadius:"20px",padding:"20px",marginTop:"20px"}} className={` ${bokorFont.className}`}>
                <h1>Boker font</h1>
                <p>Hello these is the amazing font course in next js 15 and also how to use fonts in next js app ..... Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima cupiditate rerum quidem. Aperiam expedita a ea omnis reprehenderit enim delectus, quia distinctio natus dolor, quos commodi, ad doloremque maxime rerum!</p>
            </div>
        </div>
    )
}