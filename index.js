let name = "João";
let xp = 1500;

if (xp > 3000) {
    console.log(`${name} você é nivel ouro`);
} else if (xp > 2000) {
    console.log(`${name} você é nivel prata`);
} else if (xp > 1000) {
    console.log(`${name} você é nivel bronze`);
} else if (xp > 500) {
    console.log(`${name} você é nivel ferro`);
} else {
    console.log(`${name} você é nivel iniciante`);
}
