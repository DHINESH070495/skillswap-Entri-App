import { useState, useEffect } from "react";
import axios from "axios";

function Profile() {
  const [haveSkill, setHaveSkill] = useState("");
  const [wantSkill, setWantSkill] = useState("");

  const [skillsHave, setSkillsHave] = useState([]);
  const [skillsWant, setSkillsWant] = useState([]);

  // 🔹 Get logged-in user
  const user = JSON.parse(localStorage.getItem("user"));

  // 🔹 API URL (use your correct endpoint)
  const API = "https://69c046f572ca04f3bcbae106.mockapi.io/api/v1/id";

  // 🔹 Load user data on page load
  useEffect(() => {
    if (user) {
      setSkillsHave(user.skillsHave || []);
      setSkillsWant(user.skillsWant || []);
    }
  }, []);

  // 🔹 Save skills to API
  const saveSkills = async (updatedHave, updatedWant) => {
    try {
      await axios.put(`${API}/${user.id}`, {
        ...user,
        skillsHave: updatedHave,
        skillsWant: updatedWant,
      });

      // update localStorage
      localStorage.setItem(
        "user",
        JSON.stringify({
          ...user,
          skillsHave: updatedHave,
          skillsWant: updatedWant,
        })
      );
    } catch (error) {
      console.error(error);
    }
  };

  // 🔹 Add skill (Have)
  const addHaveSkill = () => {
    if (haveSkill.trim() === "") return;

    const updated = [...skillsHave, haveSkill];
    setSkillsHave(updated);
    setHaveSkill("");

    saveSkills(updated, skillsWant);
  };

  // 🔹 Add skill (Want)
  const addWantSkill = () => {
    if (wantSkill.trim() === "") return;

    const updated = [...skillsWant, wantSkill];
    setSkillsWant(updated);
    setWantSkill("");

    saveSkills(skillsHave, updated);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>

      {/* Skills I Have */}
      <div className="mb-6">
        <h2 className="font-semibold">Skills I Have</h2>

        <input
          placeholder="Enter a skill you have"
          className="border p-2 mr-2"
          value={haveSkill}
          onChange={(e) => setHaveSkill(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-3 py-1"
          onClick={addHaveSkill}
        >
          Add
        </button>

        <ul className="mt-2">
          {skillsHave.map((skill, index) => (
            <li
              key={index}
              className="flex justify-between items-center mb-1"
            >
              {skill}
              <button
                onClick={() => {
                  const updated = skillsHave.filter((_, i) => i !== index);
                  setSkillsHave(updated);
                  saveSkills(updated, skillsWant);
                }}
                className="text-red-500 text-sm"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Skills I Want */}
      <div>
        <h2 className="font-semibold">Skills I Want</h2>

        <input
          placeholder="Enter a skill you want"
          className="border p-2 mr-2"
          value={wantSkill}
          onChange={(e) => setWantSkill(e.target.value)}
        />
        <button
          className="bg-green-500 text-white px-3 py-1"
          onClick={addWantSkill}
        >
          Add
        </button>

        <ul className="mt-4">
          {skillsWant.map((skill, index) => (
            <li
              key={index}
              className="flex justify-between items-center mb-1"
            >
              {skill}
              <button
                onClick={() => {
                  const updated = skillsWant.filter((_, i) => i !== index);
                  setSkillsWant(updated);
                  saveSkills(skillsHave, updated);
                }}
                className="text-red-500 text-sm"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Profile;