import React from 'react';
import Logo from '../assets/Asset 12.png';

const Footer = () => {
  return (
    <div className="mt-[10%]"> {/* Added a container class */}
      <footer className="relative w-full py-10">
        <img
          src={Logo}
          alt="Marefiya"
          className="ml-[48%] flex w-30 h-20 object-contain"
        />
        <h2 className="text-white flex my-5 text-2xl justify-center items-center border-b border-white border-solid pb-10">
          Let's Create a Loving Family Together!
        </h2>
        <p className="text-white flex justify-center items-center m-0">
          © 2026 - Madego
        </p>
      </footer>
    </div>
  );
};

export default Footer;