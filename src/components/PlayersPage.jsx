import { useState, useEffect } from 'react'
import { players } from '../data/players'
import PlayerCard from './PlayerCard'
import PlayerModal from './PlayerModal'

const PlayersPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const [filteredPlayers, setFilteredPlayers] = useState(players)
  
  const categories = [
    { id: 'all', name: 'All Players' },
    { id: 'goalkeeper', name: 'Goalkeepers' },
    { id: 'defender', name: 'Defenders' },
    { id: 'midfielder', name: 'Midfielders' },
    { id: 'forward', name: 'Forwards' }
  ]

  // 🔑 FILTER PLAYERS SECARA REAL-TIME
  useEffect(() => {
    const results = players.filter(player => {
      const matchesSearch = 
        player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        player.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        player.nationality.toLowerCase().includes(searchQuery.toLowerCase()) ||
        player.position.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesCategory = 
        selectedCategory === 'all' || 
        player.position.toLowerCase().includes(selectedCategory.toLowerCase())
      
      return matchesSearch && matchesCategory
    })
    setFilteredPlayers(results)
  }, [searchQuery, selectedCategory])

  const openPlayerModal = (player) => {
    setSelectedPlayer(player)
    document.body.style.overflow = 'hidden'
  }

  const closePlayerModal = () => {
    setSelectedPlayer(null)
    document.body.style.overflow = 'auto'
  }

  return (
    <div id="players-section" className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold font-display text-center text-madridGold mb-4">Real Madrid Squad</h1>
      <p className="text-xl text-gray-300 text-center mb-10 max-w-3xl mx-auto">
        Explore the talented players who wear the famous white jersey
      </p>
      
      {/* Search and Categories */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
        <div className="relative w-full md:w-1/2">
          <input
            type="text"
            placeholder="Search players (name, country, position)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-madridDark border border-madridGold/30 rounded-full py-3 px-6 text-lg focus:outline-none focus:ring-2 focus:ring-madridGold focus:border-transparent placeholder-gray-500"
            aria-label="Search players"
          />
          <i className="fas fa-search absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
        </div>
        
        <div className="flex flex-wrap justify-center md:justify-end gap-2">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-madridGold text-madridBlack shadow-md'
                  : 'bg-madridDark text-gray-300 hover:bg-madridBlue hover:text-white'
              }`}
              aria-pressed={selectedCategory === category.id}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
      
      {/* Players Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredPlayers.map(player => (
          <PlayerCard 
            key={player.id} 
            player={player} 
            openModal={openPlayerModal} 
          />
        ))}
      </div>
      
      {filteredPlayers.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4 text-gray-700">
            <i className="fas fa-search"></i>
          </div>
          <p className="text-2xl text-gray-400 font-medium">No players found</p>
          <p className="text-gray-500 mt-2">Try different search terms or category</p>
          <button 
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="mt-4 bg-madridGold text-madridBlack font-bold py-2 px-6 rounded-full hover:bg-yellow-400 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}
      
      {selectedPlayer && (
        <PlayerModal 
          player={selectedPlayer} 
          closeModal={closePlayerModal} 
        />
      )}
    </div>
  )
}

export default PlayersPage