export default function Photo({ src, label, priority }: { src: string | null; label: string; priority?: boolean }) {
  return (
    <div className="ph">
      {src ? (
        <img src={src} alt={label} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
      ) : (
        <span><b>{label}</b><br />Photo coming soon</span>
      )}
    </div>
  );
}
