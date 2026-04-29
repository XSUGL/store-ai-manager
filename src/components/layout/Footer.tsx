export default function Footer() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "[STORE_NAME]";

  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-heading font-bold text-lg mb-4">{storeName}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Premium products, curated for those who appreciate exceptional quality
            and timeless design.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-sm mb-4 uppercase tracking-wider">
            Navigation
          </h4>
          <ul className="space-y-2">
            {[
              { href: "/", label: "Home" },
              { href: "/products", label: "Products" },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-sm mb-4 uppercase tracking-wider">
            Policies
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Free shipping over $100</li>
            <li>30-day returns</li>
            <li>1-year warranty</li>
            <li>24/7 support</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          &copy; {new Date().getFullYear()} {storeName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
