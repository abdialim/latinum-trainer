const words = {
    muscles: [
      ["Musculus biceps brachii", "Двуглавая мышца плеча"],
      ["Musculus deltoideus", "Дельтовидная мышца"],
    ],
  
    bones: [
      ["Humerus", "Плечевая кость"],
      ["Femur", "Бедренная кость"],
    ],
  
    nerves: [
      ["Nervus opticus", "Зрительный нерв"],
      ["Nervus facialis", "Лицевой нерв"],
    ],
  
    skull: [
      ["Os frontale", "Лобная кость"],
      ["Os temporale", "Височная кость"],
      ["Os zygomaticum", "Скуловая кость"],
      ["Os maxilla", "Верхняя челюсть"],
      ["Os mandibula", "Нижняя челюсть"]
    ]
  };
  
  let current = null;
  
  const latinWord = document.getElementById("latinWord");
  const result = document.getElementById("result");
  const answer = document.getElementById("answer");
  const category = document.getElementById("category");
  
  document.getElementById("newWord").onclick = () => {
    const list = words[category.value];
  
    current = list[Math.floor(Math.random() * list.length)];
  
    // теперь показываем русский вариант
    latinWord.textContent = current[1];
  
    result.textContent = "";
    answer.value = "";
  };
  
  document.getElementById("check").onclick = () => {
    if (!current) return;
  
    const user = answer.value.trim().toLowerCase();
    const right = current[0].toLowerCase();
  
    if (user === right) {
      result.textContent = "Правильно ✅";
      result.style.color = "lightgreen";
    } else {
      result.textContent = `Неправильно ❌  
  Правильно: ${current[0]}`;
      result.style.color = "red";
    }
  };
  
  /* 🌙 ТЁМНАЯ ТЕМА */
  document.getElementById("themeToggle").onclick = () => {
    document.body.classList.toggle("dark");
  };
  