// grade.js - ნიშანი 0-დან - 100-მდე ქულის მიხედვით.

const score = 51;
let grade;

if (score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    score = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

const status = score >= 51 ? "passed" : "not passed";

let message;
switch (grade) {
    case "A":
        message = "შესანიშნავი შედეგია!";
        break;
    case "B":
        message = "ძალიან კარგია!";
        break;
    case "C":
        message = "კარგი შედეგია.";
        break;
    case "D":
        message = "დამაკმაყოფილებელია.";
        break;
    case "E":
        message = "საკმარისია ჩასაბარებლად.";
        break;
    case "F":
        message = "სამწუხაროდ ვერ ჩააბარეთ.";
        break;
    default:
        message = "არასწორი ქულა.";
        break;
}


console.log(`Score: ${score} | Grade: ${grade} | Status: ${status} | Message: ${message}`)