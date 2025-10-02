// Define your CSS code as a string
const cssCode = `



/* https://stackoverflow.com/a/16120671 */
/* https://www.pexels.com/photo/person-in-black-pants-and-black-shoes-sitting-on-brown-wooden-chair-4101143/ */
body {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 0;
    margin: 0;
    overflow-x: hidden;
}

header, footer {
    width: 100%;
    font-family: 'Roboto', sans-serif;
}

header {
    background: white;
    color: #424652;
    position: sticky;
    top: 0;
    /* https://shadows.brumm.af */
    box-shadow:
    0px 0.1px 0.7px rgba(0, 0, 0, 0.02),
    0px 0.3px 1.7px rgba(0, 0, 0, 0.028),
    0px 0.6px 3.3px rgba(0, 0, 0, 0.035),
    0px 1.1px 5.8px rgba(0, 0, 0, 0.042),
    0px 2.1px 10.9px rgba(0, 0, 0, 0.05),
    0px 5px 26px rgba(0, 0, 0, 0.07);
}

footer {
    background-color: #EFF2F4;
    color:#73737A;
    max-height: max-content;
    overflow-y: hidden;
    text-align: center;
    bottom: 0;
}

header * {
    display: inline-block;
}

#chart-h1, #resources-h1, #results-h1 {
    text-align: center;
}

header h1 {
    font-size: x-large;
    vertical-align: middle;
    margin: 10pt 20pt 10pt 20pt;
}

header nav {
    font-size: larger;
    vertical-align: middle;
    float: right;
}

header nav {
    margin: 15pt 20pt 5pt 20pt;
}

header nav a {
    vertical-align: middle;
    text-decoration: none;
    color: #424652;
    margin: 0 10pt;
    transition-property: color;
    transition-duration: 0.1s;
}

header nav a:hover, main li:hover{
    color: #5D76C2;
    transition-property: color;
    transition-duration: 0.1s;
}

footer p {
    padding: 10pt 0pt;
}

footer section {
    width: 600px;
    margin: 20pt auto;
    height: max-content;
}



main #question{
   
    margin-left : 25%;
}

main h1 {
   
    color: #6B88D1;
    font-family: 'Roboto', sans-serif;
    font-size: 30pt;
    margin: 10pt 0pt;
}



main h2 {
    color: #73737A;
    font-family: 'Roboto', sans-serif;
    font-size: 20pt;
    margin: 10pt 0pt;
    text-align: center;
}

main h3 {
    color: #73737A;
    font-family: 'Roboto', sans-serif;
    font-size: 18pt;
    margin: 10pt 0pt;
}

main a, header a {
    text-decoration: none;
    color: #73737A;
}

main a:hover {
    text-decoration: underline;
    color: #5D76C2;
}

cite {
    font-size: 12pt;
    color: #8a8a94;
    display: block;
    width: 80%;
    margin: auto;
    font-family: 'Roboto', sans-serif;
}

main p {
    color: #73737A;
    font-family: 'Roboto', sans-serif;
    font-size: 15pt;
    display: inline-block;
    vertical-align: middle;
    margin: 10pt 0pt;
    text-indent: 0pt;
}

main p a, footer a {
    color: #6B88D1;
    text-decoration: none;
}

main #answer {
   
    margin-left : 30%;
}
#answer ul {
    
    color: #73737A;
    font-size: 18pt;
    display: block;
    margin:0pt 40pt;
}


#answer li {
    list-style: circle;
    font-size: 16pt;
    font-family: 'Roboto', sans-serif;
    padding: 5pt 0pt;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
}
#answer li:hover {
    list-style: disc;
}

#question {
    text-indent: 0pt;
    font-size: 16pt;
}

#question, main ul {
    animation: nextQuestion;
    animation-duration: 0.25s;
}

@keyframes nextQuestion {
    from {opacity: 0;}
    to {opacity: 1;}
}
}
`;

// Create a style element and set its content to the CSS code
const styleElement = document.createElement('style');
styleElement.textContent = cssCode;

// Append the style element to the document's head
document.head.appendChild(styleElement);


// Constructor function for question objects.
function Question(question, questionCategory, responseOptions, responseOptionScores) {
    this.question = question;
    this.questionCategory = questionCategory;
    this.responseOptions = responseOptions;
    this.responseOptionScores = responseOptionScores;
    this.userResponse;
}

// Function to display one question on webpage.
function askQuestion(questionObject) {
    let mainEl = document.getElementsByTagName("main")[0];
    mainEl.innerText = "";

    let questionTitle = document.createElement("h1");
    for (let i = 0; i < questionObjects.length; i++) {
        if (questionObjects[i].question == questionObject.question) {
            questionTitle.innerText = `Question ${i + 1} of ${questionObjects.length}`;
            questionTitle.style.marginLeft = "40%";
            
            break;
        }
    }
    mainEl.appendChild(questionTitle);

    let questionEl = document.createElement("p");
    questionEl.innerText = questionObject.question;
    questionEl.setAttribute("id", "question");
    mainEl.appendChild(questionEl);

    let answersEl = document.createElement("ul");
    answersEl.setAttribute("id","answer");
    for (let i = 0; i < questionObject.responseOptions.length; i++) {
        let answerEl = document.createElement("li");
        answerEl.innerText = questionObject.responseOptions[i];
        answersEl.appendChild(answerEl);
    }
    mainEl.appendChild(answersEl);

    document.getElementsByTagName("ul")[0].addEventListener("click", handleResponse);
}

// Function to handle user response (click).
function handleResponse(event) {
    let elementClicked = event.target;

    let questionObject;

    for (let i = 0; i < questionObjects.length; i++) {
        if (document.getElementsByTagName("p")[0].innerText == questionObjects[i].question) {
            questionObjects[i].userResponse = Array.from(elementClicked.parentNode.children).indexOf(elementClicked);
            break;
        }
    }

    if (questionsAlreadyAsked.length == questionObjects.length) {
        document.getElementsByTagName("ul")[0].removeEventListener("click", handleResponse);
        getResults();
    } else {
        askNextQuestion();
    }
}

// Shows the next question on the page. Keeps track of the question that it asks in questionsAlreadyAsked.
function askNextQuestion() {
    for (let i = 0; i < questionObjects.length; i++) {
        if (questionsAlreadyAsked.includes(questionObjects[i])) {
        } else {
            questionsAlreadyAsked.push(questionObjects[i]);
            askQuestion(questionObjects[i]);
            break;
        }
    }
}

// Calculates results of user responses into format results chart can use.
function getResults() {
    // Calculate the total sum of scores
    let totalScore = 0;
    for (let i = 0; i < questionObjects.length; i++) {
        totalScore += questionObjects[i].responseOptionScores[Number(questionObjects[i].userResponse)];
    }

    let percentage = (totalScore /100)*100;

    // Calculate the percentage of total score for each category: low, medium, and high
    // let low = 0;
    // let medium = 0;
    // let high = 0;
    // for (let i = 0; i < questionObjects.length; i++) {
    //     let percentage = (questionObjects[i].responseOptionScores[Number(questionObjects[i].userResponse)] / totalScore) * 100;
    //     if (percentage <= 33.33) {
    //         low += percentage;
    //     } else if (percentage <= 66.66) {
    //         medium += percentage;
    //     } else {
    //         high += percentage;
    //     }
    // }

    // Display the doughnut chart
    showResults(percentage);
}

// Displays results doughnut chart.
function showResults(percentage) {
    // Clear the main element
    let mainEl = document.getElementsByTagName("main")[0];
    mainEl.innerHTML = "";
    // mainEl.style.backgroundImage="url('bg1.jpg')";
    // mainEl.style.background+='width:1500px';
    let ans = document.createElement("h1");
    ans.innerText="";
    ans.style.cssText+='margin-left:20%;margin-top:30px'

    const resultContainer = document.createElement('div');
        resultContainer.classList.add('box', 'has-text-centered');

        const resultText = document.createElement('p');
        resultText.classList.add('title', 'is-4');
        if (percentage <= 35) {
            ans.textContent =`Your depression level is ${percentage.toFixed(2)}%. You have a low risk of depression.`;
            mainEl.appendChild(ans);
            let para = document.createElement("p");
            para.innerText="A solutions to your problem";
            para.style.cssText+='font-size:30px;color:blue;margin-left:40%;margin-top:70px'
            mainEl.appendChild(para);
            var redirectButton = document.createElement("button");
            redirectButton.innerText="TRY it";
            redirectButton.style.cssText = 'color:Black;height:50px;width:100px;font-size:25px;margin-top:100px;border-radius:10px;margin-left:35%;';
            redirectButton.setAttribute("id","redirectbutton");
            
            mainEl.appendChild(redirectButton);

    // Add event listener to the button
    redirectButton.addEventListener('click', function() {
        // Redirect to another HTML file
        window.location.href = 'low.html';
    });
        } else if (percentage <=70) {
            ans.textContent = `Your depression level is ${percentage.toFixed(2)}%. You have a moderate risk of depression.`;
            
            mainEl.appendChild(ans);
            let para = document.createElement("p");
            para.innerText="A solutions to your problem";
            para.style.cssText+='font-size:35px;color:green;margin-left:37%;margin-top:40px'
            mainEl.appendChild(para);
            var redirectButton = document.createElement("button");
            redirectButton.innerText="TRY it";
            redirectButton.style.cssText = 'color:Black;height:50px;width:100px;font-size:20px;margin-top:50px;border-radius:10px;margin-left:50%';
            redirectButton.setAttribute("id","redirectbutton");
            
            mainEl.appendChild(redirectButton);

    // Add event listener to the button
    redirectButton.addEventListener('click', function() {
        // Redirect to another HTML file
        window.location.href = 'medium.html';
    });
        }
            
        else {
            ans.textContent = `Your depression level is ${percentage.toFixed(2)}%. You have a high risk of depression.`;
            mainEl.appendChild(ans);
            let para = document.createElement("p");
            para.innerText="A solutions to your problem";
            para.style.cssText+='font-size:30px;color:green;margin-left:35%;margin-top:70px'
            mainEl.appendChild(para);
            var redirectButton = document.createElement("button");
            redirectButton.innerText="TRY it";
            redirectButton.style.cssText = 'color:Black;height:60px;width:120px;font-size:30px;margin-top:50px;border-radius:10px;margin-left:50%';
            redirectButton.setAttribute("id","redirectbutton");
            
            mainEl.appendChild(redirectButton);

    // Add event listener to the button
    redirectButton.addEventListener('click', function() {
        // Redirect to another HTML file
        window.location.href = 'high.html';
    });
        }
      
}


// // Calculates results of user responses into format results chart can use.
// function getResults() {
//     let totalScore = 0;
//     for (let i = 0; i < questionObjects.length; i++) {
//         totalScore += questionObjects[i].responseOptionScores[Number(questionObjects[i].userResponse)];
//     }

//     let low = 0;
//     let medium = 0;
//     let high = 0;
//     for (let i = 0; i < questionObjects.length; i++) {
//         let percentage = (questionObjects[i].responseOptionScores[Number(questionObjects[i].userResponse)] / totalScore) * 100;
//         if (percentage <= 33.33) {
//             low += percentage;
//         } else if (percentage <= 66.66) {
//             medium += percentage;
//         } else {
//             high += percentage;
//         }
//     }

//     showResults(low, medium,high);
// }

// // Displays results doughnut chart.
// function showResults(low, medium, high) {
//     let mainEl = document.getElementsByTagName("main")[0];
//     mainEl.innerHTML = "";

//     let canvasEl = document.createElement("canvas");
//     canvasEl.setAttribute("id", "myDoughnutChart");
//     mainEl.appendChild(canvasEl);

//     let ctx = canvasEl.getContext('2d');
//     let myDoughnutChart = new Chart(ctx, {
//         type: 'doughnut',
//         data: {
//             labels: ['Low', 'Medium', 'High'],
//             datasets: [{
//                 label: 'Result',
//                 data: [low, medium, high],
//                 backgroundColor: [
//                     'rgba(255, 99, 132, 0.5)',
//                     'rgba(54, 162, 235, 0.5)',
//                     'rgba(255, 206, 86, 0.5)'
//                 ],
//                 borderColor: [
//                     'rgba(255, 99, 132, 1)',
//                     'rgba(54, 162, 235, 1)',
//                     'rgba(255, 206, 86, 1)'
//                 ],
//                 borderWidth: 1
//             }]
//         },
//         options: {
//             responsive: true,
//             maintainAspectRatio: false
//         }
//     });
// }

// Question bank and associated arrays to build question objects out of.
let QuestionCategory = ['Depression', 'Depression', 'Depression', 'Depression', 'Depression', 'Depression', 'Depression', 'Depression', 'Depression', 'Depression'];
let Questions = ['How often you had trouble falling asleep, staying asleep, or sleeping too much?', 'Do you often feel tired or have little energy?', "Have you felt like you're a failure or let yourself or your family down recently?", "Do you often feel restless or have trouble sitting still?", "Have you had thoughts that you would be better off dead or of hurting yourself in some way?", "Have you had difficulty making decisions recently?", "Do you find yourself crying more often than usual?", "How often do you feel anxious or worried about things in your life?", "Do you find it hard to motivate yourself to do things, even tasks, you used to find easy?", "Have you lost interest in spending time with friends or participating in activities you once enjoyed?"];
let ResponseOptions = [['Not at all', 'Several days', 'Half of the days', 'Everyday'], ['Not at all', 'Several days', 'Half of the days', 'Everyday'], ['Not at all', 'Several days', 'Half of the days', 'Everyday'], ['Not at all', 'Several days', 'Half of the days', 'Everyday'], ['Not at all', 'Several days', 'Half of the days', 'Everyday'], ['Not at all', 'Several days', 'Half of the days', 'Everyday'], ['Not at all', 'Several days', 'Half of the days', 'Everyday'], ['Not at all', 'Several days', 'Half of the days', 'Everyday'], ['Not at all', 'Several days', 'Half of the days', 'Everyday'], ['Not at all', 'Several days', 'Half of the days', 'Everyday']];
let ScoringKey = [[0, 3,7,10],[0, 3,7,10],[0, 3,7,10],[0, 3,7,10],[0, 3,7,10],[0, 3,7,10],[0, 3,7,10],[0, 3,7,10],[0, 3,7,10],[0, 3,7,10], ]
let questionObjects = [];

for (let i = 0; i < Questions.length; i++) {
    let tempObj = new Question(Questions[i], QuestionCategory[i], ResponseOptions[i], ScoringKey[i]);
    questionObjects.push(tempObj);
}

let questionsAlreadyAsked = [];

document.getElementById("yes").addEventListener("click", askNextQuestion);
