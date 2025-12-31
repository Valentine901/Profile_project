import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import EditProfile from "./EditProfile";
import EditProfileImage from "./EditProfileImage";

const Profile = () => {
  const [profile, setProfile] = useState({});
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isOn, setIsOn] = useState(false)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/profile/");
        setProfile(response.data);
      } catch (err) {
        setError(err.response.data.detail);
      }
    };
    fetchProfile();
  }, []);


function handleClicked(){
  setIsOn(!isOn)
}

  return (
    <div className="h-[100vh] flex items-center justify-center">
      <div className="shadow-md rounded-md p-3 shadow-gray-300 w-100 ">
        <h1 className="text-2xl font-bold text-center py-3 text-gray-400">
          Profile Page{" "}
        </h1>

        <div className="w-25 flex items-center justify-center h-25 p-1 shadow-md shadow-gray-300 bg-gray-200 mx-auto mb-4 rounded-full">
          <a onClick={handleClicked} title="update photo">
            <img
              className="w-20 h-20 object-cover rounded-full  "
              src={`http://127.0.0.1:8000${profile.profile_image}`}
              alt=""
            />
          </a>
        </div>
        <div className="text-center pb-2">
          <button
            onClick={() => setIsOpen(true)}
            className="mx-auto mb-3 hover:bg-green-500 bg-green-400 text-white rounded-2xl py-2 px-3"
          >
            Edit Profile
          </button>
        </div>

        <div className="flex w-full justify-evenly">
          {profile.first_name ? (
            <p className="p-2 bg-gray-200 rounded-sm text-center text-gray-500 w-full mx-1 font-semibold font-mono">
              {profile.first_name}
            </p>
          ) : (
            <p className="p-2 bg-gray-200 rounded-sm text-gray-500 w-full mx-1 font-semibold font-mono">
              None
            </p>
          )}

          {profile.last_name ? (
            <p className="p-2 bg-gray-200 rounded-sm text-center text-gray-500 w-full mx-1 font-semibold font-mono">
              {profile.last_name}
            </p>
          ) : (
            <p className="p-2 bg-gray-200 rounded-sm text-gray-500 w-full mx-1 font-semibold font-mono">
              None
            </p>
          )}
        </div>
        {profile.bio ? (
          <p className="mx-1 my-2 rounded-sm h-full bg-gray-200 p-2">
            {profile.bio}
          </p>
        ) : (
          <p className="mx-1 my-2 rounded-sm h-full bg-gray-200 p-2">None</p>
        )}
        {profile.country ? (
          <p className="text-gray-500 font-bold text-xl m-1 bg-gray-200 p-2">
            {profile.country}
          </p>
        ) : (
          <p className="text-gray-500 font-bold text-xl m-1 bg-gray-200 p-2 w-full  font-mono">
            None
          </p>
        )}
      </div>

      {isOpen && (
        <div className="z-100 absolute top-46 bg-white  w-110 rounded-md p-2 text-center shadow-xl ">
          <h2>Profile edit page</h2>

          <EditProfile
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            id={profile.id}
            profile={profile}
            setProfile={setProfile}
          />
        </div>
      )}
{isOn && (
  
      <EditProfileImage
        profile={profile}
        setProfile={setProfile}
        setIsOn={setIsOn}
        isOn={isOn}
      />
)}
    </div>
  );
};

export default Profile;
