"use client";

import Image, { ImageProps } from "next/image";
import { useCallback, useState } from "react";

interface FadeImageProps extends ImageProps {
  wrapperClassName?: string;
}

export default function FadeImage({
  className = "",
  onLoad,
  alt,
  quality = 82,
  decoding = "async",
  ...props
}: FadeImageProps) {
  const [loaded, setLoaded] = useState(Boolean(props.priority));

  const imgRef = useCallback((node: HTMLImageElement | null) => {
    if (node && node.complete && node.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  return (
    <Image
      {...props}
      ref={imgRef}
      alt={alt}
      quality={quality}
      decoding={decoding}
      loading={props.priority ? "eager" : props.loading ?? "lazy"}
      fetchPriority={props.priority ? "high" : props.fetchPriority}
      onLoad={(e) => {
        setLoaded(true);
        if (onLoad) onLoad(e);
      }}
      className={`${className} transition-opacity duration-300 ease-out ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
