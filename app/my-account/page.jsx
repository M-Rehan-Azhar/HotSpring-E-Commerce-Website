import HtmlPage from '../../components/HtmlPage';
import { MY_ACCOUNT_HTML } from '../../lib/pageContent';

export const metadata = { title: "My Account | Assignment 02" };

export default function Page() {
  return <HtmlPage html={MY_ACCOUNT_HTML} />;
}
