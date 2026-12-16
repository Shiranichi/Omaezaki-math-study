
/* =================================
   ① 日付ごとの開校時間を設定
================================= */

// この部分を編集すれば、開校日と時間を変更できます。

const schedule = {

    "2026-12-16": "休校",
    "2026-12-17": "9:00〜21:00",
    "2026-12-18": "9:00〜21:00",
    "2026-12-19": "休校",
    "2026-12-20": "9:00〜21:00",
    "2026-12-21": "休校",
    "2026-12-22": "9:00〜21:00",
    "2026-12-23": "9:00〜21:00",
    "2026-12-24": "9:00〜21:00",
    "2026-12-25": "9:00〜21:00",
    "2026-12-26": "休校",
    "2026-12-27": "9:00〜21:00",
    "2026-12-28": "9:00〜21:00",
    "2026-12-29": "9:00〜21:00",
    "2026-12-30": "9:00〜21:00",
    "2026-12-31": "休校",
};


/* =================================
   ② HTMLの部品を取得
================================= */

const calendarGrid = document.getElementById("calendar-grid");

const calendarTitle = document.getElementById("calendar-title");

const prevButton = document.getElementById("prev-month");

const nextButton = document.getElementById("next-month");


/* =================================
   ③ 最初に表示する年月
================================= */

const today = new Date();

let currentDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
);


/* =================================
   ④ カレンダーを作る
================================= */

function createCalendar() {

    const year = currentDate.getFullYear();

    const month = currentDate.getMonth();


    // 年月を表示
    calendarTitle.textContent =
        `${year}年${month + 1}月`;


    // カレンダーを空にする
    calendarGrid.innerHTML = "";


    // 曜日を表示
    const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

    weekdays.forEach(day => {

        const element = document.createElement("div");

        element.classList.add(
            "calendar-day",
            "calendar-weekday"
        );

        element.textContent = day;

        calendarGrid.appendChild(element);

    });


    // その月の最初の曜日
    const firstDay = new Date(
        year,
        month,
        1
    ).getDay();


    // その月の最終日
    const lastDate = new Date(
        year,
        month + 1,
        0
    ).getDate();


    // 月初までの空白を作る
    for (let i = 0; i < firstDay; i++) {

        const empty = document.createElement("div");

        empty.classList.add(
            "calendar-day",
            "empty"
        );

        calendarGrid.appendChild(empty);

    }


    // 1日から月末まで表示
    for (let day = 1; day <= lastDate; day++) {

        const dayElement = document.createElement("div");

        dayElement.classList.add("calendar-day");


        // 日付を YYYY-MM-DD の形にする
        const dateKey =
            `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;


        // その日の予定を取得
        const time = schedule[dateKey];


        // 日付の数字を表示
        const dateNumber = document.createElement("span");

        dateNumber.classList.add("date");

        dateNumber.textContent = day;

        dayElement.appendChild(dateNumber);


        // 時間・休校・未設定を表示
        const timeElement = document.createElement("span");


        if (time === "休校") {

            timeElement.classList.add("closed-label");

            timeElement.textContent = "休校";

        } else if (time) {

            timeElement.classList.add("open-time");

            timeElement.textContent = time;

        } else {

            timeElement.classList.add("undecided-label");

            timeElement.textContent = "未定";

        }


        dayElement.appendChild(timeElement);

        calendarGrid.appendChild(dayElement);

    }

}


/* =================================
   ⑤ 前の月へ移動
================================= */

prevButton.addEventListener("click", function() {

    currentDate.setMonth(
        currentDate.getMonth() - 1
    );

    createCalendar();

});


/* =================================
   ⑥ 次の月へ移動
================================= */

nextButton.addEventListener("click", function() {

    currentDate.setMonth(
        currentDate.getMonth() + 1
    );

    createCalendar();

});


/* =================================
   ⑦ 最初のカレンダーを表示
================================= */

createCalendar();
