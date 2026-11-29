import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

export const LOGO_URL =
  "https://res.cloudinary.com/djhgkdqwl/image/upload/v1795605890/Neon_AX_Developer_Portrait_Avatar_nmffy2.png";

const Navbar = () => {
  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.2,
      speed: 1,
      effects: true,
      smoothTouch: 0.1,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");
    const handlers: Array<{ el: HTMLAnchorElement; fn: (e: MouseEvent) => void }> = [];

    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      const fn = (e: MouseEvent) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const section = element.getAttribute("data-href");
          if (section && smoother) {
            smoother.scrollTo(section, true, "top top");
          }
        }
      };
      element.addEventListener("click", fn);
      handlers.push({ el: element, fn });
    });

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollSmoother.refresh(true);
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      handlers.forEach(({ el, fn }) => el.removeEventListener("click", fn));
      smoother?.kill();
    };
  }, []);

  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          <img src={LOGO_URL} alt="Abhi Logo" className="navbar-logo-img" />
          <span>ABHI</span>
        </a>
        <a
          href="mailto:abhixofficial01@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          abhixofficial01@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
