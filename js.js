const question = [
  {
    q: 'What is the capital of France?',
    answer: [
      { text: 'Madrid', state: 'false' },
      { text: 'Paris', state: 'true' },
      { text: 'Berlin', state: 'false' },
      { text: 'Rome', state: 'false' }
    ]
  },
  {
    q: 'Which planet is known as the Red Planet?',
    answer: [
      { text: 'Earth', state: 'false' },
      { text: 'Venus', state: 'false' },
      { text: 'Mars', state: 'true' },
      { text: 'Jupiter', state: 'false' }
    ]
  },
  {
    q: 'What is the largest ocean on Earth?',
    answer: [
      { text: 'Atlantic Ocean', state: 'false' },
      { text: 'Pacific Ocean', state: 'true' },
      { text: 'Indian Ocean', state: 'false' },
      { text: 'Arctic Ocean', state: 'false' }
    ]
  },
  {
    q: 'Which language runs in a web browser?',
    answer: [
      { text: 'Java', state: 'false' },
      { text: 'C++', state: 'false' },
      { text: 'Python', state: 'false' },
      { text: 'JavaScript', state: 'true' }
    ]
  },
  {
    q: 'What does HTML stand for?',
    answer: [
      { text: 'Hyper Text Markup Language', state: 'true' },
      { text: 'High Text Markdown Language', state: 'false' },
      { text: 'Hyperlink and Text Markup Language', state: 'false' },
      { text: 'Home Tool Markup Language', state: 'false' }
    ]
  }
];
let questionElement = document.querySelector('#question');
let  answerElement = document.querySelector('.answer-buttons');
let score = 0;
let nowQuestion = 0;
function ShowQuestion(nowQuestion) {
    questionElement.innerHTML = nowQuestion+1 +"."+question[nowQuestion].q;
    answerElement.innerHTML="";
question[nowQuestion].answer.forEach(element => {
    let btn = document.createElement('button');
    btn.classList.add('btn')
    btn.textContent = element.text;
      btn.dataset.state = element.state;
    answerElement.appendChild(btn);
});
}
ShowQuestion(0)
function ShowScore(score) {
    let sec_score = document.querySelector('.sec-score')
    let sec_quiz = document.querySelector('.sec-quiz')
    let p_score = document.querySelector('.score')
    sec_score.style.display="block";
    sec_quiz.style.display="none";
    p_score.textContent=`your score is ${score} from 5`
}
answerElement.addEventListener('click',function(e){
    nowQuestion+=1;   
    if (e.target.tagName=="BUTTON") {
        let selectAnswer = e.target;
        if (selectAnswer.dataset.state=="true") {
            selectAnswer.classList.add('correct');
            score+=1
        }
        else{
            selectAnswer.classList.add('false');
            answerElement.querySelectorAll('button').forEach(element => {
                if (element.dataset.state=="true") {
                         element.classList.add('correct')
                }
            })
        }
         answerElement.querySelectorAll('button').forEach(element => {
                        element.disabled=true;
                        element.style.cursor="not-allowed";
            })
            let nextButton = document.querySelector('#next-btn');
            nextButton.style.display="block";
            nextButton.addEventListener('click' , ()=>{
                   if (nowQuestion<question.length) {
                     ShowQuestion(nowQuestion)
                   }
                   else{
                    ShowScore(score)
                   }
            })
    }
})