import { Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { SliderInput, TextInput } from "../form";
import { useCampaignStore } from "@/store/use-campaign-store";
import SavedCampaignsModal from "./saved-campaign-modal";

export default function ParameterCard() {
  const { params, setParams, saveCampaign } = useCampaignStore();

  return (
    <Card className="shadow-lg ring-gray-100 h-fit">
      <CardHeader>
        <CardTitle className="grid grid-cols-1 gap-2">
          <h1 className="text-base sm:text-xl flex items-center gap-2 font-bold">
            <Target className="text-primary" />
            Parameter Kampanye
          </h1>
          <p className="text-xs sm:text-sm font-normal text-gray-500">
            Sesuaikan Parameter kampanye Anda untuk melihat hasil prediksi
          </p>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:gap-8 2xl:gap-10">
          <TextInput
            name="campaignName"
            label="Nama Kampanye"
            placeholder="Masukkan nama kampanye"
            value={params.nama}
            onChange={(e) => setParams({ nama: e.target.value })}
          />
          <SliderInput
            label="Harga Produk"
            value={params.hargaProduk}
            onChange={(val) => setParams({ hargaProduk: val })}
            isSliderActive={false}
          />
          <SliderInput
            label="Pengeluaran Iklan Bulanan"
            value={params.pengeluaranBulanan}
            onChange={(val) => setParams({ pengeluaranBulanan: val })}
            min={0}
            max={100000000}
            step={1000}
          />
          <SliderInput
            label="Cost Per Result (CPR)"
            value={params.cpr}
            onChange={(val) => setParams({ cpr: val })}
            min={0}
            max={500000}
            step={1000}
          />
          <SliderInput
            label="Nilai Pesanan Rata-rata"
            value={params.nilaiPesanan}
            onChange={(val) => setParams({ nilaiPesanan: val })}
            isSliderActive={false}
          />
          <div className="flex gap-4 justify-end">
            <SavedCampaignsModal />
            <Button
              variant="default"
              onClick={() => saveCampaign()}
              disabled={!params.nama.trim()}
            >
              Simpan
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
