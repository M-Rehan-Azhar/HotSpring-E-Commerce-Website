import HtmlPage from '../../components/HtmlPage';
import { PAYMENTFORM_HTML } from '../../lib/pageContent';

export const metadata = { title: "Payment | Assignment 02" };

export default function Page() {
  return <HtmlPage html={PAYMENTFORM_HTML} />;
}
