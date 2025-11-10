# Jaguar van Paemel - Next.js Website

This is a Next.js migration of the WordPress site [jaguar.horse](https://www.jaguar.horse), showcasing Jaguar van Paemel, a 2009 Zangersheide showjumper stallion competing at Grand Prix level.

## Project Overview

This website has been migrated from WordPress to Next.js for improved performance, better developer experience, and easier deployment on Vercel.

### Features

- **Responsive Design**: Mobile-first design that works beautifully on all devices
- **Modern Tech Stack**: Built with Next.js 16, TypeScript, and Tailwind CSS
- **Image Gallery**: Interactive lightbox gallery with keyboard navigation
- **SEO Optimized**: Proper metadata and semantic HTML for better search engine visibility
- **Fast Performance**: Static generation and optimized images for lightning-fast load times

## Pages

- **Home**: About Jaguar van Paemel, his pedigree, achievements, and notable offspring
- **Gallery**: Photo gallery with lightbox functionality
- **Offspring Media**: Showcase of successful progeny competing internationally
- **Contact**: Contact information for owner Geri Bidwell
- **Privacy Policy**: Complete privacy policy

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Development

1. Clone the repository:
```bash
git clone <repository-url>
cd jaguar-next
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Deploy on Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com):

1. Push your code to a GitHub repository
2. Import the project to Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

Alternatively, you can deploy using the Vercel CLI:

```bash
npm install -g vercel
vercel
```

### Deployment Configuration

The project includes a `vercel.json` file with optimal settings for deployment.

## Migration Notes

### Completed

- ✅ Project structure setup with Next.js, TypeScript, and Tailwind CSS
- ✅ Responsive navigation and layout
- ✅ Homepage with hero section and detailed content
- ✅ Gallery page with lightbox functionality
- ✅ Offspring Media page
- ✅ Contact page
- ✅ Privacy Policy page
- ✅ Vercel deployment configuration

### To Complete

#### Images Migration

The gallery currently uses placeholder images. To complete the migration:

1. Download images from the WordPress site's `/wp-content/uploads/` directory
2. Add them to the `public/images/` directory
3. Update the image paths in:
   - `app/gallery/page.tsx` - Update the `galleryImages` array with actual image paths and captions

#### Optional Enhancements

- Add Google Analytics (if needed)
- Set up a contact form with email service (e.g., SendGrid, Resend)
- Add more images and videos to the Offspring Media page
- Create a blog section for news and updates
- Add a breeding contract page with pricing information

## Project Structure

```
jaguar-next/
├── app/
│   ├── contact/
│   │   └── page.tsx
│   ├── gallery/
│   │   └── page.tsx
│   ├── offspring-media/
│   │   └── page.tsx
│   ├── privacy-policy/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Lightbox.tsx
│   └── Navigation.tsx
├── public/
│   └── images/
├── .gitignore
├── next.config.ts
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json
```

## Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Deployment**: [Vercel](https://vercel.com/)

## Contact

For questions about the website content or Jaguar van Paemel:
- Email: [email protected]
- Owner: Geri Bidwell

## License

All content and images are property of the owner. All rights reserved.
