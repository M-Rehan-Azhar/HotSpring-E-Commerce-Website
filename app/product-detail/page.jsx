import HtmlPage from '../../components/HtmlPage';
import { PRODUCT_DETAIL_HTML } from '../../lib/pageContent';

export const metadata = { title: "Product Detail | Assignment 02" };

export default function Page() {
  return <HtmlPage html={PRODUCT_DETAIL_HTML} />;
}
