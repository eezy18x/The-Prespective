const BreakingBanner = () => {
  const headlines = "US and Israel launch joint strikes on Iran — Trump warns \"big wave\" yet to come — US Embassy in Saudi Arabia struck by drones — Israel strikes Hezbollah in Beirut — Iran warns Strait of Hormuz vessels will be targeted — Six US service members killed in Kuwait — ";
  
  return (
    <div className="breaking-bar py-2 overflow-hidden">
      <div className="flex items-center">
        <span className="flex items-center gap-2 font-sans font-black text-primary-foreground text-xs tracking-[0.15em] uppercase shrink-0 px-4 bg-primary-foreground/10 py-1 mr-3">
          <span className="w-2 h-2 rounded-full bg-primary-foreground live-pulse" />
          Breaking
        </span>
        <div className="overflow-hidden whitespace-nowrap relative">
          <div 
            className="inline-block whitespace-nowrap"
            style={{ animation: 'tickerScroll 30s linear infinite' }}
          >
            <span className="text-primary-foreground/95 text-sm font-medium font-sans">
              {headlines}{headlines}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BreakingBanner;
