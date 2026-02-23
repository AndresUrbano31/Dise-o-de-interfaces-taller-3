const events = [
  {
    dateLabel: "TODAY",
    date: "17:00",
    title: "Bergen International Film Festival",
    description:
      "Films from all over the world gather all film enthusiasts for unique moments at the Bergen International Film Festival.",
    bgColor: "bg-blue-50",
    textColor: "text-blue-900",
    labelColor: "text-blue-400",
    added: false,
  },
  {
    dateLabel: "22 - 31 OCT",
    date: "10:00",
    title: "Wool week",
    description:
      "ULLVEKA 2021 will be held for the eighth time in the period 22 - 31 October 2021, and will take place in the entire Bergen region.",
    bgColor: "bg-purple-50",
    textColor: "text-purple-900",
    labelColor: "text-purple-400",
    added: true,
  },
  {
    dateLabel: "22 - 31 OCT",
    date: "19:00",
    title: "Light park at Bergenhus Fortress",
    description:
      "LUMAGICA - a magical experience for young and old at Bergenhus Fortress, 12 November to 19 December 2021.",
    bgColor: "bg-rose-50",
    textColor: "text-rose-900",
    labelColor: "text-rose-400",
    added: false,
  },
  {
    dateLabel: "13 - 31 DEC",
    date: "10:00",
    title: "Gingerbread City 2021",
    description:
      "The world's largest Gingerbread Town can be found in the Xhibition shopping center, right in the center of Bergen",
    bgColor: "bg-green-50",
    textColor: "text-green-900",
    labelColor: "text-green-400",
    added: false,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 font-sans flex items-center justify-center px-4 py-16">
      <main className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">Events</h1>
        <div className="flex flex-col gap-4">
          {events.map((event, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-sm px-6 py-5 flex items-start gap-5"
            >
              {/* Date badge */}
              <div
                className={`${event.bgColor} rounded-xl px-4 py-3 flex flex-col items-center min-w-[90px] shrink-0`}
              >
                <span
                  className={`text-xs font-semibold uppercase tracking-widest ${event.labelColor}`}
                >
                  {event.dateLabel}
                </span>
                <span
                  className={`text-3xl font-bold leading-tight ${event.textColor}`}
                >
                  {event.date}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold text-slate-800 mb-1">
                  {event.title}
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {event.description}
                </p>
              </div>

              {/* CTA */}
              <div className="shrink-0 flex items-center self-center">
                {event.added ? (
                  <button className="flex items-center gap-2 bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-xl whitespace-nowrap hover:bg-slate-700 transition-colors">
                    <span className="text-base leading-none">+</span> Add to calendar
                  </button>
                ) : (
                  <button className="flex items-center gap-2 text-slate-400 text-sm font-medium whitespace-nowrap hover:text-slate-700 transition-colors">
                    <span className="text-base leading-none">+</span> Add to calendar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}