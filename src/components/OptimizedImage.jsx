export default function OptimizedImage({
  src,
  alt,
  className,
  loading = "lazy",
  decoding = "async",
  fetchPriority,
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
    />
  );
}
