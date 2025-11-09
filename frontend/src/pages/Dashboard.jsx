import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEnrolledCourses();
  }, []);

  const fetchEnrolledCourses = async () => {
    try {
      const { data } = await api.get('/progress/my-courses');
      setEnrolledCourses(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching enrolled courses:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container" style={{ padding: '3rem', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>My Learning Dashboard</h1>
          <p style={{ color: '#6b7280', marginTop: '0.5rem' }}>
            Welcome back, {user?.name}! Continue your learning journey.
          </p>
        </div>

        {enrolledCourses.length === 0 ? (
          <div className="text-center" style={{ padding: '3rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>No courses enrolled yet</h2>
            <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
              Start learning by browsing our course catalog
            </p>
            <button 
              onClick={() => navigate('/courses')}
              className="btn btn-primary"
            >
              Browse Courses
            </button>
          </div>
        ) : (
          <div>
            <h2 style={{ marginBottom: '1.5rem' }}>My Courses ({enrolledCourses.length})</h2>
            {enrolledCourses.map((item) => (
              <div key={item._id} className="progress-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ marginBottom: '0.5rem' }}>{item.course.title}</h3>
                    <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                      {item.course.category} • {item.course.level}
                    </p>
                  </div>
                  <button 
                    onClick={() => navigate(`/courses/${item.course._id}`)}
                    className="btn btn-primary"
                  >
                    Continue Learning
                  </button>
                </div>
                
                <div style={{ marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '500' }}>Progress</span>
                    <span style={{ color: '#4f46e5', fontWeight: 'bold' }}>{item.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${item.progress}%` }}></div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', fontSize: '0.9rem', color: '#6b7280' }}>
                  <span>📚 {item.completedLessons.length} / {item.course.lessons.length} lessons completed</span>
                  <span>🕐 Last accessed: {new Date(item.lastAccessedAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;