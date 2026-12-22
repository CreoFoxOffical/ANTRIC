import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link className="wordmark footer-logo" href="/">
            ANTRIC<span className="brand-mark">.</span>
          </Link>
          <p>
            Considered clothing for wherever
            <br /> the day takes you.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/shop?new=true">New arrivals</Link>
          <Link href="/collections">Collections</Link>
          <Link href="/shop?audience=Men">Men</Link>
          <Link href="/shop?audience=Women">Women</Link>
          <Link href="/shop?sale=true">Sale</Link>
        </div>
        <div>
          <h3>Customer care</h3>
          <Link href="/account">My account</Link>
          <Link href="/account/orders">Track orders</Link>
          <Link href="/wishlist">Wishlist</Link>
          <Link href="/help">Contact & delivery</Link>
          <Link href="/policies/shipping">Shipping & delivery</Link>
          <Link href="/policies/returns">Returns & exchanges</Link>
        </div>
        <div>
          <h3>ANTRIC</h3>
          <Link href="/about">
            Our story <ArrowUpRight size={13} />
          </Link>
          <Link href="/help">
            Get in touch <ArrowUpRight size={13} />
          </Link>
          <Link href="/admin">
            Admin showroom <ArrowUpRight size={13} />
          </Link>
          <Link href="/policies/privacy">Privacy</Link>
          <Link href="/policies/terms">Terms of use</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ANTRIC</span>
        <span>India · INR ₹</span>
        <span>Designed for everyday.</span>
      </div>
    </footer>
  );
}
