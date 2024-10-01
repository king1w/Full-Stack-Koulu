const user = (() => {
  const BIRTHDAY = "13.03.2002";
  const location = "jyväskylä";
  const nimi = "Jere Koskimäki";
  return {
    nimi,
    location,
    BIRTHDAY,
  };
})();
const nimi = user.nimi;
const location = user.location;
const birthday = user.BIRTHDAY;

console.log(`${nimi} lives in ${location} and was born on ${birthday}.`);
 