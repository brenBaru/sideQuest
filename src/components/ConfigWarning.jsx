// Se muestra cuando faltan las credenciales de Firebase (.env sin completar).
export default function ConfigWarning() {
  return (
    <div className="screen center">
      <div className="card warn">
        <h1>⚙️ Falta conectar Firebase</h1>
        <p>
          La app está lista, pero necesita tus credenciales para funcionar en tiempo real
          entre varios celulares.
        </p>
        <ol>
          <li>Copiá <code>.env.example</code> como <code>.env</code>.</li>
          <li>Completá los datos de tu proyecto Firebase.</li>
          <li>Reiniciá el server (<code>npm run dev</code>).</li>
        </ol>
        <p className="muted">Los pasos detallados están en el <code>README.md</code>.</p>
      </div>
    </div>
  );
}
