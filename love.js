
const loveText = document.getElementById("loveText");
const nextBtn = document.getElementById("nextBtn");

const text = ` 
عارفه ان الفتره دي صعبه عليك وضغط اوي بس أنا عارفه انك قدها وعارفه اننا هنعدي اي حاجه سوا ❤️دايما بدعيلك ودايما في بالي وبحاول ادور علي اي طريقه تفضل مقربانا دايما من بعض ❤️انت اغلي واهم حاجه عندي واني فخوره بيك اوي يا اشطر دكتور في الدنيا ونفسي دايما أشوفك ناجح في حياتك وشغلك وكل حاجه ربنا يخليك ليا يا مشمشتي❤️`
const words = text.trim().split(/\s+/);

let index = 0;

function typeWord() {

    if (index < words.length) {

        loveText.textContent += words[index] + " ";

        index++;

        setTimeout(typeWord, 250);

    } else {

        nextBtn.style.display = "block";

    }
}

typeWord();


nextBtn.addEventListener("click", function () {

    window.location.href = "Photo.html";

});