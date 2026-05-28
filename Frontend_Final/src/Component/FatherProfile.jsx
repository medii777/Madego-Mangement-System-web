import React from "react";
import { useRef, useState } from "react";
import PencilIcon from "./PencilIcon";
import Modal from "./Modal";
import Img from "../assets/background-gradient-lights.jpg"
const FatherProfile = () => {

  const avatarUrl = useRef(
    "https://media.licdn.com/dms/image/C4E03AQF5YveLcPBf3Q/profile-displayphoto-shrink_800_800/0/1657581711460?e=2147483647&v=beta&t=URcQmM7DtTqWS6boveYlJX5A0oRDgUGwxxGheMs8WUQ"
  );
  const [modalOpen, setModalOpen] = useState(false);

  const updateAvatar = (imgSrc) => {
    avatarUrl.current = imgSrc;
  };

  return (

    <div className="flex flex-col items-center pt-12 flex-1">
      <div className="relative">
        <img
          src={avatarUrl.current}
          alt="Avatar"
          className="w-[150px] h-[150px] rounded-full border-2 border-purple-400"
        />
        <button
          className="absolute -bottom-3 left-0 right-0 m-auto w-fit p-[.35rem] rounded-full bg-purple-800 hover:bg-white border border-purple-600 transition duration-300 ease-in-out"
          title="Change photo"
          onClick={() => setModalOpen(true)}
        >
          <PencilIcon />
        </button>
      </div>
      <h2 className="text-black font-bold mt-6">Foster Father Picture</h2>
      {/* <p className="text-black text-xs mt-2">Child Picture</p> */}
      {modalOpen && (
        <Modal
          updateAvatar={updateAvatar}
          closeModal={() => setModalOpen(false)}
        />
      )}
    </div>
  );
};

export default FatherProfile;