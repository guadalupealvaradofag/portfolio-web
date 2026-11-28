/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sitio 100% estático: `npm run build` genera la carpeta /out
  output: 'export',
  images: {
    // Necesario con output: 'export' (no hay servidor que optimice imágenes)
    unoptimized: true,
  },
};

export default nextConfig;
