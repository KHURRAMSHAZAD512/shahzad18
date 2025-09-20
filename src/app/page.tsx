import Image from "next/image";

export default function HomePage() {
  return (
    <section>
      <h1>👋 Welcome to My Portfolio</h1>
      <p>I am khurram Shahzad, a web developer learning Next.js.</p>
      <Image 
        src="/khurram.jpg" 
        alt="Profile" 
        width={100} 
        height={100} 
        className="profile-pic"
      />
    </section>
  )
}
