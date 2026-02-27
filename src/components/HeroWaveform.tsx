const HeroWaveform = () => {
  const bars = [30, 55, 80, 60, 90, 45, 70, 50, 85, 40, 65, 75, 35, 60, 80, 50, 90, 45, 70, 30];

  return (
    <div className="flex items-end justify-center gap-[3px] h-10 opacity-30" aria-hidden="true">
      {bars.map((h, i) => (
        <span
          key={i}
          className="w-[2px] rounded-full bg-blue"
          style={{
            height: `${h}%`,
            animation: `waveBar ${0.6 + (i % 5) * 0.15}s ease-in-out infinite alternate`,
            animationDelay: `${i * 0.06}s`,
          }}
        />
      ))}
    </div>
  );
};

export default HeroWaveform;
