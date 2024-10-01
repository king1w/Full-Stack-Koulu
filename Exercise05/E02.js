const user = (() => {
    const BIRTHDAY = "13.03.2002";
    const location = "jyväskylä";
    const name = "Jere Koskimäki";
    return {
        name,
        location,
        BIRTHDAY
    };
})();
const name = user.name;
const location = user.location;
const birthday = user.BIRTHDAY;

console.log(`${name} lives in ${location} and was born on ${birthday}.`);
