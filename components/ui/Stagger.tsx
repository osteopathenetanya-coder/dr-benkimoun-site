"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

type Tag = "div" | "ul" | "ol";
type ItemTag = "div" | "li";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const groupTags: Record<Tag, any> = {
  div: motion.div,
  ul: motion.ul,
  ol: motion.ol,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const itemTags: Record<ItemTag, any> = {
  div: motion.div,
  li: motion.li,
};

export function StaggerGroup({
  children,
  className = "",
  staggerDelay = 0.08,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  as?: Tag;
}) {
  const MotionTag = groupTags[as];

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay, delayChildren: 0.05 } },
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ItemTag;
}) {
  const MotionTag = itemTags[as];

  return (
    <MotionTag variants={itemVariants} className={className}>
      {children}
    </MotionTag>
  );
}
