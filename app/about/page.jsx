import HtmlPage from '../../components/HtmlPage';
import { ABOUT_HTML } from '../../lib/pageContent';

export const metadata = { title: "About Us | Assignment 02" };

export default function Page() {
  return <HtmlPage html={ABOUT_HTML} />;
}
