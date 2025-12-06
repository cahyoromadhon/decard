# Decard - Decentralized Card

<img src="https://files.catbox.moe/jyi1g2.png" alt="Tampilan Antarmuka Proyek" width="100%">

## 🛠️ Tech Stack

- **Frontend Framework**: [Next.js 16](https://nextjs.org/) - React framework modern
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe development
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Web3 Integration**: 
  - [Wagmi](https://wagmi.sh/) - React hooks untuk Web3
  - [Viem](https://viem.sh/) - Ethereum client library
  - [RainbowKit](https://www.rainbowkit.com/) - Wallet connection UI
- **State Management**: [TanStack React Query](https://tanstack.com/query/latest) - Data fetching & caching
- **Icons**: [Lucide React](https://lucide.dev/) - Icon library

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Instalasi

1. Clone repository
```bash
git clone https://github.com/yourusername/decard.git
cd decard
```

2. Install dependencies
```bash
npm install
```

3. Jalankan development server
```bash
npm run dev
```

4. Buka browser dan akses `http://localhost:3000`

### Perintah Penting

```bash
# Development server
npm run dev

# Production build
npm run build

# Jalankan production server
npm start

# Lint code
npm run lint
```

## 📁 Struktur Proyek

```
decard/
├── app/
│   ├── config.ts              # Konfigurasi aplikasi
│   ├── layout.tsx             # Layout utama
│   ├── page.tsx               # Halaman beranda
│   ├── Web3Provider.tsx        # Provider untuk Web3
│   └── globals.css            # Styling global
├── public/                    # Asset statis
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript configuration
├── next.config.ts             # Next.js configuration
├── tailwind.config.ts         # Tailwind CSS configuration
└── eslint.config.mjs          # ESLint configuration
```

## 🤝 Cara Kontribusi

Kami sangat menerima kontribusi dari komunitas! Berikut adalah cara untuk berkontribusi:

### 1. Fork & Clone Repository
```bash
git clone https://github.com/yourusername/decard.git
cd decard
```

### 2. Buat Branch Fitur
```bash
git checkout -b feature/nama-fitur
```

Gunakan naming convention:
- `feature/deskripsi` - untuk fitur baru
- `fix/deskripsi` - untuk bug fix
- `docs/deskripsi` - untuk dokumentasi
- `refactor/deskripsi` - untuk refactoring code

### 3. Lakukan Perubahan
- Pastikan code mengikuti style guide project
- Jalankan linter: `npm run lint`
- Test perubahan secara menyeluruh

### 4. Commit dengan Pesan yang Jelas
```bash
git commit -m "feat: menambahkan fitur X"
git commit -m "fix: memperbaiki bug di komponen Y"
```

Gunakan conventional commits format untuk konsistensi.

### 5. Push & Buat Pull Request
```bash
git push origin feature/nama-fitur
```

Buat Pull Request dengan deskripsi yang detail:
- Jelaskan apa yang diubah
- Sebutkan alasan perubahan
- Sertakan screenshot jika ada perubahan UI

### 📋 Checklist Sebelum Submit PR
- [ ] Code sudah di-lint (`npm run lint`)
- [ ] Tidak ada console errors
- [ ] Tested di development environment
- [ ] Commit messages menggunakan conventional commits
- [ ] Deskripsi PR jelas dan detail
- [ ] Tidak ada breaking changes (atau dijelaskan di PR)

### 🎯 Area yang Butuh Kontribusi

- **Smart Contract Development** - Pengembangan smart contract untuk blockchain integration
- **UI/UX Improvements** - Perbaikan desain dan user experience
- **Feature Implementation** - Implementasi fitur-fitur baru
- **Testing** - Unit tests dan integration tests
- **Documentation** - Dokumentasi code dan user guide
- **Bug Fixes** - Melaporkan dan memperbaiki bugs

## 📚 Guidelines Pengembangan

### Code Style
- Gunakan **TypeScript** untuk type safety
- Follow ESLint rules
- Gunakan functional components dengan hooks
- Implement proper error handling

### Naming Conventions
- Components: `PascalCase` (e.g., `CardComponent.tsx`)
- Functions: `camelCase` (e.g., `handleClick`)
- Constants: `UPPER_SNAKE_CASE` (e.g., `API_URL`)
- Files: `kebab-case` untuk utilities, `PascalCase` untuk components

### Git Workflow
1. Buat branch dari `main` atau `develop`
2. Buat commits yang atomic dan meaningful
3. Push ke fork Anda
4. Buat Pull Request dengan deskripsi yang jelas

## 📞 Kontak & Support

- **GitHub Issues**: Laporkan bugs atau request fitur
- **Discussions**: Diskusi tentang pengembangan project

## 📄 Lisensi

Project ini dilisensikan di bawah [MIT License](LICENSE) - lihat file LICENSE untuk detail lebih lanjut.

## 🙏 Terima Kasih

Terima kasih kepada semua kontributor yang telah membantu mengembangkan Decard! Kontribusi Anda sangat berarti bagi kesuksesan project ini.

---

**Status Project**: 🚧 Under Active Development

Jika Anda memiliki pertanyaan atau saran, silahkan buka issue atau hubungi tim development kami.