import HtmlPage from '../../components/HtmlPage';
import { ORDERDETAILS_HTML } from '../../lib/pageContent';

export const metadata = { title: "Order Details | Assignment 02" };

export default function Page() {
  return <HtmlPage html={ORDERDETAILS_HTML} />;
}
