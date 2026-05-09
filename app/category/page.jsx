import HtmlPage from '../../components/HtmlPage';
import { CATEGORY_HTML } from '../../lib/pageContent';

export const metadata = { title: "Products | Assignment 02" };

export default function Page() {
  return <HtmlPage html={CATEGORY_HTML} />;
}
