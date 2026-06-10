"use client";
import {
  IconBookmark,
  IconHeart,
  IconSearch,
  IconX,
} from "@tabler/icons-react";
import {
  animate,
  easeIn,
  easeOut,
  motion,
  useMotionValue,
  useTransform,
  Variants,
} from "motion/react";
import { useEffect, useState } from "react";

const Options = () => {
  const [isLeft, setIsLeft] = useState(true);
  const toggle = () => {
    setIsLeft((o) => !o);
  };
  return (
    <div className="flex gap-2 w-full h-full relative">
      <motion.div
        animate={{ x: isLeft ? "0%" : "100%" }}
        className="absolute w-1/2 h-full inset-0 opacity-5 bg-red-500 rounded-full pointer-events-none"
      ></motion.div>
      <motion.div
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className={`${isLeft && "text-red-600"} rounded-full w-1/2 h-full flex gap-1 items-center justify-center cursor-pointer `}
        onClick={isLeft ? undefined : toggle}
      >
        <IconBookmark size={18} fill={isLeft ? "currentColor" : "none"} />
        saved
      </motion.div>
      <motion.div
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className={`${!isLeft && "text-red-600"} rounded-full w-1/2 h-full flex gap-1 items-center justify-center cursor-pointer `}
        onClick={!isLeft ? undefined : toggle}
      >
        <IconHeart size={18} fill={!isLeft ? "currentColor" : "none"} />
        favourite
      </motion.div>
    </div>
  );
};
const TOTAL = 320;
const GAP = 10;
const SPRING = { type: "spring", bounce: 0.3, duration: 0.5 } as const;
const MorphBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const left = useMotionValue(40);
  const right = useTransform(left, (w) => TOTAL - w - GAP);

  const toggle = () => {
    setIsOpen((o) => {
      animate(left, o ? 40 : 270, SPRING);
      return !o;
    });
  };

  return (
    <div className="relative  h-10 w-80">
      <motion.div
        className={`absolute left-0 top-0 items-center justify-start h-full outline-1 rounded-full flex px-2 gap-2 overflow-hidden cursor-pointer`}
        style={{ width: left }}
        onClick={isOpen ? undefined : toggle}
      >
        <IconSearch className="shrink-0 ml-0.5" size={18} />
        {isOpen && (
          <input
            type="text"
            autoFocus
            className="flex-1 w-full h-full outline-none"
          />
        )}
      </motion.div>
      <motion.div
        style={{ width: right }}
        className="absolute right-0 top-0 outline-1 h-full rounded-full flex items-center p-1 justify-center overflow-hidden cursor-pointer"
        onClick={isOpen ? toggle : undefined}
      >
        {!isOpen ? (
          <Options />
        ) : (
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 90 }}
            transition={{ ease: easeOut, duration: 0.3 }}
          >
            <IconX className="shrink-0" size={18} />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default MorphBar;
