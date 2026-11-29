document.addEventListener("DOMContentLoaded", function () {

    const league = document.getElementById("league");

    if (league) {
        league.addEventListener("change", function () {
            alert("Selected competition: " + this.value);
        });
    }

});