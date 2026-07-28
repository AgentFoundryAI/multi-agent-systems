import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/blog">
            Read the blog
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Practical writing about multi-agent AI architecture, coordination, and reliability.">
      <HomepageHeader />
      <main className={styles.intro}>
        <div className="container">
          <p className={styles.eyebrow}>Latest article</p>
          <Heading as="h2">Why We Need Multi-Agent Systems</Heading>
          <p>
            Learn why complex AI workflows benefit from focused agents with
            explicit ownership, shared state, and independent verification.
          </p>
          <Link to="/blog/multi-agent-systems/why-we-need-multi-agent-systems">
            Read the article →
          </Link>
        </div>
      </main>
    </Layout>
  );
}
