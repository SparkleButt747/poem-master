const box = document.getElementById("link_box");
const sentences = document.getElementById("sentences");

document.getElementById("button").onclick = () => {
  console.log(box.value);

  requestMemes(box.value).then(response => {
    console.log(response);
    displayMemes(response["data"], 3);
  });

};

async function requestMemes(site) {
  return new Promise((resolve) => {
    axios.get("https://hidden-waters-99407.herokuapp.com/get_verses?link="+site)
      .then(function (response) {
        // handle success
        resolve(response);
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });
  });

}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1) ) + min;
}

function displayMemes(memes, maxCount) {
  while (sentences.hasChildNodes())
    sentences.removeChild(sentences.lastChild);

  let lines = memes[randomInt(0, memes.length-1)].split("\n");

  for (let i = 0; i < lines.length; i++) {
    const p = document.createElement("p");
    p.innerHTML = lines[i];
    console.log(lines[i]);

    sentences.appendChild(p);
  }
}
// Make a request for a user with a given ID


//https://hidden-waters-99407.herokuapp.com/get_verses?link=https://www.bbc.com/news/world-us-canada-56452471
