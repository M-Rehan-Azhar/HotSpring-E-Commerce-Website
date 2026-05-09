import HtmlPage from '../../components/HtmlPage';
import { EDITACCOUNT_HTML } from '../../lib/pageContent';

export const metadata = { title: "Edit Account | Assignment 02" };

export default function Page() {
  return <HtmlPage html={EDITACCOUNT_HTML} />;
}
