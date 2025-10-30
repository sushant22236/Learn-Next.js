import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <>
      <h1>Hello from _app.js</h1>
      <Component {...pageProps} />
    </>
  );
}
