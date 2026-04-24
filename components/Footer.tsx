export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/mascot-ploot.svg" className="mascot-mini" alt="" />
          <p>a warm little task app. made by two humans and a blob.</p>
        </div>
        <div className="footer-col">
          <h4>Product</h4>
          <ul>
            <li>
              <a href="/#features">features</a>
            </li>
            <li>
              <a href="/#pricing">pricing</a>
            </li>
            <li>
              <a href="/#cocoa">cocoa mode</a>
            </li>
            <li>
              <a href="/#waitlist">waitlist</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>More</h4>
          <ul>
            <li>
              <a href="/blog">blog</a>
            </li>
            <li>
              <a href="/privacy">privacy</a>
            </li>
            <li>
              <a href="/terms">terms</a>
            </li>
            <li>
              <a href="mailto:hi@ploot.app">hi@ploot.app</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Elsewhere</h4>
          <ul>
            <li>
              <a href="https://twitter.com/ploot" rel="me noopener">
                twitter / x
              </a>
            </li>
            <li>
              <a href="https://instagram.com/ploot" rel="me noopener">
                instagram
              </a>
            </li>
            <li>
              <a href="https://mastodon.social/@ploot" rel="me noopener">
                mastodon
              </a>
            </li>
            <li>
              <a href="/rss.xml">rss</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Ploot · all rights reserved</span>
        <span>made with clay &amp; sprout</span>
      </div>
    </footer>
  );
}
