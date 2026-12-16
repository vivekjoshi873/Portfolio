import { existsSync } from "node:fs";
import path from "node:path";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Banner } from "@/components/sections/Banner";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { ProfileRow } from "@/components/sections/ProfileRow";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { profile } from "@/data/profile";

export default function Home() {
  const hasAvatar = existsSync(path.join(process.cwd(), "public", profile.avatar.slice(1)));

  return (
    <>
      <Navbar />
      <main>
        <Banner />
        <ProfileRow hasAvatar={hasAvatar} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
