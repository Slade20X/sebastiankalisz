interface WordmarkProps {
  name: string;
  className?: string;
}

export default function Wordmark({ name, className = '' }: WordmarkProps) {
  const splitIndex = Math.ceil(name.length / 2);
  const first = name.slice(0, splitIndex);
  const second = name.slice(splitIndex);

  return (
    <span className={`font-extrabold tracking-tight ${className}`}>
      <span className="text-white">{first}</span>
      <span className="text-gradient-neon">{second}</span>
    </span>
  );
}
