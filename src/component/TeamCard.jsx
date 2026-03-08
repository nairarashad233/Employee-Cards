function TeamCard(props){
    return(
        <div className="team-card">
            <img src={props.image}></img>
            <h3>{props.name}</h3>
            <p>{props.role}</p>
        </div>
    )
}

export default TeamCard;