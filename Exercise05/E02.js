const user = (() => {
    const BIRTHDAY = "13.03.2002";

    function getName() {
        return "Jere Koskimäki";
    }

    function getLocation() {
        return "Jyvaskyla";
    }

    return {
        getName,
        getLocation,
        BIRTHDAY
    };
})();
const name = user.getName();
const location = user.getLocation();
const birthday = user.BIRTHDAY;

console.log(`${name} lives in ${location} and was born on ${birthday}.`);
