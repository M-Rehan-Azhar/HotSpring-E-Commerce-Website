import HtmlPage from '../../components/HtmlPage';
import { EDIT_SHIPPING_ADDRESS_HTML } from '../../lib/pageContent';

export const metadata = { title: "Edit Shipping Address | Assignment 02" };

export default function Page() {
  return <HtmlPage html={EDIT_SHIPPING_ADDRESS_HTML} />;
}
