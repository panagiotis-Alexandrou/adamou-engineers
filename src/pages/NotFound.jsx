import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { El } from "../components/ui";

export default function NotFound() {
  return (
    <>
      <SeoHead title="Page not found" description="Αυτή η διεύθυνση δεν ανήκει στη σελίδα της Adamou Engineers." />
      <section className="page-intro">
        <div className="wrap">
          <p className="kicker">404</p>
          <h1>This page is not available.</h1>
          <El className="lede">Η διεύθυνση δεν αντιστοιχεί σε σελίδα.</El>
          <p style={{ marginTop: "1.2rem" }}>
            <Link className="btn btn-fill" to="/">
              Back to Home
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
