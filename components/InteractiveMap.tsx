'use client';

import { useState } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from 'react-simple-maps';

export default function PortugalDrilldownMap() {
  const [level, setLevel] = useState(0);
  const [selected, setSelected] = useState(null);

  const geoUrl = `/NUTS_RG_10M_2024_4326_LEVL_${level}.json`;

  const handleClick = (geo) => {
    const id = geo.properties.CNTR_CODE || geo.properties.NUTS_ID;
    if (id === 'PT' && level < 3) {
      setSelected(id);
      setLevel(level + 1);
    }
  };

  return (
    <div className="p-8 flex flex-col items-center gap-4">
      <h2 className="text-xl font-semibold">
        {['NUTS 0', 'NUTS 1', 'NUTS 2', 'NUTS 3'][level]} - Portugal
      </h2>

      <div className="w-full max-w-3xl border rounded-lg shadow">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{ center: [-8, 39.5], scale: 4000 }}
        >
          <ZoomableGroup>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies
                  .filter(
                    (geo) => geo.properties.CNTR_CODE === 'PT' || level > 0
                  )
                  .map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onClick={() => handleClick(geo)}
                      fill={
                        selected === geo.properties.NUTS_ID
                          ? '#2563eb'
                          : '#d4d4d4'
                      }
                      stroke="#fff"
                      style={{
                        default: { outline: 'none' },
                        hover: { fill: '#60a5fa', outline: 'none' },
                      }}
                    />
                  ))
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>

      {level > 0 && (
        <button
          onClick={() => setLevel(level - 1)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md"
        >
          Voltar nível
        </button>
      )}
    </div>
  );
}
