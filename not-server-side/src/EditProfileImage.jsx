import React from "react";
import { useState, useEffect } from "react";
import axios from 'axios'

const EditProfileImage = ({ profile, setProfile, setIsOn }) => {
  const [error, setError] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("")




const handleUpload = async() => {


    if(!file){
        return;
    }


    const formData = new FormData();
    formData.append("file", file)


    try {
      const response = await axios.post(
        `http://127.0.0.1:8000/profile/profile_upload/`, formData, {
            headers:{
                "Content-Type": "multipart/form-data",
            }
        }
      );
      setProfile(response.data)
      setMessage("image updated successfully")
    } catch (err) {
      setError(err.response.data.detail || "Upload Failed");
    }
}


useEffect(() => {
    if(error || message){
        const timer = setTimeout(() => {
            setError("");
            setMessage("");
        }, 3000)
        return () => clearTimeout(timer)
    }
}, [error, message])


  return (
    <div
      className="z-50 absolute top-45 bg-gray-100 h-30 border border-gray-950 py-4 px-2 pb-5 rounded-xl w-90 items-center flex justify-center"
    >


<div className="flex flex-col">
          <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
        className="bg-gray-300 cursor-pointer w-full rounded-lg p-1 "
      />


        {error && <p className="text-red-500 block py-2">{error}</p>}
        {message && <p className="text-green-500 block py-2">{message}</p>}
</div>

      <div className="flex justify-between absolute p-[1px] bottom-10  w-full">
        <button
        onClick={handleUpload}
          type="submit"
          className="py-2 px-6 left-2  absolute bg-green-500 rounded-xl text-white"
        >
          save
        </button>
        <button onClick={() => setIsOn(false) } className="py-2 px-5 right-2 absolute bg-blue-500 rounded-xl text-white ">
          close
        </button>
      </div>
    </div>
  );
};

export default EditProfileImage;
