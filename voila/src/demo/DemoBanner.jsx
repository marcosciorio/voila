import { resetDemo } from './mockBackend';

// Shown only in the GitHub Pages demo.
export default function DemoBanner() {
    const reset = () => {
        resetDemo();
        window.location.hash = '#/';
        window.location.reload();
    };
    return (
        <div className="fixed bottom-0 inset-x-0 z-50 bg-gray-900/90 text-white text-sm px-4 py-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>🧪 <b>Demo</b>: i dati restano nel tuo browser.</span>
            <span>Utente: <code>user@voila.demo</code></span>
            <span>Chef: <code>chef1@voila.demo</code></span>
            <span>Password: <code>demo1234</code></span>
            <button onClick={reset} style={{ background: 'transparent', color: 'inherit', padding: 0, border: 'none', boxShadow: 'none', textDecoration: 'underline', width: 'auto' }}>Ripristina demo</button>
        </div>
    );
}
