# Decard - Decentralized Card

<img src="https://files.catbox.moe/jyi1g2.png" alt="Project Interface View" width="100%">

## 🛠️ Tech Stack

- **Frontend Framework**: [Next.js 16](https://nextjs.org/) - Modern React framework
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe development
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Web3 Integration**: 
  - [Wagmi](https://wagmi.sh/) - React hooks for Web3
  - [Viem](https://viem.sh/) - Ethereum client library
  - [RainbowKit](https://www.rainbowkit.com/) - Wallet connection UI
- **State Management**: [TanStack React Query](https://tanstack.com/query/latest) - Data fetching & caching
- **Icons**: [Lucide React](https://lucide.dev/) - Icon library

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/decard.git
cd decard
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Important Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Run production server
npm start

# Lint code
npm run lint
```

## 📁 Project Structure

```
decard/
├── app/
│   ├── config.ts              # Application configuration
│   ├── layout.tsx             # Main layout
│   ├── page.tsx               # Home page
│   ├── Web3Provider.tsx        # Web3 provider
│   └── globals.css            # Global styling
├── public/                    # Static assets
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript configuration
├── next.config.ts             # Next.js configuration
├── tailwind.config.ts         # Tailwind CSS configuration
└── eslint.config.mjs          # ESLint configuration
```

## 🤝 How to Contribute

We welcome contributions from the community! Here's how to get started:

### 1. Fork & Clone Repository
```bash
git clone https://github.com/yourusername/decard.git
cd decard
```

### 2. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

Use naming convention:
- `feature/description` - for new features
- `fix/description` - for bug fixes
- `docs/description` - for documentation
- `refactor/description` - for code refactoring

### 3. Make Your Changes
- Ensure code follows the project style guide
- Run the linter: `npm run lint`
- Test your changes thoroughly

### 4. Commit with Clear Messages
```bash
git commit -m "feat: add feature X"
git commit -m "fix: resolve bug in component Y"
```

Use conventional commits format for consistency.

### 5. Push & Create Pull Request
```bash
git push origin feature/your-feature-name
```

Create a Pull Request with a detailed description:
- Explain what was changed
- Mention the reason for changes
- Include screenshots if there are UI changes

### 📋 Pre-Submission Checklist
- [ ] Code is linted (`npm run lint`)
- [ ] No console errors
- [ ] Tested in development environment
- [ ] Commit messages use conventional commits
- [ ] PR description is clear and detailed
- [ ] No breaking changes (or explained in PR)

### 🎯 Areas That Need Contribution

- **Smart Contract Development** - Develop smart contracts for blockchain integration
- **UI/UX Improvements** - Improve design and user experience
- **Feature Implementation** - Implement new features
- **Testing** - Unit tests and integration tests
- **Documentation** - Code documentation and user guides
- **Bug Fixes** - Report and fix bugs

## 📚 Development Guidelines

### Code Style
- Use **TypeScript** for type safety
- Follow ESLint rules
- Use functional components with hooks
- Implement proper error handling

### Naming Conventions
- Components: `PascalCase` (e.g., `CardComponent.tsx`)
- Functions: `camelCase` (e.g., `handleClick`)
- Constants: `UPPER_SNAKE_CASE` (e.g., `API_URL`)
- Files: `kebab-case` for utilities, `PascalCase` for components

### Git Workflow
1. Create a branch from `main` or `develop`
2. Make atomic and meaningful commits
3. Push to your fork
4. Create a Pull Request with clear description

## 📞 Contact & Support

- **GitHub Issues**: Report bugs or request features
- **Discussions**: Discuss project development

## 📄 License

This project is licensed under the [MIT License](LICENSE) - see the LICENSE file for more details.

## 🙏 Thank You

Thank you to all contributors who have helped develop Decard! Your contributions are invaluable to the success of this project.

---

**Project Status**: 🚧 Under Active Development

If you have any questions or suggestions, please open an issue or contact the development team.