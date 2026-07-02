import Footer from "./Footer";
import Header from "./Header";

export default function PageShell({ page, children, afterContent }) {
  return (
    <>
      <Header />
      {children || <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: page.html }} />}
      {afterContent}
      <Footer variant={page.footerVariant} />
    </>
  );
}
