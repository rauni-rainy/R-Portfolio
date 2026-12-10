"use client";

import { motion } from "framer-motion";
import type { Project } from "./projects-data";

type ProjectPreviewArtProps = {
  preview: Project["preview"];
  isHovered: boolean;
};

const ART_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProjectPreviewArt({ preview, isHovered }: ProjectPreviewArtProps) {
  const showFullImage = preview.fit === "contain";

  return (
    <div className="relative h-full w-full overflow-hidden bg-surface">
      <motion.img
        src={preview.src}
        alt={preview.alt}
        className={showFullImage ? "h-full w-full object-contain pb-16" : "h-full w-full object-cover object-top"}
        animate={{ scale: isHovered && !showFullImage ? 1.05 : 1, opacity: isHovered ? 1 : 0.9 }}
        transition={{ duration: 0.6, ease: ART_EASE }}
      />
    </div>
  );
}
