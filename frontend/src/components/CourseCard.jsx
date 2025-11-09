import { useNavigate } from 'react-router-dom';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  return (
    <div className="course-card" onClick={() => navigate(`/courses/${course._id}`)}>
      <img 
        src={course.thumbnail} 
        alt={course.title} 
        className="course-thumbnail"
      />
      <div className="course-content">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-description">
          {course.description.substring(0, 100)}...
        </p>
        <div className="course-meta">
          <span className="course-level">{course.level}</span>
          <span className="course-price">
            {course.price === 0 ? 'Free' : `$${course.price}`}
          </span>
        </div>
        <div style={{ marginTop: '0.5rem', color: '#6b7280', fontSize: '0.875rem' }}>
          {course.lessons?.length || 0} lessons • {course.category}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;