import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#102b46] text-white">
      <div className="container grid gap-10 py-14 md:grid-cols-3">
        <div>
          <div className="text-2xl font-black">
            XBG <span className="text-[#d6a64b]">AUTOS</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
            Vehicle sourcing and export enquiries for private buyers, businesses
            and organisations.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Explore</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <Link href="/vehicles">All vehicles</Link>
            <Link href="/brands">Vehicle brands</Link>
            <Link href="/mercedes">Mercedes-Benz</Link>
            <Link href="/checkout">Purchase enquiry</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Contact</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <a href="https://wa.me/4447473293176" target="_blank">
              WhatsApp: +44 474 732 93176
            </a>
            <a href="mailto:plivatenetwork@gmail.com">
              plivatenetwork@gmail.com
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container flex flex-col justify-between gap-2 py-5 text-xs text-slate-400 sm:flex-row">
          <span>
            © {new Date().getFullYear()} XBG Autos. All rights reserved.
          </span>
          <span>
            Vehicle availability and specifications must be confirmed before
            purchase.
          </span>
        </div>
      </div>
    </footer>
  );
}
