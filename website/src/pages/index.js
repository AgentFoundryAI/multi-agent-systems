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
          <p className={styles.eyebrow}>Start here</p>
          <Heading as="h2">Multi-Agent Systems Series</Heading>
          <p>
            Read the series in order. Each article builds on the ideas introduced
            in the previous one.
          </p>
          <ol className={styles.seriesList}>
            <li>
              <Link to="/blog/multi-agent-systems/why-we-need-multi-agent-systems">
                <strong>Part 1:</strong> Why We Need Multi-Agent Systems
              </Link>
              <span>Start with the problems that make multiple agents useful.</span>
            </li>
            <li>
              <Link to="/blog/multi-agent-systems/core-building-blocks">
                <strong>Part 2:</strong> Core Building Blocks of a Multi-Agent System
              </Link>
              <span>Learn what each component does and which pain it solves.</span>
            </li>
            <li>
              <Link to="/blog/multi-agent-systems/centralized-decentralized-hybrid-architectures">
                <strong>Part 3:</strong> Centralized, Decentralized, and Hybrid MAS Architectures
              </Link>
              <span>Compare where control lives and choose the right structure.</span>
            </li>
          </ol>
        </div>
      </main>
    </Layout>
  );
}
