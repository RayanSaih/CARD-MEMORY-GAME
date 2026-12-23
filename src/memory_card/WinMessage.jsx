export default function WinMessage(props) {
    return(
        <div className="win-message">
            <h3>CONGRATULATION !!</h3>
            <p>YOU WON AT : {props.moves} moves </p>
        </div>
    )}