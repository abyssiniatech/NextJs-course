
import Link from "next/link"

const page = ()=>{
  return(
      <div>
        <Link href="/">Home</Link>      
          <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href = "/blog">Blog </Link>
        <Link href="/product">Product</Link>
        <Link href="/images">Images</Link>

            <h1>Home page</h1>

      </div>
  )
}


export default page