'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { CameraViewfinder } from '@/components/camera/CameraViewfinder';

function CameraContent() {
  const searchParams = useSearchParams();
  const poseId = searchParams.get('poseId');

  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-editorial font-bold text-obsidian dark:text-pure-white">
            Camera Guide
          </h1>
          <p className="text-xs text-medium-grey">
            Align with ghost reference overlay, set timer, and capture monochrome portraits.
          </p>
        </div>
      </div>

      <CameraViewfinder initialPoseId={poseId} />
    </div>
  );
}

export default function CameraPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-xs font-mono text-medium-grey">Initializing camera...</div>}>
      <CameraContent />
    </Suspense>
  );
}
