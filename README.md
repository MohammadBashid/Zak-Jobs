# ZakJobs - Advanced Job Board Platform

A modern, full-stack job board application with AI-powered resume matching and ATS scoring. Built with Next.js, Express, MongoDB, and TypeScript.

## Features

- **Advanced Job Search**: Filter jobs by location, salary, experience level, job type, and required skills
- **AI-Powered ATS Scoring**: Analyze how well your resume matches job requirements with intelligent skill matching
- **Resume Comparison**: Compare your resume against multiple jobs to find the best matches
- **Saved Jobs**: Bookmark and manage your favorite job listings
- **Dark Mode**: Built-in light/dark theme support with system preference detection
- **Responsive Design**: Mobile-first UI that works seamlessly across all devices
- **Real-time Notifications**: Get instant feedback on your actions

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Lucide Icons** - Icon system

### Backend
- **Express.js** - Node.js web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **TypeScript** - Type safety

### Libraries
- **axios** - HTTP client
- **dotenv** - Environment configuration
- **cors** - Cross-origin resource sharing
- **socket.io** - Real-time communication (prepared for future use)

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or cloud instance)
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd zakjobs
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/zakjobs

# Server
PORT=5000
NODE_ENV=development

# Frontend API
NEXT_PUBLIC_API_URL=http://localhost:5000
```

4. **Seed the database** (optional - adds sample jobs)
```bash
pnpm run seed
```

### Running the Application

#### Development Mode

1. **Start MongoDB** (if using local instance)
```bash
mongod
```

2. **Start the backend server** (in a separate terminal)
```bash
pnpm run server
```

3. **Start the Next.js development server** (in another terminal)
```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

#### Production Build
```bash
pnpm build
pnpm start
```

## Project Structure

```
zakjobs/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home - Job listing page
│   ├── saved/             # Saved jobs page
│   ├── ats/               # ATS checker page
│   ├── jobs/[id]/         # Job detail page
│   ├── layout.tsx         # Root layout with providers
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navbar.tsx         # Navigation bar
│   ├── JobCard.tsx        # Job card component
│   ├── FilterSidebar.tsx  # Job filters
│   ├── ResumeUpload.tsx   # Resume upload component
│   ├── ThemeProvider.tsx  # Theme context provider
│   ├── ThemeSwitcher.tsx  # Dark mode toggle
│   └── NotificationProvider.tsx # Notification system
├── hooks/                 # Custom React hooks
│   ├── useJobs.ts        # Jobs data fetching
│   ├── useATS.ts         # ATS analysis
│   ├── useSavedJobs.ts   # Saved jobs management
│   └── useNotification.ts # Notification system
├── lib/                   # Utility functions
│   ├── api.ts            # API client and endpoints
│   └── utils.ts          # Helper utilities
├── server/               # Express backend
│   ├── config/           # Configuration
│   │   └── database.ts   # MongoDB connection
│   ├── models/           # Mongoose models
│   │   ├── Job.ts
│   │   ├── User.ts
│   │   └── SavedJob.ts
│   ├── services/         # Business logic
│   │   ├── atsService.ts      # Resume ATS calculation
│   │   └── filterService.ts   # Job filtering
│   ├── routes/           # API routes
│   │   ├── jobs.ts      # Job endpoints
│   │   ├── resume.ts    # ATS endpoints
│   │   └── saved.ts     # Saved jobs endpoints
│   └── index.ts          # Server entry point
├── scripts/              # Utility scripts
│   └── seedDatabase.ts   # Database seeding script
└── public/               # Static assets
```

## API Endpoints

### Jobs
- `GET /api/jobs` - List all jobs with filters
- `GET /api/jobs/:id` - Get job details
- `GET /api/jobs/filters/options` - Get filter options

### Resume/ATS
- `POST /api/resume/analyze/:jobId` - Analyze resume for a job
- `POST /api/resume/compare` - Compare resume against multiple jobs

### Saved Jobs
- `GET /api/saved/user/:userId` - Get saved jobs for user
- `POST /api/saved` - Save a job
- `DELETE /api/saved/:savedJobId` - Remove saved job
- `PATCH /api/saved/:savedJobId` - Update job notes

## Features in Detail

### Job Search & Filtering
- Search by job title, company, or description
- Filter by location, job type, experience level
- Filter by salary range and required skills
- Pagination support

### ATS Resume Matching
- Paste or upload resume text
- Automatic skill extraction
- Match score calculation (0-100%)
- Identified matched and missing skills
- AI-powered feedback for improvement

### Dark Mode
- Automatic detection of system preference
- Manual toggle available
- Persisted user preference
- Smooth transitions

### Notifications
- Toast-style notifications
- Success, error, info, and warning types
- Auto-dismiss after 3 seconds
- Fixed position in top-right corner

## Development

### Code Style
- TypeScript for type safety
- React functional components with hooks
- Responsive design with Tailwind CSS
- Semantic HTML and accessibility

### Adding New Features

1. **Create UI Components** in `/components`
2. **Create Custom Hooks** in `/hooks` for data management
3. **Create API Routes** in `/server/routes` if needed
4. **Add Pages** in `/app` directory

### Database Migrations

Create a new seed file in `/scripts` if you need to modify the database schema:

```bash
pnpm run seed
```

## Future Enhancements

- [ ] User authentication and profiles
- [ ] Job recommendations based on saved jobs
- [ ] Resume version management
- [ ] Email notifications for new matching jobs
- [ ] Advanced analytics dashboard
- [ ] Integration with LinkedIn/GitHub profiles
- [ ] Real-time job updates with WebSockets
- [ ] PDF resume upload and parsing

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/zakjobs` |
| `PORT` | Backend server port | `5000` |
| `NODE_ENV` | Environment type | `development` or `production` |
| `NEXT_PUBLIC_API_URL` | Frontend API base URL | `http://localhost:5000` |

## Deployment

### Vercel (Recommended for Next.js)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy with a single click
4. Backend can be deployed to Heroku, Railway, or other platforms

### Docker

Create a `Dockerfile` for containerization (example):

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm i -g pnpm && pnpm install
COPY . .
RUN pnpm build
EXPOSE 3000 5000
CMD ["pnpm", "dev"]
```

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or feedback:
- Open an issue on GitHub
- Contact the development team

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI Components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Database with [MongoDB](https://www.mongodb.com/)
