import { PortfolioNotFound } from "@/components/public/portfolio-not-found";

/**
 * App-wide not-found boundary (experimental.globalNotFound). Rendered with a
 * 404 status code for any route that can't be matched or calls notFound().
 */
export default function GlobalNotFound() {
  return <PortfolioNotFound />;
}
