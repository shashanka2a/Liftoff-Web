"use client";

import React, { useState } from 'react';
import Image from 'next/image';

const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg=='

interface ImageWithFallbackProps {
  src?: string | null;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  style?: React.CSSProperties;
  sizes?: string;
  priority?: boolean;
}

export function ImageWithFallback(props: ImageWithFallbackProps) {
  const [didError, setDidError] = useState(false);
  const [imgSrc, setImgSrc] = useState<string | undefined>(props.src || undefined);

  const handleError = () => {
    setDidError(true);
    setImgSrc(ERROR_IMG_SRC);
  }

  const { src, alt, style, className, fill, width, height, sizes, priority } = props;
  const currentSrc = imgSrc || ERROR_IMG_SRC;
  const isDataUrl = currentSrc.startsWith('data:');

  return (
    <div
      className={`inline-block bg-gray-100 text-center align-middle ${className ?? ''}`}
      style={style}
    >
      <div className="flex items-center justify-center w-full h-full">
        {fill ? (
          <Image
            src={currentSrc}
            alt={didError ? "Error loading image" : alt}
            fill
            className={className}
            style={style}
            onError={handleError}
            unoptimized={isDataUrl}
            sizes={sizes}
            priority={priority}
          />
        ) : (
          <Image
            src={currentSrc}
            alt={didError ? "Error loading image" : alt}
            width={width || 800}
            height={height || 600}
            className={className}
            style={style}
            onError={handleError}
            unoptimized={isDataUrl}
            sizes={sizes}
            priority={priority}
          />
        )}
      </div>
    </div>
  );
}
