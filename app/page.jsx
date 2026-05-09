import HtmlPage from '../components/HtmlPage';
import { INDEX_HTML } from '../lib/pageContent';

export const metadata = { title: "HotSpring Portable Spas - Home | Assignment 02" };

export default function Page() {
  return <HtmlPage html={INDEX_HTML} />;
}
