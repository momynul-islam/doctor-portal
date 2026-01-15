export default function Spinner({ size = "lg", className = "" }) {
  const sizeMap = {
    sm: "w-5 h-5 border-2",
    md: "w-8 h-8 border-2",
    lg: "w-12 h-12 border-4",
    xl: "w-16 h-16 border-4",
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`
          ${sizeMap[size]}
          rounded-full
          border-gray-300
          border-t-blue-600
          animate-spin
        `}
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
