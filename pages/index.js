import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
       
        <p>
          My name is Calvin Jared Quiambao, a third-year college student at the University of the Assumption, 
          pursuing a degree in computer studies. From a young age, I have been deeply interested in computers, curious about how they work and what drives the technology behind them.
          This passion led me to choose my current field of study, where I continue to develop my skills and expand my knowledge in coding and software development.</p>

          <p>I am originally from Macabebe, Pampanga, and I am committed to further enhancing my expertise in technology as I prepare for a future career in the IT industry.</p>
        

        <p>(This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}