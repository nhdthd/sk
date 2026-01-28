
import React from 'react';
import { InitiativeTitle, Grade, Topic } from './types';

export const INITIAL_TITLES: InitiativeTitle[] = [
  {
    id: '1',
    title: 'Một số biện pháp giúp học sinh lớp 6 khai thác thông tin hiệu quả trong Chủ đề C qua các dự án tìm kiếm.',
    grade: Grade.Grade6,
    topic: Topic.CD_C,
    description: 'Xây dựng bộ từ khóa và kỹ năng lọc thông tin tin cậy trên Internet cho học sinh mới làm quen với Tin học.'
  },
  {
    id: '2',
    title: 'Ứng dụng bảng tính điện tử (Chủ đề E) để quản lý chi tiêu cá nhân cho học sinh lớp 7.',
    grade: Grade.Grade7,
    topic: Topic.CD_E,
    description: 'Tăng cường tính thực tiễn bằng cách lồng ghép kiến thức toán học tài chính vào bài học Excel/Google Sheets.'
  },
  {
    id: '3',
    title: 'Xây dựng kho bài tập thực hành Python lớp 8 (Chủ đề F) theo hướng phát triển năng lực giải quyết vấn đề.',
    grade: Grade.Grade8,
    topic: Topic.CD_F,
    description: 'Thiết kế các bài toán từ cơ bản đến nâng cao phù hợp với cấu trúc bài học trong sách Kết nối tri thức.'
  },
  {
    id: '4',
    title: 'Giáo dục ý thức trách nhiệm và quy tắc ứng xử trên mạng (Chủ đề D) cho học sinh thông qua thảo luận tình huống.',
    grade: Grade.General,
    topic: Topic.CD_D,
    description: 'Phòng tránh các rủi ro từ mạng xã hội và xây dựng văn hóa số lành mạnh.'
  },
  {
    id: '5',
    title: 'Khai thác phần mềm sơ đồ tư duy trong giảng dạy lý thuyết Chủ đề A giúp học sinh dễ nhớ, dễ hiểu.',
    grade: Grade.Grade6,
    topic: Topic.CD_A,
    description: 'Hệ thống hóa các thành phần của máy tính và vai trò của thông tin bằng sơ đồ hình ảnh.'
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'Tất cả' },
  { id: 'cda', name: 'Máy tính & CĐ', topic: Topic.CD_A },
  { id: 'cdb', name: 'Mạng & Internet', topic: Topic.CD_B },
  { id: 'cdc', name: 'Tìm kiếm TT', topic: Topic.CD_C },
  { id: 'cdd', name: 'Đạo đức số', topic: Topic.CD_D },
  { id: 'cde', name: 'Ứng dụng TH', topic: Topic.CD_E },
  { id: 'cdf', name: 'Lập trình/CT', topic: Topic.CD_F }
];
