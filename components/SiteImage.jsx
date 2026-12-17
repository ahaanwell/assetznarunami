import NextImage from "next/image";

export default function Image({
  src,
  alt = "",
  title,
  width,
  height,
  fill = false,
  ...props
}) {
  const normalizedSrc =
    typeof src === "string" && src.startsWith("./")
      ? `/${src.slice(2)}`
      : src;

  const imageTitle =
    title || alt || "Assetz Naru and Nami";

  if (fill) {
    return (
      <NextImage
        {...props}
        src={normalizedSrc}
        alt={alt}
        title={imageTitle}
        fill
      />
    );
  }

  return (
    <NextImage
      {...props}
      src={normalizedSrc}
      alt={alt}
      title={imageTitle}
      width={width || 1200}
      height={height || 800}
    />
  );
}
