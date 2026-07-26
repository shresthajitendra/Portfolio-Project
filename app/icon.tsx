import { ImageResponse } from 'next/og';
import fs from 'fs';
import path from 'path';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  const imagePath = path.join(process.cwd(), 'public', 'favicon-icon.jpg');
  const imageData = fs.readFileSync(imagePath);
  const base64Image = imageData.toString('base64');
  const imageSrc = `data:image/jpeg;base64,${base64Image}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '50%',
          overflow: 'hidden',
          backgroundColor: '#030303',
        }}
      >
        <img
          src={imageSrc}
          style={{
            width: '160%',
            height: '160%',
            objectFit: 'cover',
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
