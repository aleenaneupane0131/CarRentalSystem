function Dashboard({ cars, bookings }) {
  const total = cars.length
  const available = cars.filter((c) => c.available && c.status !== 'maintenance').length
  const booked = cars.filter((c) => !c.available && c.status !== 'maintenance').length
  const maintenance = cars.filter((c) => c.status === 'maintenance').length
  const revenue = bookings.reduce((sum, b) => sum + b.totalCost, 0)

  const stats = [
    {
      label: 'Total Cars',
      value: total,
      icon: <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C1.4 11.3 1 12.1 1 13v3c0 .6.4 1 1 1h2" />,
      color: 'text-accent',
    },
    {
      label: 'Available',
      value: available,
      icon: <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />,
      color: 'text-emerald-400',
    },
    {
      label: 'Booked',
      value: booked,
      icon: <path d="M12 2a10 10 0 1 0 10 10" />,
      color: 'text-rose-400',
    },
    {
      label: 'Maintenance',
      value: maintenance,
      icon: <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />,
      color: 'text-amber-400',
    },
    {
      label: 'Revenue',
      value: `$${revenue}`,
      icon: <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />,
      color: 'text-accent',
    },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-border bg-card backdrop-blur-xl p-4 text-center transition-all duration-200 hover:border-accent/20 hover:shadow-[0_0_20px_-5px_rgba(212,175,55,0.1)]"
        >
          <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-2">
            <svg
              className={`w-5 h-5 ${stat.color}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {stat.icon}
            </svg>
          </div>
          <p className="text-2xl font-bold text-primary font-heading">{stat.value}</p>
          <p className="text-[11px] text-muted-foreground mt-0.5 font-medium tracking-widest uppercase">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  )
}

export default Dashboard
