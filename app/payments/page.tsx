import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Download, CreditCard, Shield, TrendingUp } from "lucide-react";

export const metadata = {
  title: "Payments — Vacation PROPERTY",
  description:
    "Manage your transactions, view invoices, and add secure payment methods for your vacation property bookings.",
};

const transactions = [
  {
    id: "TXN-9824X",
    property: "Helouse Calaboiue",
    amount: "$1,250",
    status: "Completed" as const,
    date: "Mar 12, 2026",
  },
  {
    id: "TXN-7612Y",
    property: "Bali Dream Villa",
    amount: "$3,400",
    status: "Pending" as const,
    date: "Mar 14, 2026",
  },
  {
    id: "TXN-5541A",
    property: "Aspen Ski Cabin",
    amount: "$890",
    status: "Completed" as const,
    date: "Feb 28, 2026",
  },
  {
    id: "TXN-1123B",
    property: "Santorini Blue",
    amount: "$2,100",
    status: "Completed" as const,
    date: "Feb 15, 2026",
  },
];

const stats = [
  {
    icon: CreditCard,
    label: "Total Spent",
    value: "$7,640",
  },
  {
    icon: Shield,
    label: "Secured",
    value: "100%",
  },
  {
    icon: TrendingUp,
    label: "This Month",
    value: "$4,650",
  },
];

export default function PaymentsPage() {
  return (
    <main className="w-full flex-col pb-24">
      {/* Page Header */}
      <section className="relative w-full mt-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="relative w-full h-[300px] sm:h-[350px] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-md">
          <Image
            src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop"
            alt="Secure online payments dashboard"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/20 to-primary/50" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight drop-shadow-xl">
              Your Payments
            </h1>
            <p className="text-white/85 mt-4 text-sm md:text-base max-w-lg font-medium drop-shadow-md">
              Manage your transactions, view invoices, and add secure payment
              methods.
            </p>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <nav
        className="max-w-5xl mx-auto px-6 mt-8 text-sm text-muted"
        aria-label="Breadcrumb"
      >
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
          </li>
          <li>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </li>
          <li aria-current="page" className="text-foreground font-semibold">
            Payments
          </li>
        </ol>
      </nav>

      {/* Stats Cards */}
      <section className="max-w-5xl mx-auto px-6 mt-8 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 border border-border shadow-xs flex items-center gap-4 hover:shadow-sm transition-shadow duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm text-muted font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Transactions Table */}
      <section
        className="max-w-5xl mx-auto px-6 mt-10 w-full"
        aria-labelledby="transactions-heading"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 id="transactions-heading" className="text-xl font-bold text-foreground">
            Recent Transactions
          </h2>
          <button className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 font-semibold text-sm rounded-xl hover:bg-secondary-hover transition-colors duration-200">
            <Download className="w-4 h-4" aria-hidden="true" />
            Download PDF
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-xs border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-secondary/50 text-foreground font-semibold text-xs uppercase tracking-wider">
                  <th scope="col" className="p-5 border-b border-border">
                    Transaction ID
                  </th>
                  <th scope="col" className="p-5 border-b border-border">
                    Property
                  </th>
                  <th scope="col" className="p-5 border-b border-border">
                    Date
                  </th>
                  <th scope="col" className="p-5 border-b border-border">
                    Amount
                  </th>
                  <th scope="col" className="p-5 border-b border-border">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn) => (
                  <tr
                    key={txn.id}
                    className="hover:bg-secondary/30 transition-colors duration-150 border-b border-border/50 last:border-0"
                  >
                    <td className="p-5 font-medium text-foreground/80 text-sm">
                      {txn.id}
                    </td>
                    <td className="p-5 font-bold text-primary text-sm">
                      {txn.property}
                    </td>
                    <td className="p-5 text-muted text-sm">{txn.date}</td>
                    <td className="p-5 font-bold text-foreground text-sm">
                      {txn.amount}
                    </td>
                    <td className="p-5">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                          txn.status === "Completed"
                            ? "bg-success-bg text-success"
                            : "bg-warning-bg text-warning"
                        }`}
                      >
                        {txn.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
