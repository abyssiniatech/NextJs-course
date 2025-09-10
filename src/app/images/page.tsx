import styles from "../styles/title.module.css";
import Image from "next/image";
export default function Page() {
  return (
    <div>
      <h1 className={styles.title}>Next js  15 </h1>

      {/* Flex container for images */}
      <div className={styles.image}>
        <Image
          src="/surafel.JPG"
          width={150}
          height={150}
          alt="surafel image"
          style={{ borderRadius: "10px" }}
        />
        <Image
          src="/surafel.JPG"
          width={150}
          height={150}
          alt="surafel image"
          style={{ borderRadius: "10px" }}
        />
        <Image
          src="/surafel.JPG"
          width={150}
          height={150}
          alt="surafel image"
          style={{ borderRadius: "10px" }}
        />
        <Image
          src="/surafel.JPG"
          width={150}
          height={150}
          alt="surafel image"
          style={{ borderRadius: "10px" }}
        />
        <Image
          src="/surafel.JPG"
          width={150}
          height={150}
          alt="surafel image"
          style={{ borderRadius: "10px" }}
        />
        <Image
          src="/surafel.JPG"
          width={150}
          height={150}
          alt="surafel image"
          style={{ borderRadius: "10px" }}
        />
        <Image
          src="/surafel.JPG"
          width={150}
          height={150}
          alt="surafel image"
          style={{ borderRadius: "10px" }}
        />
        <Image
          src="/surafel.JPG"
          width={150}
          height={150}
          alt="surafel image"
          style={{ borderRadius: "10px" }}
        />
         <Image
          src="/surafel.JPG"
          width={150}
          height={150}
          alt="surafel image"
          style={{ borderRadius: "10px" }}
        />
         <Image
          src="/surafel.JPG"
          width={150}
          height={150}
          alt="surafel image"
          style={{ borderRadius: "10px" }}
        />
      </div>
    </div>
  );
}
