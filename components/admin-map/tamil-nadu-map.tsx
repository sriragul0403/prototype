"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, ZoomOut, Home, Info, MapPin, User, Building2, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { tamilNaduDistricts, lastUpdated, disclaimer, type District, type Official, type Town } from "@/lib/tamil-nadu-data";

type ViewLevel = "state" | "district" | "town";

interface MapState {
  level: ViewLevel;
  selectedDistrict: District | null;
  selectedTown: Town | null;
}

export function TamilNaduMap() {
  const [mapState, setMapState] = useState<MapState>({
    level: "state",
    selectedDistrict: null,
    selectedTown: null,
  });
  const [selectedOfficial, setSelectedOfficial] = useState<Official | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const handleDistrictClick = useCallback((district: District) => {
    setMapState({
      level: "district",
      selectedDistrict: district,
      selectedTown: null,
    });
  }, []);

  const handleTownClick = useCallback((town: Town) => {
    setMapState((prev) => ({
      ...prev,
      level: "town",
      selectedTown: town,
    }));
  }, []);

  const handleOfficialClick = useCallback((official: Official) => {
    setSelectedOfficial(official);
    setIsPanelOpen(true);
  }, []);

  const handleZoomOut = useCallback(() => {
    if (mapState.level === "town") {
      setMapState((prev) => ({
        ...prev,
        level: "district",
        selectedTown: null,
      }));
    } else if (mapState.level === "district") {
      setMapState({
        level: "state",
        selectedDistrict: null,
        selectedTown: null,
      });
    }
    setIsPanelOpen(false);
    setSelectedOfficial(null);
  }, [mapState.level]);

  const handleGoHome = useCallback(() => {
    setMapState({
      level: "state",
      selectedDistrict: null,
      selectedTown: null,
    });
    setIsPanelOpen(false);
    setSelectedOfficial(null);
  }, []);

  const closePanel = useCallback(() => {
    setIsPanelOpen(false);
    setSelectedOfficial(null);
  }, []);

  return (
    <div className="relative flex h-full min-h-[600px] w-full overflow-hidden rounded-2xl border border-border bg-card">
      {/* Main Map Area */}
      <div className="relative flex-1">
        {/* Map Controls */}
        <div className="absolute left-4 top-4 z-10 flex flex-col gap-2">
          <Button
            variant="secondary"
            size="icon"
            onClick={handleGoHome}
            className="h-10 w-10 rounded-full shadow-md"
            title="Back to State View"
          >
            <Home className="h-5 w-5" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={handleZoomOut}
            disabled={mapState.level === "state"}
            className="h-10 w-10 rounded-full shadow-md"
            title="Zoom Out"
          >
            <ZoomOut className="h-5 w-5" />
          </Button>
        </div>

        {/* Breadcrumb Navigation */}
        <div className="absolute left-4 right-4 top-16 z-10 md:left-20">
          <div className="flex flex-wrap items-center gap-1 text-sm">
            <button
              onClick={handleGoHome}
              className="rounded px-2 py-1 font-medium text-primary hover:bg-primary/10"
            >
              Tamil Nadu
            </button>
            {mapState.selectedDistrict && (
              <>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <button
                  onClick={() =>
                    setMapState((prev) => ({
                      ...prev,
                      level: "district",
                      selectedTown: null,
                    }))
                  }
                  className="rounded px-2 py-1 font-medium text-primary hover:bg-primary/10"
                >
                  {mapState.selectedDistrict.name}
                </button>
              </>
            )}
            {mapState.selectedTown && (
              <>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <span className="rounded bg-primary/10 px-2 py-1 font-medium text-primary">
                  {mapState.selectedTown.name}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Map Content */}
        <div className="flex h-full items-center justify-center p-4 pt-28">
          <AnimatePresence mode="wait">
            {mapState.level === "state" && (
              <StateView
                key="state"
                districts={tamilNaduDistricts}
                onDistrictClick={handleDistrictClick}
                onOfficialClick={handleOfficialClick}
              />
            )}
            {mapState.level === "district" && mapState.selectedDistrict && (
              <DistrictView
                key={`district-${mapState.selectedDistrict.id}`}
                district={mapState.selectedDistrict}
                onTownClick={handleTownClick}
                onOfficialClick={handleOfficialClick}
              />
            )}
            {mapState.level === "town" && mapState.selectedTown && (
              <TownView
                key={`town-${mapState.selectedTown.id}`}
                town={mapState.selectedTown}
                district={mapState.selectedDistrict!}
                onOfficialClick={handleOfficialClick}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Info Footer */}
        <div className="absolute bottom-4 left-4 right-4 z-10">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/80 p-2 text-xs text-muted-foreground backdrop-blur-sm">
            <div className="flex items-center gap-1">
              <Info className="h-3 w-3" />
              <span>Information updated as of {lastUpdated}</span>
            </div>
            <span className="text-[10px]">Click on profile photos for details</span>
          </div>
        </div>
      </div>

      {/* Official Details Panel */}
      <AnimatePresence>
        {isPanelOpen && selectedOfficial && (
          <OfficialPanel official={selectedOfficial} onClose={closePanel} />
        )}
      </AnimatePresence>
    </div>
  );
}

// State View Component
function StateView({
  districts,
  onDistrictClick,
  onOfficialClick,
}: {
  districts: District[];
  onDistrictClick: (district: District) => void;
  onOfficialClick: (official: Official) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="relative h-[500px] w-full max-w-[400px]"
    >
      {/* SVG Map Background */}
      <svg viewBox="0 0 100 110" className="h-full w-full" style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.1))" }}>
        {/* Tamil Nadu Outline */}
        <path
          d="M15,10 Q25,5 45,8 Q65,5 80,15 Q85,25 82,40 Q78,55 70,65 Q65,75 55,85 Q45,95 35,100 Q25,98 20,90 Q15,80 18,65 Q15,50 20,35 Q18,20 15,10 Z"
          fill="hsl(var(--muted))"
          stroke="hsl(var(--border))"
          strokeWidth="0.5"
        />
        {/* District Boundaries (simplified) */}
        {districts.map((district) => (
          <path
            key={district.id}
            d={district.pathData}
            fill="hsl(var(--card))"
            stroke="hsl(var(--border))"
            strokeWidth="0.3"
            className="cursor-pointer transition-colors hover:fill-primary/10"
            onClick={() => onDistrictClick(district)}
          />
        ))}
      </svg>

      {/* District Markers */}
      {districts.map((district) => (
        <div
          key={district.id}
          className="absolute"
          style={{
            left: `${district.coordinates.x}%`,
            top: `${district.coordinates.y}%`,
            transform: "translate(-50%, -50%)",
          }}
        >
          <div className="flex flex-col items-center gap-1">
            <button
              onClick={() => onOfficialClick(district.official)}
              className="group relative"
            >
              <div className="h-8 w-8 overflow-hidden rounded-full border-2 border-card bg-primary/20 shadow-md transition-transform group-hover:scale-110 md:h-10 md:w-10">
                <div className="flex h-full w-full items-center justify-center bg-primary/10 text-[8px] font-bold text-primary md:text-[10px]">
                  {district.official.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
              </div>
            </button>
            <button
              onClick={() => onDistrictClick(district)}
              className="whitespace-nowrap rounded bg-card/90 px-1 py-0.5 text-[8px] font-medium shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground md:text-[10px]"
            >
              {district.name}
            </button>
          </div>
        </div>
      ))}
    </motion.div>
  );
}

// District View Component
function DistrictView({
  district,
  onTownClick,
  onOfficialClick,
}: {
  district: District;
  onTownClick: (town: Town) => void;
  onOfficialClick: (official: Official) => void;
}) {
  const allTowns = district.subDivisions.flatMap((sub) => sub.towns);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="relative h-[500px] w-full max-w-[500px]"
    >
      {/* District Map */}
      <svg viewBox="0 0 100 100" className="h-full w-full">
        {/* District Shape */}
        <path
          d="M10,10 Q30,5 50,10 Q70,5 90,15 Q95,30 90,50 Q95,70 85,85 Q70,95 50,90 Q30,95 15,85 Q5,70 10,50 Q5,30 10,10 Z"
          fill="hsl(var(--muted))"
          stroke="hsl(var(--border))"
          strokeWidth="1"
        />
        {/* Sub-division boundaries */}
        {district.subDivisions.map((sub, idx) => (
          <path
            key={sub.id}
            d={`M${20 + idx * 25},20 Q${35 + idx * 20},15 ${50 + idx * 15},25 Q${55 + idx * 10},40 ${45 + idx * 15},55 Q${30 + idx * 20},60 ${20 + idx * 25},45 Z`}
            fill="hsl(var(--card))"
            stroke="hsl(var(--border))"
            strokeWidth="0.5"
            strokeDasharray="2,2"
          />
        ))}
      </svg>

      {/* District Collector Card */}
      <div className="absolute left-1/2 top-4 -translate-x-1/2">
        <button
          onClick={() => onOfficialClick(district.official)}
          className="flex items-center gap-2 rounded-full bg-card px-3 py-2 shadow-lg transition-transform hover:scale-105"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
            {district.official.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold">{district.official.name}</p>
            <p className="text-[10px] text-muted-foreground">{district.official.role}</p>
          </div>
        </button>
      </div>

      {/* Towns */}
      {allTowns.map((town, idx) => {
        const angle = (idx * 360) / allTowns.length;
        const radius = 35;
        const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
        const y = 50 + radius * Math.sin((angle * Math.PI) / 180);

        return (
          <div
            key={town.id}
            className="absolute"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div className="flex flex-col items-center gap-1">
              <button
                onClick={() => onOfficialClick(town.official)}
                className="group relative"
              >
                <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-card bg-secondary/30 shadow-md transition-transform group-hover:scale-110">
                  <div className="flex h-full w-full items-center justify-center bg-secondary/20 text-xs font-bold text-secondary-foreground">
                    {town.official.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                </div>
              </button>
              <button
                onClick={() => onTownClick(town)}
                className="flex items-center gap-1 rounded-full bg-card px-2 py-1 shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <MapPin className="h-3 w-3" />
                <span className="text-xs font-medium">{town.name}</span>
              </button>
              <Badge variant="outline" className="text-[10px]">
                {town.type}
              </Badge>
            </div>
          </div>
        );
      })}

      {/* Sub-division Labels */}
      {district.subDivisions.map((sub, idx) => (
        <div
          key={sub.id}
          className="absolute text-[10px] font-medium text-muted-foreground"
          style={{
            left: `${20 + idx * 30}%`,
            top: `${75 + (idx % 2) * 5}%`,
          }}
        >
          {sub.name}
        </div>
      ))}
    </motion.div>
  );
}

// Town View Component
function TownView({
  town,
  district,
  onOfficialClick,
}: {
  town: Town;
  district: District;
  onOfficialClick: (official: Official) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="flex h-[500px] w-full max-w-[500px] flex-col items-center justify-center gap-6"
    >
      {/* Town Map Placeholder */}
      <svg viewBox="0 0 100 60" className="h-40 w-full max-w-[300px]">
        <rect
          x="5"
          y="5"
          width="90"
          height="50"
          rx="8"
          fill="hsl(var(--muted))"
          stroke="hsl(var(--border))"
          strokeWidth="1"
        />
        {/* Streets representation */}
        <line x1="20" y1="5" x2="20" y2="55" stroke="hsl(var(--border))" strokeWidth="0.5" />
        <line x1="50" y1="5" x2="50" y2="55" stroke="hsl(var(--border))" strokeWidth="0.5" />
        <line x1="80" y1="5" x2="80" y2="55" stroke="hsl(var(--border))" strokeWidth="0.5" />
        <line x1="5" y1="20" x2="95" y2="20" stroke="hsl(var(--border))" strokeWidth="0.5" />
        <line x1="5" y1="40" x2="95" y2="40" stroke="hsl(var(--border))" strokeWidth="0.5" />
        {/* Town center marker */}
        <circle cx="50" cy="30" r="8" fill="hsl(var(--primary))" opacity="0.2" />
        <circle cx="50" cy="30" r="4" fill="hsl(var(--primary))" />
      </svg>

      {/* Town Info Card */}
      <Card className="w-full max-w-md">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-xl">
                <MapPin className="h-5 w-5 text-primary" />
                {town.name}
              </CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                {district.name} District
              </p>
            </div>
            <Badge>{town.type}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-4">
            <p className="text-center text-sm text-muted-foreground">
              Administrative Head
            </p>
            <button
              onClick={() => onOfficialClick(town.official)}
              className="flex flex-col items-center gap-3 rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-primary/20 bg-primary/10 text-xl font-bold text-primary shadow-lg">
                {town.official.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div className="text-center">
                <p className="font-semibold">{town.official.name}</p>
                <p className="text-sm text-muted-foreground">{town.official.role}</p>
              </div>
            </button>
            <p className="text-center text-xs text-muted-foreground">
              Click on the profile to view detailed information
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Official Panel Component
function OfficialPanel({
  official,
  onClose,
}: {
  official: Official;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="absolute bottom-0 right-0 top-0 z-20 w-full max-w-md overflow-y-auto border-l border-border bg-card shadow-2xl md:w-96"
    >
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card p-4">
        <h3 className="font-semibold">Official Information</h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Profile Section */}
        <div className="flex flex-col items-center gap-4 rounded-xl bg-muted/50 p-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-primary/20 bg-primary/10 text-2xl font-bold text-primary shadow-lg">
            {official.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </div>
          <div className="text-center">
            <h4 className="text-lg font-semibold">{official.name}</h4>
            <Badge className="mt-1">{official.role}</Badge>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Details */}
        <div className="space-y-4">
          {/* Jurisdiction */}
          <div className="rounded-lg bg-muted/30 p-3">
            <div className="mb-1 flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <MapPin className="h-4 w-4" />
              Jurisdiction
            </div>
            <p className="font-medium">{official.jurisdiction}</p>
          </div>

          {/* Hierarchy */}
          <div className="rounded-lg bg-muted/30 p-3">
            <div className="mb-1 flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Building2 className="h-4 w-4" />
              Administrative Hierarchy
            </div>
            <p className="text-sm">{official.hierarchy}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              <span className="font-medium">Reports to:</span> {official.reportsTo}
            </p>
          </div>

          {/* Responsibilities */}
          <div className="rounded-lg bg-muted/30 p-3">
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <User className="h-4 w-4" />
              Key Responsibilities
            </div>
            <ul className="space-y-1">
              {official.responsibilities.map((resp, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                  {resp}
                </li>
              ))}
            </ul>
          </div>

          {/* Role Description */}
          <div className="rounded-lg bg-muted/30 p-3">
            <div className="mb-1 flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Info className="h-4 w-4" />
              About This Role
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {official.description}
            </p>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Disclaimer */}
        <div className="rounded-lg border border-border bg-muted/20 p-3">
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            {disclaimer}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
