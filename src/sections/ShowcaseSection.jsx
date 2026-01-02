import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const signalistRef = useRef(null);
  const devRef = useRef(null);
  const jokeRef = useRef(null);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each app showcase
    const cards = [signalistRef.current, devRef.current, jokeRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={signalistRef} className="first-project-wrapper">
            <a href="https://signalist-stock-app-tracker.vercel.app">
              <div className="image-wrapper">
                <img src="/images/project1.png" alt="Signalist Interface" />
              </div>
              <div className="text-content">
                <h2>
                  Track live stock prices, receive personalized alerts, and
                  explore detailed company insights.
                </h2>
                <p className="text-white-50 md:text-xl">
                  An app built with Nextjs, inngest,better auth, shadcn, mongodb
                  for a great full-stack experience
                </p>
              </div>
            </a>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            <a href="https://dev-event-portfolio.vercel.app">
              <div className="project" ref={devRef}>
                <div className="image-wrapper bg-[#FFEFDB]">
                  <img src="/images/project2.png" alt="Dev Event" />
                </div>
                <h2>A Developer Event Platform</h2>
              </div>
            </a>

            <a href="https://ai-joke-generator-risus.vercel.app">
              <div className="project" ref={jokeRef}>
                <div className="image-wrapper bg-[#FFE7EB]">
                  <img src="/images/project3.png" alt="Joke App" />
                </div>
                <h2>An AI Joke Generator App</h2>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
