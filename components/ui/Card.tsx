export function Card({ children, className }: any) {
  return (
    <div
      className={`p-6 rounded-xl dark:bg-gray-900/70  backdrop-blur-3xl shadow-md bg-white ${className}`}
    >
      {children}
    </div>
  );
}
