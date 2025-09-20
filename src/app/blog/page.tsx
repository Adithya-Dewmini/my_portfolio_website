import BlogCard from "./components/BlogCard";
import "./styles/blog.css"; // ✅ import external CSS

const posts = [
  {
    title: "Web projects that spark ideas",
    subtitle: "Inspiration",
    image: "/images/blog1.jpg",
  },
  {
    title: "Apps built for real impact",
    subtitle: "Development",
    image: "/images/blog2.jpg",
  },
  {
    title: "Designs with a personal touch",
    subtitle: "UI/UX",
    image: "/images/blog3.jpg",
  },
];

export default function BlogPage() {
  return (
    <main className="blog-main">
      {/* Hero */}
      <section className="blog-hero">
        <h1>
          Build. Code. Inspire. <br /> Showcasing creative journeys
        </h1>
      </section>

      {/* Blog Cards */}
      <section className="blog-cards">
        {posts.map((post, i) => (
          <BlogCard key={i} {...post} index={i} />
        ))}
      </section>

      {/* Call to Action */}
      <section className="blog-cta">
        <p>
          Welcome! Here, I share stories, lessons, and hands-on projects from my
          journey as a web developer and software engineering student. Dive in,
          get inspired, and let’s grow together.
        </p>
        <div className="blog-buttons">
          <button className="btn-primary">Read more</button>
          <button className="btn-outline">Contact</button>
        </div>
      </section>
    </main>
  );
}
