import Image from 'next/image';
import sharp from 'sharp';

export async function generateMetadata() {
  const info = await sharp({
    create: { width: 8, height: 8, channels: 3, background: '#000' },
  }).metadata();

  return { title: `${info.width}x${info.height}` };
}

export default function Page({ searchParams }) {
  return <Image src={searchParams.src} alt="" width={64} height={64} />;
}
