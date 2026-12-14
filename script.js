const textElement = document.getElementById("rotating-text");
const person = ["Knock knock", "Who's there?", "Elf.", "Elf who?"];

let index = 0;

function cycleText() {
  // text content is set to current array index
  textElement.textContent = person[index];

  // set delay to 1s for the first 3 texts, then 8.2 for the last text (animation length, timing purposes)
  let delay = 1000;
  if (index === person.length - 1) {
    delay = 8200;
  }

  // increment index to move to next text
  index++;

  // reset index back to 0 if index is greater or equal to array length
  if (index >= person.length) {
    index = 0;
  }

  // calls function again after delay
  setTimeout(cycleText, delay);
}

// call the function
cycleText();

// i have never been more grateful for learning java thank u ms. qiu 