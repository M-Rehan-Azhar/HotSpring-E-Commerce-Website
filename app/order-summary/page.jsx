import HtmlPage from '../../components/HtmlPage';
import { ORDERSUMMARY_HTML } from '../../lib/pageContent';

export const metadata = { title: "Order Summary | Assignment 02" };

export default function Page() {
  return <HtmlPage html={ORDERSUMMARY_HTML} />;
}
