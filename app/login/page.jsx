import HtmlPage from '../../components/HtmlPage';
import { LOGIN_PAGE_HTML } from '../../lib/pageContent';

export const metadata = { title: "Login | Assignment 02" };

export default function Page() {
  return <HtmlPage html={LOGIN_PAGE_HTML} />;
}
