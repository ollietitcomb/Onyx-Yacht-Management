'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Boat } from 'lucide-react';
import type { Vessel } from '@/lib/portal/types';

interface VesselSelectorProps {
  vessels: Vessel[];
  selectedVesselId: string;
}

export function VesselSelector({ vessels, selectedVesselId }: VesselSelectorProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleVesselChange = (vesselId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('vessel', vesselId);
    router.push(`/portal?vessel=${vesselId}`);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {vessels.map((vessel) => (
        <Button
          key={vessel.id}
          variant={selectedVesselId === vessel.id ? 'gold' : 'outline'}
          size="sm"
          onClick={() => handleVesselChange(vessel.id)}
          className="gap-2"
        >
          <Boat className="h-4 w-4" />
          {vessel.name}
        </Button>
      ))}
    </div>
  );
}



