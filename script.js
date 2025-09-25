const gifText = document.getElementById("gifText");
const mainGif = document.getElementById("mainGif");
const buttonContainer = document.getElementById("buttonContainer");

let prankMode = false; // prank mode state

// Story tree with IDs and prank toggle
const story = {
  id: "start",
  label: "yes",
  text: "kiss lang katapat nyan",
  gif: "gif2.gif",
  next: [
    {
      id: "btn-ok",
      label: "ok",
      text: "kiss ko ha",
      gif: "gif3.gif",
      next: [
        { id: "btn-next1a", label: "yes", text: "makakatulog kana nyan", gif: "gif4.gif", next: [] },
        { id: "btn-next1b", label: "no", text: "wala talagang kwinta mabohai kapag walang kiss", gif: "gif5.gif", next: [] }
      ]
    },
    {
      id: "btn-ayoko",
      label: "ayoko",
      text: "sure ka?",
      gif: "gif5.gif",
      next: [
        {
          id: "btn-oo",
          label: "oo",
          text: "sure??",
          gif: "gif7.gif",
          next: [
            {
              id: "btn-yes-sure",
              label: "yes",
              text: "sure na sure???",
              gif: "gif6.gif",
              prank: true, // prank ON
              next: [
                {
                  id: "btn-yes-after",
                  label: "yes",
                  text: "cute mo 😆",
                  gif: "gif3.gif",
                  prank: true,
                  next: []
                },
                {
                  id: "btn-no-after",
                  label: "kiss",
                  text: "matutulog ka ng nakangiti nyan",
                  gif: "gif2.gif",
                  prank: false, // prank OFF
                  next: [
                    { id: "btn-yes-normal", label: "ok", text: "kiss ko ha", gif: "gif10.gif", next: [] },
                    { id: "btn-no-normal", label: "no", text: "nakakpanghina", gif: "gif8.gif", next: [] }
                  ]
                }
              ]
            },
            {
              id: "btn-no1",
              label: "no",
              text: "kiss kita para makatulog?",
              gif: "gif4.gif",
              prank: false,
              next: [
                { id: "btn-yes2", label: "yes", text: "mwaps", gif: "gif10.gif", next: [] },
                { id: "btn-no2", label: "no", text: "magpapalamon nlang ako sa lupa", gif: "gif5.gif", next: [] }
              ]
            }
          ]
        },
        {
          id: "btn-no-main",
          label: "no",
          text: "kiss mo na kasi",
          gif: "gif8.gif",
          next: [
            { id: "btn-yes3", label: "yes", text: "makakatulog tayo ng mahimbing nyan", gif: "gif4.gif", next: [] },
            { id: "btn-no3", label: "no", text: "isa shang pusong bato guys", gif: "gif5.gif", next: [] }
          ]
        }
      ]
    }
  ]
};

// Function to create buttons
function createButtons(options) {
  buttonContainer.innerHTML = "";

  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt.label;
    btn.id = opt.id;

    // Reset style
    btn.style.position = "relative";
    btn.style.left = "0px";
    btn.style.top = "0px";

    // Button click
    btn.onclick = (e) => {
      // If prank mode is active and this is a "yes" button → don't proceed, just move it
      if (prankMode && opt.label.toLowerCase() === "yes") {
        moveButtonRandomly(btn);
        return; // block normal behavior
      }

      // Normal behavior
      gifText.textContent = opt.text;
      mainGif.src = opt.gif;

      // Toggle prank mode
      if (opt.prank === true) prankMode = true;
      if (opt.prank === false) prankMode = false;

      if (opt.next && opt.next.length > 0) {
        createButtons(opt.next);
      } else {
        buttonContainer.innerHTML = "";
      }
    };

    buttonContainer.appendChild(btn);
  });
}

// Move button randomly
function moveButtonRandomly(button) {
  const maxX = window.innerWidth - 120;
  const maxY = window.innerHeight - 60;

  const randX = Math.floor(Math.random() * maxX);
  const randY = Math.floor(Math.random() * maxY);

  button.style.position = "absolute";
  button.style.left = `${randX}px`;
  button.style.top = `${randY}px`;
}

// Start the flow
document.getElementById("startBtn").onclick = () => {
  gifText.textContent = story.text;
  mainGif.src = story.gif;
  createButtons(story.next);
};
