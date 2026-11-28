/**
 * Client-Side Computer Vision & Pixel Analysis Engine for ArPose
 * Analyzes uploaded reference images using HTML5 Canvas to measure:
 * - Aspect Ratio & Framing (Portrait, Half-Body, Full-Body, Environmental)
 * - Directional Lighting (Left-key, Right-key, Frontal, Backlit)
 * - Tonal Contrast (High-Key Studio vs Low-Key Moody Chiaroscuro)
 * - Subject Center-of-Mass & Vertical Weight Distribution
 * - Color Warmth & Ambient Spectrum
 */

export interface ImageAnalysisMetrics {
  aspectRatio: number;
  framingType: 'close-up' | 'half-body' | 'full-body' | 'environmental';
  lightDirection: 'left' | 'right' | 'frontal' | 'backlit';
  contrastLevel: 'high-contrast' | 'balanced' | 'soft-flat';
  centerOfMassY: 'upper' | 'center' | 'lower';
  colorMood: 'warm-golden' | 'cool-cinematic' | 'neutral-monochrome';
  averageLuminance: number;
}

export async function analyzeImageLocally(base64Image: string): Promise<ImageAnalysisMetrics> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const width = img.naturalWidth || img.width;
      const height = img.naturalHeight || img.height;
      const aspectRatio = height > 0 ? width / height : 1;

      // Sample image onto a normalized 128x128 canvas for high-speed pixel inspection
      const canvas = document.createElement('canvas');
      const sampleSize = 128;
      canvas.width = sampleSize;
      canvas.height = sampleSize;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        resolve(getDefaultMetrics(aspectRatio));
        return;
      }

      ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const imageData = ctx.getImageData(0, 0, sampleSize, sampleSize);
      const data = imageData.data;

      let leftLuminance = 0;
      let rightLuminance = 0;
      let totalLuminance = 0;
      let totalRed = 0;
      let totalBlue = 0;
      let pixelCount = 0;

      const luminances: number[] = [];
      let weightedYSum = 0;
      let totalWeight = 0;

      for (let y = 0; y < sampleSize; y++) {
        for (let x = 0; x < sampleSize; x++) {
          const idx = (y * sampleSize + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          // Rec. 709 perceived luminance
          const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          luminances.push(lum);

          totalLuminance += lum;
          totalRed += r;
          totalBlue += b;
          pixelCount++;

          if (x < sampleSize / 2) {
            leftLuminance += lum;
          } else {
            rightLuminance += lum;
          }

          // Darker/subject contrast pixels give weight for center of mass
          const invertedWeight = 255 - lum;
          weightedYSum += y * invertedWeight;
          totalWeight += invertedWeight;
        }
      }

      const avgLum = totalLuminance / pixelCount;
      const avgLeft = leftLuminance / (pixelCount / 2);
      const avgRight = rightLuminance / (pixelCount / 2);

      // Contrast standard deviation
      let varianceSum = 0;
      for (const lum of luminances) {
        varianceSum += (lum - avgLum) ** 2;
      }
      const stdDev = Math.sqrt(varianceSum / pixelCount);

      // Center of mass Y (normalized 0 to 1)
      const centerY = totalWeight > 0 ? (weightedYSum / totalWeight) / sampleSize : 0.5;

      // 1. Framing Type
      let framingType: ImageAnalysisMetrics['framingType'] = 'half-body';
      if (aspectRatio < 0.75) {
        framingType = 'full-body';
      } else if (aspectRatio >= 0.75 && aspectRatio <= 1.15) {
        framingType = centerY < 0.42 ? 'close-up' : 'half-body';
      } else {
        framingType = 'environmental';
      }

      // 2. Light Direction
      let lightDirection: ImageAnalysisMetrics['lightDirection'] = 'frontal';
      const lumDiff = Math.abs(avgLeft - avgRight);
      if (lumDiff > 14) {
        lightDirection = avgLeft > avgRight ? 'left' : 'right';
      } else if (avgLum < 75 && stdDev > 45) {
        lightDirection = 'backlit';
      }

      // 3. Contrast Level
      let contrastLevel: ImageAnalysisMetrics['contrastLevel'] = 'balanced';
      if (stdDev > 58) {
        contrastLevel = 'high-contrast';
      } else if (stdDev < 38) {
        contrastLevel = 'soft-flat';
      }

      // 4. Center of Mass Y
      let centerOfMassY: ImageAnalysisMetrics['centerOfMassY'] = 'center';
      if (centerY < 0.38) centerOfMassY = 'upper';
      else if (centerY > 0.60) centerOfMassY = 'lower';

      // 5. Color Mood
      let colorMood: ImageAnalysisMetrics['colorMood'] = 'neutral-monochrome';
      const redAvg = totalRed / pixelCount;
      const blueAvg = totalBlue / pixelCount;
      if (redAvg > blueAvg + 18) {
        colorMood = 'warm-golden';
      } else if (blueAvg > redAvg + 12) {
        colorMood = 'cool-cinematic';
      }

      resolve({
        aspectRatio,
        framingType,
        lightDirection,
        contrastLevel,
        centerOfMassY,
        colorMood,
        averageLuminance: avgLum
      });
    };

    img.onerror = () => {
      resolve(getDefaultMetrics(1));
    };

    img.src = base64Image;
  });
}

function getDefaultMetrics(aspectRatio: number): ImageAnalysisMetrics {
  return {
    aspectRatio,
    framingType: aspectRatio < 0.8 ? 'full-body' : 'half-body',
    lightDirection: 'left',
    contrastLevel: 'high-contrast',
    centerOfMassY: 'center',
    colorMood: 'neutral-monochrome',
    averageLuminance: 120
  };
}

/**
 * Shared client-side canvas image compressor for uploads & Vision AI calls.
 * Downscales large phone camera files so they fit comfortably under API payload limits and localStorage quotas.
 */
export function compressImageFile(
  file: File,
  maxDim = 800,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = (e.target?.result as string) || '';
      const img = new window.Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, width);
        canvas.height = Math.max(1, height);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}
