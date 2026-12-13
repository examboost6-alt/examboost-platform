/** @type {import('next').NextConfig} */
const nextConfig = {
    ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
    async redirects() {
        return [
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'examboost.in',
                    },
                ],
                destination: 'https://www.examboost.in/:path*',
                permanent: true,
            },
        ];
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
    experimental: {
        optimizePackageImports: ['lucide-react', 'react-icons', 'framer-motion'],
        serverComponentsExternalPackages: ['pdfkit', 'nodemailer'],
        outputFileTracingIncludes: {
            '/api/**': [
                './node_modules/pdfkit/**/*',
                './node_modules/fontkit/**/*',
                './node_modules/linebreak/**/*',
                './node_modules/png-js/**/*',
                './node_modules/nodemailer/**/*',
            ],
        },
    },
};

export default nextConfig;
