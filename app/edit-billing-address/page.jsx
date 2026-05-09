import HtmlPage from '../../components/HtmlPage';
import { EDIT_BILLING_ADDRESS_HTML } from '../../lib/pageContent';

export const metadata = { title: "Edit Billing Address | Assignment 02" };

export default function Page() {
  return <HtmlPage html={EDIT_BILLING_ADDRESS_HTML} />;
}
