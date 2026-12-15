/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exportación estática: el build genera HTML puro en /out,
  // que se puede publicar en Vercel o en cualquier hosting estático.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
