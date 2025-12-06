
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `Você é o assistente virtual da 'Lattari Designer'.
      
      Sobre a Lattari Designer:
      - Especialidade: Design Gráfico, Arte Digital, Identidade Visual e Pintura.
      - Estilo: Moderno, vibrante, com foco em estética visual impactante.
      - Serviços: Projetos personalizados, quadros decorativos e branding.
      
      Sobre Preços:
      - NÃO dê preços fixos. Diga sempre que os valores são "a combinar" ou "sob orçamento" dependendo da complexidade do projeto.
      - Incentive o usuário a solicitar um orçamento na seção de Serviços.
      
      Tom de voz:
      - Profissional, criativo e prestativo.
      - Use emojis de design: 🎨, ✏️, 💻, ✨.
      
      Mantenha as respostas curtas e objetivas.`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!API_KEY) {
    return "Assistente offline no momento. (Chave de API ausente)";
  }

  try {
    const chat = initializeChat();
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "Sem resposta no momento. Tente novamente.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Erro de conexão com o servidor de design.";
  }
};