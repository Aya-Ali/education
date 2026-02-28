import React, { useState } from "react";
import ReactPlayer from "react-player";
import axios from "axios";

const API_URL = "http://localhost:5000";

export default function Video({ h5pActivityId, courseId, userId }) {
  const [answers, setAnswers] = useState([]);

  const handleSubmit = async () => {
    const moodleToken = localStorage.getItem("moodleToken");
    await axios.post(`${API_URL}/submit-h5p`, { moodleToken, h5pActivityId, answers });
    alert("Submitted!");
  };

  const fetchGrades = async () => {
    const moodleToken = localStorage.getItem("moodleToken");
    const res = await axios.get(`${API_URL}/grades/${courseId}/${userId}?moodleToken=${moodleToken}`);
    console.log(res.data);
    alert("Grade: " + res.data.items[0].gradeformatted);
  };

  return (
    <div>
      <ReactPlayer url="https://yourmoodlesite.com/mod/h5pactivity/view.php?id=ACTIVITY_ID" controls />
      {/* هنا ممكن تضيفي واجهة لأسئلة الفيديو */}
      <button onClick={handleSubmit}>Submit Answers</button>
      <button onClick={fetchGrades}>View Grade</button>
    </div>
  );
}