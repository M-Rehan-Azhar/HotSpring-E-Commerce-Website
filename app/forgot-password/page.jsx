import HtmlPage from '../../components/HtmlPage';
import { FORGET_PASSWORD_HTML } from '../../lib/pageContent';

export const metadata = { title: "Forgot Password | Assignment 02" };

export default function Page() {
  return <HtmlPage html={FORGET_PASSWORD_HTML} />;
}
