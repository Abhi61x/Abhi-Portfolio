import { useEffect, useMemo, useState } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { PROJECTS } from "../data/projects";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdArrowOutward } from "react-icons/md";

const CATEGORIES = [
  "All",
  "AI & Automation",
  "AI & 3D",
  "EdTech & SaaS",
  "Full Stack Apps",
  "E-Commerce",
  "Media & Platforms",
];

const Work = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [selectedCategory]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-header-row">
          <div>
            <h2>
              My <span>Work</span>
            </h2>
            <p className="work-subtitle">
              {PROJECTS.length} production systems across AI agents, WebGL 3D,
              EdTech, SaaS &amp; commerce.
            </p>
          </div>
          <div className="work-filters" role="tablist" aria-label="Project categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`work-filter-btn ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category)}
                data-cursor="disable"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="work-grid">
          {filteredProjects.map((project) => (
            <article className="work-card" key={project.id}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.id < 10 ? `0${project.id}` : project.id}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <p className="work-desc">{project.info}</p>
                <div className="work-card-footer">
                  <div className="work-tech-block">
                    <h4>Tools &amp; Stack</h4>
                    <p>{project.tech}</p>
                  </div>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-visit-link"
                    data-cursor="disable"
                  >
                    Live <MdArrowOutward />
                  </a>
                </div>
              </div>
              <WorkImage
                image={project.image}
                alt={project.name}
                link={project.liveUrl}
              />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
