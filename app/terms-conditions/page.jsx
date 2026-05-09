import HtmlPage from '../../components/HtmlPage';
import { TERMSCONDITIONS_HTML } from '../../lib/pageContent';

export const metadata = { title: "Terms and Conditions | Assignment 02" };

export default function Page() {
  return <HtmlPage html={TERMSCONDITIONS_HTML} />;
}
