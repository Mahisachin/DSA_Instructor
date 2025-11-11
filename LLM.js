import {GoogleGenAI} from '@google/genai';
import readlineSync from 'readline-sync';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({apiKey: "AIzaSyDA0oV6JRClfTmOwMoNH0nRwAmz49kcEY8"});

// async function main() {

    // NORMAL

//   const response = await ai.models.generateContent({
//     model: 'gemini-2.0-flash-001',
//     contents: 'Hi, What is my name?',
//   });

// With history manual

// const response = await ai.models.generateContent({
//     model: 'gemini-2.0-flash-001',
//     contents: [
//         {
//             role:'user',
//             parts:[{text:'Hi, I am Sachin'}]
//         },
//         {
//             role:'model',
//             parts:[{text:"Hi Sachin! It's nice to meet you. How can I help you today?"}]
//         },
//         {
//             role:'user',
//             parts:[{text:"What is my name?"}]
//         }
//     ]
//   });





//   console.log(response.text);
// }

// with history saved automatic

const history=[]
async function chatWithAi(userProblem) {
  history.push({
    role:'user',
    parts:[{text:userProblem}]
  })
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: history,
  });

  history.push({
    role:'model',
    parts:[{text:response.text}]
  })
  console.log(response.text);
}


 async function main(){
  const userProblem = readlineSync.question("Ask me anything-->");
  await chatWithAi(userProblem);
  main();
  
 }
 main();