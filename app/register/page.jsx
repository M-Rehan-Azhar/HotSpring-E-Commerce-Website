import HtmlPage from '../../components/HtmlPage';
import { REGISTER_PAGE_HTML } from '../../lib/pageContent';

export const metadata = { title: "Register | Assignment 02" };

export default function Page() {
  return <HtmlPage html={REGISTER_PAGE_HTML} />;
}
