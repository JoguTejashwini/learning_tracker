/* =========================================================
   PERSONAL LEARNING DASHBOARD
   COMPLETE JS
========================================================= */


/* =========================================================
   DATES
========================================================= */

const START_DATE =
    new Date(2026, 7, 16);

const END_DATE =
    new Date(2028, 11, 31);

const STORAGE_KEY =
    "personalLearningDashboard_v3";


/* =========================================================
   CURRICULUM
========================================================= */

const dsaCurriculum = [

    "Learn the basics",
    "Arrays",
    "Strings",
    "Sorting",
    "Binary Search",
    "Linked List",
    "Recursion",
    "Bit Manipulation",
    "Stack & Queue",
    "Sliding Window",
    "Two Pointer",
    "Heaps",
    "Greedy",
    "Binary Trees",
    "Binary Search Tree",
    "Graphs",
    "Dynamic Programming",
    "Tries",
    "Advanced Topics"

];


const communicationCurriculum = [

    "Tell me about yourself.",
    "Why did you choose Computer Science?",
    "Why should we hire you?",
    "What are your strengths?",
    "What is your weakness?",
    "Where do you see yourself in five years?",
    "Why do you want this role?",
    "Tell me about your college.",
    "Tell me about your goals.",
    "Describe yourself in three words.",
    "What motivates you?",
    "How do you handle pressure?",
    "How do you handle failure?",
    "Tell me about a challenge you faced.",
    "Tell me about a time you worked in a team.",
    "Tell me about a conflict with a teammate.",
    "What is your leadership experience?",
    "How do you manage your time?",
    "How do you handle criticism?",
    "Explain your project.",
    "What was your role in the project?",
    "Why did you choose these technologies?",
    "What was the biggest challenge in your project?",
    "How did you solve that problem?",
    "What would you improve in your project?",
    "Explain a technical concept simply.",
    "Give a two-minute technical explanation.",
    "Impromptu speaking practice.",
    "Mock HR interview.",
    "Mock technical interview.",
    "Final interview simulation"

];


const coreCurriculum = [

    "OS — Process Management",
    "OS — Threads",
    "OS — CPU Scheduling",
    "OS — Process Synchronization",
    "OS — Deadlocks",
    "OS — Memory Management",
    "OS — Virtual Memory",
    "OS — File Systems",

    "DBMS — ER Model",
    "DBMS — Relational Model",
    "DBMS — SQL",
    "DBMS — Normalization",
    "DBMS — Transactions",
    "DBMS — Indexing",

    "CN — OSI Model",
    "CN — TCP/IP",
    "CN — IP Addressing",
    "CN — Routing",
    "CN — TCP vs UDP",
    "CN — HTTP / HTTPS",
    "CN — DNS",

    "System Design — Basics",
    "System Design — Scalability",
    "System Design — Load Balancing"

];


/* =========================================================
   DATA
========================================================= */

let data =
    JSON.parse(
        localStorage.getItem(
            STORAGE_KEY
        )
    );


if (
    !data
    ||
    typeof data !== "object"
) {

    data = {};

}


if (
    !data.history
) {

    data.history = {};

}


if (
    !data.dailyOverrides
) {

    data.dailyOverrides = {};

}


if (
    !data.weekend
) {

    data.weekend = {};

}


if (
    !Array.isArray(data.extra)
) {

    data.extra = [];

}


if (
    !data.customPlans
) {

    data.customPlans = {};

}


if (
    !data.exerciseTopic
) {

    data.exerciseTopic =
        "Exercise";

}


/* =========================================================
   SAVE
========================================================= */

function save() {

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(data)

    );

}


/* =========================================================
   DATE FUNCTIONS
========================================================= */

function todayDate() {

    const now =
        new Date();

    return new Date(

        now.getFullYear(),

        now.getMonth(),

        now.getDate()

    );

}


function dateKey(date) {

    return [

        date.getFullYear(),

        String(
            date.getMonth() + 1
        ).padStart(2, "0"),

        String(
            date.getDate()
        ).padStart(2, "0")

    ].join("-");

}


function parseDateKey(key) {

    const parts =
        key.split("-").map(Number);

    return new Date(

        parts[0],

        parts[1] - 1,

        parts[2]

    );

}


function sameDate(a, b) {

    return (

        a.getFullYear()
        ===
        b.getFullYear()

        &&

        a.getMonth()
        ===
        b.getMonth()

        &&

        a.getDate()
        ===
        b.getDate()

    );

}


function formatDate(date) {

    return date.toLocaleDateString(

        "en-IN",

        {

            weekday:
                "long",

            day:
                "numeric",

            month:
                "long",

            year:
                "numeric"

        }

    );

}


/* =========================================================
   FIRST ACTIVE PLAN DATE
========================================================= */

/*
   IMPORTANT:

   Today = August 15.

   First tracking date = August 16.

   Therefore tonight the Plan page shows
   August 16 so you can test it.

   From August 16 onward it automatically
   uses the actual current date.
*/

function getPlanDate() {

    const today =
        todayDate();


    if (
        today < START_DATE
    ) {

        return new Date(
            START_DATE
        );

    }


    if (
        today > END_DATE
    ) {

        return new Date(
            END_DATE
        );

    }


    return new Date(
        today
    );

}


/* =========================================================
   TRACKABLE
========================================================= */

function isTrackableDate(date) {

    return (

        date >= START_DATE

        &&

        date <= END_DATE

    );

}


/* =========================================================
   TOPIC
========================================================= */

function curriculumTopic(
    curriculum,
    date
) {

    const difference =

        date.getTime()
        -
        START_DATE.getTime();


    const days =

        Math.floor(
            difference /
            86400000
        );


    return curriculum[
        days % curriculum.length
    ];

}


function getDailyTopic(
    type,
    curriculum,
    date
) {

    const key =
        dateKey(date);


    if (

        data.dailyOverrides[key]

        &&

        data.dailyOverrides[key][type]

    ) {

        return data.dailyOverrides[key][type];

    }


    return curriculumTopic(
        curriculum,
        date
    );

}


/* =========================================================
   COMPLETION — SINGLE SOURCE OF TRUTH
========================================================= */

/*
   EVERY part of the website calls this.

   Plan button
   Heatmap square
   Progress
   Home
   Pie chart

   all read/write:

   data.history["YYYY-MM-DD"][type]
*/

function setCompletion(
    date,
    type
) {

    if (
        !isTrackableDate(date)
    ) {

        return;

    }


    const key =
        dateKey(date);


    if (
        !data.history[key]
    ) {

        data.history[key] = {};

    }


    data.history[key][type] =
        !Boolean(
            data.history[key][type]
        );


    save();

    render();

}


/* =========================================================
   CHECK COMPLETION
========================================================= */

function isCompleted(
    date,
    type
) {

    const key =
        dateKey(date);


    return Boolean(

        data.history[key]

        &&

        data.history[key][type]

    );

}


/* =========================================================
   PLAN COMPLETION
========================================================= */

function completeToday(type) {

    const date =
        getPlanDate();


    setCompletion(
        date,
        type
    );

}


/* =========================================================
   NAVIGATION
========================================================= */

const navItems =
    document.querySelectorAll(
        ".nav-item"
    );


const pages =
    document.querySelectorAll(
        ".page"
    );


const pageTitles = {

    home:
        "Home",

    plan:
        "Today's Plan",

    progress:
        "Progress",

    weekends:
        "Weekends",

    extra:
        "Extra Activities",

    profile:
        "My Profile"

};


navItems.forEach(
    item => {

        item.addEventListener(

            "click",

            () => {

                const page =
                    item.dataset.page;


                pages.forEach(
                    p =>
                        p.classList.remove(
                            "active-page"
                        )
                );


                document
                    .getElementById(
                        `page-${page}`
                    )
                    .classList.add(
                        "active-page"
                    );


                navItems.forEach(
                    n =>
                        n.classList.toggle(

                            "active",

                            n.dataset.page ===
                            page

                        )
                );


                document.getElementById(
                    "pageTitle"
                ).textContent =
                    pageTitles[page];


                if (
                    window.innerWidth <= 800
                ) {

                    document
                        .getElementById(
                            "sidebar"
                        )
                        .classList.remove(
                            "open"
                        );

                }

            }

        );

    }
);


/* =========================================================
   MOBILE
========================================================= */

document
    .getElementById("mobileMenu")
    .addEventListener(
        "click",
        () => {

            document
                .getElementById(
                    "sidebar"
                )
                .classList.toggle(
                    "open"
                );

        }
    );


/* =========================================================
   HEADER
========================================================= */

function renderHeader() {

    const today =
        todayDate();


    document.getElementById(
        "currentDate"
    ).textContent =
        formatDate(today);


    document.getElementById(
        "dateStatus"
    ).textContent =

        today < START_DATE

            ? "First tracking day: August 16, 2026"

            : "Tracking through December 31, 2028";

}


/* =========================================================
   PLAN
========================================================= */

function renderPlan() {

    const date =
        getPlanDate();


    document.getElementById(
        "planHeading"
    ).textContent =

        sameDate(
            date,
            todayDate()
        )

            ? "Today's Plan"

            : "First Tracking Day";


    document.getElementById(
        "planMessage"
    ).textContent =
        formatDate(date);


    document.getElementById(
        "dsaTopic"
    ).textContent =

        getDailyTopic(
            "dsa",
            dsaCurriculum,
            date
        );


    document.getElementById(
        "communicationTopic"
    ).textContent =

        getDailyTopic(
            "communication",
            communicationCurriculum,
            date
        );


    document.getElementById(
        "coreTopic"
    ).textContent =

        getDailyTopic(
            "core",
            coreCurriculum,
            date
        );


    document.getElementById(
        "exerciseTopic"
    ).textContent =
        data.exerciseTopic;


    updateDoneButton(
        "dsaDone",
        "dsa"
    );


    updateDoneButton(
        "communicationDone",
        "communication"
    );


    updateDoneButton(
        "coreDone",
        "core"
    );


    updateDoneButton(
        "exerciseDone",
        "exercise"
    );


    renderCustomDailyPlans();

}


/* =========================================================
   BUTTON UPDATE
========================================================= */

function updateDoneButton(
    id,
    type
) {

    const button =
        document.getElementById(id);


    const date =
        getPlanDate();


    const completed =
        isCompleted(
            date,
            type
        );


    button.classList.toggle(
        "completed",
        completed
    );


    const names = {

        dsa:
            "Mark DSA Done",

        communication:
            "Mark Communication Done",

        core:
            "Mark Core Done",

        exercise:
            "Mark Exercise Done"

    };


    button.textContent =

        completed

            ? "✓ Completed"

            : `✓ ${names[type]}`;

}


/* =========================================================
   EDIT DAILY TOPIC
========================================================= */

function editTopic(type) {

    const date =
        getPlanDate();


    let current;


    if (
        type === "dsa"
    ) {

        current =
            getDailyTopic(
                "dsa",
                dsaCurriculum,
                date
            );

    }

    else if (
        type === "communication"
    ) {

        current =
            getDailyTopic(
                "communication",
                communicationCurriculum,
                date
            );

    }

    else {

        current =
            getDailyTopic(
                "core",
                coreCurriculum,
                date
            );

    }


    const value =
        prompt(
            "Enter today's topic:",
            current
        );


    if (
        value === null
        ||
        value.trim() === ""
    ) {

        return;

    }


    const key =
        dateKey(date);


    if (
        !data.dailyOverrides[key]
    ) {

        data.dailyOverrides[key] = {};

    }


    data.dailyOverrides[key][type] =
        value.trim();


    save();

    render();

}


/* =========================================================
   EXERCISE TOPIC
========================================================= */

function editExercise() {

    const value =
        prompt(
            "Exercise label:",
            data.exerciseTopic
        );


    if (
        value === null
        ||
        value.trim() === ""
    ) {

        return;

    }


    data.exerciseTopic =
        value.trim();


    save();

    render();

}


/* =========================================================
   HEATMAP
========================================================= */

function renderCalendar(
    containerId,
    type,
    weekendOnly
) {

    const container =
        document.getElementById(
            containerId
        );


    if (
        !container
    ) {

        return;

    }


    container.innerHTML = "";


    const calendar =
        document.createElement(
            "div"
        );


    calendar.className =
        "leetcode-calendar";


    for (
        let year = 2026;
        year <= 2028;
        year++
    ) {

        calendar.appendChild(

            createYearHeatmap(
                year,
                type,
                weekendOnly
            )

        );

    }


    container.appendChild(
        calendar
    );

}


/* =========================================================
   YEAR HEATMAP
========================================================= */

function createYearHeatmap(
    year,
    type,
    weekendOnly
) {

    const box =
        document.createElement(
            "div"
        );


    box.className =
        "heatmap-year";


    const title =
        document.createElement(
            "div"
        );


    title.className =
        "heatmap-year-header";


    title.textContent =
        year;


    box.appendChild(
        title
    );


    const firstDay =
        new Date(
            year,
            0,
            1
        );


    const lastDay =
        new Date(
            year,
            11,
            31
        );


    const firstSunday =
        new Date(
            firstDay
        );


    firstSunday.setDate(

        firstDay.getDate()
        -
        firstDay.getDay()

    );


    const lastSaturday =
        new Date(
            lastDay
        );


    lastSaturday.setDate(

        lastDay.getDate()
        +
        (
            6 -
            lastDay.getDay()
        )

    );


    const weeks = [];


    let cursor =
        new Date(
            firstSunday
        );


    while (
        cursor <= lastSaturday
    ) {

        weeks.push(
            new Date(cursor)
        );


        cursor.setDate(
            cursor.getDate() + 7
        );

    }


    const monthStarts =
        new Map();


    weeks.forEach(
        (week, index) => {

            for (
                let day = 0;
                day < 7;
                day++
            ) {

                const date =
                    new Date(
                        week
                    );


                date.setDate(
                    week.getDate() + day
                );


                if (

                    date.getFullYear()
                    ===
                    year

                    &&

                    date.getDate()
                    ===
                    1

                ) {

                    monthStarts.set(
                        index,
                        date.getMonth()
                    );

                    break;

                }

            }

        }
    );


    /* =====================================================
       MONTH HEADER
    ===================================================== */

    const monthRow =
        document.createElement(
            "div"
        );


    monthRow.className =
        "heatmap-month-row";


    const spacer =
        document.createElement(
            "div"
        );


    spacer.className =
        "heatmap-month-cell";


    spacer.style.width =
        "30px";


    spacer.style.minWidth =
        "30px";


    spacer.style.marginRight =
        "6px";


    monthRow.appendChild(
        spacer
    );


    const months = [

        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"

    ];


    weeks.forEach(
        (week, index) => {

            const cell =
                document.createElement(
                    "div"
                );


            cell.className =
                "heatmap-month-cell";


            if (
                monthStarts.has(index)
            ) {

                cell.classList.add(
                    "month-start"
                );


                cell.textContent =
                    months[
                    monthStarts.get(index)
                    ];

            }


            monthRow.appendChild(
                cell
            );

        }
    );


    box.appendChild(
        monthRow
    );


    /* =====================================================
       MAIN
    ===================================================== */

    const main =
        document.createElement(
            "div"
        );


    main.className =
        "heatmap-main";


    const weekdayLabels =
        document.createElement(
            "div"
        );


    weekdayLabels.className =
        "heatmap-weekday-labels";


    [
        "",
        "Mon",
        "",
        "Wed",
        "",
        "Fri",
        ""
    ].forEach(
        text => {

            const label =
                document.createElement(
                    "span"
                );


            label.textContent =
                text;


            weekdayLabels.appendChild(
                label
            );

        }
    );


    main.appendChild(
        weekdayLabels
    );


    const weekContainer =
        document.createElement(
            "div"
        );


    weekContainer.className =
        "heatmap-weeks";


    weeks.forEach(
        (week, weekIndex) => {

            const weekColumn =
                document.createElement(
                    "div"
                );


            weekColumn.className =
                "heatmap-week";


            if (
                monthStarts.has(weekIndex)
            ) {

                weekColumn.classList.add(
                    "month-start"
                );

            }


            for (
                let day = 0;
                day < 7;
                day++
            ) {

                const date =
                    new Date(
                        week
                    );


                date.setDate(
                    week.getDate() + day
                );


                const cell =
                    createHeatmapCell(

                        date,

                        type,

                        weekendOnly,

                        year

                    );


                weekColumn.appendChild(
                    cell
                );

            }


            weekContainer.appendChild(
                weekColumn
            );

        }
    );


    main.appendChild(
        weekContainer
    );


    box.appendChild(
        main
    );


    return box;

}


/* =========================================================
   CELL
========================================================= */

function createHeatmapCell(
    date,
    type,
    weekendOnly,
    calendarYear
) {

    const cell =
        document.createElement(
            "div"
        );


    cell.className =
        "heat-cell";


    if (
        date.getFullYear()
        !==
        calendarYear
    ) {

        cell.classList.add(
            "outside-year"
        );

        return cell;

    }


    if (

        weekendOnly

        &&

        date.getDay() !== 0

        &&

        date.getDay() !== 6

    ) {

        cell.classList.add(
            "weekend-hidden"
        );

        return cell;

    }


    cell.title =
        formatDate(date);


    if (
        date < START_DATE
    ) {

        cell.classList.add(
            "before-start"
        );

        return cell;

    }


    if (
        date > todayDate()
    ) {

        cell.classList.add(
            "future"
        );

        cell.title +=
            " — Future — Click to mark";

    }


    if (
        sameDate(
            date,
            todayDate()
        )
    ) {

        cell.classList.add(
            "today"
        );

    }


    /*
        THE CRITICAL CHECK.

        This is the exact same function used
        by the Plan page.
    */

    if (
        isCompleted(
            date,
            type
        )
    ) {

        cell.classList.add(
            "completed"
        );

        cell.title +=
            " — Completed";

    }


    /*
        ALL dates from Aug 16 2026 to
        Dec 31 2028 are clickable.
    */

    if (
        isTrackableDate(date)
    ) {

        cell.addEventListener(

            "click",

            () => {

                setCompletion(
                    date,
                    type
                );

            }

        );

    }


    return cell;

}


/* =========================================================
   PROGRESS
========================================================= */

function getActiveTrackingDays() {

    const today =
        todayDate();


    /*
        Before August 16:

        August 16 is considered the active
        first plan day so the user can test.
    */

    if (
        today < START_DATE
    ) {

        return 1;

    }


    const end =

        today > END_DATE
            ? END_DATE
            : today;


    const difference =

        end.getTime()
        -
        START_DATE.getTime();


    return (

        Math.floor(
            difference /
            86400000
        )
        + 1

    );

}


function countCompleted(type) {

    let count =
        0;


    Object.entries(
        data.history
    ).forEach(
        ([key, record]) => {

            const date =
                parseDateKey(key);


            if (
                !isTrackableDate(date)
            ) {

                return;

            }


            if (
                record[type] === true
            ) {

                count++;

            }

        }
    );


    return count;

}


function getProgress(type) {

    const total =
        getActiveTrackingDays();


    if (
        total <= 0
    ) {

        return 0;

    }


    const completed =
        countCompleted(type);


    return Math.min(

        100,

        Math.round(

            (
                completed /
                total
            )
            *
            100

        )

    );

}


/* =========================================================
   HOME DASHBOARD
========================================================= */

let pieChart = null;


function renderHome() {

    const dsa =
        getProgress("dsa");


    const communication =
        getProgress("communication");


    const core =
        getProgress("core");


    const exercise =
        getProgress("exercise");


    const overall =
        Math.round(

            (
                dsa
                +
                communication
                +
                core
                +
                exercise
            )
            /
            4

        );


    /*
        TEXT
    */

    document.getElementById(
        "homeDsaPercent"
    ).textContent =
        `${dsa}%`;


    document.getElementById(
        "homeCommunicationPercent"
    ).textContent =
        `${communication}%`;


    document.getElementById(
        "homeCorePercent"
    ).textContent =
        `${core}%`;


    document.getElementById(
        "homeExercisePercent"
    ).textContent =
        `${exercise}%`;


    document.getElementById(
        "overallPercentage"
    ).textContent =
        `${overall}%`;


    /*
        BARS
    */

    document.getElementById(
        "homeDsaBar"
    ).style.width =
        `${dsa}%`;


    document.getElementById(
        "homeCommunicationBar"
    ).style.width =
        `${communication}%`;


    document.getElementById(
        "homeCoreBar"
    ).style.width =
        `${core}%`;


    document.getElementById(
        "homeExerciseBar"
    ).style.width =
        `${exercise}%`;


    /*
        PIE
    */

    const canvas =
        document.getElementById(
            "progressPieChart"
        );


    if (
        canvas
        &&
        typeof Chart !== "undefined"
    ) {

        if (
            pieChart
        ) {

            pieChart.destroy();

        }


        pieChart =
            new Chart(

                canvas,

                {

                    type:
                        "doughnut",


                    data: {

                        labels: [
                            "Completed",
                            "Remaining"
                        ],


                        datasets: [

                            {

                                data: [

                                    overall,

                                    100 -
                                    overall

                                ],


                                backgroundColor: [

                                    "#16a34a",

                                    "#e5e7eb"

                                ],


                                borderWidth:
                                    0

                            }

                        ]

                    },


                    options: {

                        responsive:
                            true,

                        maintainAspectRatio:
                            false,

                        cutout:
                            "72%",


                        plugins: {

                            legend: {

                                display:
                                    false

                            }

                        }

                    }

                }

            );

    }


    /*
        TODAY'S PLAN
    */

    const date =
        getPlanDate();


    document.getElementById(
        "homePlanDate"
    ).textContent =
        formatDate(date);


    document.getElementById(
        "homeTodayDsa"
    ).textContent =

        getDailyTopic(
            "dsa",
            dsaCurriculum,
            date
        );


    document.getElementById(
        "homeTodayCommunication"
    ).textContent =

        getDailyTopic(
            "communication",
            communicationCurriculum,
            date
        );


    document.getElementById(
        "homeTodayCore"
    ).textContent =

        getDailyTopic(
            "core",
            coreCurriculum,
            date
        );


    document.getElementById(
        "homeTodayExercise"
    ).textContent =
        data.exerciseTopic;


    renderRecommendation({

        dsa,
        communication,
        core,
        exercise

    });

}


/* =========================================================
   RECOMMENDATION
========================================================= */

function renderRecommendation(scores) {

    const subjects = [

        {
            name:
                "DSA",

            score:
                scores.dsa,

            advice:
                "Continue your Striver Sheet sequence and solve problems instead of jumping between resources."

        },

        {
            name:
                "Communication",

            score:
                scores.communication,

            advice:
                "Practice the interview question aloud, review the answer, improve it and repeat."

        },

        {
            name:
                "Core Subjects",

            score:
                scores.core,

            advice:
                "Give the next focused block to OS, DBMS, CN or System Design fundamentals."

        },

        {
            name:
                "Exercise",

            score:
                scores.exercise,

            advice:
                "Keep exercise simple and consistent. You do not need a complicated plan."

        }

    ];


    subjects.sort(
        (a, b) =>
            a.score - b.score
    );


    const weakest =
        subjects[0];


    document.getElementById(
        "recommendationTitle"
    ).textContent =

        weakest.score >= 80

            ? "Your consistency is strong."

            : `${weakest.name} needs more attention.`;


    document.getElementById(
        "recommendationText"
    ).textContent =

        weakest.score >= 80

            ? "All four areas are currently at a strong level. Keep the routine stable."

            : `${weakest.name} is currently at ${weakest.score}%. ${weakest.advice}`;

}


/* =========================================================
   SUMMARY
========================================================= */

function renderSummary() {

    document.getElementById(
        "dsaCount"
    ).textContent =
        countCompleted("dsa");


    document.getElementById(
        "communicationCount"
    ).textContent =
        countCompleted("communication");


    document.getElementById(
        "coreCount"
    ).textContent =
        countCompleted("core");


    document.getElementById(
        "exerciseCount"
    ).textContent =
        countCompleted("exercise");

}


/* =========================================================
   SIDEBAR STREAK
========================================================= */

function renderStreak() {

    let streak =
        0;


    const today =
        todayDate();


    let date =
        new Date(today);


    /*
        Before Aug 16, show zero.
    */

    if (
        today < START_DATE
    ) {

        document.getElementById(
            "sidebarStreak"
        ).textContent =
            "0 days";

        return;

    }


    while (
        date >= START_DATE
    ) {

        const key =
            dateKey(date);


        const record =
            data.history[key];


        const hasAny =
            record
            &&
            (
                record.dsa
                ||
                record.communication
                ||
                record.core
                ||
                record.exercise
            );


        if (
            !hasAny
        ) {

            break;

        }


        streak++;


        date.setDate(
            date.getDate() - 1
        );

    }


    document.getElementById(
        "sidebarStreak"
    ).textContent =

        `${streak} day${streak === 1 ? "" : "s"}`;

}


/* =========================================================
   MOTIVATION
========================================================= */

function renderMotivation() {

    const lines = [

        "Your future self is built by what you repeatedly do today.",

        "You don't need perfect days. You need enough consistent ones.",

        "Progress feels slow when you watch it daily. Look back after months.",

        "One focused day is better than ten days of planning.",

        "Consistency will take you places motivation cannot.",

        "Show up even when the day isn't perfect.",

        "Small progress compounds into a completely different skill level."

    ];


    const index =
        todayDate().getDate()
        %
        lines.length;


    document.getElementById(
        "motivationText"
    ).textContent =
        lines[index];

}


/* =========================================================
   PLAN EDITOR
========================================================= */

function togglePlanEditor() {

    const editor =
        document.getElementById(
            "planEditor"
        );


    const button =
        document.getElementById(
            "editPlansBtn"
        );


    const showing =
        editor.style.display !== "none";


    editor.style.display =
        showing
            ? "none"
            : "block";


    button.textContent =

        showing

            ? "⚙ Edit Plans"

            : "✓ Done Editing";

}


function addCustomPlan() {

    const name =
        document.getElementById(
            "newPlanName"
        ).value.trim();


    const description =
        document.getElementById(
            "newPlanDescription"
        ).value.trim();


    if (
        !name
    ) {

        alert(
            "Enter a plan name."
        );

        return;

    }


    const id =
        "custom_" +
        Date.now();


    data.customPlans[id] = {

        name,
        description

    };


    document.getElementById(
        "newPlanName"
    ).value = "";


    document.getElementById(
        "newPlanDescription"
    ).value = "";


    save();

    render();

}


function renderCustomPlanEditor() {

    const container =
        document.getElementById(
            "customPlanList"
        );


    container.innerHTML = "";


    const plans =
        Object.entries(
            data.customPlans
        );


    if (
        plans.length === 0
    ) {

        container.innerHTML =

            `<div class="custom-empty">
                No custom plans yet.
            </div>`;

        return;

    }


    plans.forEach(
        ([id, plan]) => {

            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "custom-plan-row";


            row.innerHTML = `

                <strong>
                    ${escapeHTML(plan.name)}
                </strong>

                <span>
                    ${escapeHTML(
                plan.description ||
                "No description"
            )}
                </span>

                <div>

                    <button
                        data-custom-edit="${id}">
                        Edit
                    </button>

                    <button
                        data-custom-delete="${id}">
                        Delete
                    </button>

                </div>

            `;


            container.appendChild(
                row
            );

        }
    );

}


function editCustomPlan(id) {

    const plan =
        data.customPlans[id];


    if (
        !plan
    ) {

        return;

    }


    const name =
        prompt(
            "Plan name:",
            plan.name
        );


    if (
        name === null
        ||
        name.trim() === ""
    ) {

        return;

    }


    const description =
        prompt(
            "Description:",
            plan.description
        );


    plan.name =
        name.trim();


    if (
        description !== null
    ) {

        plan.description =
            description.trim();

    }


    save();

    render();

}


function deleteCustomPlan(id) {

    if (
        !data.customPlans[id]
    ) {

        return;

    }


    if (
        !confirm(
            "Delete this plan?"
        )
    ) {

        return;

    }


    delete data.customPlans[id];


    save();

    render();

}


function renderCustomDailyPlans() {

    const container =
        document.getElementById(
            "customDailyPlans"
        );


    container.innerHTML = "";


    const plans =
        Object.entries(
            data.customPlans
        );


    const date =
        getPlanDate();


    const key =
        dateKey(date);


    plans.forEach(
        ([id, plan]) => {

            const completed =

                data.history[key]
                &&
                data.history[key][id];


            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "custom-task-card";


            card.innerHTML = `

                <div class="task-top">

                    <div class="task-icon">
                        ${escapeHTML(
                plan.name
                    .charAt(0)
                    .toUpperCase()
            )}
                    </div>

                    <span>
                        CUSTOM
                    </span>

                </div>


                <h3>
                    ${escapeHTML(plan.name)}
                </h3>


                <p>
                    ${escapeHTML(
                plan.description ||
                "Custom plan"
            )}
                </p>


                <div class="custom-task-actions">

                    <button
                        data-custom-daily-edit="${id}">
                        Edit
                    </button>

                    <button
                        class="${completed
                    ? "completed"
                    : ""
                }"
                        data-custom-complete="${id}">

                        ${completed
                    ? "✓ Completed"
                    : "Mark Done"
                }

                    </button>

                </div>

            `;


            container.appendChild(
                card
            );

        }
    );

}


function completeCustomPlan(id) {

    const date =
        getPlanDate();


    setCompletion(
        date,
        id
    );

}


/* =========================================================
   WEEKENDS
========================================================= */

function renderWeekendHeatmap() {

    renderCalendar(
        "weekendHeatmap",
        "weekend",
        true
    );

}


function renderWeekendPlans() {

    const container =
        document.getElementById(
            "weekendPlans"
        );


    container.innerHTML = "";


    let date =
        new Date(
            START_DATE
        );


    while (
        date.getDay() !== 6
    ) {

        date.setDate(
            date.getDate() + 1
        );

    }


    while (
        date <= END_DATE
    ) {

        const saturday =
            new Date(date);


        const sunday =
            new Date(date);


        sunday.setDate(
            sunday.getDate() + 1
        );


        createWeekendRow(
            saturday,
            "Saturday",
            container
        );


        if (
            sunday <= END_DATE
        ) {

            createWeekendRow(
                sunday,
                "Sunday",
                container
            );

        }


        date.setDate(
            date.getDate() + 7
        );

    }

}


function createWeekendRow(
    date,
    dayName,
    container
) {

    const key =
        dateKey(date);


    if (
        !data.weekend[key]
    ) {

        data.weekend[key] = {

            topic:
                "",

            completed:
                false

        };

    }


    const row =
        document.createElement(
            "div"
        );


    row.className =
        "weekend-plan";


    row.innerHTML = `

        <div class="weekend-date">

            ${dayName},
            ${date.toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    )}

        </div>


        <input
            type="text"
            placeholder="Web development / API / project..."
            value="${escapeHTML(
        data.weekend[key].topic
    )}"
        >


        <button
            class="weekend-done ${data.weekend[key].completed
            ? ""
            : "not-done"
        }">

            ${data.weekend[key].completed
            ? "✓ Done"
            : "Mark Done"
        }

        </button>

    `;


    const input =
        row.querySelector(
            "input"
        );


    input.addEventListener(
        "change",
        () => {

            data.weekend[key].topic =
                input.value.trim();

            save();

        }
    );


    const button =
        row.querySelector(
            ".weekend-done"
        );


    button.addEventListener(
        "click",
        () => {

            data.weekend[key].completed =
                !data.weekend[key].completed;


            save();

            render();

        }
    );


    container.appendChild(
        row
    );

}


/* =========================================================
   EXTRA ACTIVITIES
========================================================= */

function renderExtraActivities() {

    const container =
        document.getElementById(
            "extraActivities"
        );


    container.innerHTML = "";


    if (
        data.extra.length === 0
    ) {

        container.innerHTML = `

            <div class="empty-extra">

                No extra activities yet.

            </div>

        `;

        return;

    }


    data.extra.forEach(
        (activity, index) => {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "extra-item";


            item.innerHTML = `

                <div class="extra-icon">

                    ${escapeHTML(
                activity.title
                    .charAt(0)
                    .toUpperCase()
            )}

                </div>


                <div class="extra-content">

                    <h3>
                        ${escapeHTML(
                activity.title
            )}
                    </h3>

                    <p>
                        ${escapeHTML(
                activity.description
            )}
                    </p>

                </div>


                <div class="extra-actions">

                    <button
                        data-extra-edit="${index}">
                        Edit
                    </button>

                    <button
                        class="${activity.completed
                    ? "completed"
                    : ""
                }"
                        data-extra-complete="${index}">

                        ${activity.completed
                    ? "✓"
                    : "Done"
                }

                    </button>

                    <button
                        data-extra-delete="${index}">
                        ×
                    </button>

                </div>

            `;


            container.appendChild(
                item
            );

        }
    );

}


function addExtraActivity() {

    const title =
        prompt(
            "Activity name:"
        );


    if (
        title === null
        ||
        title.trim() === ""
    ) {

        return;

    }


    const description =
        prompt(
            "Description:"
        );


    data.extra.push({

        title:
            title.trim(),

        description:
            description
                ? description.trim()
                : "",

        completed:
            false

    });


    save();

    render();

}


function editExtra(index) {

    const item =
        data.extra[index];


    const title =
        prompt(
            "Activity:",
            item.title
        );


    if (
        title === null
        ||
        title.trim() === ""
    ) {

        return;

    }


    const description =
        prompt(
            "Description:",
            item.description
        );


    item.title =
        title.trim();


    if (
        description !== null
    ) {

        item.description =
            description.trim();

    }


    save();

    render();

}


function completeExtra(index) {

    data.extra[index].completed =
        !data.extra[index].completed;


    save();

    render();

}


function deleteExtra(index) {

    if (
        confirm(
            "Delete this activity?"
        )
    ) {

        data.extra.splice(
            index,
            1
        );


        save();

        render();

    }

}


/* =========================================================
   PROFILE
========================================================= */

function loadProfile() {

    const profile =
        JSON.parse(

            localStorage.getItem(
                "learningProfile"
            )

        );


    if (
        !profile
    ) {

        return;

    }


    document.getElementById(
        "profileName"
    ).value =
        profile.name || "";


    document.getElementById(
        "profileBranch"
    ).value =
        profile.branch || "";


    document.getElementById(
        "profileYear"
    ).value =
        profile.year || "";


    document.getElementById(
        "profileGoal"
    ).value =
        profile.goal || "";

}


function saveProfile() {

    const profile = {

        name:
            document.getElementById(
                "profileName"
            ).value.trim(),

        branch:
            document.getElementById(
                "profileBranch"
            ).value.trim(),

        year:
            document.getElementById(
                "profileYear"
            ).value.trim(),

        goal:
            document.getElementById(
                "profileGoal"
            ).value.trim()

    };


    localStorage.setItem(

        "learningProfile",

        JSON.stringify(profile)

    );


    alert(
        "Profile saved."
    );

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeHTML(value) {

    return String(value)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}


/* =========================================================
   EVENT LISTENERS
========================================================= */


/*
    Plan completion buttons
*/

document
    .querySelectorAll(
        "[data-complete]"
    )
    .forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    completeToday(
                        button.dataset.complete
                    );

                }
            );

        }
    );


/*
    Edit buttons
*/

document
    .querySelectorAll(
        "[data-edit]"
    )
    .forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    editTopic(
                        button.dataset.edit
                    );

                }
            );

        }
    );


/*
    Exercise edit
*/

document
    .getElementById(
        "editExercise"
    )
    .addEventListener(
        "click",
        editExercise
    );


/*
    Edit Plans
*/

document
    .getElementById(
        "editPlansBtn"
    )
    .addEventListener(
        "click",
        togglePlanEditor
    );


document
    .getElementById(
        "closePlanEditor"
    )
    .addEventListener(
        "click",
        togglePlanEditor
    );


/*
    Add custom plan
*/

document
    .getElementById(
        "addCustomPlan"
    )
    .addEventListener(
        "click",
        addCustomPlan
    );


/*
    Custom plan editor buttons
*/

document
    .getElementById(
        "customPlanList"
    )
    .addEventListener(
        "click",
        event => {

            const edit =
                event.target.dataset.customEdit;


            const remove =
                event.target.dataset.customDelete;


            if (
                edit
            ) {

                editCustomPlan(
                    edit
                );

            }


            if (
                remove
            ) {

                deleteCustomPlan(
                    remove
                );

            }

        }
    );


/*
    Custom daily plans
*/

document
    .getElementById(
        "customDailyPlans"
    )
    .addEventListener(
        "click",
        event => {

            const complete =
                event.target.dataset.customComplete;


            const edit =
                event.target.dataset.customDailyEdit;


            if (
                complete
            ) {

                completeCustomPlan(
                    complete
                );

            }


            if (
                edit
            ) {

                editCustomPlan(
                    edit
                );

            }

        }
    );


/*
    Extra activity
*/

document
    .getElementById(
        "addExtra"
    )
    .addEventListener(
        "click",
        addExtraActivity
    );


document
    .getElementById(
        "extraActivities"
    )
    .addEventListener(
        "click",
        event => {

            const edit =
                event.target.dataset.extraEdit;


            const complete =
                event.target.dataset.extraComplete;


            const remove =
                event.target.dataset.extraDelete;


            if (
                edit !== undefined
            ) {

                editExtra(
                    Number(edit)
                );

            }


            if (
                complete !== undefined
            ) {

                completeExtra(
                    Number(complete)
                );

            }


            if (
                remove !== undefined
            ) {

                deleteExtra(
                    Number(remove)
                );

            }

        }
    );


/*
    Profile
*/

document
    .getElementById(
        "saveProfile"
    )
    .addEventListener(
        "click",
        saveProfile
    );


/* =========================================================
   FINAL RENDER
========================================================= */

function render() {

    renderHeader();

    renderPlan();

    renderCalendar(
        "dsaHeatmap",
        "dsa",
        false
    );

    renderCalendar(
        "communicationHeatmap",
        "communication",
        false
    );

    renderCalendar(
        "coreHeatmap",
        "core",
        false
    );

    renderCalendar(
        "exerciseHeatmap",
        "exercise",
        false
    );

    renderWeekendHeatmap();

    renderWeekendPlans();

    renderExtraActivities();

    renderSummary();

    renderHome();

    renderStreak();

    renderMotivation();

    renderCustomPlanEditor();

    loadProfile();

}


/* =========================================================
   START
========================================================= */

render();