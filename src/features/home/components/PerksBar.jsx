import {
  FiHeadphones,
  FiRefreshCw,
  FiShield,
  FiTruck,
  FiArrowUpRight,
} from "react-icons/fi";

const perks = [
  { icon: FiTruck, title: "Free shipping", text: "On orders over $100" },
  { icon: FiRefreshCw, title: "Easy returns", text: "30-day return policy" },
  { icon: FiShield, title: "Secure checkout", text: "Simulated safe payments" },
  { icon: FiHeadphones, title: "Friendly support", text: "We’re here to help" },
];

export default function PerksBar() {
  return (
    <section className="container-page relative z-10 -mt-8">
      <ul className="grid overflow-hidden border border-[#263B35]/10 bg-white sm:grid-cols-2 lg:grid-cols-4">
        {perks.map(({ icon: Icon, title, text }, index) => (
          <li
            key={title}
            className="group relative flex items-center gap-4 border-b border-[#263B35]/10 p-6 transition-colors duration-300 hover:bg-[#F8F7F2] sm:odd:border-r sm:even:border-r-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
          >
            {/* ICON */}
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C58B62]/30 text-[#263B35] transition-all duration-300 group-hover:border-[#263B35] group-hover:bg-[#263B35] group-hover:text-white">
              <Icon className="h-5 w-5" strokeWidth={1.5} />
            </span>

            {/* CONTENT */}
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-wide text-[#263B35]">
                {title}
              </p>

              <p className="mt-1 text-xs leading-5 text-[#85877F]">{text}</p>
            </div>

            {/* NUMBER */}
            <span className="absolute right-4 top-3 text-[10px] tracking-widest text-[#C58B62]/70">
              0{index + 1}
            </span>

            {/* HOVER ACCENT */}
            <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#C58B62] transition-all duration-300 group-hover:w-full" />
          </li>
        ))}
      </ul>
    </section>
  );
}
