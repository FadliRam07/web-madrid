const PlayerCard = ({ player, openModal }) => {
  return (
    <div 
      className="bg-madridDark rounded-xl overflow-hidden border border-madridGold/20 hover:border-madridGold transition-all cursor-pointer transform hover:-translate-y-1"
      onClick={() => openModal(player)}
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={player.imageUrl} 
          alt={player.name} 
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null
            e.target.src = "https://images.unsplash.com/photo-1540855785824-8f0a85f6e7c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-madridBlack/90 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="text-5xl font-bold text-madridGold mb-1">{player.jerseyNumber}</div>
          <div className="text-xl font-bold">{player.name}</div>
          <div className="text-madridGold">{player.position}</div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center mb-3">
          <i className="fas fa-flag text-madridGold mr-2"></i>
          <span>{player.nationality}</span>
        </div>
        <div className="flex items-center">
          <i className="fas fa-calendar text-madridGold mr-2"></i>
          <span>Born: {player.birthDate}</span>
        </div>
      </div>
    </div>
  )
}

export default PlayerCard