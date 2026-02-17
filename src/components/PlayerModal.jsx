const PlayerModal = ({ player, closeModal }) => {
  if (!player) return null

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
      onClick={closeModal}
    >
      <div 
        className="bg-madridDark rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={closeModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl z-10"
        >
          <i className="fas fa-times"></i>
        </button>
        
        <div className="md:flex">
          <div className="md:w-1/2 h-96 md:h-auto relative">
            <img 
              src={player.imageUrl} 
              alt={player.fullName} 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null
                e.target.src = "https://images.unsplash.com/photo-1540855785824-8f0a85f6e7c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-madridBlack/90 to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <div className="text-7xl font-bold text-madridGold mb-2">{player.jerseyNumber}</div>
              <div className="text-2xl font-bold">{player.name}</div>
              <div className="text-xl text-madridGold">{player.position}</div>
            </div>
          </div>
          
          <div className="md:w-1/2 p-8">
            <h2 className="text-3xl font-bold font-display text-madridGold mb-2">{player.fullName}</h2>
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center">
                <i className="fas fa-flag text-madridGold mr-2"></i>
                <span className="font-medium">{player.nationality}</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-calendar text-madridGold mr-2"></i>
                <span>{player.birthDate}</span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-tshirt text-madridGold mr-2"></i>
                <span>Jersey Number: {player.jerseyNumber}</span>
              </div>
            </div>
            
            <p className="text-lg leading-relaxed text-gray-300 mb-6">{player.bio}</p>
            
            <div className="mt-8 pt-6 border-t border-madridGold/30">
              <h3 className="text-xl font-bold mb-3">Career Highlights</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>UEFA Champions League Winner</li>
                <li>La Liga Champion</li>
                <li>FIFA Club World Cup Winner</li>
                <li>Multiple UEFA Super Cup Winner</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlayerModal