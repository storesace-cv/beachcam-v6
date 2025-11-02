interface SurfguruConditionsSectionProps {
  title: string;
  description: string;
  updated: string;
  waveHeight: string;
  good: string;
  wind: string;
  light: string;
  waterTemp: string;
  warm: string;
  tide: string;
  rising: string;
  rating: string;
  goodSession: string;
  period: string;
  consistent: string;
  forecastTitle: string;
  forecastSubtitle: string;
  today: string;
  tomorrow: string;
  dataSource: string;
}

export default function SurfguruConditionsSection(props: SurfguruConditionsSectionProps) {
  const surfguruData = [
    {
      icon: 'ri-water-flash-line',
      label: props.waveHeight,
      value: '3-5 ft',
      status: props.good,
      trend: 'up'
    },
    {
      icon: 'ri-windy-line',
      label: props.wind,
      value: '8 kts SW',
      status: props.light,
      trend: 'stable'
    },
    {
      icon: 'ri-temp-hot-line',
      label: props.waterTemp,
      value: '25°C',
      status: props.warm,
      trend: 'stable'
    },
    {
      icon: 'ri-time-line',
      label: props.tide,
      value: 'Low Incoming',
      status: props.rising,
      trend: 'up'
    },
    {
      icon: 'ri-star-line',
      label: props.rating,
      value: '7/10',
      status: props.goodSession,
      trend: 'up'
    },
    {
      icon: 'ri-time-line',
      label: props.period,
      value: '12-14s',
      status: props.consistent,
      trend: 'stable'
    }
  ];


  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return 'ri-arrow-up-line text-green-400';
      case 'down': return 'ri-arrow-down-line text-red-400';
      default: return 'ri-subtract-line text-white/60';
    }
  };

  return (
    <section id="surfguru" className="py-20 bg-gradient-to-br from-[#0077B6] via-[#0088CC] to-[#00B4D8] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-300 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30 shadow-lg">
              <i className="ri-surfing-line text-2xl text-white"></i>
            </div>
            <h2 className="text-4xl md:text-5xl font-bebas font-bold text-white tracking-wide">
              {props.title}
            </h2>
          </div>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-4 font-inter">
            {props.description}
          </p>
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full border border-white/30">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
            <span className="text-sm font-medium font-oswald">{props.updated}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {surfguruData.map((condition, index) => (
            <div 
              key={index} 
              className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/25 hover:bg-white/20 hover:border-white/35 transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg"
              style={{ 
                boxShadow: '0 8px 32px 0 rgba(255, 255, 255, 0.1)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/20 backdrop-blur-sm border border-white/30">
                  <i className={`${condition.icon} text-xl text-white`}></i>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="px-3 py-1 rounded-full text-xs font-medium bg-white/25 backdrop-blur-sm text-white border border-white/30 font-oswald">
                    {condition.status}
                  </div>
                  <i className={`${getTrendIcon(condition.trend)} text-sm`}></i>
                </div>
              </div>
              <h3 className="font-semibold text-white/90 mb-2 font-oswald text-sm uppercase tracking-wide">{condition.label}</h3>
              <div className="text-3xl font-bold text-white font-bebas tracking-wider">{condition.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white/15 backdrop-blur-md rounded-3xl p-8 border border-white/25 max-w-5xl mx-auto shadow-2xl">
          <div className="text-center mb-6">
            <h3 className="text-3xl font-bold text-white mb-2 font-bebas tracking-wide">{props.forecastTitle}</h3>
            <p className="text-white/80 font-inter">{props.forecastSubtitle}</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { day: props.today, waves: '3-5 ft', wind: '8 kts SW', rating: '7/10', icon: 'ri-sun-line', color: 'text-yellow-300' },
              { day: props.tomorrow, waves: '4-6 ft', wind: '10 kts SW', rating: '8/10', icon: 'ri-sun-cloudy-line', color: 'text-white' },
              { day: 'Qua', waves: '2-4 ft', wind: '15 kts W', rating: '6/10', icon: 'ri-cloudy-line', color: 'text-white/70' },
              { day: 'Qui', waves: '5-7 ft', wind: '12 kts SW', rating: '9/10', icon: 'ri-sun-line', color: 'text-yellow-300' },
              { day: 'Sex', waves: '6-8 ft', wind: '8 kts SW', rating: '9/10', icon: 'ri-sun-line', color: 'text-yellow-300' }
            ].map((forecast, index) => (
              <div 
                key={index} 
                className="text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                <div className="font-semibold text-white mb-2 font-oswald text-lg">{forecast.day}</div>
                <div className="w-10 h-10 mx-auto mb-2 flex items-center justify-center">
                  <i className={`${forecast.icon} ${forecast.color} text-2xl`}></i>
                </div>
                <div className="text-sm font-medium text-white mb-1 font-inter">{forecast.waves}</div>
                <div className="text-xs text-white/70 mb-1 font-inter">{forecast.wind}</div>
                <div className="text-xs font-bold text-green-300 font-oswald">{forecast.rating}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Surfguru Branding and Data Source */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-xl border border-white/30 shadow-lg">
            <div className="w-8 h-8 bg-white/30 backdrop-blur-sm rounded-lg flex items-center justify-center">
              <i className="ri-global-line text-white text-sm"></i>
            </div>
            <div className="text-left">
              <div className="text-sm font-bold font-bebas tracking-wide">Surfguru</div>
              <div className="text-xs font-inter opacity-90">{props.dataSource}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
