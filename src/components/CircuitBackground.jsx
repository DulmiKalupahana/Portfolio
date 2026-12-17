function CircuitBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#070B14] pointer-events-none">
      
      {/* soft gradient overlay (IMPORTANT for smooth section blending) */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#070B14]/60" />

      {/* grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundSize: "48px 48px",
          backgroundImage:
            "linear-gradient(to right, #3E7BFA 1px, transparent 1px), linear-gradient(to bottom, #3E7BFA 1px, transparent 1px)",
        }}
      />

      {/* glow top right */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full blur-3xl bg-[radial-gradient(circle,rgba(62,123,250,0.10),transparent_70%)]" />

      {/* glow bottom left */}
      <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] rounded-full blur-3xl bg-[radial-gradient(circle,rgba(62,123,250,0.06),transparent_70%)]" />
    </div>
  );
}

export default CircuitBackground;