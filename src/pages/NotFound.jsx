import { Link } from "react-router-dom";
import { Arrow } from "../components/BrandMark";
import SeoHead from "../components/SeoHead";

export default function NotFound() {
  return (
    <>
      <SeoHead title="Page not found" description="This page is not part of the Adamou Engineers site." />
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">404</p>
          <h1>This page is not on the drawing.</h1>
          <p className="lede">The address does not match a page. The practice is still where you left it.</p>
          <Link className="btn btn-fill" to="/">
            Back to the start <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
