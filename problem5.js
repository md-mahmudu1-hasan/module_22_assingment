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
