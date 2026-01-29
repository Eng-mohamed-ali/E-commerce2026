import { useState, useEffect} from 'react'
import Navbar from '../component/navbar.jsx';
import Footer from '../component/footer.jsx';
import CustomFab from '../component/fab.jsx'
import { Settings } from 'lucide-react'





function CountUp({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16); // ~60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}</span>;
}








function ServiceCard({ icon, title, description }) {
  return (
    <div className="border border-gray-300 rounded-lg p-6 shadow hover:shadow-lg transition duration-300">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function WorkCard({ image, title, description }) {
  return (
    <div className="border border-gray-300 rounded-lg p-6 shadow hover:shadow-lg transition duration-300">
      <img src={image} alt={title} className="text-4xl mb-4" />
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function ContributionCard({ description, logo, name }) {
  return (
    <div className="border border-gray-300 rounded-lg p-4 shadow hover:shadow-lg transition duration-300 flex flex-col justify-between h-64">
      <h3 className="text-lg text-left">{description}</h3>
      <div>
        <p className="text-gray-600 text-left">{name}</p>
        <img
          src={logo}
          alt={name}
          className="w-12 h-12 md:w-16 md:h-16 object-contain ml-2"
        />
      </div>
      
    </div>
  );
}


function Projectcard({ image, title, description, link }) {
  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden shadow hover:shadow-lg transition duration-300">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
        <a href={link} className="text-blue-600 hover:text-blue-800 mt-2 inline-block">View Project</a>
      </div>
    </div>
  );
}

function TestimonialCard({ quote, name, role }) {
  return (
    <div className="border border-gray-300 rounded-lg p-6 shadow hover:shadow-lg transition duration-300">
      <p className="text-gray-600 italic">"{quote}"</p>
      <div className="mt-4">
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </div>
  );
}

function alertFunction() {
  alert("This feature is coming soon!");
}

function contactFunction() {
  alert("Contact form is under development!");
}

function ModalForm() {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Contact Form</h2>
        <form>
          <input type="text" placeholder="Name" className="w-full p-2 border border-gray-300 rounded mb-2" />
          <input type="email" placeholder="Email" className="w-full p-2 border border-gray-300 rounded mb-2" />
          <textarea placeholder="Message" className="w-full p-2 border border-gray-300 rounded mb-2"></textarea>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Send</button>
        </form>
      </div>
    </div>
  );
}


function Home() {
  return (
    <>
      <Navbar />
      <main className='w-full overflow-x-hidden bg-gray-50'>
        <section className='text-center mt-20'>
          <h1 className='text-5xl font-bold mb-4'>Welcome to Tinyabdu's Portfolio</h1>
          <p className='text-lg text-gray-600'>Showcasing my projects and skills</p>
          <div className='mt-10 space-x-4'>
            <a href="#projects" className='bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition'>Download my Resume</a>
            <a href="#contact" className='border border-black bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition'>Contact Me</a>
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto bg-gray-100 p-6 w-full overflow-x-hidden min-w-screen">
          <div className="text-center">
            <h1 className="text-4xl font-bold">
              <CountUp end={34} />
            </h1>
            <p>Projects Completed</p>
            <p>on GitHub</p>
          </div>
          <div className="text-center">
            <h1 className="text-4xl font-bold">
              <CountUp end={40} />
            </h1>
            <p>Clients Satisfied</p>
            <p>around the world</p>
          </div>
          <div className="text-center">
            <h1 className="text-4xl font-bold">
              <CountUp end={29} />
            </h1>
            <p>Repositories</p>
          <p>on GitHub</p>
          </div>
        </div>
        <div className='mt-10 text-left max-w-4xl mx-auto'>
            <h1 className='text-4xl text-center'>Build Strong Experience with</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <WorkCard image="https://nextjs.org/_next/static/media/notion-light.656396fe.svg?dpl=dpl_EmiSz6kaTvZsXKmubnEcfVUFZy1f" title="BlueSpark" description=""/>
              <WorkCard image="https://nextjs.org/_next/static/media/notion-light.656396fe.svg?dpl=dpl_EmiSz6kaTvZsXKmubnEcfVUFZy1f" title="BlueSpark" description=""/>
              <WorkCard image="https://nextjs.org/_next/static/media/notion-light.656396fe.svg?dpl=dpl_EmiSz6kaTvZsXKmubnEcfVUFZy1f" title="BlueSpark" description=""/>
            </div>
          </div>
          <div className='mt-10 text-left max-w-4xl mx-auto'>
            <h2 className='text-3xl font-bold mb-4'>About Me</h2>
            <p className='text-gray-600 mb-4'>
              Hello! I'm Tinyabdu, a passionate software developer with expertise in Python, FastAPI, and React. I love building web applications that solve real-world problems and provide great user experiences.
            </p>
            <p className='text-gray-600'>
              With a strong foundation in both front-end and back-end development, I enjoy working on full-stack projects that leverage modern technologies. When I'm not coding, you can find me exploring new tech trends or contributing to open-source projects.
            </p>
          </div>
          <div>
            <h1>My projects</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <Projectcard image="https://nextjs.org/_next/static/media/notion-light.656396fe.svg?dpl=dpl_EmiSz6kaTvZsXKmubnEcfVUFZy1f" title="Project One" description="A web application for managing tasks." link="#" />
              <Projectcard image="https://nextjs.org/_next/static/media/notion-light.656396fe.svg?dpl=dpl_EmiSz6kaTvZsXKmubnEcfVUFZy1f" title="Project Two" description="A mobile app for tracking fitness activities." link="#" />
              <Projectcard image="https://nextjs.org/_next/static/media/notion-light.656396fe.svg?dpl=dpl_EmiSz6kaTvZsXKmubnEcfVUFZy1f" title="Project Three" description="An API for e-commerce platform." link="#" />
            </div>
          </div>
          <div className='mt-12'>
            <h1>Testimonials</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <TestimonialCard quote="Tinyabdu did an amazing job on our website!" name="John Doe" role="CEO, Company A" />
              <TestimonialCard quote="Highly recommend Tinyabdu for mobile app development." name="Jane Smith" role="CTO, Company B" />
              <TestimonialCard quote="The backend API was robust and efficient." name="Mike Johnson" role="Lead Developer," />
            </div>
          </div>
          <div className='mt-12'>
            <h1 className='text-black text-2xl md:text-3xl font-bold mb-6 text-center md:text-center'>My Contribution</h1>
            <div className='m-12 grid md:grid-cols-3 gap-0'>
            <ContributionCard 
              description="“With Next.js, we now consistently average 0.09 or lower for Cumulative Layout Shift, placing our site in the top tier for user experience and Core Web Vitals.”" 
              logo="https://nextjs.org/_next/static/media/notion-light.656396fe.svg?dpl=dpl_EmiSz6kaTvZsXKmubnEcfVUFZy1f" 
              name="google"
            />
            <ContributionCard 
              description="“Our UI for Frame.io responds to user input within 100ms and all animations run at a consistent 60fps with Next.js.”" 
              logo="https://nextjs.org/_next/static/media/adobe-light.ecca5ec5.svg?dpl=dpl_EmiSz6kaTvZsXKmubnEcfVUFZy1f" 
              name="adbobe"
            />
            <ContributionCard 
              description="“Next.js has been a game-changer for our agency work and team collaboration. Its powerful features have allowed us to build high-performance websites quickly and efficiently like never before.”" 
              logo="https://nextjs.org/_next/static/media/notion-light.656396fe.svg?dpl=dpl_EmiSz6kaTvZsXKmubnEcfVUFZy1f" 
              name="tesla"
            />
          </div>
          </div>
        </section>
        <CustomFab />
      </main>
      <Footer />
    </>

  )
}

export default Home
