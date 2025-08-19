# Atlas Master Search Application

A sophisticated, unified search application built with Next.js, React, and TypeScript that provides an enhanced user experience with advanced features like keyboard shortcuts, bulk actions, and intelligent filtering.

## 🚀 Features

- **Unified Search Interface**: Single search bar that works across multiple data sources
- **Advanced Keyboard Shortcuts**: Command/Ctrl + key combinations for efficient navigation
- **Bulk Actions**: Select and perform actions on multiple items simultaneously
- **Enhanced Filtering**: Multi-level filtering with collapsible sections
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Dark/Light Mode**: Theme switching with system preference detection
- **Command Palette**: Quick access to all application features
- **Infinite Scroll**: Seamless pagination for large result sets
- **Real-time Notifications**: Toast notifications for user feedback
- **Accessibility**: WCAG compliant with keyboard navigation support

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with custom styling
- **State Management**: React hooks with custom state management
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React for consistent iconography

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd atlas-master-search-application
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## ⌨️ Keyboard Shortcuts

- `Cmd/Ctrl + K` - Open command palette
- `Cmd/Ctrl + F` - Focus search bar
- `Cmd/Ctrl + /` - Toggle shortcuts help
- `Cmd/Ctrl + B` - Toggle bulk selection mode
- `Cmd/Ctrl + D` - Toggle dark mode
- `Escape` - Close modals, clear selection
- `Tab` - Navigate between interactive elements
- `Arrow Keys` - Navigate through results

## 🏗️ Project Structure

```
atlas-master-search-application/
├── components/           # React components
│   ├── ui/              # Reusable UI components
│   ├── Enhanced*        # Enhanced feature components
│   └── ...              # Other components
├── hooks/                # Custom React hooks
├── types/                # TypeScript type definitions
├── constants/            # Application constants
├── styles/               # Global styles and CSS
├── guidelines/           # Development guidelines
└── App.tsx              # Main application component
```

## 🎨 Design System

The application follows a comprehensive design system with:
- Consistent spacing and typography scales
- Semantic color tokens for theming
- Responsive breakpoints for all screen sizes
- Accessible contrast ratios
- Interactive states and animations

## 🔍 Search Features

- **Multi-source Search**: Search across documents, databases, and APIs
- **Smart Suggestions**: AI-powered search suggestions
- **Advanced Filters**: Date ranges, file types, categories
- **Sorting Options**: Relevance, date, name, size
- **Saved Searches**: Store and reuse search queries

## 📱 Responsive Design

- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly interactions
- Optimized for both portrait and landscape orientations

## ♿ Accessibility

- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support
- Focus management and indicators

## 🚀 Performance

- Code splitting and lazy loading
- Optimized bundle sizes
- Efficient re-rendering strategies
- Image optimization
- Caching strategies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with Next.js and React
- UI components from Radix UI
- Icons from Lucide React
- Styling with Tailwind CSS
- Animations with Framer Motion

## 📞 Support

For support and questions, please open an issue in the GitHub repository or contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: December 2024  
**Status**: Active Development
