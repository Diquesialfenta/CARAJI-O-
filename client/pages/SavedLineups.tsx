import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Trash2,
  Play,
  Trophy,
  Users,
  Clock,
  DollarSign,
  Star,
  Calendar,
  TrendingUp,
  Eye,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import BottomNavigation from "@/components/BottomNavigation";
import { gameState, SavedLineup } from "@/lib/gameState";
import { formations } from "@/lib/gameData";
import { toast } from "sonner";

export default function SavedLineups() {
  const navigate = useNavigate();
  const [savedLineups, setSavedLineups] = useState<SavedLineup[]>([]);
  const [selectedLineup, setSelectedLineup] = useState<SavedLineup | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [lineupToDelete, setLineupToDelete] = useState<string | null>(null);

  useEffect(() => {
    const lineups = gameState.getSavedLineups();
    // Sort by most recent first
    lineups.sort((a, b) => b.savedAt - a.savedAt);
    setSavedLineups(lineups);
  }, []);

  const handleDeleteLineup = (lineupId: string) => {
    setLineupToDelete(lineupId);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (lineupToDelete && gameState.deleteSavedLineup(lineupToDelete)) {
      setSavedLineups(prev => prev.filter(lineup => lineup.id !== lineupToDelete));
      toast.success("Plantilla eliminada correctamente");
    } else {
      toast.error("Error al eliminar la plantilla");
    }
    setShowDeleteDialog(false);
    setLineupToDelete(null);
  };

  const handleLoadLineup = (lineupId: string) => {
    if (gameState.loadSavedLineup(lineupId)) {
      toast.success("Plantilla cargada correctamente");
      navigate("/formation");
    } else {
      toast.error("Error al cargar la plantilla");
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatValue = (value: number) => {
    if (value >= 1000000) {
      return `€${(value / 1000000).toFixed(1)}M`;
    }
    return `€${(value / 1000).toFixed(0)}K`;
  };

  const getLineupPlayers = (lineup: SavedLineup) => {
    return Object.values(lineup.lineup).filter(Boolean);
  };

  const getFormationName = (formationKey: string) => {
    return formations[formationKey]?.name || formationKey;
  };

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        backgroundImage: `
          linear-gradient(135deg, rgba(6, 17, 44, 0.95) 0%, rgba(8, 23, 59, 0.92) 35%, rgba(10, 31, 83, 0.9) 100%),
          radial-gradient(circle at 20% 80%, rgba(34, 67, 120, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(20, 85, 48, 0.25) 0%, transparent 50%),
          url('https://images.pexels.com/photos/3459630/pexels-photo-3459630.jpeg')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay con efectos de partículas sutiles */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/30 via-blue-900/20 to-emerald-900/25 pointer-events-none" />

      <div className="flex-1 p-4 w-full relative z-10 max-w-4xl mx-auto">
        {/* Header premium */}
        <div className="mb-8 text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/30 to-blue-500/30 rounded-full blur-xl animate-pulse" />
            <div className="relative bg-white/10 backdrop-blur-xl rounded-full p-4 border border-white/20 shadow-2xl">
              <Trophy size={32} className="text-emerald-400" />
            </div>
          </div>
          <h1 className="text-4xl font-black text-white mt-6 mb-3 tracking-tight">
            <span className="bg-gradient-to-r from-white via-emerald-100 to-blue-100 bg-clip-text text-transparent">
              Mis Plantillas
            </span>
          </h1>
          <p className="text-white/80 text-lg font-medium">
            Todas tus formaciones guardadas
          </p>
        </div>

        {savedLineups.length === 0 ? (
          <div className="text-center py-16">
            <div className="relative inline-block mb-6">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 shadow-xl">
                <Trophy size={32} className="text-white/60" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              No tienes plantillas guardadas
            </h3>
            <p className="text-white/70 mb-8 max-w-md mx-auto">
              Crea tu primera plantilla eligiendo un equipo y configurando tu formación ideal
            </p>
            <Button
              onClick={() => navigate("/choose-team")}
              size="lg"
              className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-emerald-600 via-emerald-500 to-blue-600 text-white hover:from-emerald-700 hover:via-emerald-600 hover:to-blue-700 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-white/20"
            >
              <Zap size={20} className="mr-2" />
              Crear Primera Plantilla
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {savedLineups.map((lineup) => {
              const lineupPlayers = getLineupPlayers(lineup);
              return (
                <div
                  key={lineup.id}
                  className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 group relative overflow-hidden"
                >
                  {/* Background gradient effect */}
                  <div 
                    className="absolute inset-0 opacity-10 rounded-3xl"
                    style={{
                      background: `linear-gradient(135deg, ${lineup.team.colors.primary}40, ${lineup.team.colors.secondary}20)`
                    }}
                  />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-white mb-1 truncate">
                          {lineup.name}
                        </h3>
                        <div className="flex items-center text-sm text-white/70">
                          <div 
                            className="w-3 h-3 rounded-full mr-2 border border-white/40"
                            style={{ backgroundColor: lineup.team.colors.primary }}
                          />
                          <span className="truncate">{lineup.team.name}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-2">
                        <button
                          onClick={() => setSelectedLineup(lineup)}
                          className="p-2 hover:bg-white/20 rounded-xl transition-all duration-300"
                          title="Ver detalles"
                        >
                          <Eye size={16} className="text-white/70 hover:text-white" />
                        </button>
                        <button
                          onClick={() => handleDeleteLineup(lineup.id)}
                          className="p-2 hover:bg-red-500/20 rounded-xl transition-all duration-300"
                          title="Eliminar"
                        >
                          <Trash2 size={16} className="text-red-400 hover:text-red-300" />
                        </button>
                      </div>
                    </div>

                    {/* Stats grid */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-white/5 backdrop-blur rounded-xl p-3 border border-white/10">
                        <div className="flex items-center justify-between">
                          <Users size={14} className="text-emerald-400" />
                          <span className="text-xs text-white/60">Jugadores</span>
                        </div>
                        <div className="text-lg font-bold text-white mt-1">
                          {lineupPlayers.length}
                        </div>
                      </div>
                      <div className="bg-white/5 backdrop-blur rounded-xl p-3 border border-white/10">
                        <div className="flex items-center justify-between">
                          <TrendingUp size={14} className="text-blue-400" />
                          <span className="text-xs text-white/60">Valor</span>
                        </div>
                        <div className="text-lg font-bold text-white mt-1">
                          {formatValue(lineup.totalValue)}
                        </div>
                      </div>
                      <div className="bg-white/5 backdrop-blur rounded-xl p-3 border border-white/10">
                        <div className="flex items-center justify-between">
                          <Star size={14} className="text-yellow-400" />
                          <span className="text-xs text-white/60">Titulares</span>
                        </div>
                        <div className="text-lg font-bold text-white mt-1">
                          {lineup.starterCount}
                        </div>
                      </div>
                      <div className="bg-white/5 backdrop-blur rounded-xl p-3 border border-white/10">
                        <div className="flex items-center justify-between">
                          <Trophy size={14} className="text-purple-400" />
                          <span className="text-xs text-white/60">Sistema</span>
                        </div>
                        <div className="text-sm font-bold text-white mt-1">
                          {getFormationName(lineup.formation)}
                        </div>
                      </div>
                    </div>

                    {/* Date and budget */}
                    <div className="flex items-center justify-between text-xs text-white/60 mb-4">
                      <div className="flex items-center">
                        <Calendar size={12} className="mr-1" />
                        {formatDate(lineup.savedAt)}
                      </div>
                      <div className="flex items-center">
                        <DollarSign size={12} className="mr-1" />
                        {formatValue(lineup.budget)}
                      </div>
                    </div>

                    {/* Action button */}
                    <Button
                      onClick={() => handleLoadLineup(lineup.id)}
                      className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 text-white hover:from-emerald-700 hover:to-blue-700 rounded-xl py-3 font-semibold transition-all duration-300 shadow-lg group-hover:shadow-xl"
                    >
                      <Play size={16} className="mr-2" />
                      Cargar Plantilla
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Create new lineup button */}
        {savedLineups.length > 0 && (
          <div className="text-center mt-8 mb-20">
            <Button
              onClick={() => navigate("/choose-team")}
              size="lg"
              className="px-8 py-4 text-lg font-semibold bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 rounded-2xl shadow-xl transition-all duration-300"
            >
              <Zap size={20} className="mr-2" />
              Crear Nueva Plantilla
            </Button>
          </div>
        )}

        {/* Delete confirmation dialog */}
        <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <DialogContent className="bg-slate-900/95 backdrop-blur-xl border border-white/20 text-white rounded-3xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">
                ¿Eliminar plantilla?
              </DialogTitle>
              <DialogDescription className="text-white/70">
                Esta acción no se puede deshacer. La plantilla se eliminará permanentemente.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="gap-3">
              <Button
                variant="outline"
                onClick={() => setShowDeleteDialog(false)}
                className="border-white/20 text-white hover:bg-white/10"
              >
                Cancelar
              </Button>
              <Button
                onClick={confirmDelete}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Eliminar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Lineup detail modal */}
        {selectedLineup && (
          <Dialog open={!!selectedLineup} onOpenChange={() => setSelectedLineup(null)}>
            <DialogContent className="bg-slate-900/95 backdrop-blur-xl border border-white/20 text-white rounded-3xl max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold flex items-center">
                  <div 
                    className="w-4 h-4 rounded-full mr-3 border border-white/40"
                    style={{ backgroundColor: selectedLineup.team.colors.primary }}
                  />
                  {selectedLineup.name}
                </DialogTitle>
                <DialogDescription className="text-white/70">
                  {selectedLineup.team.name} • {getFormationName(selectedLineup.formation)}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Stats overview */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center border border-white/10">
                    <Users className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">{getLineupPlayers(selectedLineup).length}</div>
                    <div className="text-xs text-white/60">Jugadores</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center border border-white/10">
                    <TrendingUp className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">{formatValue(selectedLineup.totalValue)}</div>
                    <div className="text-xs text-white/60">Valor Total</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center border border-white/10">
                    <Star className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">{selectedLineup.starterCount}</div>
                    <div className="text-xs text-white/60">Titulares</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center border border-white/10">
                    <DollarSign className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">{formatValue(selectedLineup.budget)}</div>
                    <div className="text-xs text-white/60">Presupuesto</div>
                  </div>
                </div>

                {/* Players list */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <Users size={20} className="mr-2 text-emerald-400" />
                    Jugadores en la Alineación
                  </h4>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {getLineupPlayers(selectedLineup).map((player, index) => (
                      <div key={player.id} className="bg-white/5 backdrop-blur rounded-xl p-3 border border-white/10 flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full mr-3 overflow-hidden border-2 border-white/20">
                            {player.avatarUrl ? (
                              <img
                                src={player.avatarUrl}
                                alt={player.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.style.display = 'none';
                                  const fallback = target.nextElementSibling as HTMLElement;
                                  if (fallback) fallback.style.display = 'flex';
                                }}
                              />
                            ) : null}
                            <div 
                              className="w-full h-full flex items-center justify-center text-xs font-bold"
                              style={{
                                backgroundColor: selectedLineup.team.colors.primary,
                                color: selectedLineup.team.colors.secondary,
                                display: player.avatarUrl ? 'none' : 'flex'
                              }}
                            >
                              {player.position}
                            </div>
                          </div>
                          <div>
                            <div className="font-semibold text-white">{player.name}</div>
                            <div className="text-xs text-white/60">
                              #{player.shirt} • {player.age} años • {player.position}
                              {player.isStarter && <span className="text-yellow-400 ml-1">★</span>}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-emerald-400">{formatValue(player.value)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metadata */}
                <div className="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-white/60">
                      <Calendar size={16} className="mr-2" />
                      Guardado: {formatDate(selectedLineup.savedAt)}
                    </div>
                    <div className="flex items-center text-white/60">
                      <Clock size={16} className="mr-2" />
                      {selectedLineup.transferHistory.length} fichajes
                    </div>
                  </div>
                </div>
              </div>

              <DialogFooter className="gap-3">
                <Button
                  variant="outline"
                  onClick={() => setSelectedLineup(null)}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  Cerrar
                </Button>
                <Button
                  onClick={() => {
                    handleLoadLineup(selectedLineup.id);
                    setSelectedLineup(null);
                  }}
                  className="bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 text-white"
                >
                  <Play size={16} className="mr-2" />
                  Cargar Plantilla
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <BottomNavigation />
    </div>
  );
}
