
import { Grade, Topic } from "../types";

export const generateInitiatives = async (keywords: string, grade: Grade, topic: Topic) => {
  const prompt = `Bạn là một chuyên gia viết sáng kiến kinh nghiệm giáo dục uy tín tại Việt Nam. 
  Hãy tạo 5 tên sáng kiến kinh nghiệm ngắn gọn, đúng cấu trúc sư phạm chuyên nghiệp dành cho giáo viên môn Tin học THCS.
  
  Bối cảnh: Chương trình GDPT 2018, bám sát bộ sách giáo khoa "Kết nối tri thức và cuộc sống".
  - Đối tượng: ${grade}
  - Chủ đề: ${topic}
  - Từ khóa bổ sung: ${keywords}
  
  Yêu cầu về tên sáng kiến:
  1. Cấu trúc chuẩn: Phải bắt đầu bằng "Một số biện pháp...", "Giải pháp...", "Ứng dụng...", "Khai thác...", "Nâng cao chất lượng...", "Xây dựng dự án...".
  2. Tính mới: Phải đón đầu các công nghệ hiện đại (AI, Robotics, Canva, Python, STEM) nhưng vẫn nằm trong khung kiến thức của bộ sách Kết nối tri thức.
  3. Tính thực tiễn: Tên sáng kiến phải gợi mở được cách triển khai thực tế trong lớp học.
  4. Tránh trùng lặp: Tạo các tên sáng tạo, không sáo rỗng.

  Yêu cầu định dạng:
  - Trả về dưới dạng JSON array, mỗi phần tử có "title" (tên sáng kiến) và "description" (mô tả ngắn 1-2 câu về ý tưởng cốt lõi).`;

  try {
    // Calling our Vercel Serverless Function instead of Google directly
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                title: { type: "STRING" },
                description: { type: "STRING" }
              },
              required: ["title", "description"]
            }
          }
        }
      }),
    });

    if (!response.ok) {
      throw new Error(`Server responded with ${response.status}`);
    }

    const data = await response.json();
    
    // Parse the JSON string returned in the 'text' field
    return JSON.parse(data.text || "[]");
  } catch (error) {
    console.error("Error generating initiatives via backend:", error);
    throw error;
  }
};
