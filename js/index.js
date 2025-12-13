const 정답 = "APPLE";

let attempt = 0; // 0~5
let index = 0; // 0~4
let gameEnded = false;
let timer;

function appStart() {
  const displayGameover = (message) => {
    const div = document.createElement("div");
    div.innerText = message;
    div.style =
      "display:flex; justify-content:center; align-items:center; position:fixed; top:40vh; left:50%; transform:translateX(-50%); background:white; width:240px; height:120px; border:2px solid black; font-size:18px;";
    document.body.appendChild(div);
  };

  const gameover = (message) => {
    gameEnded = true;
    displayGameover(message);
    window.removeEventListener("keydown", handleKeydown);
    clearInterval(timer);
  };

  const handleEnterKey = () => {
    if (index !== 5) return; // 5글자 안 찼으면 무시

    let 맞은갯수 = 0;

    for (let i = 0; i < 5; i++) {
      const block = document.querySelector(
        `.board-block[data-index='${attempt}${i}']`
      );
      const 입력 = block.innerText;
      const 정답글자 = 정답[i];

      if (입력 === 정답글자) {
        block.style.background = "#6AAA64"; // 초록
        맞은갯수++;
      } else if (정답.includes(입력)) {
        block.style.background = "#C9B458"; // 노랑
      } else {
        block.style.background = "#787C7E"; // 회색
      }
      block.style.color = "white";
    }

    if (맞은갯수 === 5) {
      gameover("🎉 정답입니다!");
    } else if (attempt === 5) {
      gameover(`😢 실패! 정답은 ${정답}`);
    } else {
      attempt++;
      index = 0;
    }
  };

  const handleBackspace = () => {
    if (index === 0) return;
    index--;
    const block = document.querySelector(
      `.board-block[data-index='${attempt}${index}']`
    );
    block.innerText = "";
  };

  const handleKeydown = (event) => {
    if (gameEnded) return;

    const key = event.key;
    const keyCode = event.keyCode;

    if (key === "Enter") {
      handleEnterKey();
      return;
    }

    if (key === "Backspace") {
      handleBackspace();
      return;
    }

    if (keyCode >= 65 && keyCode <= 90) {
      if (index >= 5) return;

      const block = document.querySelector(
        `.board-block[data-index='${attempt}${index}']`
      );
      block.innerText = key.toUpperCase();
      index++;
    }
  };

  const startTimer = () => {
    const 시작_시간 = new Date();
    function setTime() {
      const 현재_시간 = new Date();
      const 흐른_시간 = new Date(현재_시간 - 시작_시간);
      const 분 = 흐른_시간.getMinutes().toString().padStart(2, "0");
      const 초 = 흐른_시간.getSeconds().toString().padStart(2, "0");
      const timeDiv = document.querySelector("#timer");
      timeDiv.innerText = `${분}:${초}`;
    }

    timer = setInterval(setTime, 1000);
  };
  startTimer();
  window.addEventListener("keydown", handleKeydown);
}

appStart();
