# Contributing Guidelines

Thank you for wanting to contribute to this project! Here are the guidelines to follow:

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Create a feature branch from `develop`
4. Make your changes
5. Push to your fork
6. Create a pull request to the main repository's `develop` branch

## Development Setup

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env.local

# Setup database
npm run prisma:generate
npm run prisma:migrate dev

# Start development
npm run dev
```

## Before Submitting

- [ ] Run `npm run lint` and fix any issues
- [ ] Run `npm run build` to ensure no build errors
- [ ] Test your changes thoroughly
- [ ] Update documentation if needed
- [ ] Follow the code style guide (see .github/copilot-instructions.md)

## Code Review Process

1. Your PR will be reviewed by maintainers
2. Make requested changes if any
3. Once approved, your PR will be merged

## Reporting Issues

- Use clear, descriptive titles
- Include steps to reproduce
- Include expected vs actual behavior
- Add relevant screenshots if possible

## Code Style

- Use TypeScript
- Follow ESLint rules
- Use Prettier formatting
- Write meaningful commit messages

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Feel free to open an issue for any questions!

---

Thank you for contributing! 🙏
