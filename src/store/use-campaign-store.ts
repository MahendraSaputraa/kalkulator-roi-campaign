import { computeResults } from "@/lib/utils";
import type {
  CampaignParams,
  CampaignStore,
  SavedCampaign,
} from "@/types/campaign-types";
import { toast } from "sonner";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const DEFAULT_PARAMS: CampaignParams = {
  nama: "",
  hargaProduk: 50000,
  pengeluaranBulanan: 1500000,
  cpr: 235000,
  nilaiPesanan: 10000,
};

export const useCampaignStore = create<CampaignStore>()(
  persist(
    (set, get) => ({
      params: DEFAULT_PARAMS,
      savedCampaigns: [],

      setParams: (next) =>
        set((s) => ({
          params: { ...s.params, ...next },
        })),

      saveCampaign: () => {
        const { params, savedCampaigns } = get();
        const results = computeResults(params);
        const newEntry: SavedCampaign = {
          id: crypto.randomUUID(),
          params: { ...params },
          results,
          savedAt: new Date().toLocaleString("id-ID"),
        };
        set({ savedCampaigns: [...savedCampaigns, newEntry] });
        toast.success("Berhasil Menambah Data");
      },

      loadCampaign: (id: string) => {
        const campaign = get().savedCampaigns.find((c) => c.id === id);
        if (campaign) {
          set({ params: { ...campaign.params } });
        }
      },

      deleteCampaign: (id: string) => {
        set((s) => ({
          savedCampaigns: s.savedCampaigns.filter((c) => c.id !== id),
        }));
        toast.success("Berhasil Menghapus Data");
      },

      resetParams: () => set({ params: DEFAULT_PARAMS }),
    }),
    {
      name: "campaign-store",
      partialize: (s) => ({
        savedCampaigns: s.savedCampaigns,
      }),
    },
  ),
);
