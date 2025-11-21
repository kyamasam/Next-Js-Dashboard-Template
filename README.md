# Invoice Manager Application

A modern, full-featured invoicing and financial management application built with Next.js, Ant Design, and Tailwind CSS.

## Features

- **Authentication**: Login with email/password, Google, or QuickBooks
- **Dashboard**: Financial overview with charts and statistics
- **Invoices**: Create, manage, and track invoices
- **Customers**: Complete customer relationship management
- **Products**: Product and service catalog management
- **Tax Management**: Configure and manage tax rates
- **Settings**: Company and profile settings

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **UI Library**: Ant Design 5
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: Zustand with persist middleware
- **API Client**: Axios with interceptors
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── api/              # API client and services
│   ├── components/       # Reusable components
│   ├── customers/        # Customers module
│   ├── dashboard/        # Dashboard page
│   ├── hooks/           # Custom React hooks
│   ├── invoices/        # Invoices module
│   ├── login/           # Login page
│   ├── onboarding/      # Onboarding flow
│   ├── products/        # Products module
│   ├── settings/        # Settings page
│   ├── signup/          # Signup page
│   ├── store/           # Zustand stores
│   ├── tax-management/  # Tax management module
│   ├── types/           # TypeScript types
│   └── utils/           # Utility functions
```

## Default Credentials

The application uses mock authentication. You can login with any email and password combination.

## Features in Detail

### Authentication
- Email/password login and signup
- Google OAuth integration (mock)
- QuickBooks integration (mock)
- Persistent authentication with Zustand

### Dashboard
- Financial overview cards
- Cash flow visualization
- Recent activity tracking
- Quick actions

### Invoices
- Create and manage invoices
- Track payment status
- Filter and search functionality
- Export capabilities

### Customers
- Complete customer database
- Contact information management
- Track invoicing history
- Balance tracking

### Products
- Product/service catalog
- Pricing and cost management
- Tax configuration per product
- Category organization

### Tax Management
- Multiple tax rate support
- Default tax configuration
- Tax calculation settings
- Active/inactive status

### Settings
- Profile management
- Company information
- Notification preferences
- Security settings

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## License

MIT
