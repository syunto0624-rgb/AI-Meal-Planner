import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, Meal } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const mealPlanSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      mealType: { type: Type.STRING, description: '食事の種類 (例: 朝食, 昼食, 夕食, または単に 食事)' },
      recipeName: { type: Type.STRING, description: '料理名' },
      description: { type: Type.STRING, description: '料理の簡単な説明' },
      ingredients: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: '材料のリスト (例: ["鶏むね肉 100g", "ブロッコリー 50g"])'
      },
      instructions: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: '調理手順のリスト'
      },
      estimatedCalories: { type: Type.INTEGER, description: '推定カロリー' },
      nutritionalInfo: { type: Type.STRING, description: '栄養に関する特記事項' },
    },
    required: ['mealType', 'recipeName', 'description', 'ingredients', 'instructions', 'estimatedCalories', 'nutritionalInfo'],
  },
};

export const generateMealPlan = async (preferences: UserPreferences): Promise<Meal[]> => {
  const { genre, allergies, calories, nutrients, mealSelection, desiredIngredients } = preferences;

  const mealCountText = mealSelection === 'single'
    ? '一食分の食事メニューを1つ提案してください。'
    : '一日の食事メニュー（朝食、昼食、夕食）を3食分提案してください。';
  
  const singleMealTypeInstruction = mealSelection === 'single'
    ? `提案は必ず1食分、つまり配列の要素は1つだけにしてください。mealTypeは「食事」としてください。`
    : '3食分の合計カロリーが目標摂取カロリーに近くなるように調整してください。';

  const prompt = `
あなたは経験豊富なシェフ兼栄養士です。以下の条件に基づいて、健康的で創造的な食事メニューを提案してください。

# 条件
- ${mealCountText}
- 料理のジャンル: ${genre || '指定なし'}
- 使いたい食材: ${desiredIngredients || '指定なし'}
- アレルギー（除外する食材）: ${allergies || 'なし'}
- 目標摂取カロリー: 約${calories || '指定なし'}kcal ${mealSelection === 'all' ? '(3食合計)' : ''}
- 栄養に関する希望: ${nutrients || 'バランスの取れた食事'}

# 出力形式
提案する各食事について、指定されたJSONスキーマに従って回答してください。
- ${singleMealTypeInstruction}
- アレルギー食材は絶対に使用しないでください。
- 独創的で美味しそうなメニューを考えてください。
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: mealPlanSchema,
      },
    });

    const jsonText = response.text.trim();
    const mealPlan = JSON.parse(jsonText) as Meal[];
    return mealPlan;

  } catch (error) {
    console.error("Error generating meal plan:", error);
    throw new Error("AIによるメニューの生成に失敗しました。入力内容を確認して、もう一度お試しください。");
  }
};