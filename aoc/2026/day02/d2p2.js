const pattern = "roygbvroygbv";

// 3697 correcte !!
const program = "ryyrvrbobvovorobrvvobbororboyvvrbobroboborovboryroyorrooorbborboboyooovrrorovrvbrrryooooorrbrorrrybyrrvyrbborooroooryboyvvybybrbrovyrrrobbrbyybrrvrrryovrovyyvyrrborobrvrobryyrborvovrrrroorrrvryryrryyovbvyboybvoorrbybbrvrbvooyoybborbybvboooorvoyrybrbbrrbbryobrrbrrbrrrooyrrrovvrbrrrbrobrobboyrrrbrororbvrrybvoyovyvbbbrooyvbrrooboobrbrbrborrrryrvborboororryvbrrbrrrbbyobbrryoovbbbyoobbryboobrrrborbbrorvyybvborvoorobrbyrrvbyorybbvbyobboryoorrbvorvbbbyvoryorybrbroobrorryyyroorbovbybrrbrrobbbbvorovryrovbrrrrybrorbryboorvboyrvoorrrbrbvovbbvrvrororobbbrrvroooyobvooyvrbrroyrrroryvrbboyrrvorooorybbyvorrorobbrorbborrbbbbvovryvbvbvvooybbboyyrbrvyvrroobobroyoorroyroovoobborrobyroobrboroooovoobbbvrorrrovrbrybbvbyobyrbbybrbyoroyobbbrvrvyrrobyoobrorvyoroborrorroryoyboyvooobbobyvvbyrbrrbbbrroroyrorbvororrooybobroobrrbbrrorbrboobrbobbrboyvvboooryrorvrvrbrbovrrrrbvrorrooroobyoobbyboryrvryrbbrorybyoooorbrrbobbyooryborybvbybrovobroyyovvvrvoyrovryvroybrvvyroyboooybooyorrorbrobobvoyoobyryyryvoobovbyybovybovoryrorrvrorrybyybrrboo"

function programDistance(program) {
  let i = 0;
  let sum = 0;
  let to = 0;
  let from = 0;
  let dif = 0;

  while (i < program.length) {
    to = pattern.indexOf(program[i], from);
    dif = to === from ? 6 : to - from;
    sum += dif;
    // console.log(from, to, dif, sum);
    from = to > 5 ? to - 6 : to;
    i++;
  }

  return sum
}



console.log(programDistance(program)); // 3697

// Part 2

let rs = ""
let os = ""
let ys = ""
let gs = ""
let bs = ""
let vs = ""

for (let i = 0; i < program.length; i++){
  if (program[i] === "r") rs+="r"
  if(program[i]==="o") os+="o"
  if(program[i]==="y") ys+="y"
  if(program[i]==="g") gs+="g"
  if(program[i]==="b") bs+="b"
  if(program[i]==="v") vs+="v"
}

// reordeno en l'ordre correcte
const newProgram = rs + vs + bs + gs + ys + os

console.log(programDistance(newProgram)) // 6109
