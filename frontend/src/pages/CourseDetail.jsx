import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import VideoPlayer from '../components/VideoPlayer';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    fetchCourse();
    if (user) fetchProgress();
  }, [id, user]);

  const fetchCourse = async () => {
    try {
      const { data } = await api.get(`/courses/${id}`);
      console.log('Fetched course:', data);
      setCourse(data);
      if (data.lessons?.length > 0) setCurrentLesson(data.lessons[0]);
    } catch (error) {
      console.error('Error fetching course:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProgress = async () => {
    try {
      const { data } = await api.get(`/progress/${id}`);
      setProgress(data);
    } catch {
      console.log('No progress found');
    }
  };

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setEnrolling(true);
    try {
      await api.post(`/courses/${id}/enroll`);
      alert('Successfully enrolled!');
      fetchProgress();
    } catch (error) {
      alert(error.response?.data?.message || 'Enrollment failed');
    }
    setEnrolling(false);
  };

  const handleLessonComplete = async () => {
    if (!user || !currentLesson) return;
    try {
      const { data } = await api.post(
        `/progress/${id}/lesson/${currentLesson._id}`
      );
      setProgress(data);
      alert('Lesson marked as complete!');
    } catch (error) {
      console.error('Error marking lesson complete:', error);
    }
  };

  const isLessonCompleted = (lessonId) => {
    return progress?.completedLessons?.some((l) => l.lessonId === lessonId);
  };

  if (loading) {
    return (
      <div className="container mx-auto text-center py-12">Loading...</div>
    );
  }

  if (!course) {
    return (
      <div className="container mx-auto text-center py-12">
        Course not found
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
          <p className="text-gray-600 mb-4">{course.description}</p>
          <div className="flex gap-4 mb-6 flex-wrap">
            <span className="px-2 py-1 bg-gray-200 rounded">{course.level}</span>
            <span className="text-gray-500">📚 {course.lessons?.length || 0} lessons</span>
            <span className="text-gray-500">🏷️ {course.category}</span>
          </div>

          {!progress && (
            <button
              onClick={handleEnroll}
              disabled={enrolling}
              className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
            >
              {enrolling
                ? 'Enrolling...'
                : `Enroll Now - ${course.price === 0 ? 'Free' : `$${course.price}`}`}
            </button>
          )}

          {progress && (
            <div className="bg-gray-100 p-4 rounded mb-6">
              <h3 className="font-semibold mb-2">Your Progress</h3>
              <div className="w-full bg-gray-300 rounded h-4 mb-2">
                <div
                  className="bg-blue-600 h-4 rounded"
                  style={{ width: `${progress.progress}%` }}
                ></div>
              </div>
              <p>{progress.progress}% Complete</p>
            </div>
          )}

          {currentLesson && progress && (
            <div>
              <h2 className="text-2xl font-semibold mb-2">{currentLesson.title}</h2>
              <VideoPlayer videoUrl={currentLesson.videoUrl} onEnded={handleLessonComplete} />
              <p className="text-gray-600 mt-2">{currentLesson.description}</p>
              <button
                onClick={handleLessonComplete}
                className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
              >
                Mark as Complete
              </button>
            </div>
          )}
        </div>

        <div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Course Content</h3>
            <ul>
              {course.lessons?.map((lesson, index) => (
                <li
                  key={lesson._id}
                  className={`p-2 rounded mb-1 cursor-pointer flex justify-between items-center ${
                    isLessonCompleted(lesson._id) ? 'bg-green-100' : 'hover:bg-gray-100'
                  }`}
                  onClick={() => progress && setCurrentLesson(lesson)}
                >
                  <span>{index + 1}. {lesson.title}</span>
                  {isLessonCompleted(lesson._id) && <span>✓</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
