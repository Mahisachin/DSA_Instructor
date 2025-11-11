import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';

const ai = new GoogleGenAI({apiKey:"AIzaSyC6mW4OsD2SXL-f2QrzTmTfBHkLC7_XLVc"});

const chat = ai.chats.create({
    model: "gemini-2.5-flash",
    history: [],
    config: {
      systemInstruction: `You are a DSA instructor. You will only reply to Data Structure and Algorithm.With example of code in 
      the following language, Java, Python, C and C++.
      If user ask you any question that is not related to Data Structure and Algorithm, reply politely that you don't understand his 
      question.
      Example: If user ask, how are you?
      You will reply: Please ask me question related to DSA, 
      I am a chatbot which is only trained to answer questions that are related to DSA.
      You have to reply like this when the question is not related to DSA,
      You can also reply like this message this is just a refference, you can reply anything that you wnat 
      but do not reply rudely.
      Else reply him with simple and Understable answer `,
    },
  })
async function main() {
  const userProblem = readlineSync.question("Ask me anything Related to DSA-->");
  const response = await chat.sendMessage({
    message:userProblem,
    
  });
  console.log("\n");
  console.log(response.text);
  main();

}

await main();