import React, { useState } from "react";
import axios from "axios";

const EditProfile = ({ profile, setIsOpen, setProfile }) => {
  const [firstName, setFirstName] = useState(profile.first_name || "");
  const [lastName, setLastName] = useState(profile.last_name || "");
  const [bio, setBio] = useState(profile.bio || "");
  const [country, setCountry] = useState(profile.country || "");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(
        `http://127.0.0.1:8000/profile/${profile.id}`,
        { first_name: firstName, last_name: lastName, bio, country }
      );
      setProfile(response.data);
      setIsOpen(false);
    } catch {
      setMessage(err.response.data.detail);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 h-full mb-10 p-2 border-black"
    >
      <input
        className="shadow  w-full p-1  border border-gray-400 rounded"
        type="text"
        name=""
        id=""
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
      <input
        className="shadow  w-full p-1  border border-gray-400 rounded"
        type="text"
        name=""
        id=""
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />
      <textarea
        className="shadow h-40  w-full p-1  border border-gray-400 rounded"
        type="text"
        name=""
        id=""
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />
      <input
        className="shadow  w-full p-1  border border-gray-400 rounded"
        type="text"
        name=""
        id=""
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      />

      <div className="flex justify-between absolute bottom-3  w-full">
        <button
          type="submit"
          className="py-2 px-6 bg-green-500 rounded-xl text-white"
        >
          save
        </button>
        <button
          onClick={() => setIsOpen(false)}
          className="py-2 px-5 right-8 absolute bg-red-500 rounded-xl text-white "
        >
          cancel
        </button>
      </div>
    </form>
  );
};

export default EditProfile;
