import { useState } from 'react'
import './App.css'
import CardSwap, { Card } from './CardSwap'
import BlobCursor from './BlobCursor';
import Aurora from './Aurora';
import ScrollStack, { ScrollStackItem } from './ScrollStack'
import SplitText from "./SplitText";
import ProfileCard from './ProfileCard'
import avatar from './assets/react.svg';
import LogoLoop from './LogoLoop';
import StarBorder from './StarBorder'
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiHtml5,
  SiCss3,
  SiPrisma,
  SiPandas,
  SiGithub
} from 'react-icons/si';
import BlurText from "./BlurText";
import SpotlightCard from './SpotlightCard';
function App() {
  const [show, setShow] = useState(false)
  const techLogos = [
    { node: <SiReact />, title: "React", href: "https://react.dev" },
    { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
    { node: <SiPython />, title: "Python", href: "https://www.python.org" },
    { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
    { node: <SiExpress />, title: "Express.js", href: "https://expressjs.com" },
    { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com" },
    { node: <SiMysql />, title: "MySQL", href: "https://www.mysql.com" },
    { node: <SiHtml5 />, title: "HTML5", href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { node: <SiCss3 />, title: "CSS3", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    { node: <SiPrisma />, title: "Prisma", href: "https://www.prisma.io" },
    { node: <SiPandas />, title: "Pandas", href: "https://pandas.pydata.org" },
  ];

  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };


  return (
    <>
      <Aurora
        colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
        blend={0.5}
        amplitude={1.0}
        speed={0.5}
      >
        <SplitText
          text="Want To Know"
          className="text-2xl font-semibold text-center"
          delay={100}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
          onLetterAnimationComplete={handleAnimationComplete}
          tag="h1"
        />
        <div className="profile-swap-row" style={{ zIndex: 10, marginBottom: '10rem' }}>
          <ProfileCard
            name="Deepesh Dey"
            title={show ? "Full-Stack Developer with strong backend expertise and solid grasp of Data Structures & Algorithms. Experienced in scalable web and AI-integrated projects using React, Node.js, and Python. Passionate about open-source development, competitive programming, and building meaningful digital experiences." : "2nd Year B-Tech Student"}
            handle="deepesh_dey"
            status="Online"
            contactText="Click Me"
            avatarUrl={show ? "" : '/main_avatar.jpg'}
            showUserInfo={true}
            enableTilt={true}
            enableMobileTilt={false}
            onContactClick={() => setShow(!show)}
            titleAsParagraph={show}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'left',
              alignItems: 'center',
              width: '100%',

              fontSize: '100px',
              fontWeight: 600,
              textAlign: 'center'
            }}
          >

            <div style={{ margin: 0, marginBottom: 0, padding: 0, lineHeight: 1 }}>
              <BlurText
                text="Who Am I?"
                delay={150}
                animateBy="words"
                direction="top"
                onAnimationComplete={handleAnimationComplete}
                className="mb-0"
              />
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'left',
            alignItems: 'start',
            width: '100%',
            marginTop: '5rem',
            marginLeft: '8rem',
            marginBottom: '2rem',
            fontSize: '100px',
            fontWeight: 600,
            textAlign: 'center'
          }}
        >
          <BlurText
            text="Ongoing Projects"
            delay={150}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
          />
        </div>

        <div>
          <section className="cardswap-wrapper">

            <CardSwap
              cardDistance={60}
              verticalDistance={70}
              delay={5000}
              pauseOnHover={true}
            >
              <Card>
                <img
                  src="/landy-mockup.png"
                  alt="Landy - PropTech Platform"
                  className="card-project-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <h1 className="card-project-title">Landy Portal</h1>
                <p className="card-project-description">A Full-Cycle "PropTech" Ecosystem</p>
                <p className="card-project-description">
                  A comprehensive platform for property discovery and management. Features a 6-digit Property Code system for instant tenant-landlord linking,
                  maintenance Kanban boards, real-time chat, and automated rent collection via Stripe.
                </p>
                <div className="card-project-tech">
                  <span className="card-tech-badge">Next.js + TS</span>
                  <span className="card-tech-badge">PostgreSQL</span>
                  <span className="card-tech-badge">Clerk RBAC</span>
                  <span className="card-tech-badge">Stripe + Pusher</span>
                </div>
              </Card>
              <Card>
                <img
                  src="/dataset-marketplace.png"
                  alt="Dataset Selling Platform"
                  className="card-project-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <h2 className="card-project-title">DataStream Marketplace</h2>
                <p className="card-project-description">Premium Dataset E-commerce</p>
                <p className="card-project-description">
                  A specialized marketplace for high-quality datasets. Features advanced metadata for AI training,
                  secure downloads, and an integrated Stripe payment system for seamless data acquisition.
                </p>
                <div className="card-project-tech">
                  <span className="card-tech-badge">E-commerce</span>
                  <span className="card-tech-badge">Marketplace</span>
                  <span className="card-tech-badge">Next.js</span>
                  <span className="card-tech-badge">Stripe</span>
                </div>
              </Card>
            </CardSwap>
          </section>

        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'left',
            alignItems: 'start',
            width: '100%',
            marginTop: '10rem',
            marginLeft: '8rem',
            marginBottom: '0rem',
            fontSize: '100px',
            fontWeight: 600,
            textAlign: 'center'
          }}
        >
          <BlurText
            text="My Projects"
            delay={150}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
          />
        </div>

        <ScrollStack useWindowScroll={true}>
          <ScrollStackItem>
            <div className="project-card">
              <img
                src="/Schedulify.png"
                alt="Schedulify"
                className="project-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop';
                  e.target.alt = 'Project placeholder';
                }}
              />
              <div className="project-content">
                <h2 className="project-title">Schedulify</h2>
                <p className="project-description">
                  Built an AI-powered timetable generator to create clash-free schedules while optimizing faculty workload and room usage.
                  Integrated a scalable full-stack system with AI optimization and heuristic fallback for reliable timetable generation.
                  Implemented secure authentication, real-time conflict detection, approval workflows, and professional PDF export features.
                </p>
                <div className="project-tech">
                  <span className="tech-badge">React (Vite)</span>
                  <span className="tech-badge">Node.js (Express)</span>
                  <span className="tech-badge">MySQL (TiDB)</span>
                  <span className="tech-badge">Prisma</span>
                  <span className="tech-badge">Google Gemini 1.5 Flash</span>
                  <span className="tech-badge">Zustand</span>
                  <span className="tech-badge">Tailwind CSS</span>
                  <span className="tech-badge">jsPDF</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com/deepesh224-ux/Optimized-Class-Timetable-Generator" target="_blank" rel="noopener noreferrer" className="project-link">
                    <SiGithub size={20} /> GitHub
                  </a>
                  <a href="https://optimized-timetable-frontend.vercel.app" target="_blank" rel="noopener noreferrer" className="project-link">
                    🔗 Demo
                  </a>
                </div>
              </div>
            </div>
          </ScrollStackItem>
          <ScrollStackItem>
            <div className="project-card">
              <img
                src="/linkedin-scraper.png"
                alt="LinkedIn Scraper Project - Companies Owner/Founder/CEO LinkedIn Scraper"
                className="project-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  console.warn('LinkedIn Scraper image not found. Please add linkedin-scraper.png to the public folder.');
                }}
              />
              <div className="project-content">
                <h2 className="project-title">LinkedIn Scraper</h2>
                <p className="project-description">
                  Built an automation tool to identify company decision-makers on LinkedIn.
                  Implemented AI-based evaluation to rank executive profiles for accuracy.
                  Developed scraper pipelines and enriched 7K+ records using Python.
                </p>
                <div className="project-tech">
                  <span className="tech-badge">Python</span>
                  <span className="tech-badge">Requests</span>
                  <span className="tech-badge">Pandas</span>
                  <span className="tech-badge">Serper.dev API</span>
                  <span className="tech-badge">GPT API</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com/deepesh224-ux/Companies-Owner-Founder-CEO-Linkedin-Scraper" target="_blank" rel="noopener noreferrer" className="project-link">
                    <SiGithub size={20} /> GitHub
                  </a>
                  <a href="https://companies-owner-founder-ceo-linkedin-scraper-h6b6pmskfplytpcc5.streamlit.app" target="_blank" rel="noopener noreferrer" className="project-link">
                    🔗 Demo
                  </a>
                </div>
              </div>
            </div>
          </ScrollStackItem>
          <ScrollStackItem>
            <div className="project-card">
              <img
                src="/project-motivation-wall.jpg"
                alt="Motivation Wall Project"
                className="project-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop';
                  e.target.alt = 'Project placeholder';
                }}
              />
              <div className="project-content">
                <h2 className="project-title">Motivation Wall</h2>
                <p className="project-description">
                  Developed a responsive web app providing a clean, distraction-free space for motivational quotes and affirmations.
                  Designed an intuitive UI using React and Tailwind to enhance daily positivity and engagement.
                  Implemented local storage to maintain user quotes and daily entries offline.
                </p>
                <div className="project-tech">
                  <span className="tech-badge">React</span>
                  <span className="tech-badge">JavaScript</span>
                  <span className="tech-badge">Tailwind CSS</span>
                  <span className="tech-badge">Local Storage</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com/deepesh224-ux/Motivation-Wall.git" target="_blank" rel="noopener noreferrer" className="project-link">
                    <SiGithub size={20} /> GitHub
                  </a>
                  <a href="https://motivation-wall-mizerrkf4-deepeshs-projects-9afe721e.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link">
                    🔗 Demo
                  </a>
                </div>
              </div>
            </div>
          </ScrollStackItem>
          <ScrollStackItem>
            <div className="project-card">
              <img
                src="/project-endless-runner.jpg"
                alt="Endless Runner Game Project"
                className="project-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop';
                  e.target.alt = 'Project placeholder';
                }}
              />
              <div className="project-content">
                <h2 className="project-title">Endless Runner Game</h2>
                <p className="project-description">
                  Created an interactive endless runner game to raise awareness about urban waste management.
                  Designed engaging gameplay with obstacle mechanics representing garbage buildup in cities.
                  Built game environment and logic using Unity and C#, focusing on visual storytelling and education.
                </p>
                <div className="project-tech">
                  <span className="tech-badge">Unity</span>
                  <span className="tech-badge">C#</span>
                  <span className="tech-badge">2D Game Development</span>
                  <span className="tech-badge">Game Physics</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com/deepesh224-ux/Endless-game.git" target="_blank" rel="noopener noreferrer" className="project-link">
                    <SiGithub size={20} /> GitHub
                  </a>
                  <a href="https://deepesh22.itch.io/2d-endless-game1" target="_blank" rel="noopener noreferrer" className="project-link">
                    🔗 Demo
                  </a>
                </div>
              </div>
            </div>
          </ScrollStackItem>
        </ScrollStack>
        <div
          style={{
            display: 'flex',
            justifyContent: 'left',
            alignItems: 'start',
            width: '100%',
            marginTop: '1rem',
            marginLeft: '8rem',
            marginBottom: '0rem',
            fontSize: '100px',
            fontWeight: 600,
            textAlign: 'center'
          }}
        >
          <BlurText
            text="Achievements"
            delay={150}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
          />
        </div>
        <div style={{
          width: '100%',
          maxWidth: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: '7rem',
          flexWrap: 'wrap',
          padding: '0 1rem',
          boxSizing: 'border-box'
        }}>
          <div style={{ flex: '1', minWidth: '280px', maxWidth: '350px', width: '100%' }}>
            <SpotlightCard>
              <div className="spotlight-card-content">
                <img
                  src="/competitive-programming.png"
                  alt="Competitive Programming Achievement"
                  className="spotlight-card-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    console.warn('Competitive Programming image not found. Please add competitive-programming.png to the public folder.');
                  }}
                />
                <div className="spotlight-card-text">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: '100%',
                      marginBottom: '1rem',
                      fontSize: '28px',
                      fontWeight: 600,
                      textAlign: 'center'
                    }}
                  >
                    <BlurText
                      text="Competitive Programming"
                      delay={150}
                      animateBy="words"
                      direction="top"
                      onAnimationComplete={handleAnimationComplete}
                    />
                  </div>
                  <h3 className="spotlight-card-title">2nd Place - IIT Kanpur</h3>
                  <p className="spotlight-card-description">
                    Secured 2nd place in a global programming contest organized by Techkriti, IIT Kanpur.
                    Demonstrated strong problem-solving skills and algorithmic thinking in competitive programming.
                  </p>
                  <p className="spotlight-card-details">
                    <strong>Contest:</strong> Techkriti Programming Contest<br />
                    <strong>Date:</strong> March 2025<br />
                    <strong>Rank:</strong> 2nd Place (Global)
                  </p>
                  <a href="https://drive.google.com/file/d/1SY30mBygtDz76NondlhXj58e0JY6cMbs/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="spotlight-card-link">
                    View Certificate →
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>
          <div style={{ flex: '1', minWidth: '280px', maxWidth: '350px', width: '100%' }}>
            <SpotlightCard>
              <div className="spotlight-card-content">
                <img
                  src="/open-source-contribution.png"
                  alt="Open Source Contribution"
                  className="spotlight-card-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    console.warn('Open Source Contribution image not found. Please add open-source-contribution.png to the public folder.');
                  }}
                />
                <div className="spotlight-card-text">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: '100%',
                      marginBottom: '1rem',
                      fontSize: '28px',
                      fontWeight: 600,
                      textAlign: 'center'
                    }}
                  >
                    <BlurText
                      text="Open Source Contributor"
                      delay={150}
                      animateBy="words"
                      direction="top"
                      onAnimationComplete={handleAnimationComplete}
                    />
                  </div>
                  <h3 className="spotlight-card-title">Open Code Chicago</h3>
                  <p className="spotlight-card-description">
                    Contributed backend logic, REST API routes, and database queries for the CoreX open-source project.
                    Optimized performance and ensured clean, well-documented code aligned with project standards.
                  </p>
                  <p className="spotlight-card-details">
                    <strong>Organization:</strong> Open Code Chicago<br />
                    <strong>Date:</strong> October 2025<br />
                    <strong>Skills:</strong> Node.js, Express.js, MongoDB, REST API
                  </p>
                  <a href="https://www.holopin.io/userbadge/cmhbh4mmf000nl704x9q8ep2y" target="_blank" rel="noopener noreferrer" className="spotlight-card-link">
                    <SiGithub size={18} /> View Contribution →
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>

        </div>




        <div style={{ height: '200px', position: 'relative', overflow: 'hidden' }}>
          {/* Basic horizontal loop */}
          <LogoLoop
            logos={techLogos}
            speed={120}
            direction="left"
            logoHeight={48}
            gap={40}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor="rgba(23, 13, 39, 1)"
            ariaLabel="Technology partners"
          />

          {/* Vertical loop with deceleration on hover */}

        </div>
      </Aurora>
    </>
  )
}

export default App
