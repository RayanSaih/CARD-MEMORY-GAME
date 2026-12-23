export default function HeadCard(props) {
    return (
    <>
    <div className="game-header">
        <h3 className = "">Memory Card Game</h3>
        <div className="stats">
            <div className="stat-item">
                <span className = "stat-label">SCORE :</span>
                <span className = "stat-value">{props.score}</span>
            </div>
            <div className="stat-item">
                <span className = "stat-label">MOVES :</span>
                <span className = "stat-value">{props.moves}</span>
            </div>
        </div>
        <div className="reset-btn" onClick={props.onReset}>
            <span className="">New Game</span>
        </div>
      
    </div>
       
        
    </>
    ) 
}