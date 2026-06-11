"use client";
import {
  IconBookmark,
  IconHeart,
  IconSearch,
  IconX,
} from "@tabler/icons-react";
import {
  animate,
  AnimatePresence,
  easeIn,
  easeOut,
  motion,
  useMotionValue,
  useTransform,
  Variants,
} from "motion/react";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

const Options = ({
  isLeft,
  setIsLeft,
}: {
  isLeft: boolean;
  setIsLeft: Dispatch<SetStateAction<boolean>>;
}) => {
  const toggle = () => {
    setIsLeft((o) => !o);
  };
  return (
    <motion.div
      initial={{ filter: "blur(10px)", opacity: 0 }}
      animate={{ filter: "blur(0px)", opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      className="flex gap-2 w-full h-full relative"
    >
      <motion.div
        animate={{ x: isLeft ? "0%" : "100%" }}
        className="absolute w-1/2 h-full inset-0 opacity-10 bg-red-500 rounded-full pointer-events-none"
      ></motion.div>
      <motion.div
        whileTap={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className={`${isLeft && "text-red-600"} rounded-full w-1/2 h-full flex gap-1 items-center justify-center cursor-pointer capitalize font-semibold`}
        onClick={isLeft ? undefined : toggle}
      >
        <IconBookmark
          stroke={3}
          size={18}
          fill={isLeft ? "currentColor" : "none"}
        />
        saved
      </motion.div>
      <motion.div
        whileTap={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className={`${!isLeft && "text-red-600"} rounded-full w-1/2 h-full flex gap-1 items-center justify-center cursor-pointer capitalize font-semibold`}
        onClick={!isLeft ? undefined : toggle}
      >
        <IconHeart
          stroke={3}
          size={18}
          fill={!isLeft ? "currentColor" : "none"}
        />
        favourite
      </motion.div>
    </motion.div>
  );
};
const TOTAL = 330;
const GAP = 10;
const SPRING = { type: "spring", bounce: 0.3, duration: 0.7 } as const;
const MorphBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLeft, setIsLeft] = useState(true);

  const left = useMotionValue(50);
  const right = useTransform(left, (w) => TOTAL - w - GAP);

  const toggle = () => {
    setIsOpen((o) => {
      animate(left, o ? 50 : 270, SPRING);
      return !o;
    });
  };

  return (
    <div className="relative  h-[50px] w-[330px]">
      <motion.div
        className={`absolute left-0 top-0 items-center justify-start h-full outline-1 rounded-full flex gap-2 overflow-hidden cursor-pointer`}
        style={{ width: left }}
        onClick={isOpen ? undefined : toggle}
      >
        <motion.div
          whileTap={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          className="h-full aspect-square flex items-center justify-center"
        >
          <IconSearch stroke={3} className="" size={20} />
        </motion.div>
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
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <Options key={"options"} isLeft={isLeft} setIsLeft={setIsLeft} />
          ) : (
            <motion.div
              key={"close"}
              whileTap={{ scale: 1.1 }}
              // transition={{ type: "spring", stiffness: 400, damping: 17 }}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1, transition: { duration: 0.3 } }}
              exit={{ rotate: -90, opacity: 0, transition: { duration: 0.1 } }}
              className="shrink-0 h-full aspect-square flex items-center justify-center"
            >
              <IconX stroke={3} size={20} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default MorphBar;
