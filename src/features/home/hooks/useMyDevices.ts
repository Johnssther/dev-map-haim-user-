'use client';

import { useState, useCallback, useEffect } from 'react';
import * as homeApi from '../services/homeApi';
import type { Device, Location, Vehicle } from '../types';

export function useMyDevices() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const [dev, loc, veh] = await Promise.all([
        homeApi.getMyDevices(),
        homeApi.getMyLocations(),
        homeApi.getMyVehicles(),
      ]);
      setDevices(dev);
      setLocations(loc);
      setVehicles(veh);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { devices, locations, vehicles, loading, refetch: fetch };
}
