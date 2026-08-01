import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";

export default function NotFound(): ReactNode {
  return (
    <Layout
      title="Page not found"
      description="The requested Confii page could not be found."
    >
      <main className="pageHero">
        <div className="container">
          <p className="eyebrow">404 - Missing source</p>
          <h1>This value has no origin.</h1>
          <p>
            The page may have moved, or the address may be incomplete. Search
            the documentation or return to a known layer.
          </p>
          <p>
            <Link className="button button--primary" to="/docs/">
              Search documentation
            </Link>{" "}
            <Link className="button button--secondary" to="/">
              Return home
            </Link>
          </p>
        </div>
      </main>
    </Layout>
  );
}
