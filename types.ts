
export enum Grade {
  Grade6 = "Lớp 6",
  Grade7 = "Lớp 7",
  Grade8 = "Lớp 8",
  Grade9 = "Lớp 9",
  General = "Toàn cấp"
}

export enum Topic {
  CD_A = "CĐ A: Máy tính và cộng đồng",
  CD_B = "CĐ B: Mạng máy tính và Internet",
  CD_C = "CĐ C: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
  CD_D = "CĐ D: Đạo đức, pháp luật và văn hóa số",
  CD_E = "CĐ E: Ứng dụng tin học (Office, Đồ họa...)",
  CD_F = "CĐ F: Giải quyết vấn đề với sự trợ giúp của máy tính"
}

export interface InitiativeTitle {
  id: string;
  title: string;
  grade: Grade;
  topic: Topic;
  description: string;
}
