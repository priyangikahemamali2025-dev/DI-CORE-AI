
import { GoogleGenAI, Type, GenerateContentResponse, Modality } from "@google/genai";
import { AspectRatio } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getLanguageName = (lang: string) => {
  switch(lang) {
    case 'en': return 'English';
    case 'ko': return 'Korean (한국어)';
    case 'si': return 'Sinhala (සිංහල)';
    case 'ja': default: return 'Japanese (日本語)';
  }
};

export const chatWithAI = async (
  aiProfile: { name: string; personality: string; interactionStyle: string; specialization: string },
  history: { role: 'user' | 'model', parts: { text: string }[] }[],
  userLanguage: string = 'ja',
  useThinking: boolean = false
): Promise<{text: string, sources?: any[]}> => {
  const langName = getLanguageName(userLanguage);
  
  const systemInstruction = `
    IDENTITY: ${aiProfile.name}
    PERSONALITY: ${aiProfile.personality}
    INTERACTION_STYLE: ${aiProfile.interactionStyle}
    SPECIALIZATION: ${aiProfile.specialization}

    MANDATE: RESPOND ONLY IN ${langName}. 
    This is an absolute requirement. Even if previous logs are in English, you must output ${langName}.
  `;

  const config: any = {
    systemInstruction,
    temperature: 0.7,
  };

  // Enable Thinking for complex tasks
  if (useThinking) {
    config.thinkingConfig = { thinkingBudget: 32768 };
  } else {
    // Standard Grounding
    config.tools = [{ googleSearch: {} }];
  }

  const response = await ai.models.generateContent({
    model: useThinking ? 'gemini-3-pro-preview' : 'gemini-3-flash-preview',
    contents: history,
    config
  });

  return {
    text: response.text || "...",
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks
  };
};

export const generateImagePro = async (prompt: string, aspectRatio: string, size: '1K' | '2K' | '4K'): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio as any,
        imageSize: size
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  }
  throw new Error("Generation failed");
};

export const editImage = async (prompt: string, base64Image: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/png' } },
        { text: prompt }
      ]
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
  }
  throw new Error("Editing failed");
};

export const animateImageWithVeo = async (prompt: string, base64Image: string, aspectRatio: '16:9' | '9:16') => {
  const instance = new GoogleGenAI({ apiKey: process.env.API_KEY });
  let operation = await instance.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt,
    image: {
      imageBytes: base64Image.split(',')[1],
      mimeType: 'image/png'
    },
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: aspectRatio
    }
  });
  return operation;
};

// Polling for video generation status
export const getOperationStatus = async (operation: any) => {
  const instance = new GoogleGenAI({ apiKey: process.env.API_KEY });
  return await instance.operations.getVideosOperation({ operation });
};

// Reuse existing utilities
function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
  return bytes;
}

async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
  }
  return buffer;
}

export const playTTS = async (text: string): Promise<void> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
      },
    });
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
      const audioBuffer = await decodeAudioData(decodeBase64(base64Audio), ctx, 24000, 1);
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.start();
    }
  } catch (e) { console.warn('TTS failed', e); }
};
