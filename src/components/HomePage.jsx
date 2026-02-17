import AchievementItem from './AchievementItem'

const HomePage = ({ onNavigate }) => {
  return (
    <div className="relative bg-gradient-to-r from-madridDark to-madridBlack">
      <div 
        className="h-[70vh] md:h-[80vh] bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1587495580127-28b58e9d3b7a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
          <div className="text-center px-4 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold font-display text-madridGold mb-4 animate-fade-in">
              Hala Madrid!
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-6 animate-fade-in animation-delay-200">
              The most prestigious football club in the world
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4 animate-fade-in animation-delay-300">
              <button 
                onClick={() => {
                  onNavigate('players');
                  setTimeout(() => {
                    document.getElementById('players-section')?.scrollIntoView({behavior: 'smooth'});
                  }, 100);
                }}
                className="bg-madridGold text-madridBlack font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-400 transition-colors shadow-lg transform hover:scale-105"
              >
                <i className="fas fa-futbol mr-2"></i>
                Meet The Squad
              </button>
              <button 
                onClick={() => {
                  onNavigate('history');
                  setTimeout(() => {
                    document.getElementById('history-section')?.scrollIntoView({behavior: 'smooth'});
                  }, 100);
                }}
                className="bg-madridDark border-2 border-madridGold text-madridGold font-bold py-3 px-8 rounded-full text-lg hover:bg-madridBlack transition-colors shadow-lg transform hover:scale-105"
              >
                <i className="fas fa-history mr-2"></i>
                Our Glorious History
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div id="achievements" className="container mx-auto px-4 py-16 bg-madridBlack">
        <h2 className="text-3xl font-bold font-display text-center text-madridGold mb-10">Our Legacy</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 max-w-5xl mx-auto">
          <AchievementItem number="14" label="UCL Titles" />
          <AchievementItem number="35" label="La Liga" />
          <AchievementItem number="20" label="Copa del Rey" />
          <AchievementItem number="5" label="Club World Cup" />
          <AchievementItem number="1902" label="Founded" />
          <AchievementItem number="81,044" label="Bernabéu Capacity" />
        </div>
      </div>
    </div>
  )
}

export default HomePage