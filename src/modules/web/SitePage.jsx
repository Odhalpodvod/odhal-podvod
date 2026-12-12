import Icon from "../../components/Icon.jsx";

// Obsah stránky v prohlížeči (přihlašovací / platební formulář)
export default function SitePage({ page, onLogin }) {
  return (
    <>
      <div className="site-header">
        <span className="site-logo"><Icon name={page.logo} /></span>
        <span className="site-brand">{page.brand}</span>
      </div>

      <div className="site-box">
        <h2>{page.heading}</h2>
        {page.notice && <div className="site-notice">{page.notice}</div>}

        {page.fields.map(f => (
          <div key={f.label}>
            <label className="site-label">{f.label}</label>
            {/* readOnly – nikdo nenapíše skutečné heslo */}
            <input className="site-input" type="text" value={f.value} readOnly />
          </div>
        ))}

        <button className="site-btn" onClick={onLogin}>{page.button}</button>
        <p className="site-demo-note">Údaje jsou vymyšlené – do cvičení nikdy nepiš svá skutečná hesla.</p>
      </div>

      {page.footer && <div className="site-footer">{page.footer}</div>}
    </>
  );
}
