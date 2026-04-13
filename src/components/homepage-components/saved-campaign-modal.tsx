import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  TrendingUp,
  TrendingDown,
  Trash2,
  FolderOpen,
  History,
  ArrowUpRight,
} from "lucide-react";
import { cn, formatToPercent } from "@/lib/utils";
import { useCampaignStore } from "@/store/use-campaign-store";

export default function SavedCampaignsModal() {
  const { savedCampaigns, loadCampaign, deleteCampaign } = useCampaignStore();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <History className="w-4 h-4" />
          Riwayat
        </Button>
      </DialogTrigger>

      <DialogContent className="!max-w-2xl h-[85vh] flex flex-col gap-0 p-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-4 shrink-0">
          <DialogTitle className="flex items-center gap-2 text-lg">
            <History className="w-5 h-5 text-primary" />
            Riwayat Kampanye
          </DialogTitle>
          <p className="text-sm text-muted-foreground">
            {savedCampaigns.length} kampanye tersimpan — klik{" "}
            <span className="font-medium text-foreground">Gunakan Params</span>{" "}
            untuk menyalin parameter ke kalkulator
          </p>
        </DialogHeader>

        <ScrollArea className="flex-1 min-h-0 px-6 py-4">
          {savedCampaigns.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-muted p-4 mb-4">
                <FolderOpen className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="font-medium text-sm">
                Belum ada kampanye tersimpan
              </p>
              <p className="text-xs text-muted-foreground mt-1 max-w-48">
                Simpan kampanye dari halaman utama untuk melihatnya di sini
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 pb-2">
              {savedCampaigns
                .slice()
                .reverse()
                .map((campaign) => {
                  const { results, params } = campaign;

                  const isPositive = results.roi >= 0;

                  return (
                    <div
                      key={campaign.id}
                      className="group rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-md"
                    >
                      {/* Header */}
                      <div className="flex items-start gap-2 mb-3">
                        <p className="font-semibold text-base truncate flex-1 min-w-0">
                          {params.nama}
                        </p>
                      </div>

                      {/* ROI + Actions */}
                      <div className="flex sm:flex-row flex-col gap-4 items-center justify-between">
                        <div className="flex items-center gap-2">
                          {isPositive ? (
                            <TrendingUp className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <TrendingDown className="w-4 h-4 text-red-500" />
                          )}
                          <span
                            className={cn(
                              "text-2xl font-bold",
                              isPositive ? "text-emerald-500" : "text-red-500",
                            )}
                          >
                            {formatToPercent(results.roi)}
                          </span>
                          <span className="text-xs text-muted-foreground self-end mb-1">
                            ROI
                          </span>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            className="gap-1.5"
                            onClick={() => loadCampaign(campaign.id)}
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                            Gunakan Params
                          </Button>
                          <Button
                            variant="outline"
                            className="text-destructive hover:bg-destructive hover:text-destructive-foreground px-3"
                            onClick={() => deleteCampaign(campaign.id)}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
