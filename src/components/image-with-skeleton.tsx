"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./image-with-skeleton.module.css";

interface ImageWithSkeletonProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

export function ImageWithSkeleton({
  src,
  alt,
  fill,
  width,
  height,
  sizes,
  priority,
  style,
  className,
}: ImageWithSkeletonProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`${styles.wrapper} ${loaded ? styles.loaded : ""} ${className || ""}`}>
      {!loaded && <div className={styles.skeleton} aria-hidden="true" />}
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        style={style}
        onLoad={() => setLoaded(true)}
        className={styles.image}
      />
    </div>
  );
}
