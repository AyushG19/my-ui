"use client";
import {
  IconBrandInstagram,
  IconGlobe,
  IconMail,
  IconUser,
  IconWorld,
} from "@tabler/icons-react";
import { AnimatePresence, hover, motion } from "motion/react";
import React, { Children, useEffect, useRef, useState } from "react";

const InteractiveEmail = ({ email = "ayush@recreated.com" }) => {
  const nameRef = useRef<HTMLSpanElement | null>(null);
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const atRef = useRef<HTMLSpanElement | null>(null);
  const domainRef = useRef<HTMLSpanElement | null>(null);
  const extRef = useRef<HTMLSpanElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [hovered, setHovered] = useState<
    "name" | "email" | "website" | "instagram" | null
  >(null);
  const [svgDimention, setSvgDimention] = useState<{ x: number; w: number }>({
    x: 0,
    w: 0,
  });
  const [emailName, emailDomain] = email.split("@");
  const domainParts = emailDomain.split(".");
  const domainName = domainParts[0];
  const ext = domainParts.slice(1).join(".");

  const getVisibleRefs = () => {
    switch (hovered) {
      case "email":
        return [nameRef, atRef, domainRef, extRef];
      case "name":
        return [nameRef];
      case "website":
        return [domainRef, extRef];
      case "instagram":
        return [atRef, domainRef];
      default:
        return [];
    }
  };
  useEffect(() => {
    const refs = getVisibleRefs();
    let startX = Infinity;
    let endX = 0;

    refs.forEach((ref) => {
      if (ref.current && containerRef.current) {
        const rect = ref.current.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();
        const relativeX = rect.left - containerRect.left;
        startX = Math.min(startX, relativeX);
        endX = Math.max(endX, relativeX + rect.width);
      }
      if (startX !== Infinity) {
        console.log("comingh here");
        setSvgDimention({
          x: startX,
          w: endX - startX,
        });
      }
    });
  }, [hovered]);

  const getTextSegmentProps = () => {
    const MARGIN = 10;
    const DEFAULT_COLOR = "#000";

    switch (hovered) {
      case "name":
        return {
          name: { isFocus: true, color: "#ffbe0b" },
          at: { isFocus: false },
          domainName: { isFocus: false },
          ext: { isFocus: false },
        };
      case "email":
        return {
          name: { isFocus: true, color: "#fb5607" },
          at: { isFocus: true, color: "#fb5607" },
          domainName: { isFocus: true, color: "#fb5607" },
          ext: { isFocus: true, color: "#fb5607" },
        };
      case "website":
        return {
          name: { isFocus: false },
          at: { isFocus: false },
          domainName: { isFocus: true, color: "#ff006e" },
          ext: { isFocus: true, color: "#ff006e" },
        };
      case "instagram":
        return {
          name: { isFocus: false },
          at: { isFocus: true, color: "#3a86ff" },
          domainName: { isFocus: true, color: "#3a86ff" },
          ext: { isFocus: false },
        };
      default:
        return {
          name: { isFocus: false },
          at: { isFocus: false },
          domainName: { isFocus: false },
          ext: { isFocus: false },
        };
    }
  };

  const mouseLeave = () => {
    setHovered(null);
  };
  const textSegmentProps = getTextSegmentProps();

  return (
    <div className="relative text-black flex flex-col gap-20 items-center">
      <div ref={containerRef} className="flex text-black">
        <TextSegment
          isFocus={textSegmentProps.name.isFocus}
          color={textSegmentProps.name.color}
          ref={nameRef}
          hovering={hovered !== null}
        >
          {emailName}
        </TextSegment>
        <TextSegment
          isFocus={textSegmentProps.at.isFocus}
          color={textSegmentProps.at.color}
          ref={atRef}
          hovering={hovered !== null}
        >
          @
        </TextSegment>
        <TextSegment
          isFocus={textSegmentProps.domainName.isFocus}
          color={textSegmentProps.domainName.color}
          ref={domainRef}
          hovering={hovered !== null}
        >
          {domainName}
        </TextSegment>
        <TextSegment
          isFocus={textSegmentProps.ext.isFocus}
          color={textSegmentProps.ext.color}
          ref={extRef}
          hovering={hovered !== null}
        >
          .{ext}
        </TextSegment>
        <AnimatePresence>
          {hovered && (
            <AnimatedDasshedBox
              x={svgDimention.x}
              w={svgDimention.w}
              label={hovered}
            />
          )}
        </AnimatePresence>
      </div>
      <div className="flex gap-6">
        <IconUser
          className="hover:scale-105 hover:-translate-y-1 hover:text-black text-neutral-500"
          onMouseEnter={() => setHovered("name")}
          onMouseLeave={mouseLeave}
          stroke={1.6}
        />
        <IconWorld
          className="hover:scale-105 hover:-translate-y-1 hover:text-black text-neutral-500"
          onMouseEnter={() => setHovered("website")}
          onMouseLeave={mouseLeave}
          stroke={1.6}
        />
        <IconMail
          className="hover:scale-105 hover:-translate-y-1 hover:text-black text-neutral-500"
          onMouseEnter={() => setHovered("email")}
          onMouseLeave={mouseLeave}
          stroke={1.6}
        />
        <IconBrandInstagram
          className="hover:scale-105 hover:-translate-y-1 hover:text-black text-neutral-500"
          onMouseEnter={() => setHovered("instagram")}
          onMouseLeave={mouseLeave}
          stroke={1.6}
        />
      </div>
    </div>
  );
};

export default InteractiveEmail;

const TextSegment = ({
  ref,
  color,
  isFocus,
  hovering,
  children,
}: {
  ref: React.RefObject<HTMLSpanElement | null>;
  color?: string;
  isFocus?: boolean;
  hovering?: boolean;
  children: React.ReactNode;
}) => {
  return (
    <motion.span
      ref={ref}
      initial={{
        opacity: 0.4,
        color: color,
      }}
      animate={{
        opacity: isFocus ? 1 : hovering ? 0.6 : 1,
        color: isFocus
          ? color
          : hovering
            ? "var(--color-neutral-400)"
            : "black",
      }}
      transition={{
        duration: 0.2,
        ease: "linear",
      }}
      className={`text-4xl font-medium font-livvic `}
    >
      {children}
    </motion.span>
  );
};

const AnimatedDasshedBox = ({
  x,
  w,
  label,
}: {
  x: number;
  w: number;
  label: string;
}) => {
  const boxHeight = 25;
  const boxWidth = w + 2;
  const path = `
M 0 0
L 0 ${boxHeight}
L ${boxWidth} ${boxHeight}
L ${boxWidth} 0
    `;
  return (
    <motion.div
      initial={{ top: 20, opacity: 0 }}
      animate={{ top: 32, opacity: 1 }}
      exit={{
        top: 30,
        opacity: 0,
        transition: { duration: 0.1, ease: "linear" },
      }}
      style={{ width: w, left: x }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="absolute overflow-visible flex-col items-center flex text-neutral-400 capitalize text-xs"
    >
      <motion.svg
        width={boxWidth}
        height={boxHeight}
        viewBox={`0 0 ${boxWidth} ${boxHeight}`}
        fill={"none"}
        className="overflow-visible1"
      >
        <motion.path
          d={path}
          strokeWidth={2}
          fill={"none"}
          stroke={"currentColor"}
          strokeDasharray="6 6"
        />
      </motion.svg>
      <span className="">{label}</span>
    </motion.div>
  );
};
