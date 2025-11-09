import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Learn Without Limits</h1>
          <p>
            Discover thousands of courses and learn new skills from expert instructors
          </p>
          <Link to="/courses" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '0.75rem 2rem' }}>
            Explore Courses
          </Link>
        </div>
      </section>

      <section className="py-4">
        <div className="container">
          <h2 className="section-title">Why Choose Our Platform?</h2>
          <div className="courses-grid">
            <div className="course-card">
              <div className="course-content">
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#4f46e5' }}>
                  🎓 Expert Instructors
                </h3>
                <p>Learn from industry professionals with years of experience</p>
              </div>
            </div>
            <div className="course-card">
              <div className="course-content">
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#4f46e5' }}>
                  📱 Learn Anywhere
                </h3>
                <p>Access courses on any device, anytime, anywhere</p>
              </div>
            </div>
            <div className="course-card">
              <div className="course-content">
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#4f46e5' }}>
                  🏆 Certificates
                </h3>
                <p>Earn certificates upon course completion</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-4" style={{ background: '#fff' }}>
        <div className="container text-center">
          <h2 className="section-title">Ready to Start Learning?</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', color: '#6b7280' }}>
            Join thousands of students already learning on our platform
          </p>
          <Link to="/signup" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '0.75rem 2rem' }}>
            Get Started Free
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;