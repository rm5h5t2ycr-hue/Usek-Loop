import dynamic from 'next/dynamic';
import Head from 'next/head';

// Import the component (client-side import is fine)
const USEKApp = dynamic(() => import('../components/USEKApp'), { ssr: false });

export default function Home() {
  return (
    <>
      <Head>
        <title>USEK Campus Hub</title>
      </Head>
      <USEKApp />
    </>
  );
}
