export interface CampaignParams {
  nama: string;
  hargaProduk: number;
  pengeluaranBulanan: number;
  cpr: number;
  nilaiPesanan: number;
}

export interface CampaignResults {
  jumlahResults: number;
  pendapatanPerResult: number;
  pendapatan: number;
  keuntungan: number;
  roi: number;
  marginPerResult: number;
  cprTarget: number;
}

export interface SavedCampaign {
  id: string;
  params: CampaignParams;
  results: CampaignResults;
  savedAt: string;
}

export interface CampaignStore {
  // state
  params: CampaignParams;
  savedCampaigns: SavedCampaign[];

  // actions
  setParams: (next: Partial<CampaignParams>) => void;
  saveCampaign: () => void;
  loadCampaign: (id: string) => void;
  deleteCampaign: (id: string) => void;
  resetParams: () => void;
}
