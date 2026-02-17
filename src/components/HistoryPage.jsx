import { clubHistory } from '../data/clubHistory'
import { useTheme } from '../App'  // Pastikan import ini ada

const HistoryPage = () => {
  const { themeValues } = useTheme()  // Ambil theme values

  return (
    <div id="history-section" className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold font-display text-madridGold mb-4">Our Glorious History</h1>
          <div className="w-24 h-1 bg-madridGold mx-auto"></div>
        </div>
        
        <div className="bg-madridDark rounded-xl overflow-hidden border border-madridGold/20 mb-12">
          <div className="h-96 bg-cover bg-center" style={{
            backgroundImage: "url('https://www.arup.com/globalassets/images/projects/s/santiago-bernabeu-stadium/santiago-bernabeu-at-night-hero.jpg?width=1840&height=1035&quality=80')"
          }}></div>
          <div className="p-8">
            <h2 className="text-2xl font-bold text-madridGold mb-4">Santiago Bernabéu Stadium</h2>
            <p className="text-gray-300">
              The Santiago Bernabéu Stadium is a football stadium in Madrid, Spain. With a current seating capacity of 81,044, it has been the home stadium of Real Madrid since its completion in 1947. It is the fourth-largest stadium in Spain and the 14th-largest in the European Union.
            </p>
          </div>
        </div>
        
        {/* 🔑 PERBAIKAN: Hapus prose-invert dan tambahkan themeValues.textPrimary */}
        <div className={`prose max-w-none ${themeValues.textPrimary}`} dangerouslySetInnerHTML={{ __html: clubHistory }}></div>
        
        <div className="mt-16 text-center">
          <button 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
            className="bg-madridGold text-madridBlack font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-400 transition-colors shadow-lg inline-flex items-center"
          >
            <i className="fas fa-arrow-up mr-2"></i>
            Back to Top
          </button>
        </div>
      </div>
    </div>
  )
}

export default HistoryPage