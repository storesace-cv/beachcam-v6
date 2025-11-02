import { Card } from "@/components/ui/card";
interface LiveCameraSectionProps {
  title: string;
  altText: string;
}
export const LiveCameraSection = ({
  title,
  altText
}: LiveCameraSectionProps) => {
  return <section id="camera" className="py-16 md:py-24 bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {altText}
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto">
          <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl">
            <div className="relative w-full" style={{
            paddingBottom: "56.25%"
          }}>
              <iframe className="absolute top-0 left-0 w-full h-full" src="https://www.youtube.com/embed/live_stream?channel=UCIo1_w1NQuNxm3_s3Ii_ycg" frameBorder="0" title={altText} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
            
            <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span>LIVE</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            

            

            
          </div>
        </div>
      </div>
    </section>;
};