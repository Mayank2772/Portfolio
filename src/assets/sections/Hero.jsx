import React from "react";
import Button from "../components/Button";
import { ArrowRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import AnimatedBorderButton from "../components/AnimatedBorderButton";
import Prism from "../components/Prism";

const skills = [
  "C++",
  "Java",
  "JavaScript",
  "Data Structures & Algorithms",
  "Spring Boot",
  "React",
  "Node.js",
  "Express.js",
  "REST APIs",
  "SQL",
  "PostgreSQL",
  "MongoDB",
  "Git",
  "Docker",
];

const Hero = () => {
  return (
    <section
      id="home"
      className="
        relative
        md:min-h-screen
        overflow-hidden
        bg-background
      "
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 w-full h-full">
          <Prism
            animationType="rotate"
            timeScale={0.5}
            height={3.5}
            baseWidth={5.5}
            scale={3.6}
            hueShift={0}
            colorFrequency={1}
            noise={0}
            glow={1}
          />
        </div>
      </div>

      <div
        className="
          absolute
          inset-0
          z-[1]
          bg-gradient-to-b
          from-background/20
          via-background/55
          to-background
        "
      />

      <div
        className="
          absolute
          inset-0
          z-[1]
          bg-[radial-gradient(circle_at_center,transparent_20%,hsl(var(--background)/0.65)_100%)]
        "
      />

      <div
        className="
          relative
          z-10
          container
          mx-auto
          px-5
          sm:px-6
          pt-24
          sm:pt-32
          pb-12
          sm:pb-16
        "
      >
        <div
          className="
            grid
            lg:grid-cols-[1.05fr_0.95fr]
            gap-10
            md:gap-14
            lg:gap-16
            items-center
            md:min-h-[calc(100svh-112px)]
            lg:min-h-[calc(100vh-150px)]
          "
        >
          <div className="space-y-5 md:space-y-8">
            <div className="mobile-profile md:hidden">
              <div>
                <h1 className="mobile-profile-name">
                  Mayank <em>Garg</em>
                </h1>
                <p className="mobile-profile-role">Aspiring software engineer</p>
              </div>
              <div className="mobile-profile-photo">
                <div className="mobile-profile-crop">
                  <img
                    src="/profile-mobile.webp"
                    alt="Mayank Garg"
                    width="480"
                    height="480"
                    className="size-full origin-[50%_14%] scale-[1.45] object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="hidden md:block animate-fade-in">
              <div
                className="
                  inline-flex
                  flex-col
                  sm:flex-row
                  items-stretch
                  sm:items-center
                  w-full
                  sm:w-auto
                  rounded-2xl
                  sm:rounded-full
                  glass
                  border
                  border-white/10
                  backdrop-blur-xl
                  bg-white/[0.03]
                  shadow-[0_0_30px_hsl(var(--primary)/0.06)]
                  overflow-hidden
                "
              >
                <div
                  className="
                    flex
                    items-center
                    gap-3
                    px-4
                    py-2.5
                    sm:px-5
                    sm:py-3
                    text-sm
                    text-primary
                    whitespace-nowrap
                  "
                >
                  <span
                    className="
                      w-2
                      h-2
                      rounded-full
                      bg-primary
                      shadow-[0_0_10px_hsl(var(--primary))]
                      flex-shrink-0
                    "
                  />
                  <span>CS Student</span>
                </div>

                <div className="hidden sm:block w-px my-3 bg-white/10" />
                <div className="sm:hidden h-px mx-5 bg-white/10" />

                <div
                  className="
                    flex
                    items-center
                    gap-3
                    px-4
                    py-2.5
                    sm:px-5
                    sm:py-3
                    text-sm
                    text-primary
                    whitespace-nowrap
                  "
                >
                  <span className="text-primary/60 text-base">⌘</span>
                  <span>Aspiring Software Engineer</span>
                </div>

                <div className="hidden sm:block w-px my-3 bg-white/10" />
                <div className="sm:hidden h-px mx-5 bg-white/10" />

                <div
                  className="
                    flex
                    items-center
                    gap-3
                    px-4
                    py-2.5
                    sm:px-5
                    sm:py-3
                    text-sm
                    text-primary
                    whitespace-nowrap
                  "
                >
                  <span className="text-primary/60">✦</span>
                  <span>Backend Enthusiast</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h1
                className="
                  hidden md:block
                  text-[clamp(2.3rem,10.7vw,2.85rem)]
                  sm:text-5xl
                  md:text-6xl
                  lg:text-7xl
                  xl:text-[5.2rem]
                  font-bold
                  leading-[1.02]
                  tracking-tight
                  animate-fade-in
                  animation-delay-100
                "
              >
                Learning,{" "}
                <span className="text-primary glow-text">building,</span>
                <br />
                and solving problems
                <br />
                <span
                  className="
                    font-serif
                    italic
                    font-normal
                    text-white
                  "
                >
                  through code.
                </span>
              </h1>

              <p
                className="
                  hidden md:block
                  text-base
                  sm:text-lg
                  text-muted-foreground
                  max-w-xl
                  leading-relaxed
                  pt-3
                  animate-fade-in
                  animation-delay-200
                "
              >
                Computer Science student at Thapar University with an interest
                in software engineering, backend development, and
                problem-solving. I enjoy building applications and learning new
                technologies through hands-on projects.
              </p>
              <p className="md:hidden max-w-sm text-base leading-relaxed text-white/75">
                I study computer science at Thapar University and build backend systems and web apps.
              </p>
            </div>

            <div
              className="
                flex
                flex-col
                sm:flex-row
                gap-3
                sm:gap-4
                animate-fade-in
                animation-delay-300
              "
            >
              <a href="#contact" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto">
                  Contact Me
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </a>

              <a href="/Mayank_Garg-Resume.pdf" download className="w-full sm:w-auto">
                <AnimatedBorderButton className="w-full sm:w-auto">
                  <Download className="w-5 h-5" />
                  Download CV
                </AnimatedBorderButton>
              </a>
            </div>

            <div
              className="
                flex
                items-center
                gap-3
                sm:gap-4
                animate-fade-in
                animation-delay-400
              "
            >
              <span className="text-sm text-muted-foreground">Follow Me</span>

              <a
                href="https://github.com/Mayank2772"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex
                  items-center
                  justify-center
                  w-10
                  h-10
                  rounded-full
                  glass
                  border
                  border-white/10
                  text-muted-foreground
                  hover:text-primary
                  hover:bg-primary/10
                  hover:border-primary/30
                  hover:scale-110
                  transition-all
                  duration-300
                "
              >
                <FaGithub className="w-5 h-5" />
              </a>

              <a
                href="https://www.linkedin.com/in/mayank2772/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex
                  items-center
                  justify-center
                  w-10
                  h-10
                  rounded-full
                  glass
                  border
                  border-white/10
                  text-muted-foreground
                  hover:text-primary
                  hover:bg-primary/10
                  hover:border-primary/30
                  hover:scale-110
                  transition-all
                  duration-300
                "
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div
            className="
              relative
              hidden md:flex
              justify-center
              lg:justify-end
              animate-fade-in
              animation-delay-300
            "
          >
            <div
              className="
                absolute
                inset-8
                rounded-[2rem]
                bg-primary/20
                blur-3xl
                opacity-70
                animate-pulse
              "
            />

            <div
              className="
                relative
                w-full
                max-w-[18rem]
                sm:max-w-md
              "
            >
              <div
                className="
                  relative
                  glass
                  rounded-[2rem]
                  p-2
                  border
                  border-white/10
                  backdrop-blur-xl
                  shadow-[0_0_60px_hsl(var(--primary)/0.15)]
                  glow-border
                "
              >
                <img
                  src="/profile-photo.png"
                  alt="Mayank Garg"
                  className="
                    relative
                    w-full
                    aspect-[4/5]
                    object-cover
                    rounded-[1.5rem]
                  "
                />

                <div
                  className="
                    absolute
                    inset-x-2
                    bottom-2
                    h-1/3
                    rounded-b-[1.5rem]
                    bg-gradient-to-t
                    from-black/50
                    to-transparent
                    pointer-events-none
                  "
                />
              </div>

              <div
                className="
                  absolute
                  -top-4
                  -left-3
                  sm:-top-5
                  sm:-left-5
                  glass
                  rounded-2xl
                  px-4
                  py-3
                  border
                  border-white/10
                  backdrop-blur-xl
                  shadow-lg
                  animate-float
                "
              >
                <div className="text-xl font-bold text-primary">3rd Year</div>

                <div className="text-xs text-muted-foreground">CS Student</div>
              </div>

              <div
                className="
                  absolute
                  -bottom-4
                  -right-3
                  sm:-bottom-5
                  sm:-right-5
                  glass
                  rounded-2xl
                  px-4
                  py-3
                  border
                  border-white/10
                  backdrop-blur-xl
                  shadow-lg
                  animate-float
                  animation-delay-500
                "
              >
                <div className="flex items-center gap-2">
                  <span
                    className="
                      w-2.5
                      h-2.5
                      bg-green-500
                      rounded-full
                      animate-pulse
                    "
                  />

                  <span className="text-sm font-medium">
                    Open to Opportunities
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="
            mt-14
            sm:mt-16
            pt-6
            sm:pt-8
            border-t
            border-white/10
            animate-fade-in
            animation-delay-600
          "
        >
          <p
            className="
              text-sm
              text-muted-foreground
              mb-4
              sm:mb-6
              text-center
            "
          >
            Skills & Technologies
          </p>

          <div className="relative overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...skills, ...skills].map((skill, idx) => (
                <div
                  key={idx}
                  className="
                    flex-shrink-0
                    px-8
                  "
                >
                  <span
                    className="
                      text-lg
                      font-semibold
                      text-muted-foreground/50
                      hover:text-primary
                      transition-colors
                      cursor-pointer
                    "
                  >
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
