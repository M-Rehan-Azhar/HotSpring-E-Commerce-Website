import HtmlPage from '../../components/HtmlPage';
import { SHOPPINGCART_HTML } from '../../lib/pageContent';

export const metadata = { title: "Shopping Cart | Assignment 02" };

export default function Page() {
  return <HtmlPage html={SHOPPINGCART_HTML} />;
}
