function bestTeam(player1, player2) {
  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  } else {
    let Team1 = player1.foul + player1.cardY + player1.cardR;
    let Team2 = player2.foul + player2.cardY + player2.cardR;
    if (Team1 < Team2) {
      return player1.name;
    } else if (Team2 < Team1) {
      return player2.name;
    } else {
      return "Tie";
    }
  }
}
