const calendar = document.querySelector('.calendar');
const popupOverlay = document.getElementById("popup-overlay");
const popupTitle = document.getElementById("popup-title");
const popupDesc = document.getElementById("popup-desc");
const popupClose = document.getElementById("popup-close");
const popupReason = document.getElementById("popup-reason");

// 2026년 1월 설정
const year = 2026;
const month = 0; // 1월
const daysInMonth = 31;
const startDay = 4; // 1월 1일은 목요일

// 치킨 데이 (테스트용)
// 🍗 한국 기준 + 스포츠 치킨 이벤트
// 🍗 한국 기준 + 요일 균형 치킨 이벤트
const chickenEvents = {
    1: {
      event: '신정 (공휴일)',
      chicken: '오리지널 후라이드'
    },
    3: {
      event: 'NBA 빅매치 · GSW vs LAL',
      chicken: '양념치킨'
    },
    6: {
      event: '연초 피로 누적',
      chicken: '간장치킨'
    },
    9: {
      event: '불금',
      chicken: '핫후라이드'
    },
    18: {
      event: 'LOL 빅경기 · T1 vs GEN',
      chicken: '순살치킨'
    },
    27: {
      event: '손흥민 소속팀 경기',
      chicken: '반반치킨'
    }
  };
  
  

// 요일 라벨 7칸은 이미 있으니까, 그 다음부터 채운다

// 빈 칸 채우기
for (let i = 0; i < startDay; i++) {
  const empty = document.createElement('div');
  empty.className = 'day empty';
  calendar.appendChild(empty);
}

// 날짜 채우기
for (let day = 1; day <= daysInMonth; day++) {
  const dayCell = document.createElement('div');
  dayCell.className = 'day';

  const dayNumber = document.createElement('div');
  dayNumber.className = 'day-number';
  dayNumber.textContent = day;
  dayCell.appendChild(dayNumber);

  // 치킨 아이콘 추가
  
    // 🍗 치킨 이벤트가 있는 날만 아이콘 추가
  if (chickenEvents[day]) {
    const icon = document.createElement('img');
    icon.src = 'chicken.svg';
    icon.className = 'chicken-icon';
    
    icon.dataset.date = day;
    icon.dataset.event = chickenEvents[day].event;
    icon.dataset.chicken = chickenEvents[day].chicken;
    
    icon.addEventListener("click", () => {
        popupTitle.textContent = `1월 ${day}일 · ${chickenEvents[day].event}`;
        popupDesc.textContent = `${chickenEvents[day].chicken} 어때요?`;
        popupOverlay.classList.remove("hidden");
    });
    
    dayCell.appendChild(icon);
 }
      
  

  calendar.appendChild(dayCell);
}


popupClose.addEventListener("click", () => {
  popupOverlay.classList.add("hidden");
});

popupOverlay.addEventListener("click", (e) => {
  if (e.target === popupOverlay) {
    popupOverlay.classList.add("hidden");
  }
});
