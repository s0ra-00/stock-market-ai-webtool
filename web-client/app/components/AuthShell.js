import Brand from './Brand';

export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="app-shell flex items-center justify-center p-4 text-white">
      <div className="panel w-full max-w-md p-8">
        <Brand className="mb-8" />
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-1 mb-8 text-gray-400">{subtitle}</p>
        {children}
      </div>
    </div>
  );
}
