import styles from "../styles/title.module.css";
import Image from "next/image";

export default function Page() {
  return (
    <div>
      <h1 className={styles.title}>Hello from Image Page</h1>

      {/* Flex container for images */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "5px",
          margin:"10px",
          flexWrap: "wrap", // optional: allows wrapping on smaller screens
          marginTop: "20px",
        }}
      >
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
