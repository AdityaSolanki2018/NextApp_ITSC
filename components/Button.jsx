import React from "react";

const Button = ({ handleClick, text, icon, variant, disabled = false }) => {
  return (
    <button
      disabled={disabled}
      className={`${
        variant === "sec"
          ? "text-yellow-400 px-3 hover:font-bold active:motion-preset-pop"
          : "bg-[#087399] px-5 text-white shadow shadow-text/20 hover:bg-gradient-to-r hover:from-[#075b78] hover:to-[#087399] hover:shadow-lg hover:shadow-text/30 active:motion-preset-pop "
      } capitalize  py-2 rounded `}
      onClick={handleClick}
    >
      <span className=" text-[16px] lg:text-[18px] ">{text}</span>
      {icon && icon}
    </button>
  );
};

export default Button;
