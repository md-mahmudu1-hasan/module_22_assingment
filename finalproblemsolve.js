function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  } else {
    let fine = fare + fare * (20 / 100) + 30;
    return fine;
  }
}

function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  } else {
    return str.split(" ").join("").toUpperCase();
  }
}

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


function isSame(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Invalid";
  } else {
    if (arr1.length !== arr2.length) {
      return false;
    } else{
      for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
          return false;
        }
      }
    }
     return true;
  }
}


function resultReport(marks) {
  if (!Array.isArray(marks)) {
    return "Invalid";
  } else {
    let pass = 0;
    let fail = 0;
    for (let mark of marks) {
      if (mark < 40) {
        fail++;
      } else {
        pass++;
      }
    }

    let sum = 0;
    let length = marks.length;
    for (let mark of marks) {
      sum = sum + mark;
    }
    let avarage = sum / length;
    let finalScore = Math.round(avarage);
    if (marks.length === 0) {
      return { finalScore: 0, pass: 0, fail: 0 };
    } else {
      return {
        finalScore: finalScore,
        pass: pass,
        fail: fail,
      };
    }
  }
}
