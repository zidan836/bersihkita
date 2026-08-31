import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { 
  MapPin, 
  Navigation, 
  Layers, 
  Compass, 
  ExternalLink, 
  Maximize2, 
  Minimize2, 
  Star, 
  Phone, 
  Clock, 
  ChevronRight, 
  ArrowRight,
  Crosshair,
  Info
} from 'lucide-react';
import { BankSampah } from '../types';

interface SemarangBankSampahMapProps {
  banks: BankSampah[];
  selectedBank: BankSampah | null;
  onSelectBank: (bank: BankSampah) => void;
  onSelectBankToDeposit: (bankName: string) => void;
  className?: string;
}

// User location in Semarang (Gedawang, Banyumanik)
const USER_SEMARANG_COORDS: [number, number] = [-7.0695, 110.4225];

export const SemarangBankSampahMap: React.FC<SemarangBankSampahMapProps> = ({
  banks,
  selectedBank,
  onSelectBank,
  onSelectBankToDeposit,
  className = ''
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [id: string]: L.Marker }>({});
  const routeLineRef = useRef<L.Polyline | null>(null);
  
  const [mapType, setMapType] = useState<'streets' | 'satellite' | 'terrain'>('streets');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeDistrict, setActiveDistrict] = useState<string>('Semua');

  // Tile Layer configurations
  const tileLayers = {
    streets: {
      url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> | &copy; OpenStreetMap'
    },
    satellite: {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: '&copy; Esri, Maxar, Earthstar Geographics'
    },
    terrain: {
      url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
      attribution: '&copy; OpenTopoMap | &copy; OpenStreetMap'
    }
  };

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Create Map
    const map = L.map(mapContainerRef.current, {
      center: [-7.025, 110.40], // Semarang Center covering North to South, West to East
      zoom: 12,
      zoomControl: false,
      attributionControl: false
    });

    // Add Zoom Control at bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Initial Base Tile Layer
    const tileLayer = L.tileLayer(tileLayers.streets.url, {
      maxZoom: 19,
      subdomains: 'abcd'
    }).addTo(map);

    // User Location Marker (Blue Pulse Point)
    const userIcon = L.divIcon({
      className: 'custom-user-marker',
      html: `
        <div class="relative flex items-center justify-center">
          <div class="absolute w-7 h-7 bg-blue-500 rounded-full animate-ping opacity-40"></div>
          <div class="w-4 h-4 bg-blue-600 border-2 border-white rounded-full shadow-md z-10"></div>
        </div>
      `,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    const userMarker = L.marker(USER_SEMARANG_COORDS, { icon: userIcon })
      .addTo(map)
      .bindPopup(`
        <div style="font-family: inherit; padding: 4px;">
          <div style="font-weight: 700; font-size: 13px; color: #1e3a8a;">📍 Lokasi Anda Saat Ini</div>
          <div style="font-size: 11px; color: #64748b;">Banyumanik, Kota Semarang</div>
        </div>
      `);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Tile Layer when mapType changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove existing tile layers
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });

    // Add selected tile layer
    const config = tileLayers[mapType];
    L.tileLayer(config.url, {
      maxZoom: 19,
      subdomains: 'abcd'
    }).addTo(map);
  }, [mapType]);

  // Update Markers for Banks
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove old bank markers
    Object.values(markersRef.current).forEach((marker: L.Marker) => marker.remove());
    markersRef.current = {};

    const filteredBanks = banks.filter((b) => {
      if (activeDistrict === 'Semua') return true;
      return b.district.toLowerCase().includes(activeDistrict.toLowerCase());
    });

    filteredBanks.forEach((bank) => {
      const lat = bank.lat || -7.05;
      const lng = bank.lng || 110.42;

      const isSelected = selectedBank?.id === bank.id;
      const isOpen = bank.isOpen;

      const markerHtml = `
        <div class="group cursor-pointer transform transition-transform ${isSelected ? 'scale-125 z-50' : 'hover:scale-110'}">
          <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-full shadow-lg border ${
            isSelected 
              ? 'bg-[#0d631b] text-white border-white ring-2 ring-[#0d631b]' 
              : isOpen
              ? 'bg-white text-[#1b1c1c] border-[#e5e2e1]'
              : 'bg-gray-100 text-gray-500 border-gray-300'
          }">
            <div class="w-2.5 h-2.5 rounded-full ${isOpen ? 'bg-[#22c55e]' : 'bg-gray-400'}"></div>
            <span class="text-[11px] font-bold whitespace-nowrap max-w-[130px] truncate">${bank.name.replace('Bank Sampah ', '')}</span>
          </div>
          <div class="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent ${
            isSelected ? 'border-t-[8px] border-t-[#0d631b]' : 'border-t-[8px] border-t-white'
          } mx-auto -mt-[1px] drop-shadow-xs"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-bank-marker',
        html: markerHtml,
        iconSize: [160, 36],
        iconAnchor: [80, 34]
      });

      const marker = L.marker([lat, lng], { icon: customIcon })
        .addTo(map)
        .on('click', () => {
          onSelectBank(bank);
        });

      markersRef.current[bank.id] = marker;
    });

    if (filteredBanks.length > 0 && activeDistrict !== 'Semua') {
      const group = L.featureGroup(Object.values(markersRef.current));
      map.fitBounds(group.getBounds().pad(0.2));
    } else if (activeDistrict === 'Semua' && !selectedBank) {
      map.setView([-7.025, 110.40], 12);
    }

    // Draw route line if a bank is selected
    if (routeLineRef.current) {
      routeLineRef.current.remove();
      routeLineRef.current = null;
    }

    if (selectedBank && selectedBank.lat && selectedBank.lng) {
      const destCoords: [number, number] = [selectedBank.lat, selectedBank.lng];
      
      // Draw subtle dashed navigation line
      const polyline = L.polyline([USER_SEMARANG_COORDS, destCoords], {
        color: '#0d631b',
        weight: 4,
        opacity: 0.8,
        dashArray: '8, 8',
        lineCap: 'round'
      }).addTo(map);

      routeLineRef.current = polyline;

      // Pan smoothly to focus the selection
      map.flyTo(destCoords, 14.5, { duration: 0.8 });
    }
  }, [banks, selectedBank, activeDistrict, onSelectBank]);

  // Center to user
  const handleRecenter = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(USER_SEMARANG_COORDS, 14, { duration: 0.8 });
    }
  };

  // Google Maps navigation url
  const getGoogleMapsDirUrl = (bank: BankSampah) => {
    const lat = bank.lat || -7.05;
    const lng = bank.lng || 110.42;
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_name=${encodeURIComponent(bank.name + ', Semarang')}`;
  };

  const districts = [
    'Semua', 
    'Banyumanik', 
    'Mijen', 
    'Gunungpati', 
    'Gajahmungkur',
    'Candisari', 
    'Tembalang', 
    'Semarang Tengah', 
    'Semarang Barat', 
    'Semarang Utara', 
    'Semarang Selatan', 
    'Semarang Timur', 
    'Ngaliyan', 
    'Pedurungan'
  ];

  return (
    <div className={`relative rounded-3xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-[#e5e2e1] bg-[#f8faf7] transition-all duration-300 ${
      isFullscreen ? 'fixed inset-4 z-50 rounded-2xl shadow-2xl' : 'h-[460px] sm:h-[520px]'
    } ${className}`}>
      {/* Top Floating Bar: Districts & Map Controls */}
      <div className="absolute top-3 left-3 right-3 z-30 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* District Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 px-1.5 bg-white/90 backdrop-blur-md rounded-full shadow-md border border-[#e5e2e1] pointer-events-auto">
          <div className="flex items-center gap-1 pl-2 pr-1 text-[11px] font-bold text-[#0d631b]">
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Wilayah:</span>
          </div>
          {districts.map((dist) => (
            <button
              key={dist}
              onClick={() => setActiveDistrict(dist)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeDistrict === dist
                  ? 'bg-[#0d631b] text-white shadow-xs'
                  : 'text-[#40493d] hover:bg-[#f0eded]'
              }`}
            >
              {dist}
            </button>
          ))}
        </div>

        {/* Action Buttons: Layers, Recenter, Fullscreen */}
        <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-md p-1 rounded-full shadow-md border border-[#e5e2e1] pointer-events-auto ml-auto">
          {/* Layer Selector */}
          <div className="flex items-center bg-[#f6f3f2] rounded-full p-0.5">
            <button
              onClick={() => setMapType('streets')}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                mapType === 'streets' ? 'bg-white text-[#0d631b] shadow-xs' : 'text-[#707a6c]'
              }`}
              title="Peta Standar"
            >
              Peta
            </button>
            <button
              onClick={() => setMapType('satellite')}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                mapType === 'satellite' ? 'bg-white text-[#0d631b] shadow-xs' : 'text-[#707a6c]'
              }`}
              title="Peta Satelit"
            >
              Satelit
            </button>
          </div>

          {/* Recenter Button */}
          <button
            onClick={handleRecenter}
            className="w-7 h-7 rounded-full bg-white hover:bg-[#f0eded] text-[#0d631b] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
            title="Pusatkan ke Lokasi Saya (Semarang)"
          >
            <Crosshair className="w-3.5 h-3.5" />
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={() => {
              setIsFullscreen(!isFullscreen);
              setTimeout(() => mapInstanceRef.current?.invalidateSize(), 300);
            }}
            className="w-7 h-7 rounded-full bg-white hover:bg-[#f0eded] text-[#40493d] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
            title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Main Leaflet Map Canvas */}
      <div ref={mapContainerRef} className="w-full h-full z-10" />

      {/* Bottom Info Banner / Selected Bank Overlay Card */}
      {selectedBank ? (
        <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-auto sm:max-w-md z-30 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-[#e5e2e1] animate-in fade-in slide-in-from-bottom-3 duration-300">
          <div className="flex gap-3 items-start">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 border border-[#e5e2e1]">
              <img
                src={selectedBank.image}
                alt={selectedBank.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-1">
                <h4 className="font-heading font-bold text-sm text-[#1b1c1c] truncate">
                  {selectedBank.name}
                </h4>
                <button
                  onClick={() => onSelectBank(null as any)}
                  className="text-gray-400 hover:text-gray-700 text-xs p-0.5 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <p className="text-[11px] text-[#707a6c] line-clamp-1 mt-0.5">
                {selectedBank.address}
              </p>

              <div className="flex items-center gap-2 mt-1.5 text-[11px] font-semibold">
                <span className="text-[#0d631b] flex items-center gap-1">
                  <Navigation className="w-3 h-3" />
                  {selectedBank.distance}
                </span>
                <span className="text-gray-300">•</span>
                <span className={selectedBank.isOpen ? 'text-[#166527]' : 'text-gray-500'}>
                  {selectedBank.openingHours}
                </span>
                <span className="text-gray-300">•</span>
                <span className="flex items-center gap-0.5 text-amber-600 font-bold">
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                  {selectedBank.rating}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-gray-100">
            <a
              href={getGoogleMapsDirUrl(selectedBank)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#f6f3f2] hover:bg-[#eae7e7] text-[#0d631b] text-xs font-bold transition-all text-center"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Petunjuk Arah</span>
            </a>

            <button
              onClick={() => onSelectBankToDeposit(selectedBank.name)}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#0d631b] hover:bg-[#2e7d32] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <span>Setor ke Sini</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-3.5 py-2 rounded-xl text-xs font-semibold text-[#1b1c1c] shadow-md border border-[#e5e2e1] z-20 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#0d631b] animate-pulse"></div>
          <span>Pilih salah satu pin Bank Sampah di peta untuk melihat detail rute & setoran</span>
        </div>
      )}
    </div>
  );
};
