import Link from "next/link"

const navBar = ():JSX.IntrinsicElements => {
  return (
    <div>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/blog">Blog</Link>
    </div>
  )
}

export default navBar
