export default function Footer() {
  return (
    <footer className="bg-black px-6 py-14 text-white lg:px-12">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div>
          <h3 className="mb-5 text-xs font-bold uppercase">
            Shop faster with the app
          </h3>

          <div className="flex gap-2">
            <div className="rounded-md border border-gray-500 px-3 py-2 text-[9px]">
              Download on the
              <strong className="block text-sm">App Store</strong>
            </div>

            <div className="rounded-md border border-gray-500 px-3 py-2 text-[9px]">
              Get it on
              <strong className="block text-sm">Google Play</strong>
            </div>
          </div>
        </div>

        <FooterColumn
          title="Help"
          links={[
            'Help Center',
            'Track Order',
            'Shipping Info',
            'Returns',
            'Contact Us',
          ]}
        />

        <FooterColumn
          title="Company"
          links={[
            'Careers',
            'About',
            'Stores',
            'Ambassador Program',
          ]}
        />

        <FooterColumn
          title="Quick Links"
          links={[
            'Blog',
            'Size Guide',
            'Sitemap',
            'Gift Cards',
            'Gift Card Balance',
          ]}
        />

        <div>
          <h3 className="mb-5 text-xs font-bold uppercase">
            Sign up for discounts + updates
          </h3>

          <div className="flex overflow-hidden rounded-md bg-white">
            <input
              placeholder="Phone Number or Email"
              className="min-w-0 flex-1 px-4 py-4 text-sm text-black outline-none"
            />

            <button className="px-5 text-xl text-black">
              →
            </button>
          </div>

          <p className="mt-4 text-xs leading-5 text-gray-300">
            By signing up, you agree to our Terms of Service and
            Privacy Policy.
          </p>

          <div className="mt-8 text-2xl text-gray-300">
            ◎　♪　▶　●　℗
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-col justify-between gap-4 border-t border-gray-700 pt-6 text-xs text-gray-400 lg:flex-row">
        <span>© 2026 Fashion Made. All Rights Reserved.</span>

        <span>
          Promo Terms　 Privacy Policy　 Terms of Service
        </span>
      </div>
    </footer>
  )
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="mb-5 text-xs font-bold uppercase">
        {title}
      </h3>

      <div className="space-y-3 text-sm text-gray-300">
        {links.map((link) => (
          <a href="/" key={link} className="block hover:text-white">
            {link}
          </a>
        ))}
      </div>
    </div>
  )
}