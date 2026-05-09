import HtmlPage from '../../components/HtmlPage';
import { CONTACT_HTML } from '../../lib/pageContent';

export const metadata = { title: "Contact | Assignment 02" };

export default function Page() {
  return <HtmlPage html={CONTACT_HTML} />;
}
