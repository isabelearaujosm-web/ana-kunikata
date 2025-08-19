
import { GoogleGenAI, Type } from "@google/genai";
import type { BrandIdentity } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    missionStatement: {
      type: Type.STRING,
      description: "Uma declaração de missão concisa e inspiradora para a empresa."
    },
    colorPalette: {
      type: Type.ARRAY,
      description: "Uma paleta de 5 cores complementares. Cada cor deve ter um nome descritivo e seu valor hexadecimal.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: {
            type: Type.STRING,
            description: "O nome descritivo da cor (ex: 'Azul Meia-Noite')."
          },
          hex: {
            type: Type.STRING,
            description: "O código de cor hexadecimal (ex: '#0B192F')."
          }
        },
        required: ["name", "hex"]
      }
    },
    logoConcept: {
      type: Type.STRING,
      description: "Uma descrição detalhada de um conceito de logotipo. Deve ser um prompt que uma IA de geração de imagem poderia usar. Descreva o estilo (minimalista, moderno, vintage), elementos, cores e sensação geral."
    }
  },
  required: ["missionStatement", "colorPalette", "logoConcept"]
};

export const generateBrandIdentity = async (companyName: string, companyDescription:string): Promise<BrandIdentity> => {
  const prompt = `
    Gere uma identidade de marca para uma empresa.
    
    Nome da Empresa: ${companyName}
    Descrição da Empresa: ${companyDescription}

    Siga estritamente o esquema JSON fornecido. A resposta deve ser apenas o JSON.
    Crie uma identidade de marca que seja coesa e reflita os valores e o público-alvo descritos.
    A paleta de cores deve ser harmoniosa e apropriada para a marca.
    O conceito do logotipo deve ser criativo e descritivo.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.8,
      },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);

    // Validate the parsed data structure
    if (
      !parsedData.missionStatement ||
      !Array.isArray(parsedData.colorPalette) ||
      !parsedData.logoConcept
    ) {
      throw new Error("A resposta da IA está malformada.");
    }

    return parsedData as BrandIdentity;

  } catch (error) {
    console.error("Erro ao chamar a API Gemini:", error);
    throw new Error("Não foi possível gerar a identidade da marca. A API pode estar indisponível ou a resposta foi inválida.");
  }
};
