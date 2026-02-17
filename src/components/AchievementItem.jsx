const AchievementItem = ({ number, label }) => {
  return (
    <div className="text-center p-5 bg-madridDark rounded-lg border border-madridGold/30 hover:border-madridGold transition-all">
      <div className="text-4xl font-bold text-madridGold mb-2">{number}</div>
      <div className="text-base font-medium">{label}</div>
    </div>
  )
}

export default AchievementItem