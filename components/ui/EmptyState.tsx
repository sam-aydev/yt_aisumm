export function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center text-gray-500 py-20">
      <p>{message}</p>
    </div>
  );
}
