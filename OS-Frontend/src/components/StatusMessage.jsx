export default function StatusMessage({ error, success }) {
  if (!error && !success) return null;
  return (
    <div className={`mb-4 rounded-lg px-3 py-2 text-sm ${error ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>
      {error || success}
    </div>
  );
}
