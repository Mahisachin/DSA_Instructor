import {GoogleGenAI} from '@google/genai';
import readlineSync from 'readline-sync';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({apiKey: "AIzaSyDA0oV6JRClfTmOwMoNH0nRwAmz49kcEY8"});

const chat = ai.chats.create({
    model: "gemini-2.5-flash",
    history: [],
  })

  async function main(){
    const userProblem = readlineSync.question("Ask me anything-->");
    const response = await chat.sendMessage({
      message: userProblem,
    })

    console.log(response.text);
    main();
  }

  main();